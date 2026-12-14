/*
 * Lectura de valores crudos de FileMaker para reportes con datos dorados.
 * A diferencia de TypeGetters, lo vacío es null (no 0 ni ''): "sin dato" y
 * "cero" no son lo mismo en un reporte.
 */

/**
 * MM/DD/YYYY o "MM/DD/YYYY HH:MM:SS" de FileMaker -> YYYY-MM-DD; vacío -> null.
 * También acepta YYYY-MM-DD (con o sin hora), como viene la fecha de un CFDI.
 * Cualquier otro texto lanza un error que dice el valor, para verlo en el log.
 */
export function fecha(valor: unknown): string | null {
  if (typeof valor !== 'string' || !valor.trim()) return null;
  const dia = valor.trim().split(/[ T]/)[0];
  if (/^\d{4}-\d{2}-\d{2}$/.test(dia)) return dia;
  const [m, d, y] = dia.split('/');
  if (!m || !d || !y) {
    throw new Error(`Fecha de FileMaker con formato inesperado: "${valor}"`);
  }
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

/** Número de FileMaker; vacío o no numérico -> null. */
export function numero(valor: unknown): number | null {
  if (valor === '' || valor === null || valor === undefined) return null;
  const n = Number(valor);
  return Number.isNaN(n) ? null : n;
}

/** Id de FileMaker: vacío o 0 significa "sin registro". */
export function id(valor: unknown): number | null {
  const n = numero(valor);
  return n ? Math.trunc(n) : null;
}

/** Texto recortado; FileMaker puede mandar un número en un campo de texto. */
export function texto(valor: unknown): string {
  if (typeof valor === 'string') return valor.trim();
  return typeof valor === 'number' ? String(valor) : '';
}

/** Texto recortado en una línea: los saltos de FileMaker (\r) pasan a espacio. */
export const unaLinea = (valor: unknown): string =>
  texto(valor).replace(/\r/g, ' ').trim();

/** Redondeo a 6 decimales: tasas, y montos calculados sin ruido de punto flotante. */
export const redondear6 = (n: number): number => Math.round(n * 1e6) / 1e6;

/** Redondeo a 2 decimales (montos). */
export const redondear = (n: number): number =>
  Math.round((n + Number.EPSILON) * 100) / 100;

/** Tipo de cambio de FileMaker; vacío o 0 es "sin conversión". */
export const tipoCambio = (valor: unknown): number => numero(valor) || 1;
