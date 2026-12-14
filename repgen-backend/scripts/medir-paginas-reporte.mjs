#!/usr/bin/env node
// @ts-check

/**
 * ¿Cuánto cuesta cada página del reporte de ventas por concepto en FileMaker?
 *
 * Mide el mismo find que hace el backend, con distintos tamaños de página, para
 * decidir cómo paginar desde el frontend (el proxy de Vercel corta a los 120 s):
 *   1. limit=1 contra limit=1000 en el mes: costo fijo de la búsqueda contra
 *      costo por registro.
 *   2. limit=500 y una segunda página: qué tamaño conviene y si las páginas
 *      de más adelante cuestan más.
 *   3. El rango amplio (--amplio-desde/--amplio-hasta) con limit=1 y limit=1000:
 *      si buscar en todo el año es barato, se pagina el rango completo.
 *
 * Con --paralelo mide otra cosa: si pedir dos páginas a la vez (dos sesiones)
 * acorta el total. Lee cuatro páginas seguidas de --pagina registros: dos en
 * serie y las dos siguientes en paralelo. FileMaker guarda en caché lo que ya
 * leyó (la segunda lectura sale ~8 veces más rápida), así que usa un rango que
 * no se haya consultado hace poco; si no, el resultado no dice nada.
 *
 * Con --carga mide cómo afecta el paralelo a los demás: lee 1, 2 y 4 páginas a
 * la vez (7 páginas distintas de --pagina registros) y, mientras tanto, una
 * sonda en otra sesión pide 10 registros cada segundo, como otro usuario con un
 * reporte chico. Compara la sonda sin carga contra la sonda en cada nivel. El
 * CPU del servidor no se ve desde aquí: míralo en la Admin Console mientras corre.
 *
 * Solo lee: no crea, edita ni borra registros. Aun así, carga el FileMaker Server
 * que comparten todos los clientes, así que córrelo fuera de horario.
 *
 * Uso (desde repgen-backend):
 *   node scripts/medir-paginas-reporte.mjs --tenant <base> --desde 2026-02-01 --hasta 2026-02-28 \
 *     --amplio-desde 2026-01-01 --amplio-hasta 2026-12-31 --confirmar
 *   node scripts/medir-paginas-reporte.mjs --tenant <base> --desde 2025-01-01 --hasta 2025-12-31 \
 *     --paralelo [--pagina 500] --confirmar
 *   node scripts/medir-paginas-reporte.mjs --tenant <base> --desde 2024-01-01 --hasta 2024-12-31 \
 *     --carga --pagina 250 --confirmar
 *   Mide ventas por concepto; con --reporte ventas mide el de facturas.
 *
 * Toma FM_SERVER, FM_USERNAME y FM_PASSWORD del entorno o del .env.
 */

import { parseArgs } from 'node:util';

// Mismos layouts y campos de fecha que GetSalesReportUseCase y GetSalesitemReportUseCase.
const REPORTES = {
  ventas: {
    layout: 'apiExport_Venta',
    camposFecha: [
      'cfdi_FacturaFechaTimbrar',
      'cfdi_CANCEL_fecha_v0_23_1r',
      'venta_|DEVO_|_x_ventaID::cfdi_fechaTimbre_v0_24_1',
    ],
  },
  conceptos: {
    layout: 'apiExport_VentaITM',
    camposFecha: [
      'venta.itm|VENTA_|_x_ventaID::cfdi_FacturaFechaTimbrar',
      'venta.itm|VENTA_|_x_ventaID::cfdi_CANCEL_fecha_v0_23_1r',
      'venta.itm|devo.venta_|_x_ventaID::cfdi_fechaTimbre_v0_24_1',
    ],
  },
};

const TIMEOUT_MS = 300_000; // sin el proxy de por medio: interesa el tiempo real, aunque pase de 120 s
const PAGINA = 1000;

/** @param {number} ms */
const formatear = (ms) =>
  ms >= 1_000 ? `${(ms / 1_000).toFixed(1)} s` : `${Math.round(ms)} ms`;

