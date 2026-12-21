import { apiFetch } from "../../../../shared/api/http";
import { partirPorMes } from "../../../../shared/utils/fechas";

interface RespuestaReporte<TReporteData> {
  data?: TReporteData[];
  /** Solo en peticiones paginadas: registros de FileMaker que cumplen el rango. */
  total?: number;
}

const solicitudesPendientes = new Map<string, Promise<RespuestaReporte<unknown>>>();

interface SolicitudReporte {
  endpoint: string;
  rangoFechas: {
    fechaInicio: string;
    fechaFin: string;
  };
  /** "Actualizar datos": el backend ignora su caché (60 s) y vuelve a leer FileMaker. */
  refrescar?: boolean;
}

/** Registros de FileMaker leídos hasta ahora, de cuántos. */
export interface ProgresoReporte {
  cargados: number;
  total: number;
}

interface OpcionesReporte {
  /** Al abortar (cambió el rango o el reporte) ya no se piden más páginas. */
  signal?: AbortSignal;
  /** Avance real; solo lo emiten los reportes paginados. */
  alAvanzar?: (progreso: ProgresoReporte) => void;
}

// Estos reportes traen muchos registros lentos de leer (~60 ms cada uno): un
// mes puede pasar de los 120 s del proxy. Se piden por páginas de registros,
// no por mes. Cada página llega ya limpia y se concatenan.
const PAGINADOS = new Set(["ventas/buscar", "ventas-por-concepto/buscar", "bancos/buscar"]);
// También por páginas, pero el backend los arma con todos los registros juntos
// (los ordena o cruza dos búsquedas): las páginas no traen filas. El valor son
// las búsquedas de cada reporte.
const FLUJO = ["pagos", "bancos"] as const;
const ARMADOS: Record<string, readonly string[]> = {
  "bancos-complementos/buscar": ["registros"],
  "flujo-efectivo-ingresos/buscar": FLUJO,
  "flujo-efectivo-ingresos-por-concepto/buscar": FLUJO,
  "flujo-efectivo-egresos/buscar": FLUJO,
  "flujo-efectivo-egresos-por-concepto/buscar": FLUJO,
};
/** La primera página es chica: trae pronto el total para la barra de avance. */
const PRIMERA_PAGINA = 50;
const PAGINA = 250;
// Medido contra FileMaker: 4 páginas a la vez leen ~3× más rápido que una y
// casi no afectan a otros usuarios. Requiere FM_POOL_REPORTES >= 6 en el backend.
const PAGINAS_A_LA_VEZ = 4;

/**
 * Trae todos los registros del rango de fechas. El filtrado, orden y
 * paginación se hacen en el cliente (AG Grid), así que solo viaja el rango.
 * Los errores se propagan: el mensaje para el usuario lo arma useReporteBase.
 *
 * El proxy de Vercel corta con 502 cualquier petición que tarde más de 120 s,
 * así que un reporte nunca viaja en una sola petición: Ventas, Bancos y Flujo
 * de efectivo se piden por páginas de registros y el resto (Compras) mes por
 * mes. Si una parte falla, falla el reporte completo.
 */
export const obtenerReporte = async <TReporteData>({
  rangoFechas,
  endpoint,
  refrescar,
  ...opciones
}: SolicitudReporte & OpcionesReporte): Promise<TReporteData[]> => {
  const cuerpo = (desde: string, hasta: string) => ({
    dateRange: { startDate: desde, endDate: hasta },
    ...(refrescar && { refresh: true }),
  });

  if (PAGINADOS.has(endpoint)) {
    return obtenerPorPaginas<TReporteData>(
      endpoint,
      cuerpo(rangoFechas.fechaInicio, rangoFechas.fechaFin),
      opciones,
    );
  }

  const fuentes = ARMADOS[endpoint];
  if (fuentes) {
    const armado = await obtenerArmado<RespuestaReporte<TReporteData>>(
      `/reports/${endpoint}`,
      cuerpo(rangoFechas.fechaInicio, rangoFechas.fechaFin),
      fuentes,
      opciones,
    );
    return armado.data ?? [];
  }

  // ponytail: un mes tras otro; si algún otro reporte crece como Ventas, paginarlo igual.
  const datos: TReporteData[] = [];
  for (const { desde, hasta } of partirPorMes(rangoFechas.fechaInicio, rangoFechas.fechaFin)) {
    opciones.signal?.throwIfAborted();
    const tramo = await pedir<TReporteData>(endpoint, cuerpo(desde, hasta));
    for (const fila of tramo.data ?? []) datos.push(fila);
  }
  return datos;
};

/**
 * Pide el rango completo por páginas de registros de FileMaker, varias a la
 * vez, y las concatena en orden. Una página puede traer más o menos filas que
 * registros (una factura cancelada da dos filas), así que el avance se cuenta
 * en registros pedidos, no en filas recibidas.
 */
