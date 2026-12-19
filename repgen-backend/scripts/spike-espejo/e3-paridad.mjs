#!/usr/bin/env node
// @ts-check

/**
 * Spike del espejo, E3: ¿el reporte de Cuentas por cobrar sale igual desde el espejo?
 * Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md
 *
 * Lee el reporte por los dos caminos, a la misma fecha de corte:
 *   - Data API: los mismos finds del backend sobre apiExport_CxC_Facturas y
 *     apiExport_CxC_Bancos (sin filtro de permisos de banco).
 *   - Espejo: SQL que arma registros con la forma de la Data API (fieldData +
 *     portalData), siguiendo las relaciones del grafo de DEVELOPER.xml.
 * Los dos pasan por el mismo cleanData del backend, sin tocarlo, y se comparan
 * fila por fila.
 *
 * El espejo es una foto: carga primero (e2-cargar.mjs) y compara enseguida; lo
 * que cambie en FileMaker entre la carga y esta corrida sale como diferencia.
 *
 * De FileMaker solo lee, pero corre los finds del reporte: fuera de horario.
 *
 * Uso (desde repgen-backend, después de `pnpm build`):
 *   node scripts/spike-espejo/e3-paridad.mjs --base DEVELOPER --corte 2026-11-30 --rep-bancos-por-compras --confirmar
 *   node scripts/spike-espejo/e3-paridad.mjs --base SANS --corte 2026-11-30 --confirmar
 *
 * --rep-bancos-por-compras: en DEVELOPER el layout de Bancos busca al rep de cobranza del
 * cliente en rep.COMP_ (representantes de compras) y muestra a otra persona; en SANS
 * (producción) lo busca en rep.COBRANZA, que es lo correcto y lo que se hace por defecto.
 *   node scripts/spike-espejo/e3-paridad.mjs --base DEVELOPER --corte 2026-11-30 --solo-espejo
 *
 * Toma FM_SERVER, FM_USERNAME y FM_PASSWORD del entorno o del .env (cuenta de la Data API).
 */

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const require = createRequire(import.meta.url);
const DIST = '../../dist/src/reports/infrastructure/receivables';
const { cleanData } = require(`${DIST}/receivables.mapper.js`);
const { buildFacturasQuery, buildBancosQuery } = require(`${DIST}/receivables.query.js`);
const { LAYOUT_FACTURAS, LAYOUT_BANCOS, FAC, PAGOS_VENTA, BAN, banCliente, APLICACIONES } = require(`${DIST}/receivables.fields.js`);

const { values: opciones } = parseArgs({
  options: {
    base: { type: 'string' },
    tenant: { type: 'string' },
    corte: { type: 'string' },
    contenedor: { type: 'string', default: 'espejo-spike' },
    'solo-espejo': { type: 'boolean', default: false },
    'rep-bancos-por-compras': { type: 'boolean', default: false },
    'ver-sql': { type: 'boolean', default: false },
    confirmar: { type: 'boolean', default: false },
  },
});

try {
  process.loadEnvFile(new URL('../../.env', import.meta.url));
} catch {
  // Sin .env: las variables pueden venir del entorno.
}
const { FM_SERVER, FM_USERNAME, FM_PASSWORD } = process.env;
const corte = opciones.corte ?? '';
if (!opciones.base || !/^\d{4}-\d{2}-\d{2}$/.test(corte) || !FM_SERVER || !FM_USERNAME || !FM_PASSWORD) {
  console.error('Uso: --base <archivo> --corte AAAA-MM-DD [--tenant <id>] [--contenedor espejo-spike] --confirmar');
  console.error('Requiere FM_SERVER, FM_USERNAME y FM_PASSWORD.');
  process.exit(1);
}
const tenant = opciones.tenant ?? opciones.base.toLowerCase();
console.log(`Servidor: ${new URL(FM_SERVER).host} · Base: ${opciones.base} · Tenant: ${tenant} · Corte: ${corte}`);
if (!opciones.confirmar && !opciones['solo-espejo'] && !opciones['ver-sql']) {
  console.error('Esto corre los finds del reporte en el servidor que comparten todos los clientes. Córrelo fuera de horario y agrega --confirmar.');
  process.exit(1);
}