/** @param {string} iso */
const aFileMaker = (iso) => {
  const [anio, mes, dia] = iso.split('-');
  return `${mes}/${dia}/${anio}`;
};

/**
 * @param {string} urlBase
 * @param {string} credenciales
 */
async function abrirSesion(urlBase, credenciales) {
  const respuesta = await fetch(`${urlBase}/sessions`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credenciales}`,
      'Content-Type': 'application/json',
    },
    body: '{}',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!respuesta.ok) {
    throw new Error(`No se pudo abrir la sesión: HTTP ${respuesta.status}`);
  }
  return (await respuesta.json()).response.token;
}

/**
 * Una sesión sin cerrar vence sola a los 15 minutos: por eso un fallo aquí solo se avisa.
 * @param {string} urlBase
 * @param {string} token
 */
async function cerrarSesion(urlBase, token) {
  await fetch(`${urlBase}/sessions/${encodeURIComponent(token)}`, {
    method: 'DELETE',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  }).catch((error) => console.warn(`No se pudo cerrar una sesión: ${error.message}`));
}

/**
 * Un find como el del backend. Un fallo no detiene la prueba: se anota y sigue.
 * @param {{ urlBase: string, layout: string, camposFecha: string[] }} destino
 * @param {string} token
 * @param {{ desde: string, hasta: string }} rango
 * @param {number} offset
 * @param {number} limit
 */
async function medir(destino, token, rango, offset, limit) {
  const fechas = `${aFileMaker(rango.desde)}...${aFileMaker(rango.hasta)}`;
  const inicio = performance.now();
  try {
    const respuesta = await fetch(
      `${destino.urlBase}/layouts/${encodeURIComponent(destino.layout)}/_find`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: destino.camposFecha.map((campo) => ({ [campo]: fechas })),
          offset,
          limit,
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    const texto = await respuesta.text();
    const ms = performance.now() - inicio;
    const cuerpo = JSON.parse(texto);
    const codigo = cuerpo.messages?.[0]?.code;
    // 401 de FileMaker: ningún registro cumple (p. ej. un offset más allá del total).
    if (!respuesta.ok && codigo !== '401') {
      return { ms, error: `HTTP ${respuesta.status}, código FileMaker ${codigo ?? 'sin código'}` };
    }
    return {
      ms,
      registros: cuerpo.response?.data?.length ?? 0,
      total: cuerpo.response?.dataInfo?.foundCount ?? 0,
      mb: Buffer.byteLength(texto) / 1_048_576,
    };
  } catch (error) {
    return { ms: performance.now() - inicio, error: /** @type {Error} */ (error).message };
  }
}

/**
 * @param {string} etiqueta
 * @param {Awaited<ReturnType<typeof medir>>} r
 */
function imprimir(etiqueta, r) {
  const detalle = r.error
    ? `FALLÓ: ${r.error}`
    : `${r.registros} registros de ${r.total} · ${r.mb.toFixed(1)} MB`;
  console.log(`${etiqueta.padEnd(46)} ${formatear(r.ms).padStart(8)}   ${detalle}`);
}

async function principal() {
  const { values: opciones } = parseArgs({
    options: {
      tenant: { type: 'string' },
      desde: { type: 'string' },
      hasta: { type: 'string' },
      'amplio-desde': { type: 'string' },
      'amplio-hasta': { type: 'string' },
      reporte: { type: 'string', default: 'conceptos' },
      paralelo: { type: 'boolean', default: false },
      carga: { type: 'boolean', default: false },
      pagina: { type: 'string', default: '500' },
      confirmar: { type: 'boolean', default: false },
    },
  });
  const pagina = Number(opciones.pagina);

  const fechaIso = /^\d{4}-\d{2}-\d{2}$/;
  const reporte = Object.hasOwn(REPORTES, opciones.reporte)
    ? REPORTES[/** @type {keyof typeof REPORTES} */ (opciones.reporte)]
    : undefined;
  const amplio =
    opciones['amplio-desde'] || opciones['amplio-hasta']
      ? { desde: opciones['amplio-desde'] ?? '', hasta: opciones['amplio-hasta'] ?? '' }
      : undefined;
  if (
    !reporte ||
    !/^[\p{L}\p{N} _-]{1,100}$/u.test(opciones.tenant ?? '') ||
    !fechaIso.test(opciones.desde ?? '') ||
    !fechaIso.test(opciones.hasta ?? '') ||
    !Number.isInteger(pagina) ||
    pagina < 1 ||
    (amplio && (!fechaIso.test(amplio.desde) || !fechaIso.test(amplio.hasta)))
  ) {
    console.error(
      'Uso: node scripts/medir-paginas-reporte.mjs --tenant <base> --desde AAAA-MM-DD --hasta AAAA-MM-DD ' +
        '[--amplio-desde AAAA-MM-DD --amplio-hasta AAAA-MM-DD] [--paralelo|--carga [--pagina 500]] ' +
        '[--reporte conceptos|ventas] --confirmar',
    );
    process.exitCode = 1;
    return;
  }
  const mes = { desde: /** @type {string} */ (opciones.desde), hasta: /** @type {string} */ (opciones.hasta) };

  try {
    process.loadEnvFile(new URL('../.env', import.meta.url));
  } catch {
    // Sin .env: las variables pueden venir del entorno.
  }
  const { FM_SERVER, FM_USERNAME, FM_PASSWORD } = process.env;
  if (!FM_SERVER || !FM_USERNAME || !FM_PASSWORD) {
    console.error('Faltan FM_SERVER, FM_USERNAME o FM_PASSWORD.');
    process.exitCode = 1;
    return;
  }

  console.log(
    `Servidor: ${new URL(FM_SERVER).host} · Base: ${opciones.tenant} · Layout: ${reporte.layout} · ` +
      `mes ${mes.desde} a ${mes.hasta}` +
      (amplio ? ` · amplio ${amplio.desde} a ${amplio.hasta}` : ''),
  );
  if (!opciones.confirmar) {
    console.error(
      'Esto carga el servidor que comparten todos los clientes. Córrelo fuera de horario y agrega --confirmar.',
    );
    process.exitCode = 1;
    return;
  }

  const urlBase = `${FM_SERVER.replace(/\/+$/, '')}/fmi/data/vLatest/databases/${encodeURIComponent(/** @type {string} */ (opciones.tenant))}`;
  const destino = { urlBase, ...reporte };
  const credenciales = Buffer.from(`${FM_USERNAME}:${FM_PASSWORD}`).toString('base64');

  const tokenA = await abrirSesion(urlBase, credenciales);
  const tokenB = await abrirSesion(urlBase, credenciales).catch(async (error) => {
    await cerrarSesion(urlBase, tokenA);
    throw error;
  });

  try {
    if (opciones.carga) {
      const NIVELES = [1, 2, 4];
      const SONDA = 10; // registros que lee la sonda: lo que vería otro usuario con un reporte chico
      const paginas = NIVELES.reduce((suma, n) => suma + n, 0);
      const { total = 0 } = await medir(destino, tokenA, mes, 1, 1);
      if (total < pagina * paginas + SONDA) {
        console.error(
          `El rango tiene ${total} registros y hacen falta ${pagina * paginas + SONDA} ` +
            `(${paginas} páginas de ${pagina}). Amplía el rango o baja --pagina.`,
        );
        process.exitCode = 1;
        return;
      }
      // tokenA es la sonda; la carga usa sesiones propias (tokenB y dos más).
      const extras = await Promise.all([
        abrirSesion(urlBase, credenciales),
        abrirSesion(urlBase, credenciales),
        abrirSesion(urlBase, credenciales),
      ]);
      const sesiones = [tokenB, ...extras];
      /** @param {number[]} ms */
      const resumen = (ms) => {
        const orden = [...ms].sort((a, b) => a - b);
        return `mediana ${formatear(orden[Math.floor(orden.length / 2)])}, máx ${formatear(orden[orden.length - 1])} (${orden.length} muestras)`;
      };
      const sondear = async () => (await medir(destino, tokenA, mes, 1, SONDA)).ms;
      try {
        await sondear(); // la primera lectura sale en frío: no cuenta
        const base = [];
        for (let i = 0; i < 5; i++) base.push(await sondear());
        console.log(`Sonda sin carga (${SONDA} registros):`.padEnd(46) + resumen(base));

        let offset = SONDA + 1; // la carga nunca lee los registros de la sonda
        for (const nivel of NIVELES) {
          let cargando = true;
          const muestras = [];
          const sonda = (async () => {
            while (cargando) {
              muestras.push(await sondear());
              await new Promise((listo) => setTimeout(listo, 1_000));
            }
          })();
          const inicio = performance.now();
          const resultados = await Promise.all(
            sesiones.slice(0, nivel).map((token, i) => medir(destino, token, mes, offset + i * pagina, pagina)),
          );
          const ms = performance.now() - inicio;
          cargando = false;
          await sonda;
          offset += nivel * pagina;
          const fallo = resultados.find((r) => r.error);
          console.log(
            `${nivel} página(s) a la vez:`.padEnd(46) +
              (fallo
                ? `FALLÓ: ${fallo.error}`
                : `${formatear(ms)} · ${Math.round(ms / (nivel * pagina))} ms/registro · sonda ${resumen(muestras)}`),
          );
        }
      } finally {
        await Promise.all(extras.map((token) => cerrarSesion(urlBase, token)));
      }
      return;
    }

    if (opciones.paralelo) {
      const { total = 0 } = await medir(destino, tokenA, mes, 1, 1);
      if (total < pagina * 4) {
        console.error(
          `El rango tiene ${total} registros y hacen falta ${pagina * 4} (4 páginas de ${pagina}). ` +
            'Amplía el rango o baja --pagina.',
        );
        process.exitCode = 1;
        return;
      }
      const serie1 = await medir(destino, tokenA, mes, 1, pagina);
      imprimir('Serie, página 1 (sesión A)', serie1);
      const serie2 = await medir(destino, tokenA, mes, pagina + 1, pagina);
      imprimir('Serie, página 2 (sesión A)', serie2);

      const inicio = performance.now();
      const [par3, par4] = await Promise.all([
        medir(destino, tokenA, mes, pagina * 2 + 1, pagina),
        medir(destino, tokenB, mes, pagina * 3 + 1, pagina),
      ]);
      const juntas = performance.now() - inicio;
      imprimir('Paralelo, página 3 (sesión A)', par3);
      imprimir('Paralelo, página 4 (sesión B)', par4);
      console.log(
        `\nDos páginas en serie: ${formatear(serie1.ms + serie2.ms)} · dos en paralelo: ${formatear(juntas)}`,
      );
      return;
    }

    // La primera búsqueda puede salir más lenta (caché fría): por eso va dos veces.
    imprimir('Mes, limit=1 (primera vez)', await medir(destino, tokenA, mes, 1, 1));
    const conteo = await medir(destino, tokenA, mes, 1, 1);
    imprimir('Mes, limit=1 (repetida)', conteo);
    imprimir('Mes, limit=500, página 1', await medir(destino, tokenA, mes, 1, 500));
    const pagina1 = await medir(destino, tokenA, mes, 1, PAGINA);
    imprimir(`Mes, limit=${PAGINA}, página 1`, pagina1);

    const hayPagina2 = (conteo.total ?? 0) > PAGINA;
    if (hayPagina2) {
      const pagina2 = await medir(destino, tokenA, mes, PAGINA + 1, PAGINA);
      imprimir(`Mes, limit=${PAGINA}, página 2`, pagina2);
    } else {
      console.log(
        `El mes tiene ${conteo.total ?? 0} registros: no hay segunda página de ${PAGINA}.`,
      );
    }

    if (amplio) {
      imprimir('Amplio, limit=1', await medir(destino, tokenA, amplio, 1, 1));
      imprimir(`Amplio, limit=${PAGINA}, página 1`, await medir(destino, tokenA, amplio, 1, PAGINA));
    }
  } finally {
    await Promise.all([cerrarSesion(urlBase, tokenA), cerrarSesion(urlBase, tokenB)]);
  }
}

await principal().catch((error) => {
  console.error(`La medición no terminó: ${error.message}`);
  process.exitCode = 1;
});
