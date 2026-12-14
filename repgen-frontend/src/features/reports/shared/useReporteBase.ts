import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { obtenerReporte, type ProgresoReporte } from "./api/reportes.api";
import { ApiError } from "../../../shared/api/http";
import {
  obtenerFechaHoyFormateada,
  obtenerPrimerDiaDelMes,
} from "../../../shared/utils/fechas";

interface UseReporteBaseParams {
  endpoint: string;
  onError?: (error: unknown) => void;
  /** Rango con el que abre; sin él, el mes en curso. Lo hereda la otra pestaña (ver TabsVentas). */
  rangoInicial?: { desde: string; hasta: string };
}

export interface ErrorCarga {
  mensaje: string;
  /** Falso en sesión expirada: reintentar no sirve hasta volver a entrar. */
  reintentable: boolean;
}

interface UseReporteBaseState<T> {
  datos: T[];
  estaCargando: boolean;
  /** Avance real de la carga en curso; null si no carga o el reporte no lo informa aún. */
  progreso: ProgresoReporte | null;
  error: ErrorCarga | null;
  /** Vuelve a consultar el mismo rango (también sirve para traer datos más nuevos). */
  reintentar: () => void;
  /** Cuántas veces se pidió volver a consultar: lo que dependa de los datos lo sigue. */
  intento: number;
  /** Cuándo terminó la última carga correcta: los datos en pantalla son de esa hora. */
  cargadoEn: Date | null;
  fechaDesde: string;
  setFechaDesde: Dispatch<SetStateAction<string>>;
  fechaHasta: string;
  setFechaHasta: Dispatch<SetStateAction<string>>;
  /** Fija el rango desde fuera del filtro de fechas (p. ej. el periodo de una vista). */
  aplicarRango: (desde: string, hasta: string) => void;
  /**
   * Cambia solo con aplicarRango (p. ej. el periodo de una vista): usarlo como
   * `key` de FiltroFechas para que cierre su panel y no quede un borrador viejo.
   */
  versionRango: number;
}

/** Mensaje para el usuario: sin códigos HTTP ni detalle técnico (va a consola). */
export const describirErrorCarga = (error: unknown): ErrorCarga => {
  if (!(error instanceof ApiError)) {
    return {
      mensaje: "No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.",
      reintentable: true,
    };
  }
  if (error.status === 401) {
    return {
      mensaje: "Tu sesión expiró. Vuelve a abrir el reporte desde FileMaker para consultar estas fechas.",
      reintentable: false,
    };
  }
  if (error.status === 403) {
    return { mensaje: "No tienes permiso para ver este reporte.", reintentable: false };
  }
  if (error.status >= 500) {
    return {
      mensaje: "El servidor de datos no respondió. Puede ser algo momentáneo de FileMaker; inténtalo de nuevo en unos segundos.",
      reintentable: true,
    };
  }
  return { mensaje: "No se pudieron cargar los registros de este rango.", reintentable: true };
};

/**
 * Carga todos los registros del rango de fechas (por defecto, el mes en
 * curso). Solo el endpoint y las fechas disparan una nueva solicitud: los
 * filtros de columna de AG Grid se aplican localmente. Si la carga falla se
 * vacían los registros: nunca se muestran datos de otro rango bajo las fechas
 * nuevas.
 *
 * Excepción: sesión expirada (401). Los registros en pantalla siguen siendo
 * válidos (AvisoSesionExpirada promete que se pueden filtrar y exportar), así
 * que se conservan y se restaura el rango que los cargó; el botón de
 * FiltroFechas vuelve a decir ese rango, el que de verdad está en la tabla.
 */