// ───────────────────────────── Data API ─────────────────────────────

const urlBase = `${FM_SERVER.replace(/\/+$/, '')}/fmi/data/vLatest/databases/${encodeURIComponent(opciones.base)}`;

/** @param {string} ruta @param {RequestInit} init */
async function dataApi(ruta, init) {
  const respuesta = await fetch(urlBase + ruta, { ...init, signal: AbortSignal.timeout(110_000) });
  const json = await respuesta.json();
  const codigo = json.messages?.[0]?.code;
  if (codigo === '401') return { data: [] }; // el find no encontró registros
  if (codigo !== '0') throw new Error(`Data API ${ruta}: ${JSON.stringify(json.messages)}`);
  return json.response;
}

/** Corre un find completo, paginado. */
async function buscar(/** @type {string} */ token, /** @type {string} */ layout, /** @type {object[]} */ query, /** @type {string[]} */ portales) {
  const limites = Object.fromEntries(portales.map((portal) => [`limit.${portal}`, 99999]));
  const registros = [];
  for (;;) {
    const { data } = await dataApi(`/layouts/${encodeURIComponent(layout)}/_find`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, offset: registros.length + 1, limit: 500, ...limites }),
    });
    registros.push(...data);
    if (data.length < 500) return registros;
  }
}

async function leerDataApi() {
  const { token } = await dataApi('/sessions', {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${FM_USERNAME}:${FM_PASSWORD}`).toString('base64')}`, 'Content-Type': 'application/json' },
    body: '{}',
  });
  try {
    return {
      facturas: await buscar(token, LAYOUT_FACTURAS, buildFacturasQuery(corte), [PAGOS_VENTA.portal]),
      bancos: await buscar(token, LAYOUT_BANCOS, buildBancosQuery(corte, []), [APLICACIONES.ingreso.portal, APLICACIONES.egreso.portal]),
    };
  } finally {
    await dataApi(`/sessions/${token}`, { method: 'DELETE' }).catch(() => {});
  }
}

// ────────────────────────────── Espejo ──────────────────────────────

/** @type {Record<string, {columnas: {columna: string, fm_nombre: string}[]}>} */
const mapa = JSON.parse(readFileSync(new URL('./campos.json', import.meta.url), 'utf8'));
const literal = (/** @type {string} */ s) => `'${s.replaceAll("'", "''")}'`;
const T = literal(tenant);
const C = `${literal(corte)}::date`;

/** Columna del espejo por nombre de campo de FileMaker: `alias."columna"`. */
function col(/** @type {string} */ tabla, /** @type {string} */ alias, /** @type {string} */ fmNombre) {
  const c = mapa[tabla].columnas.find((x) => x.fm_nombre === fmNombre);
  assert(c, `${tabla} no tiene el campo ${fmNombre} en campos.json`);
  return `${alias}."${c.columna}"`;
}

/** Nombre del campo sin la ocurrencia: 'venta_|CLIENTE_|_x::campo' -> 'campo'. */
const campo = (/** @type {string} */ nombre) => nombre.split('::').pop() ?? nombre;

/**
 * Un paso de relación: [tabla destino, campo de origen, campo en el destino]. En el
 * primer paso el origen es SQL de la fila base; en los demás, un campo del paso anterior.
 * @typedef {[string, string, string]} Paso
 */

/**
 * Campo relacionado fuera de portal, como lo entrega FileMaker: de TODOS los
 * registros que se alcanzan siguiendo la cadena de relaciones, el de menor ROWID
 * en la tabla final. No es "el primero del primero": un movimiento con dos
 * ingresos de clientes distintos muestra al cliente más antiguo, no al del
 * primer ingreso (caso real: movimiento de banco 5305).
 */
function via(/** @type {string} */ alias, /** @type {Paso[]} */ pasos) {
  const n = pasos.length - 1;
  const desde = pasos
    .map(([tabla, origen, destino], i) =>
      i === 0
        ? `espejo."${tabla}" s0`
        : `JOIN espejo."${tabla}" s${i} ON s${i}.tenant_id = ${T} AND ${col(tabla, `s${i}`, destino)} = ${col(pasos[i - 1][0], `s${i - 1}`, origen)}`,
    )
    .join(' ');
  const [tabla0, origen0, destino0] = pasos[0];
  return `LEFT JOIN LATERAL (SELECT s${n}.* FROM ${desde} WHERE s0.tenant_id = ${T} AND ${col(tabla0, 's0', destino0)} = ${origen0} ORDER BY s${n}.fm_rowid LIMIT 1) ${alias} ON true`;
}

