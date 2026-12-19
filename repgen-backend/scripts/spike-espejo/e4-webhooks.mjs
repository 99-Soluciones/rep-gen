#!/usr/bin/env node
// @ts-check

/**
 * Spike del espejo, E4: ¿qué avisan los webhooks de OData y qué se les escapa?
 * Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md
 *
 * Cuatro órdenes:
 *   recibir  Levanta un servidor local que guarda cada aviso tal como llega en
 *            avisos.jsonl (hora de llegada, cabeceras y cuerpo) y lo resume en pantalla.
 *   alta     Da de alta un webhook por tabla del espejo (Webhook.Add) apuntando a --url.
 *   lista    Muestra los webhooks del archivo (Webhook.GetAll). Solo lee.
 *   baja     Borra los webhooks indicados con --id (Webhook.Delete).
 *
 * `alta` y `baja` ESCRIBEN en FileMaker (suscripciones, no registros) y por regla
 * del spike solo se permiten en DEVELOPER.
 *
 * El servidor FileMaker tiene que poder llegar a --url: hace falta una URL pública
 * (un túnel hacia el puerto de `recibir`). El script no levanta el túnel.
 *
 * Cada aviso debe traer la cabecera X-Espejo-Secreto con el valor de
 * ESPEJO_WEBHOOK_SECRETO; `recibir` anota si coincide (no rechaza: aquí se observa todo).
 *
 * Uso (desde repgen-backend):
 *   node scripts/spike-espejo/e4-webhooks.mjs recibir [--puerto 8787]
 *   node scripts/spike-espejo/e4-webhooks.mjs alta --url https://<túnel>/aviso [--tabla venta]...
 *   node scripts/spike-espejo/e4-webhooks.mjs lista
 *   node scripts/spike-espejo/e4-webhooks.mjs baja --id 3 --id 4
 *
 * Toma del entorno o del .env: FM_SERVER, FM_ODATA_USERNAME / FM_ODATA_PASSWORD
 * (o FM_USERNAME / FM_PASSWORD) y ESPEJO_WEBHOOK_SECRETO (cualquier texto largo al azar).
 */

import { appendFileSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { parseArgs } from 'node:util';

const ARCHIVO = new URL('./avisos.jsonl', import.meta.url);

const { values: opciones, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    puerto: { type: 'string', default: '8787' },
    url: { type: 'string' },
    tabla: { type: 'string', multiple: true },
    id: { type: 'string', multiple: true },
    'sin-select': { type: 'boolean' },
    datos: { type: 'boolean' },
  },
});
// Regla del spike: los webhooks solo se prueban en DEVELOPER. --datos apunta a su archivo de datos,
// donde viven las tablas (las ocurrencias ahí se llaman como la tabla base).
const BASE = opciones.datos ? 'Sistema - Data - DEVELOPER' : 'DEVELOPER';
const orden = positionals[0];

try {
  process.loadEnvFile(new URL('../../.env', import.meta.url));
} catch {
  // Sin .env: las variables pueden venir del entorno.
}
const { FM_SERVER, ESPEJO_WEBHOOK_SECRETO: secreto } = process.env;
const usuario = process.env.FM_ODATA_USERNAME ?? process.env.FM_USERNAME;
const clave = process.env.FM_ODATA_PASSWORD ?? process.env.FM_PASSWORD;

function salir(/** @type {string} */ mensaje) {
  console.error(mensaje);
  process.exit(1);
}

/** Llama a una acción Webhook.* del archivo y devuelve el cuerpo (JSON si lo es). */
async function odata(/** @type {string} */ accion, /** @type {'GET' | 'POST'} */ metodo, /** @type {unknown} */ cuerpo) {
  if (!FM_SERVER || !usuario || !clave) salir('Faltan FM_SERVER y FM_ODATA_USERNAME/FM_ODATA_PASSWORD (o FM_USERNAME/FM_PASSWORD).');
  const respuesta = await fetch(`${String(FM_SERVER).replace(/\/+$/, '')}/fmi/odata/v4/${encodeURIComponent(BASE)}/${accion}`, {
    method: metodo,
    headers: {
      Authorization: `Basic ${Buffer.from(`${usuario}:${clave}`).toString('base64')}`,
      Accept: 'application/json',
      ...(cuerpo ? { 'Content-Type': 'application/json' } : {}),
    },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    signal: AbortSignal.timeout(60_000),
  });
  const texto = await respuesta.text();
  if (!respuesta.ok) throw new Error(`${accion}: HTTP ${respuesta.status} ${texto.slice(0, 300)}`);
  try {
    return JSON.parse(texto);
  } catch {
    return texto;
  }
}

