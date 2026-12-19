#!/usr/bin/env node
// @ts-check

/**
 * Spike del espejo, E6: ¿dos tenants conviven en las mismas tablas sin verse?
 * Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md
 *
 * Con los dos tenants ya cargados (e2-cargar.mjs, una corrida por archivo):
 *   1. Activa RLS en todas las tablas del esquema `espejo`: una fila solo se ve si su
 *      tenant_id es igual al ajuste de sesión `espejo.tenant`.
 *   2. Crea el rol `espejo_lector` (sin login, solo SELECT). Las pruebas corren con ese
 *      rol: el superusuario `postgres`, que usan la carga y E3, se salta el RLS.
 *   3. Comprueba, tabla por tabla:
 *        - sin tenant en la sesión no se ve ninguna fila;
 *        - cada tenant ve todas sus filas y ninguna del otro;
 *        - ningún `id` (UUID) se repite entre tenants.
 *      E informa cuántas llaves legacy y ROWID comparten los dos tenants: son los
 *      choques que tenant_id evita.
 *
 * No toca FileMaker. Sale con código 1 si alguna comprobación falla.
 *
 * Uso (desde repgen-backend):
 *   node scripts/spike-espejo/e6-aislamiento.mjs --tenant developer --tenant primus
 */

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const { values: opciones } = parseArgs({
  options: {
    tenant: { type: 'string', multiple: true },
    contenedor: { type: 'string', default: 'espejo-spike' },
  },
});
const [a, b] = opciones.tenant ?? [];
if (!a || !b || a === b || opciones.tenant?.length !== 2) {
  console.error('Uso: --tenant <uno> --tenant <otro> [--contenedor espejo-spike]');
  process.exit(1);
}

/** @type {Record<string, {llave: string}>} */
const mapa = JSON.parse(readFileSync(new URL('./campos.json', import.meta.url), 'utf8'));
const tablas = Object.keys(mapa);
const literal = (/** @type {string} */ s) => `'${s.replaceAll("'", "''")}'`;

/** Corre SQL con psql dentro del contenedor y devuelve las filas como arreglos de texto. */
function sql(/** @type {string} */ texto) {
  const r = spawnSync('docker', ['exec', '-i', opciones.contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt', '-F', '\t'], {
    input: texto,
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`psql: ${r.stderr.slice(0, 500)}`);
  return r.stdout.split('\n').filter(Boolean).map((linea) => linea.split('\t'));
}

/** Una consulta que cuenta, por tabla, las filas visibles y las que no son del tenant dado. */
const contar = (/** @type {string} */ etiqueta, /** @type {string | null} */ tenant) =>
  `${tablas
    .map((t) => `SELECT ${literal(etiqueta)}, ${literal(t)}, count(*), count(*) FILTER (WHERE tenant_id IS DISTINCT FROM ${tenant === null ? 'NULL' : literal(tenant)}) FROM espejo."${t}"`)
    .join('\nUNION ALL\n')};`;

// 1 y 2. RLS y rol de lectura. Es repetible: rehace la política cada vez.
sql(`
DO $$
DECLARE t text;
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'espejo_lector') THEN CREATE ROLE espejo_lector NOLOGIN; END IF;
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'espejo' LOOP
    EXECUTE format('ALTER TABLE espejo.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS por_tenant ON espejo.%I', t);
    -- current_setting(..., true) da NULL si la sesión no fijó tenant: NULL = nada visible.
    EXECUTE format('CREATE POLICY por_tenant ON espejo.%I USING (tenant_id = current_setting(''espejo.tenant'', true))', t);
  END LOOP;
END $$;
GRANT USAGE ON SCHEMA espejo TO espejo_lector;
GRANT SELECT ON ALL TABLES IN SCHEMA espejo TO espejo_lector;
`);

// 3. La verdad (como superusuario, sin RLS) y lo que ve el rol de lectura en cada caso.
const verdad = sql(tablas.map((t) => `SELECT ${literal(t)}, tenant_id, count(*) FROM espejo."${t}" GROUP BY tenant_id`).join('\nUNION ALL\n') + ';');
const visto = sql(`
SET ROLE espejo_lector;
${contar('sin tenant', null)}
SELECT set_config('espejo.tenant', ${literal(a)}, false);
${contar(a, a)}
SELECT set_config('espejo.tenant', ${literal(b)}, false);
${contar(b, b)}
`).filter((fila) => fila.length === 4);
assert.equal(visto.length, tablas.length * 3, 'faltan conteos del rol de lectura');

const compartidos = sql(
  tablas
    .map((t) => {
      const comunes = (/** @type {string} */ columna) =>
        `(SELECT count(*) FROM (SELECT ${columna} FROM espejo."${t}" WHERE tenant_id = ${literal(a)} AND ${columna} IS NOT NULL INTERSECT SELECT ${columna} FROM espejo."${t}" WHERE tenant_id = ${literal(b)}) x)`;
      return `SELECT ${literal(t)}, ${comunes('id')}, ${comunes(`"${mapa[t].llave}"`)}, ${comunes('fm_rowid')}`;
    })
    .join('\nUNION ALL\n') + ';',
);

const filasDe = (/** @type {string} */ t, /** @type {string} */ tenant) => Number(verdad.find(([tabla, ten]) => tabla === t && ten === tenant)?.[2] ?? 0);
const vistoDe = (/** @type {string} */ t, /** @type {string} */ etiqueta) => (visto.find(([e, tabla]) => e === etiqueta && tabla === t) ?? []).slice(2).map(Number);

let fallas = 0;
const resumen = tablas.map((t) => {
  const [sinTenant] = vistoDe(t, 'sin tenant');
  const [veA, ajenasA] = vistoDe(t, a);
  const [veB, ajenasB] = vistoDe(t, b);
  const [, idsRepetidos, llavesComunes, rowidsComunes] = (compartidos.find(([tabla]) => tabla === t) ?? []).map(Number);
  const ok = sinTenant === 0 && veA === filasDe(t, a) && ajenasA === 0 && veB === filasDe(t, b) && ajenasB === 0 && idsRepetidos === 0;
  if (!ok) fallas += 1;
  return { tabla: t, [a]: filasDe(t, a), [b]: filasDe(t, b), sinTenant, [`ve ${a}`]: `${veA} (+${ajenasA} ajenas)`, [`ve ${b}`]: `${veB} (+${ajenasB} ajenas)`, idsRepetidos, llavesComunes, rowidsComunes, ok };
});
console.table(resumen);

const sinFilas = [a, b].filter((tenant) => !tablas.some((t) => filasDe(t, tenant) > 0));
if (sinFilas.length) {
  console.error(`Sin filas cargadas para: ${sinFilas.join(', ')}. La prueba no demuestra nada con un tenant vacío.`);
  process.exit(1);
}
console.log(fallas ? `FALLA: ${fallas} tabla(s) no cumplen el aislamiento.` : 'AISLAMIENTO OK: sin tenant no se ve nada, cada tenant ve solo lo suyo y ningún id se repite.');
process.exit(fallas ? 1 : 0);
