#!/usr/bin/env node
// @ts-check

/**
 * Spike del espejo, E2: carga inicial de un archivo de FileMaker en PostgreSQL.
 * Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md
 *
 * Por cada tabla de campos.json (lo genera e2-generar-esquema.py):
 *   1. Prueba: pide un registro con todos los campos del espejo. Si un campo no
 *      existe en ese archivo, falla aquí, antes de borrar nada.
 *   2. Borra las filas de ese tenant y carga la tabla completa, paginada.
 * Al final imprime el reporte de calidad: llaves vacías, llaves duplicadas y
 * renglones sin su encabezado.
 *
 * No necesita dependencias: escribe en PostgreSQL con `psql` dentro del
 * contenedor de Docker (--contenedor, por defecto espejo-spike), que ya debe
 * tener aplicado esquema.sql.
 *
 * De FileMaker solo lee. Aun así carga el servidor compartido: córrelo fuera de horario.
 *
 * Uso (desde repgen-backend):
 *   node scripts/spike-espejo/e2-cargar.mjs --base DEVELOPER --solo-probar
 *   node scripts/spike-espejo/e2-cargar.mjs --base DEVELOPER --confirmar
 *   node scripts/spike-espejo/e2-cargar.mjs --base DEVELOPER --tabla venta --pagina 500 --confirmar
 *
 * E5, red de seguridad sin webhooks: con --diferencial no borra la tabla; trae solo
 * ROWID + ROWMODID, los compara con el espejo, vuelve a pedir los registros nuevos o
 * cambiados y borra los que ya no existen en FileMaker.
 *   node scripts/spike-espejo/e2-cargar.mjs --base DEVELOPER --diferencial --confirmar
 *
 * Archivos con otros nombres de campo (Primus conserva los `|` y `.` que en DEVELOPER ya
 * son `_`): con --datos lee del archivo de datos y toma de su $metadata el nombre actual
 * de cada campo, buscándolo por id de campo. El espejo no cambia: mismas columnas.
 *   node scripts/spike-espejo/e2-cargar.mjs --base Primus --datos "Sistema - Data - Primus" --solo-probar
 *
 * --mapa <campos.json>: otro mapeo, por ejemplo el de todas las tablas (scripts/migracion).
 *
 * Toma FM_SERVER del entorno o del .env. La cuenta necesita el privilegio fmodata:
 * FM_ODATA_USERNAME / FM_ODATA_PASSWORD, o si no existen, FM_USERNAME / FM_PASSWORD.
 */

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

// Espacio de nombres fijo del espejo: no cambiarlo, de él salen todos los id.
const ESPACIO = 'a3f1c2d4-5b6e-4f70-8a91-b2c3d4e5f607';

// renglón.columna -> encabezado.llave, para contar renglones huérfanos.
const RELACIONES = [
  ['contingreso_itm', 'id_ingreso', 'contingreso'],
  ['contegreso_itm', 'id_egreso', 'contegreso'],
  ['contbanco_itm', 'id_banco', 'contbanco'],
  ['venta', 'id_cliente', 'cliente'],
];

/** UUID v5 (RFC 4122): sha1 del espacio de nombres + el nombre. */
function uuidV5(/** @type {string} */ nombre, espacio = ESPACIO) {
  const b = createHash('sha1').update(Buffer.from(espacio.replaceAll('-', ''), 'hex')).update(nombre).digest().subarray(0, 16);
  b[6] = (b[6] & 0x0f) | 0x50;
  b[8] = (b[8] & 0x3f) | 0x80;
  return b.toString('hex').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}
assert.equal(uuidV5('python.org', '6ba7b810-9dad-11d1-80b4-00c04fd430c8'), '886313e1-3b8a-5372-9b90-0c9aee199e5d');

const { values: opciones } = parseArgs({
  options: {
    base: { type: 'string' },
    tenant: { type: 'string' },
    pagina: { type: 'string', default: '1000' },
    tabla: { type: 'string', multiple: true },
    contenedor: { type: 'string', default: 'espejo-spike' },
    'solo-probar': { type: 'boolean', default: false },
    diferencial: { type: 'boolean', default: false },
    datos: { type: 'string' },
    mapa: { type: 'string' },
    confirmar: { type: 'boolean', default: false },
  },
});

try {
  process.loadEnvFile(new URL('../../.env', import.meta.url));
} catch {
  // Sin .env: las variables pueden venir del entorno.
}
const { FM_SERVER } = process.env;
const usuario = process.env.FM_ODATA_USERNAME ?? process.env.FM_USERNAME;
const clave = process.env.FM_ODATA_PASSWORD ?? process.env.FM_PASSWORD;
const pagina = Number(opciones.pagina);