/** jsonb con lo vacío como "" (así lo manda la Data API). En trozos: una función admite 100 argumentos. */
function objeto(/** @type {[string, string][]} */ pares) {
  const trozos = [];
  for (let i = 0; i < pares.length; i += 40) {
    trozos.push(`jsonb_build_object(${pares.slice(i, i + 40).map(([k, sql]) => `${literal(k)}, coalesce(to_jsonb(${sql}), '""')`).join(', ')})`);
  }
  return trozos.join(' || ');
}

/** Cliente con sus clasificaciones y reps. `raiz` llega hasta cliente; `repCobranza` dice por qué tabla pasa. */
function clienteJoins(/** @type {string} */ sufijo, /** @type {Paso[]} */ raiz, /** @type {'rep_cobranza' | 'rep_comp'} */ repCobranza) {
  const llaveCobranza = repCobranza === 'rep_cobranza' ? '_id_repCobranza' : '__id_repComp';
  /** @type {Paso} */
  const aUsuario = ['user', '_id_userRec', '_id_userRec'];
  return [
    via(`c${sufijo}`, raiz),
    ...[1, 2, 3, 4].map((n) => via(`k${n}${sufijo}`, [...raiz, [`cliente_classify${n}`, `_idu_classify${n}`, `_idu_classify${n}`]])),
    via(`urv${sufijo}`, [...raiz, ['rep_vent', '_id_repVent', '__id_repVent'], aUsuario]),
    via(`urc${sufijo}`, [...raiz, [repCobranza, '_id_repCobranza', llaveCobranza], aUsuario]),
  ];
}

function sqlFacturas() {
  const v = (/** @type {string} */ f) => col('venta', 'v', f);
  const p = (/** @type {string} */ f) => col('contingreso_itm', 'p', f);
  const pagosDe = `FROM espejo.contingreso_itm p WHERE p.tenant_id = ${T} AND ${p('_id_relacionado_Venta')} = ${v(FAC.ventaId)}`;
  const cancelada = `${v(FAC.area)} = 'Cancelada'`;
  const finDelCorte = `(${C} + time '23:59:59')`;
  const propios = [FAC.serieFolio, FAC.granTotal, FAC.uuid, FAC.timbrado, FAC.metodoPago, FAC.diasCredito, FAC.area, FAC.cancelacion, FAC.ventaId,
    FAC.saldo, FAC.estatusSaldo, FAC.fechaLimite, FAC.fechaNoCobrar, FAC.noCobrarIva, FAC.noCobrarIeps];
  const deCliente = [FAC.clienteId, FAC.cliente, FAC.razonSocial, FAC.rfc, FAC.cuentaContable, FAC.creditoAutorizado];
  return `
SELECT coalesce(jsonb_agg(jsonb_build_object(
  'fieldData', ${objeto([
    ...propios.map((f) => /** @type {[string, string]} */ ([f, v(f)])),
    ...deCliente.map((f) => /** @type {[string, string]} */ ([f, col('cliente', 'c', campo(f))])),
    ...[1, 2, 3, 4].map((n) => /** @type {[string, string]} */ ([FAC.clasificacion(n), col(`cliente_classify${n}`, `k${n}`, 'name')])),
    [FAC.repCliente, col('user', 'urv', 'userData_nombre_Completo')],
    [FAC.repCobranza, col('user', 'urc', 'userData_nombre_Completo')],
    [FAC.repFactura, col('user', 'uf', 'userData_nombre_Completo')],
  ])},
  'portalData', jsonb_build_object(${literal(PAGOS_VENTA.portal)}, (
    SELECT coalesce(jsonb_agg(${objeto([[PAGOS_VENTA.montoMxn, p('app_MXN_GranTotal')], [PAGOS_VENTA.fecha, p('fecha_ingresoITM_fechaDelComplemento')]])} ORDER BY p.fm_rowid), '[]')
    ${pagosDe}))
) ORDER BY v.fm_rowid), '[]')
FROM espejo.venta v
${clienteJoins('', [['cliente', v('_id_cliente'), '___id_cliente']], 'rep_cobranza').join('\n')}
${via('uf', [['rep_vent', v('_id_repVent'), '__id_repVent'], ['user', '_id_userRec', '_id_userRec']])}
WHERE v.tenant_id = ${T}
  AND ${v(FAC.timbrado)} <= ${C} AND coalesce(${v(FAC.uuid)}, '') <> ''
  AND (${v(FAC.saldo)} <> 0
    OR EXISTS (SELECT 1 ${pagosDe} AND ${p('fecha_ingresoITM_fechaDelComplemento')} > ${C})
    OR (${cancelada} AND ${v(FAC.cancelacion)} > ${finDelCorte}))
  AND NOT (${cancelada} AND (${v(FAC.cancelacion)} IS NULL OR ${v(FAC.cancelacion)} <= ${finDelCorte}));`;
}

