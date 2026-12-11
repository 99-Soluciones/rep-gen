import { apiFetch } from "../../../../shared/api/http";
import { partirPorMes } from "../../../../shared/utils/fechas";

const solicitudesPendientes = new Map<string, Promise<unknown[]>>();

interface SolicitudReporte {
  endpoint: string;
  rangoFechas: {
    fechaInicio: string;
    fechaFin: string;
  };
  /** "Actualizar datos": el backend ignora su caché (60 s) y vuelve a leer FileMaker. */
  refrescar?: boolean;
}

/**
 * Trae todos los registros del rango de fechas. El filtrado, orden y
 * paginación se hacen en el cliente (AG Grid), así que solo viaja el rango.
 * Los errores se propagan: el mensaje para el usuario lo arma useReporteBase.
 *
 * Un rango de varios meses se pide mes por mes y se concatena: el proxy de
 * Vercel corta con 502 cualquier petición que tarde más de 120 s, y un año en
 * una sola petición los pasa. Si un tramo falla, falla el reporte completo.
 */
// ponytail: un tramo tras otro, porque el backend atiende reportes con 2
// sesiones de FileMaker (FM_POOL_REPORTES). Si se sube ese pool, paralelizar.
export const obtenerReporte = async <TReporteData>({
  rangoFechas,
  ...solicitud
}: SolicitudReporte): Promise<TReporteData[]> => {
  const datos: TReporteData[] = [];
  for (const { desde, hasta } of partirPorMes(rangoFechas.fechaInicio, rangoFechas.fechaFin)) {
    const tramo = await obtenerTramo<TReporteData>({
      ...solicitud,
      rangoFechas: { fechaInicio: desde, fechaFin: hasta },
    });
    for (const fila of tramo) datos.push(fila);
  }
  return datos;
};

/** Una petición al backend. Solicitudes idénticas simultáneas comparten la promesa. */
const obtenerTramo = async <TReporteData>({
  endpoint,
  rangoFechas,
  refrescar,
}: SolicitudReporte): Promise<TReporteData[]> => {
  const cuerpoSolicitud = {
    dateRange: {
      startDate: rangoFechas.fechaInicio,
      endDate: rangoFechas.fechaFin,
    },
    ...(refrescar && { refresh: true }),
  };

  const claveSolicitud = `${endpoint}:${JSON.stringify(cuerpoSolicitud)}`;

  const solicitudExistente = solicitudesPendientes.get(claveSolicitud) as
    | Promise<TReporteData[]>
    | undefined;

  if (solicitudExistente) {
    return solicitudExistente;
  }

  const promesaSolicitud = apiFetch<{ data?: TReporteData[] }>(
    `/reports/${endpoint}`,
    { method: "POST", body: cuerpoSolicitud },
  )
    .then((resultado) => resultado.data ?? []);

  solicitudesPendientes.set(claveSolicitud, promesaSolicitud);

  try {
    return await promesaSolicitud;
  } finally {
    solicitudesPendientes.delete(claveSolicitud);
  }
};

/**
 * Reporte a una fecha de corte (Cuentas por cobrar): viaja un solo día y la
 * respuesta trae el corte con el que se calcularon los saldos.
 */
export const obtenerReporteCorte = async <TReporteData>({
  endpoint,
  fechaCorte,
  refrescar,
}: {
  endpoint: string;
  fechaCorte: string;
  refrescar?: boolean;
}): Promise<{ fechaCorte: string; data: TReporteData[] }> => {
  const resultado = await apiFetch<{ fechaCorte: string; data?: TReporteData[] }>(
    `/reports/${endpoint}`,
    { method: "POST", body: { fechaCorte, ...(refrescar && { refresh: true }) } },
  );
  return { fechaCorte: resultado.fechaCorte, data: resultado.data ?? [] };
};