if (!opciones.base || !FM_SERVER || !usuario || !clave || !(pagina > 0)) {
  console.error('Uso: --base <archivo> [--tenant <id>] [--pagina 1000] [--tabla <tabla>]... [--contenedor espejo-spike] [--datos <archivo de datos>] [--mapa <campos.json>] [--diferencial] --solo-probar | --confirmar');
  console.error('Requiere FM_SERVER y FM_ODATA_USERNAME/FM_ODATA_PASSWORD (o FM_USERNAME/FM_PASSWORD).');
  process.exit(1);
}

const tenant = opciones.tenant ?? opciones.base.toLowerCase();
/** @type {Record<string, {tabla_base: string, ocurrencia: string, llave: string, columnas: {columna: string, fm_id: number, fm_nombre: string}[]}>} */
const mapa = JSON.parse(readFileSync(opciones.mapa ?? new URL('./campos.json', import.meta.url), 'utf8'));
const tablas = opciones.tabla ?? Object.keys(mapa);
for (const tabla of tablas) assert(mapa[tabla], `Tabla desconocida: ${tabla}. Opciones: ${Object.keys(mapa).join(', ')}`);

console.log(`Servidor: ${new URL(FM_SERVER).host} · Base: ${opciones.base} · Tenant: ${tenant} · Página: ${pagina} · Tablas: ${tablas.length}`);
if (!opciones['solo-probar'] && !opciones.confirmar) {
  console.error('Esto carga el servidor que comparten todos los clientes y reemplaza las filas del tenant en el espejo.');
  console.error('Córrelo fuera de horario y agrega --confirmar (o --solo-probar para no cargar nada).');
  process.exit(1);
}

const urlBase = `${FM_SERVER.replace(/\/+$/, '')}/fmi/odata/v4/${encodeURIComponent(opciones.datos ?? opciones.base)}`;
const cabeceras = {
  Authorization: `Basic ${Buffer.from(`${usuario}:${clave}`).toString('base64')}`,
  Accept: 'application/json',
};

/** Segmento de URL de una tabla: el FMTID va tal cual, el nombre va codificado. */
const ruta = (/** @type {string} */ ocurrencia) => (ocurrencia.startsWith('FMTID:') ? ocurrencia : encodeURIComponent(ocurrencia));

/**
 * id de campo -> nombre, por tabla, según el $metadata de OData. El id va en la anotación
 * FieldID como FMFID:<id de campo * 2^32 + id de la ocurrencia>.
 * @param {string} xml
 * @returns {Map<string, Map<number, string>>}  llave: nombre del EntityType; el id 0 guarda el FMTID de la tabla
 */
function nombresPorId(xml) {
  const texto = (/** @type {string} */ t) => t.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&amp;', '&');
  const tipos = new Map();
  for (const [, tipo, cuerpo] of xml.matchAll(/<EntityType Name="([^"]*)">(.*?)<\/EntityType>/gs)) {
    const campos = new Map();
    for (const [, nombre, fmfid] of cuerpo.matchAll(/<Property Name="([^"]*)"[^>]*>\s*<Annotation Term="com\.filemaker\.odata\.FieldID" String="FMFID:(\d+)"/g)) {
      campos.set(Number(BigInt(fmfid) >> 32n), texto(nombre));
    }
    // FMTID de la ocurrencia: sirve para pedir tablas cuyo nombre OData no acepta en la URL.
    campos.set(0, cuerpo.match(/odata\.TableID" String="(FMTID:\d+)"/)?.[1] ?? '');
    tipos.set(texto(tipo), campos);
  }
  return tipos;
}
assert.deepEqual(
  [...(nombresPorId('<EntityType Name="T_"><Annotation Term="com.filemaker.odata.TableID" String="FMTID:1"/><Property Name="a|b" Type="Edm.String"><Annotation Term="com.filemaker.odata.FieldID" String="FMFID:8590999720" /></Property><Property Name="x&amp;y" Type="Edm.Decimal"><Annotation Term="com.filemaker.odata.FieldID" String="FMFID:4296032424" /></Property></EntityType>').get('T_') ?? [])],
  [[2, 'a|b'], [1, 'x&y'], [0, 'FMTID:1']],
);