function sqlBancos() {
  const b = (/** @type {string} */ f) => col('contbanco_itm', 'b', f);
  /** Lado ingreso o egreso: su encabezado, sus aplicaciones y los nombres del layout. */
  const lados = /** @type {const} */ ([
    { lado: 'ingreso', enc: 'contingreso', itm: 'contingreso_itm', a: 'i', llaveBanco: '__id_bancoITM|v0.22.0.1', id: '__id_ingreso', idEnItm: '_id_ingreso',
      fechaItm: 'fecha_ingresoITM_fechaDelComplemento', fmId: BAN.ingresoId, fmCliente: BAN.clienteIngreso, fmMonto: BAN.montoIngreso },
    { lado: 'egreso', enc: 'contegreso', itm: 'contegreso_itm', a: 'e', llaveBanco: '__id_bancoITM_v0_22_1', id: '__id_egreso', idEnItm: '_id_egreso',
      fechaItm: 'fecha_egresoITM_fechaDelComplemento_v0_20_2r', fmId: BAN.egresoId, fmCliente: BAN.clienteEgreso, fmMonto: BAN.montoEgreso },
  ]);
  // Aplicaciones de TODOS los ingresos/egresos del movimiento (un portal sigue la relación completa).
  const aplicaciones = (/** @type {typeof lados[number]} */ l) =>
    `FROM espejo."${l.itm}" a JOIN espejo."${l.enc}" h ON h.tenant_id = a.tenant_id AND ${col(l.enc, 'h', l.id)} = ${col(l.itm, 'a', l.idEnItm)}
     WHERE a.tenant_id = ${T} AND ${col(l.enc, 'h', l.llaveBanco)} = ${b(BAN.folio)}`;
  const despues = (/** @type {typeof lados[number]} */ l) => `EXISTS (SELECT 1 ${aplicaciones(l)} AND ${col(l.itm, 'a', l.fechaItm)} > ${C})`;
  const [ing, egr] = lados;
  const propios = [BAN.folio, BAN.fecha, BAN.abono, BAN.cargo, BAN.saldo, BAN.tipoCambio, BAN.referencia];
  return `
SELECT coalesce(jsonb_agg(jsonb_build_object(
  'fieldData', ${objeto([
    ...propios.map((f) => /** @type {[string, string]} */ ([f, b(f)])),
    [BAN.banco, col('contbanco', 'bk', 'datos_nombre')],
    [BAN.bancoCuentaContable, col('contbanco', 'bk', 'cuentaContable_Temp_v0_20_2r')],
    ...lados.flatMap((l) => {
      const c = banCliente(l.lado);
      return /** @type {[string, string][]} */ ([
        [l.fmId, col(l.enc, l.a, l.id)],
        [l.fmCliente, col(l.enc, l.a, '_concil_id_cliente')],
        [l.fmMonto, col(l.enc, l.a, 'monto_MXN_GranTotal')],
        ...[c.id, c.nombre, c.razonSocial, c.rfc, c.cuentaContable, c.creditoAutorizado].map((f) => [f, col('cliente', `c${l.a}`, campo(f))]),
        ...[1, 2, 3, 4].map((n) => [c.clasificacion(n), col(`cliente_classify${n}`, `k${n}${l.a}`, 'name')]),
        [c.rep, col('user', `urv${l.a}`, 'userData_nombre_Completo')],
        [c.repCobranza, col('user', `urc${l.a}`, 'userData_nombre_Completo')],
      ]);
    }),
  ])},
  'portalData', jsonb_build_object(${lados.map((l) => `${literal(APLICACIONES[l.lado].portal)}, (
    SELECT coalesce(jsonb_agg(${objeto([
      [APLICACIONES[l.lado].montoMxn, col(l.itm, 'a', 'app_MXN_GranTotal')],
      [APLICACIONES[l.lado].tipoCambio, col(l.itm, 'a', 'app_tc_complemento_v0_28_1')],
      [APLICACIONES[l.lado].fecha, col(l.itm, 'a', l.fechaItm)],
    ])} ORDER BY a.fm_rowid), '[]') ${aplicaciones(l)})`).join(', ')})
) ORDER BY b.fm_rowid), '[]')
FROM espejo.contbanco_itm b
${via('bk', [['contbanco', b('_id_banco'), '_id_banco']])}
${lados.flatMap((l) => [
    via(l.a, [[l.enc, b(BAN.folio), l.llaveBanco]]),
    // En el layout de Bancos el rep de cobranza se busca en rep.COMP_ (así está el grafo).
    ...clienteJoins(l.a, [[l.enc, b(BAN.folio), l.llaveBanco], ['cliente', '_concil_id_cliente', '___id_cliente']], opciones['rep-bancos-por-compras'] ? 'rep_comp' : 'rep_cobranza'),
  ]).join('\n')}
WHERE b.tenant_id = ${T} AND ${b(BAN.fecha)} <= ${C}
  AND ((${b(BAN.abono)} > 0 AND (${b(BAN.saldo)} <> 0 OR ${despues(ing)}))
    OR (${b(BAN.cargo)} > 0
      AND EXISTS (SELECT 1 FROM espejo.contegreso h WHERE h.tenant_id = ${T} AND ${col('contegreso', 'h', egr.llaveBanco)} = ${b(BAN.folio)} AND ${col('contegreso', 'h', '_concil_id_cliente')} IS NOT NULL)
      AND (${b(BAN.saldo)} <> 0 OR ${despues(egr)})));`;
}

