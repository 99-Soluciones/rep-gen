#!/usr/bin/env node
// @ts-check

/**
 * Spike del espejo, E1: ¿se leen completas por OData las tablas de Cuentas por cobrar?
 * Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md
 *
 * Por cada ocurrencia mide:
 *   - total:      registros según /$count.
 *   - campos:     cuántos campos llegan sin $select (incluye globales).
 *   - llaveOData: la llave que OData pone en @id del primer registro.
 *   - sinTop:     filas que llegan sin $top y si trae @odata.nextLink (página por defecto).
 *   - leidos:     filas al leer toda la tabla pidiendo solo ROWID y ROWMODID, en páginas.
 *   - nextLink:   si las páginas traen @odata.nextLink (si no, se avanza con $skip).
 *   - rowidRepetidos: debe ser 0; si no, la paginación con $skip no es estable.
 *   - ms / msPagina: tiempo de la lectura completa y de la página más lenta.
 *
 * Solo lee. Aun así carga el FileMaker Server compartido: córrelo fuera de horario.
 *
 * Uso (desde repgen-backend):
 *   node scripts/spike-espejo/e1-leer-odata.mjs --base DEVELOPER --confirmar
 *   node scripts/spike-espejo/e1-leer-odata.mjs --base DEVELOPER --pagina 500 --tabla "VENTA_|" --confirmar
 *
 * Toma FM_SERVER del entorno o del .env. La cuenta necesita el privilegio fmodata:
 * FM_ODATA_USERNAME / FM_ODATA_PASSWORD, o si no existen, FM_USERNAME / FM_PASSWORD.
 */

import { parseArgs } from 'node:util';

// Ocurrencia de tabla → tabla base, confirmado con el grafo de DEVELOPER.xml (export20261210).
const OCURRENCIAS = [
  'VENTA_|',
  'contINGRESO_|',
  'contIngreso.ITM|',
  'contBANCO_|',
  'contBanco.ITM',
  'contEGRESO_|',
  'contEgreso.ITM|',
  'CLIENTE_|',
  'cliente.classify1',
  'cliente.classify2',
  'cliente.classify3',
  'cliente.classify4',
  'USER_|',
];

const { values: opciones } = parseArgs({
  options: {
    base: { type: 'string' },
    pagina: { type: 'string', default: '1000' },
    tabla: { type: 'string', multiple: true },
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
  console.error('Uso: --base <archivo> [--pagina 1000] [--tabla <ocurrencia>]... --confirmar');
  console.error('Requiere FM_SERVER y FM_ODATA_USERNAME/FM_ODATA_PASSWORD (o FM_USERNAME/FM_PASSWORD).');
  process.exit(1);
}

const tablas = opciones.tabla ?? OCURRENCIAS;
console.log(`Servidor: ${new URL(FM_SERVER).host} · Base: ${opciones.base} · Página: ${pagina} · Tablas: ${tablas.length}`);
if (!opciones.confirmar) {
  console.error('Esto carga el servidor que comparten todos los clientes. Córrelo fuera de horario y agrega --confirmar.');
  process.exit(1);
}

const urlBase = `${FM_SERVER.replace(/\/+$/, '')}/fmi/odata/v4/${encodeURIComponent(opciones.base)}`;
const cabeceras = {
  // Buffer codifica en UTF-8: las contraseñas con caracteres especiales pasan bien.
  Authorization: `Basic ${Buffer.from(`${usuario}:${clave}`).toString('base64')}`,
  Accept: 'application/json',
};

/** @param {string} url */
async function pedir(url) {
  const inicio = performance.now();
  const respuesta = await fetch(url, { headers: cabeceras, signal: AbortSignal.timeout(110_000) });
  const texto = await respuesta.text();
  const ms = Math.round(performance.now() - inicio);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}: ${texto.slice(0, 200)}`);
  return { texto, ms };
}

/** @param {string} url */
async function pedirJson(url) {
  const { texto, ms } = await pedir(url);
  return { json: JSON.parse(texto), ms };
}

/** @param {string} ocurrencia */
async function medir(ocurrencia) {
  const url = `${urlBase}/${encodeURIComponent(ocurrencia)}`;
  const total = Number((await pedir(`${url}/$count`)).texto);

  const { json: uno } = await pedirJson(`${url}?$top=1`);
  const primero = uno.value[0] ?? {};
  const campos = Object.keys(primero).filter((campo) => !campo.startsWith('@')).length;
  const llaveOData = /\(([^)]*)\)$/.exec(primero['@id'] ?? '')?.[1] ?? '';

  const soloIds = '$select=ROWID,ROWMODID';
  const { json: sinTop } = await pedirJson(`${url}?${soloIds}`);

  const rowids = new Set();
  let leidos = 0;
  let ms = 0;
  let msPagina = 0;
  let nextLink = false;
  let siguiente = `${url}?${soloIds}&$top=${pagina}`;
  while (siguiente) {
    const { json, ms: tardo } = await pedirJson(siguiente);
    ms += tardo;
    msPagina = Math.max(msPagina, tardo);
    leidos += json.value.length;
    for (const fila of json.value) rowids.add(fila.ROWID);
    if (json['@odata.nextLink']) {
      nextLink = true;
      siguiente = json['@odata.nextLink'];
    } else {
      siguiente = json.value.length === pagina ? `${url}?${soloIds}&$top=${pagina}&$skip=${leidos}` : '';
    }
  }

  return {
    ocurrencia,
    total,
    campos,
    llaveOData,
    sinTop: `${sinTop.value.length}${sinTop['@odata.nextLink'] ? ' +nextLink' : ''}`,
    leidos,
    nextLink,
    rowidRepetidos: leidos - rowids.size,
    ms,
    msPagina,
  };
}

const resultados = [];
for (const ocurrencia of tablas) {
  try {
    resultados.push(await medir(ocurrencia));
  } catch (error) {
    resultados.push({ ocurrencia, error: error instanceof Error ? error.message : String(error) });
  }
}
console.table(resultados);
const fallas = resultados.filter((r) => 'error' in r || r.leidos !== r.total || r.rowidRepetidos > 0);
console.log(fallas.length ? `Revisar: ${fallas.map((r) => r.ocurrencia).join(', ')}` : 'Todas las tablas se leyeron completas.');