if (opciones.datos) {
  const respuesta = await fetch(`${urlBase}/$metadata`, { headers: { ...cabeceras, Accept: 'application/xml' }, signal: AbortSignal.timeout(110_000) });
  if (!respuesta.ok) throw new Error(`$metadata de ${opciones.datos}: HTTP ${respuesta.status} ${(await respuesta.text()).slice(0, 300)}`);
  const tipos = nombresPorId(await respuesta.text());
  let renombrados = 0;
  const faltan = [];
  for (const tabla of tablas) {
    const m = mapa[tabla];
    // En el archivo de datos la ocurrencia se llama como la tabla base, y su EntityType igual más `_`.
    const campos = tipos.get(`${m.tabla_base}_`);
    if (!campos) {
      faltan.push(`${m.tabla_base}: no está en el $metadata`);
      continue;
    }
    // Por id de tabla y no por nombre: OData rechaza nombres como `cliente.SELECT` o `x|v0.19.0`.
    m.ocurrencia = campos.get(0) || m.tabla_base;
    for (const c of m.columnas) {
      const actual = campos.get(c.fm_id);
      if (actual === undefined) faltan.push(`${m.tabla_base} · campo ${c.fm_id} (${c.fm_nombre})`);
      else if (actual !== c.fm_nombre) {
        renombrados += 1;
        c.fm_nombre = actual;
      }
    }
  }
  console.log(`Nombres tomados del $metadata de ${opciones.datos}: ${renombrados} campos se llaman distinto que en campos.json.`);
  assert(!faltan.length, `No existen en ${opciones.datos}:\n  ${faltan.join('\n  ')}`);
}

/**
 * URLs para leer una tabla. IIS rechaza con 404 las consultas de más de ~2,000
 * caracteres, así que los campos se reparten en varias peticiones (todas con
 * ROWID) que luego se unen por ROWID.
 * @param {string} tabla
 */
function urlsDe(tabla) {
  const { ocurrencia, columnas } = mapa[tabla];
  const grupos = [''];
  for (const c of columnas) {
    // Nombre entre comillas y codificado (varios llevan `.` o `|`); la coma va
    // sin codificar: con %2C el servidor toma toda la lista como un solo campo.
    const campo = `,${encodeURIComponent(`"${c.fm_nombre}"`)}`;
    if (grupos[grupos.length - 1].length + campo.length > 1500) grupos.push('');
    grupos[grupos.length - 1] += campo;
  }
  return grupos.map((grupo) => `${urlBase}/${ruta(ocurrencia)}?$select=ROWID,ROWMODID${grupo}`);
}

/**
 * Lee una página de la tabla uniendo las peticiones por ROWID.
 * @param {string} tabla
 * @param {string} rango  por ejemplo `&$top=1000&$skip=0`
 * @returns {Promise<Record<string, unknown>[]>}
 */
async function leer(tabla, rango) {
  const [primera, ...resto] = urlsDe(tabla);
  const filas = await pedir(primera + rango);
  const porRowid = new Map(filas.map((/** @type {{ROWID: number}} */ f) => [f.ROWID, f]));
  for (const url of resto) {
    const parte = await pedir(url + rango);
    // Si un registro cambia de página entre peticiones, mejor fallar que mezclar filas.
    assert(parte.length === filas.length && parte.every((/** @type {{ROWID: number}} */ f) => porRowid.has(f.ROWID)), `${tabla}: las partes de la página no coinciden`);
    for (const f of parte) Object.assign(porRowid.get(f.ROWID), f);
  }
  return filas;
}