/** Índices por las columnas de los cruces: la llave de cada tabla y las que apuntan a otra. */
function sqlIndices() {
  const apuntan = [
    ['contingreso_itm', '_id_relacionado_Venta'], ['contingreso_itm', '_id_ingreso'], ['contegreso_itm', '_id_egreso'],
    ['contingreso', '__id_bancoITM|v0.22.0.1'], ['contegreso', '__id_bancoITM_v0_22_1'],
  ];
  const llaves = Object.entries(mapa).map(([tabla, m]) => [tabla, m.columnas.find((c) => c.columna === /** @type {any} */ (m).llave)?.fm_nombre ?? '']);
  return [...llaves, ...apuntan]
    .map(([tabla, f]) => {
      const columna = col(tabla, 'x', f).slice(2);
      return `CREATE INDEX IF NOT EXISTS ${tabla}_${columna.replaceAll('"', '')}_idx ON espejo."${tabla}" (tenant_id, ${columna});`;
    })
    .join('\n');
}

function leerEspejo() {
  const r = spawnSync('docker', ['exec', '-i', opciones.contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt'], {
    // Sin JIT: compilar estas consultas (cientos de expresiones) tarda ~8 s; ejecutarlas, 0.2 s.
    input: `SET jit = off;\n${sqlFacturas()}\n${sqlBancos()}`,
    encoding: 'utf8',
    maxBuffer: 1 << 29,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`psql: ${r.stderr.slice(0, 800)}`);
  const [facturas, bancos] = r.stdout.trim().split('\n').map((linea) => JSON.parse(linea));
  return { facturas, bancos };
}

// ──────────────────────────── Comparación ───────────────────────────

/** @typedef {Record<string, unknown>} Fila */

/** Indexa las filas por lo que las identifica; un contador desempata las repetidas. */
function indexar(/** @type {Fila[]} */ filas) {
  /** @type {Map<string, Fila>} */
  const indice = new Map();
  for (const fila of filas) {
    const base = `venta ${fila.ventaId ?? '-'} · banco ${fila.bancoFolioTransaccion ?? '-'}${fila.abonoMontoSinIdentificar === null ? '' : ' · sin identificar'}`;
    let llave = base;
    for (let n = 2; indice.has(llave); n++) llave = `${base} #${n}`;
    indice.set(llave, fila);
  }
  return indice;
}

if (opciones['ver-sql']) {
  console.log(`${sqlIndices()}\n${sqlFacturas()}\n${sqlBancos()}`);
  process.exit(0);
}
{
  const r = spawnSync('docker', ['exec', '-i', opciones.contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-q'], { input: `${sqlIndices()}\nANALYZE;`, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`psql (índices): ${r.error ?? r.stderr.slice(0, 800)}`);
}
const t0 = performance.now();
// --solo-espejo: no toca FileMaker; sirve para probar el SQL y medir el espejo.
const api = opciones['solo-espejo'] ? { facturas: [], bancos: [] } : await leerDataApi();
const t1 = performance.now();
const espejo = leerEspejo();
const t2 = performance.now();

const filasApi = cleanData(api.facturas, api.bancos, corte);
const filasEspejo = cleanData(espejo.facturas, espejo.bancos, corte);
const suma = (/** @type {Fila[]} */ filas, /** @type {string} */ k) => Math.round(filas.reduce((s, f) => s + (Number(f[k]) || 0), 0) * 100) / 100;
const TOTALES = ['facturaSaldoPendiente', 'facturaNoCobrarGranTotal', 'abonoSaldoNoAplicado', 'cargoSaldoNoAplicado', 'abonoMontoSinIdentificar'];
console.table({
  'Data API': { segundos: +((t1 - t0) / 1000).toFixed(1), facturas: api.facturas.length, bancos: api.bancos.length, filas: filasApi.length, ...Object.fromEntries(TOTALES.map((k) => [k, suma(filasApi, k)])) },
  Espejo: { segundos: +((t2 - t1) / 1000).toFixed(1), facturas: espejo.facturas.length, bancos: espejo.bancos.length, filas: filasEspejo.length, ...Object.fromEntries(TOTALES.map((k) => [k, suma(filasEspejo, k)])) },
});

const a = indexar(filasApi);
const e = indexar(filasEspejo);
const soloApi = [...a.keys()].filter((k) => !e.has(k));
const soloEspejo = [...e.keys()].filter((k) => !a.has(k));
/** @type {Record<string, number>} */
const porCampo = {};
const ejemplos = [];
let distintas = 0;
for (const [llave, filaApi] of a) {
  const filaEspejo = e.get(llave);
  if (!filaEspejo) continue;
  const campos = Object.keys(filaApi).filter((k) => filaApi[k] !== filaEspejo[k]);
  if (!campos.length) continue;
  distintas++;
  for (const k of campos) {
    porCampo[k] = (porCampo[k] ?? 0) + 1;
    if (ejemplos.length < 15) ejemplos.push({ fila: llave, campo: k, dataApi: filaApi[k], espejo: filaEspejo[k] });
  }
}

console.log(`Filas solo en la Data API: ${soloApi.length}${soloApi.length ? ` → ${soloApi.slice(0, 10).join(' | ')}` : ''}`);
console.log(`Filas solo en el espejo:   ${soloEspejo.length}${soloEspejo.length ? ` → ${soloEspejo.slice(0, 10).join(' | ')}` : ''}`);
console.log(`Filas con algún campo distinto: ${distintas} de ${a.size - soloApi.length}`);
if (distintas) {
  console.table(porCampo);
  console.table(ejemplos);
}
const iguales = !soloApi.length && !soloEspejo.length && !distintas;
console.log(iguales ? 'PARIDAD: el reporte sale idéntico desde el espejo.' : 'SIN PARIDAD: revisar las diferencias de arriba.');
process.exitCode = iguales ? 0 : 1;