// ponytail: paginar por offset; si alguien timbra o cancela a media carga, una
// fila puede repetirse o faltar. "Actualizar datos" lo corrige.
const obtenerPorPaginas = async <TReporteData>(
  endpoint: string,
  cuerpo: object,
  { signal, alAvanzar }: OpcionesReporte,
): Promise<TReporteData[]> => {
  const primera = await pedir<TReporteData>(endpoint, { ...cuerpo, offset: 1, limit: PRIMERA_PAGINA });
  const { total } = primera;
  // Sin total, el backend no paginó: dar por bueno lo recibido dejaría el reporte incompleto.
  if (typeof total !== "number") throw new Error("El backend no devolvió el total del reporte");

  const offsets: number[] = [];
  for (let offset = PRIMERA_PAGINA + 1; offset <= total; offset += PAGINA) offsets.push(offset);
  const paginas: TReporteData[][] = [primera.data ?? []];
  let cargados = Math.min(PRIMERA_PAGINA, total);
  alAvanzar?.({ cargados, total });

  await enParalelo(
    offsets.map((offset, indice) => async () => {
      const pagina = await pedir<TReporteData>(endpoint, { ...cuerpo, offset, limit: PAGINA });
      paginas[indice + 1] = pagina.data ?? [];
      cargados += Math.min(PAGINA, total - offset + 1);
      alAvanzar?.({ cargados, total });
    }),
    signal,
  );
  return paginas.flat();
};

/** Corre las tareas en orden, PAGINAS_A_LA_VEZ a la vez; si una falla o se aborta, no empieza más. */
const enParalelo = async (tareas: (() => Promise<void>)[], signal?: AbortSignal) => {
  let siguiente = 0;
  const trabajador = async () => {
    try {
      while (siguiente < tareas.length) {
        signal?.throwIfAborted();
        await tareas[siguiente++]();
      }
    } catch (error) {
      siguiente = tareas.length; // los demás trabajadores no empiezan más tareas
      throw error;
    }
  };
  await Promise.all(Array.from({ length: PAGINAS_A_LA_VEZ }, trabajador));
};

/** Una petición al backend. Solicitudes idénticas simultáneas comparten la promesa. */
const pedir = async <TReporteData>(
  endpoint: string,
  cuerpoSolicitud: object,
): Promise<RespuestaReporte<TReporteData>> => {
  const claveSolicitud = `${endpoint}:${JSON.stringify(cuerpoSolicitud)}`;

  const solicitudExistente = solicitudesPendientes.get(claveSolicitud) as
    | Promise<RespuestaReporte<TReporteData>>
    | undefined;

  if (solicitudExistente) {
    return solicitudExistente;
  }

  const promesaSolicitud = apiFetch<RespuestaReporte<TReporteData>>(
    `/reports/${endpoint}`,
    { method: "POST", body: cuerpoSolicitud },
  );

  solicitudesPendientes.set(claveSolicitud, promesaSolicitud);

  try {
    return await promesaSolicitud;
  } finally {
    solicitudesPendientes.delete(claveSolicitud);
  }
};

/**
 * Reporte que el backend arma con todos los registros juntos, así que las
 * páginas no traen filas: primero se le piden una por una las páginas de sus
 * búsquedas (las lee y las guarda, y de ahí sale el avance real) y al final el
 * reporte, que ya no va a FileMaker. Si ya lo tiene en caché, responde `listo`
 * y se pide de una vez.
 */
const obtenerArmado = async <TRespuesta>(
  ruta: string,
  cuerpo: object,
  fuentes: readonly string[],
  { signal, alAvanzar }: OpcionesReporte,
): Promise<TRespuesta> => {
  const pedirPagina = (fuente: string, offset: number, limit: number) =>
    apiFetch<{ total: number; listo?: boolean }>(ruta, {
      method: "POST",
      body: { ...cuerpo, fuente, offset, limit },
    });

  const primeras = await Promise.all(fuentes.map((fuente) => pedirPagina(fuente, 1, PRIMERA_PAGINA)));
  const yaEnCache = primeras.some((primera) => primera.listo);
  if (!yaEnCache) {
    const total = primeras.reduce((suma, primera) => suma + primera.total, 0);
    let cargados = primeras.reduce((suma, primera) => suma + Math.min(PRIMERA_PAGINA, primera.total), 0);
    alAvanzar?.({ cargados, total });
    const tareas = fuentes.flatMap((fuente, i) => {
      const deLaFuente: (() => Promise<void>)[] = [];
      for (let offset = PRIMERA_PAGINA + 1; offset <= primeras[i].total; offset += PAGINA) {
        deLaFuente.push(async () => {
          await pedirPagina(fuente, offset, PAGINA);
          cargados += Math.min(PAGINA, primeras[i].total - offset + 1);
          alAvanzar?.({ cargados, total });
        });
      }
      return deLaFuente;
    });
    await enParalelo(tareas, signal);
  }

  signal?.throwIfAborted();
  // El backend arma el reporte con las páginas recién leídas; `refresh` (si va
  // en el cuerpo) solo cuenta si las perdió y tiene que leer todo de nuevo.
  return apiFetch<TRespuesta>(ruta, { method: "POST", body: cuerpo });
};

const FUENTES_CORTE = ["facturas", "bancos"] as const;

/**
 * Reporte a una fecha de corte (Cuentas por cobrar y por pagar): viaja un solo
 * día y la respuesta trae el corte con el que se calcularon los saldos. El
 * backend lo arma al final (ver obtenerArmado).
 */
export const obtenerReporteCorte = async <TReporteData>({
  endpoint,
  fechaCorte,
  refrescar,
  ...opciones
}: {
  endpoint: string;
  fechaCorte: string;
  refrescar?: boolean;
} & OpcionesReporte): Promise<{ fechaCorte: string; data: TReporteData[] }> => {
  const resultado = await obtenerArmado<{ fechaCorte: string; data?: TReporteData[] }>(
    `/reports/${endpoint}`,
    { fechaCorte, ...(refrescar && { refresh: true }) },
    FUENTES_CORTE,
    opciones,
  );
  return { fechaCorte: resultado.fechaCorte, data: resultado.data ?? [] };
};