/** @param {string} url */
async function pedir(url) {
  // El servidor a veces corta la conexión (ECONNRESET) a media carga: son lecturas, se reintenta.
  let respuesta, texto;
  for (let intento = 1; ; intento++) {
    try {
      respuesta = await fetch(url, { headers: cabeceras, signal: AbortSignal.timeout(110_000) });
      texto = await respuesta.text();
      break;
    } catch (error) {
      if (intento === 4) throw error;
      console.warn(`  red: ${error?.cause?.code ?? error?.name}; reintento ${intento} de 3`);
      await new Promise((r) => setTimeout(r, 2000 * intento));
    }
  }
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status} (URL de ${url.length} caracteres): ${texto.slice(0, 300)}`);
  return JSON.parse(texto).value;
}

/** Corre SQL con psql dentro del contenedor y devuelve su salida. */
function sql(/** @type {string} */ texto) {
  const r = spawnSync('docker', ['exec', '-i', opciones.contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-q'], {
    input: texto,
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`psql: ${r.stderr.slice(0, 500)}`);
  return r.stdout;
}

// 1. Prueba: todos los campos existen y la URL pasa.
// Prueba todas las tablas antes de fallar: con 167 conviene ver la lista completa de una vez.
const fallas = [];
for (const tabla of tablas) {
  try {
    const [fila] = await leer(tabla, '&$top=1');
    const faltan = fila ? mapa[tabla].columnas.filter((c) => !(c.fm_nombre in fila)).map((c) => c.fm_nombre) : [];
    assert(!faltan.length, `la respuesta no trae ${faltan.join(', ')}`);
    console.log(`prueba ${tabla}: ok (${mapa[tabla].columnas.length} campos en ${urlsDe(tabla).length} peticiones${fila ? '' : ', tabla vacía'})`);
  } catch (error) {
    fallas.push(`${tabla} (${mapa[tabla].ocurrencia}): ${error instanceof Error ? error.message : error}`);
    console.log(`prueba ${tabla}: FALLA`);
  }
}
if (fallas.length) {
  console.error(`\n${fallas.length} tabla(s) no pasaron la prueba; no se carga nada:\n  ${fallas.join('\n  ')}`);
  process.exit(1);
}
if (opciones['solo-probar']) process.exit(0);

const literal = (/** @type {string} */ s) => `'${s.replaceAll("'", "''")}'`;

/**
 * INSERT de un lote de filas de FileMaker en su tabla del espejo.
 * @param {string} tabla
 * @param {Record<string, unknown>[]} lote
 */
function sqlInsertar(tabla, lote) {
  const { llave, columnas } = mapa[tabla];
  const fmLlave = columnas.find((c) => c.columna === llave)?.fm_nombre ?? '';
  const sincronizado_en = new Date().toISOString();
  const registros = lote.map((fila) => {
    const valorLlave = fila[fmLlave];
    /** @type {Record<string, unknown>} */
    const registro = {
      id: valorLlave == null || valorLlave === '' ? null : uuidV5(`${tenant}/${tabla}/${valorLlave}`),
      tenant_id: tenant,
      fm_rowid: fila.ROWID,
      fm_rowmodid: fila.ROWMODID,
      sincronizado_en,
    };
    for (const c of columnas) registro[c.columna] = fila[c.fm_nombre] === '' ? null : fila[c.fm_nombre];
    return registro;
  });
  // jsonb_populate_recordset reparte cada llave del JSON en la columna del mismo nombre.
  const marca = `$carga_${randomBytes(6).toString('hex')}$`;
  return `INSERT INTO espejo."${tabla}" SELECT * FROM jsonb_populate_recordset(null::espejo."${tabla}", ${marca}${JSON.stringify(registros)}${marca}::jsonb);`;
}

/**
 * Qué hay que corregir en el espejo: ROWID nuevos o con otro ROWMODID, y ROWID que ya no existen.
 * @param {Map<number, number>} enFm      ROWID -> ROWMODID en FileMaker
 * @param {Map<number, number>} enEspejo  ROWID -> ROWMODID en el espejo
 */
function comparar(enFm, enEspejo) {
  return {
    cambiados: [...enFm].filter(([rowid, mod]) => enEspejo.get(rowid) !== mod).map(([rowid]) => rowid),
    borrados: [...enEspejo.keys()].filter((rowid) => !enFm.has(rowid)),
  };
}
assert.deepEqual(
  comparar(new Map([[1, 0], [2, 5], [4, 0]]), new Map([[1, 0], [2, 4], [3, 9]])),
  { cambiados: [2, 4], borrados: [3] },
);