export const useReporteBase = <T,>({
  endpoint,
  onError,
  rangoInicial,
}: UseReporteBaseParams): UseReporteBaseState<T> => {
  const [datos, setDatos] = useState<T[]>([]);
  const [estaCargando, setEstaCargando] = useState(false);
  const [progreso, setProgreso] = useState<ProgresoReporte | null>(null);
  const [error, setError] = useState<ErrorCarga | null>(null);
  const [intento, setIntento] = useState(0);
  const [fechaDesde, setFechaDesde] = useState(() => rangoInicial?.desde ?? obtenerPrimerDiaDelMes());
  const [fechaHasta, setFechaHasta] = useState(() => rangoInicial?.hasta ?? obtenerFechaHoyFormateada());
  const [versionRango, setVersionRango] = useState(0);
  const [cargadoEn, setCargadoEn] = useState<Date | null>(null);

  // Otro endpoint (p. ej. Facturas → Conceptos): sus registros no son estos.
  // Se vacía en el render del cambio, antes de pintar filas ajenas bajo las
  // columnas nuevas; el resumen vuelve a "Calculando las cifras…".
  const [endpointMostrado, setEndpointMostrado] = useState(endpoint);
  if (endpointMostrado !== endpoint) {
    setEndpointMostrado(endpoint);
    setDatos([]);
    setCargadoEn(null);
    setEstaCargando(true);
  }

  const onErrorRef = useRef(onError);
  // Qué se cargó por última vez con éxito (los registros en pantalla).
  const cargadoRef = useRef<{ endpoint: string; desde: string; hasta: string } | null>(null);
  // Restaurar el rango tras un 401 no debe volver a consultar (daría otro 401).
  const omitirCargaRef = useRef(false);
  // "Actualizar datos" / Reintentar: la siguiente carga pide datos frescos, sin caché.
  const refrescarRef = useRef(false);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    if (omitirCargaRef.current) {
      omitirCargaRef.current = false;
      return;
    }
    let cancelado = false;
    // Al cambiar de rango o de reporte, la carga anterior deja de pedir páginas.
    const control = new AbortController();
    const refrescar = refrescarRef.current;
    refrescarRef.current = false;

    const cargarDatos = async () => {
      setEstaCargando(true);
      setError(null);
      try {
        const resultado = await obtenerReporte<T>({
          endpoint,
          rangoFechas: { fechaInicio: fechaDesde, fechaFin: fechaHasta },
          ...(refrescar && { refrescar: true }),
          signal: control.signal,
          alAvanzar: (avance) => {
            if (!cancelado) setProgreso(avance);
          },
        });

        if (!cancelado) {
          setDatos(resultado);
          setCargadoEn(new Date());
          cargadoRef.current = { endpoint, desde: fechaDesde, hasta: fechaHasta };
        }
      } catch (errorCarga) {
        if (!cancelado) {
          const cargado = cargadoRef.current;
          const sesionExpirada =
            errorCarga instanceof ApiError && errorCarga.status === 401;

          if (sesionExpirada && cargado?.endpoint === endpoint) {
            // Se conservan los registros; solo se vuelve al rango que los cargó.
            if (cargado.desde !== fechaDesde || cargado.hasta !== fechaHasta) {
              omitirCargaRef.current = true;
              setFechaDesde(cargado.desde);
              setFechaHasta(cargado.hasta);
            }
          } else {
            // Otro error, o los registros eran de otro reporte (p. ej. otra pestaña).
            setDatos([]);
            setError(describirErrorCarga(errorCarga));
          }
          onErrorRef.current?.(errorCarga);
        }
      }
      if (!cancelado) {
        setEstaCargando(false);
        setProgreso(null);
      }
    };

    cargarDatos();

    return () => {
      cancelado = true;
      control.abort();
    };
  }, [endpoint, fechaDesde, fechaHasta, intento]);

  return {
    datos,
    estaCargando,
    progreso,
    error,
    reintentar: () => {
      refrescarRef.current = true;
      setIntento((n) => n + 1);
    },
    intento,
    cargadoEn,
    fechaDesde,
    setFechaDesde,
    fechaHasta,
    setFechaHasta,
    aplicarRango: (desde: string, hasta: string) => {
      setFechaDesde(desde);
      setFechaHasta(hasta);
      setVersionRango((v) => v + 1);
    },
    versionRango,
  };
};
