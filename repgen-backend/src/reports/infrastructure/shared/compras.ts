/*
 * Reglas de la compra que comparten Compras (general) y Compras por concepto.
 * Fichas: docs/reports/fichas/purchases/ y docs/reports/fichas/purchase-items/
 */
import type { EstatusCompra } from '@repgen/shared-types';
import { fecha, redondear, texto, unaLinea } from './fm-parsers';

/** Cerrado = liquidada; en Pagos, vencida si la fecha límite ya pasó (decisión 4 de Conceptos). */
export function estatusCompra(
  area: string,
  limite: string | null,
  hoy: string,
): EstatusCompra {
  if (area === 'Cerrado') return 'Liquidado';
  return limite && limite < hoy ? 'Vencida' : 'Vigente';
}

/** Nombres de campo (de poFACTURA_) que necesita `comprobanteCompra`. */
export interface CamposComprobante {
  serie: string;
  folio: string;
  sinComprobante: string;
  faltaComprobante: string;
  comprobanteSerieFolio: string;
  comprobanteFecha: string;
}

/**
 * Comprobante de la compra. Marcada "sin comprobante" o sin comprobante
 * enlazado: el texto va en serie-folio y no hay fecha. Con comprobante, es CFDI
 * si el CFDI trae serie o folio; si no, es un PDF enlazado.
 */
export function comprobanteCompra(
  f: Record<string, unknown>,
  c: CamposComprobante,
): {
  facturaSerieFolio: string | null;
  facturaFecha: string | null;
  facturaTipoComprobante: string;
} {
  const sinDocumento =
    texto(f[c.sinComprobante]) === '1'
      ? 'Sin comprobante'
      : texto(f[c.faltaComprobante]) === '1'
        ? 'Pendiente'
        : null;
  if (sinDocumento)
    return {
      facturaSerieFolio: sinDocumento,
      facturaFecha: null,
      facturaTipoComprobante: sinDocumento,
    };
  return {
    // apiExport_Compra separa con " - " y los demás layouts con "-".
    facturaSerieFolio:
      unaLinea(f[c.comprobanteSerieFolio]).replace(' - ', '-') || null,
    facturaFecha: fechaComprobante(f[c.comprobanteFecha]),
    facturaTipoComprobante:
      texto(f[c.serie]) || texto(f[c.folio]) ? 'CFDI' : 'PDF',
  };
}

/**
 * comprobanteDisplay_Fecha es un campo de despliegue (texto): si trae algo que
 * no es fecha, la columna queda vacía en vez de tumbar el reporte completo.
 */
function fechaComprobante(valor: unknown): string | null {
  try {
    return fecha(valor);
  } catch {
    return null;
  }
}

/** Gran total en la moneda de la compra; un tipo de cambio vacío o 0 es "sin conversión". */
export const granTotalOriginal = (
  granTotalMxn: number | null,
  tipoCambio: number | null,
): number | null =>
  granTotalMxn === null ? null : redondear(granTotalMxn / (tipoCambio || 1));

const TIPOS_CONCEPTO: Record<string, string> = {
  STOCK: 'Stock',
  GASTO: 'Gasto',
  INCREMENTABLE: 'Incrementable',
  COSTO: 'Costo',
};

/** FileMaker mezcla mayúsculas (STOCK/Stock): se normaliza; un valor desconocido sale tal cual. */
export function tipoConceptoCompra(valor: unknown): string {
  const t = texto(valor);
  return TIPOS_CONCEPTO[t.toUpperCase()] ?? t;
}