// 2a. Diferencial (E5): compara ROWID/ROWMODID con el espejo y solo vuelve a pedir lo que cambió.
if (opciones.diferencial) {
  const resumen = [];
  for (const tabla of tablas) {
    const tb = `espejo."${tabla}"`;
    const inicio = performance.now();
    /** @type {Map<number, number>} */
    const enFm = new Map();
    for (let leidas = 0; ; ) {
      const lote = await pedir(`${urlBase}/${ruta(mapa[tabla].ocurrencia)}?$select=ROWID,ROWMODID&$top=10000&$skip=${leidas}`);
      for (const f of lote) enFm.set(Number(f.ROWID), Number(f.ROWMODID));
      leidas += lote.length;
      if (lote.length < 10000) break;
    }
    // COPY saca tabuladores sin adornos; un ROWMODID nulo llega como \N -> NaN -> cuenta como cambiado.
    const enEspejo = new Map(
      sql(`COPY (SELECT fm_rowid, fm_rowmodid FROM ${tb} WHERE tenant_id = ${literal(tenant)}) TO STDOUT;`)
        .split('\n').filter(Boolean).map((l) => /** @type {[number, number]} */ (l.split('\t').map(Number))),
    );
    const { cambiados, borrados } = comparar(enFm, enEspejo);
    const msComparar = Math.round(performance.now() - inicio);

    if (borrados.length) sql(`DELETE FROM ${tb} WHERE tenant_id = ${literal(tenant)} AND fm_rowid = ANY('{${borrados.join(',')}}');`);
    // ponytail: 30 ROWID por petición para no pasar el límite de URL de IIS; si cambia media tabla,
    // sale más barato recargarla completa (sin --diferencial).
    for (let i = 0; i < cambiados.length; i += 30) {
      const ids = cambiados.slice(i, i + 30).join(',');
      const lote = await leer(tabla, `&$filter=${encodeURIComponent(`ROWID in (${ids})`).replaceAll('%2C', ',')}`);
      // Borrar e insertar en una transacción: si el INSERT falla, psql corta y no se pierde la fila vieja.
      sql(`BEGIN; DELETE FROM ${tb} WHERE tenant_id = ${literal(tenant)} AND fm_rowid = ANY('{${ids}}'); ${lote.length ? sqlInsertar(tabla, lote) : ''} COMMIT;`);
    }
    resumen.push({ tabla, enFileMaker: enFm.size, enEspejo: enEspejo.size, cambiados: cambiados.length, borrados: borrados.length, msComparar, msTotal: Math.round(performance.now() - inicio) });
    console.log(`diferencial ${tabla}: ${cambiados.length} cambiados, ${borrados.length} borrados`);
  }
  console.table(resumen);
  console.log(`Total: ${Math.round(resumen.reduce((a, r) => a + r.msTotal, 0) / 1000)} s (comparar: ${Math.round(resumen.reduce((a, r) => a + r.msComparar, 0) / 1000)} s)`);
  process.exit(0);
}

// 2. Carga.
const resumen = [];
for (const tabla of tablas) {
  const inicio = performance.now();
  let filas = 0;
  let msFileMaker = 0;
  sql(`DELETE FROM espejo."${tabla}" WHERE tenant_id = ${literal(tenant)};`);
  for (;;) {
    const t0 = performance.now();
    const lote = await leer(tabla, `&$top=${pagina}&$skip=${filas}`);
    msFileMaker += performance.now() - t0;
    if (!lote.length) break;
    sql(sqlInsertar(tabla, lote));
    filas += lote.length;
    if (lote.length < pagina) break;
  }
  const ms = Math.round(performance.now() - inicio);
  resumen.push({ tabla, filas, ms, msFileMaker: Math.round(msFileMaker) });
  console.log(`carga ${tabla}: ${filas} filas en ${ms} ms`);
}
console.table(resumen);

// 3. Reporte de calidad.
const t = literal(tenant);
const calidad = tablas.map((tabla) => {
  const tb = `espejo."${tabla}"`;
  const k = mapa[tabla].llave ? `"${mapa[tabla].llave}"` : 'NULL::text'; // sin llave conocida: no se evalúa
  return `SELECT ${literal(tabla)} AS tabla, count(*) AS filas, count(*) FILTER (WHERE ${k} IS NULL) AS llave_vacia,
    (SELECT count(*) FROM (SELECT 1 FROM ${tb} WHERE tenant_id = ${t} AND ${k} IS NOT NULL GROUP BY ${k} HAVING count(*) > 1) d) AS llaves_duplicadas
  FROM ${tb} WHERE tenant_id = ${t}`;
});
const huerfanos = RELACIONES.filter(([hijo, , padre]) => tablas.includes(hijo) && tablas.includes(padre)).map(
  ([hijo, columna, padre]) => `SELECT ${literal(`${hijo}.${columna} -> ${padre}`)} AS relacion,
    count(*) FILTER (WHERE h."${columna}" IS NULL) AS sin_valor,
    count(*) FILTER (WHERE h."${columna}" IS NOT NULL AND p.fm_rowid IS NULL) AS huerfanos
  FROM espejo."${hijo}" h LEFT JOIN espejo."${padre}" p ON p.tenant_id = h.tenant_id AND p."${mapa[padre].llave}" = h."${columna}"
  WHERE h.tenant_id = ${t}`,
);
console.log(sql(`${calidad.join('\nUNION ALL\n')};\n${huerfanos.length ? `${huerfanos.join('\nUNION ALL\n')};` : ''}`));