if (orden === 'recibir') {
  if (!secreto) salir('Falta ESPEJO_WEBHOOK_SECRETO.');
  createServer((peticion, respuesta) => {
    const trozos = [];
    peticion.on('data', (trozo) => trozos.push(trozo));
    peticion.on('end', () => {
      const texto = Buffer.concat(trozos).toString('utf8');
      let cuerpo;
      try {
        cuerpo = JSON.parse(texto);
      } catch {
        cuerpo = texto;
      }
      const { 'x-espejo-secreto': recibido, ...cabeceras } = peticion.headers;
      const aviso = { llego: new Date().toISOString(), metodo: peticion.method, ruta: peticion.url, autenticado: recibido === secreto, cabeceras, cuerpo };
      appendFileSync(ARCHIVO, `${JSON.stringify(aviso)}\n`);
      console.log(`${aviso.llego} ${aviso.metodo} ${aviso.ruta} ${aviso.autenticado ? '' : '[SIN SECRETO] '}${texto.length} bytes: ${texto.slice(0, 300)}`);
      respuesta.writeHead(200, { 'Content-Type': 'application/json' }).end('{}');
    });
  }).listen(Number(opciones.puerto), () => {
    console.log(`Recibiendo avisos en http://localhost:${opciones.puerto} → avisos.jsonl. Ctrl+C para detener.`);
    console.log('Para el caso "endpoint apagado": detén este proceso, haz cambios, y vuelve a levantarlo.');
  });
} else if (orden === 'alta') {
  if (!secreto) salir('Falta ESPEJO_WEBHOOK_SECRETO.');
  if (!opciones.url?.startsWith('https://')) salir('Falta --url https://… (la URL pública del túnel).');
  /** @type {Record<string, {ocurrencia: string, tabla_base: string, llave: string, columnas: {columna: string, fm_nombre: string}[]}>} */
  const mapa = JSON.parse(readFileSync(new URL('./campos.json', import.meta.url), 'utf8'));
  for (const tabla of opciones.tabla ?? Object.keys(mapa)) {
    const m = mapa[tabla] ?? salir(`Tabla desconocida: ${tabla}. Opciones: ${Object.keys(mapa).join(', ')}`);
    const llave = m.columnas.find((c) => c.columna === m.llave)?.fm_nombre;
    const nombre = opciones.datos ? m.tabla_base : m.ocurrencia;
    try {
      const alta = await odata('Webhook.Add', 'POST', {
        webhook: `${opciones.url}?tabla=${tabla}`,
        tableName: nombre,
        endpointHeaders: { 'Content-Type': 'application/json', 'X-Espejo-Secreto': secreto },
        // El aviso solo necesita decir qué registro cambió. ROWID va explícito: en tablas cuya llave OData
    // no es el ROWID (VENTA_ usa cfdi_UID, vacío sin timbrar) el @odata.id llega como VENTA_('').
    // --sin-select prueba si `select` limita qué cambios disparan.
        ...(opciones['sin-select'] ? {} : { select: `${llave},ROWID,ROWMODID` }),
        notifySchemaChanges: true,
        maxFailedAttempts: 0, // reintenta sin tope: es lo que se quiere medir con el endpoint apagado
      });
      console.log(`alta ${tabla} (${nombre}): ${JSON.stringify(alta)}`);
    } catch (error) {
      console.error(`alta ${tabla} (${nombre}) FALLÓ: ${error instanceof Error ? error.message : error}`);
    }
  }
} else if (orden === 'lista') {
  console.log(JSON.stringify(await odata('Webhook.GetAll', 'GET', undefined), null, 2).replaceAll(String(secreto ?? '\u0000'), '<secreto>'));
} else if (orden === 'baja') {
  if (!opciones.id?.length) salir('Indica los webhooks a borrar: --id N (ver `lista`).');
  for (const id of opciones.id ?? []) {
    if (!/^\d+$/.test(id)) salir(`--id debe ser un número: ${id}`);
    console.log(`baja ${id}: ${JSON.stringify(await odata(`Webhook.Delete(${id})`, 'POST', undefined))}`);
  }
} else {
  salir('Órdenes: recibir | alta --url https://… | lista | baja --id N');
}
