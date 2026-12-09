import { InternalServerErrorException } from '@nestjs/common';
import type { FileMakerService } from '../../../filemaker/filemaker.service';
import type {
  FileMakerCondition,
  RawRecord,
} from '../../../filemaker/ifilemaker';
import type { ReportLogger } from './base-report.service';

/**
 * Registros por petición. Un find de un año en una sola petición hace que
 * FileMaker Server corte con "Thrift-pool: Connection timeout" (código 3).
 */
export const FM_PAGE_SIZE = 1000;

/**
 * Find de un reporte: todos los registros que cumplen `query`, por la sesión
 * 'reportes', en páginas de FM_PAGE_SIZE (el filtrado es del lado del cliente).
 * @param portalLimits Renglones máximos por portal (la Data API da 50 si no se indica).
 */
// ponytail: paginar por offset vuelve a ejecutar el find en cada página; si
// alguien crea o borra registros a la mitad, una fila puede repetirse o faltar.
// Si pasa, ordenar por un campo estable o partir el rango de fechas.
export async function findAllRecords(
  fileMakerService: FileMakerService,
  logger: Pick<ReportLogger, 'warn'>,
  dbName: string,
  layout: string,
  query: FileMakerCondition[],
  portalLimits: Record<string, number> = {},
): Promise<RawRecord[]> {
  const all: RawRecord[] = [];
  let foundCount = 0;
  for (let offset = 1; ; offset += FM_PAGE_SIZE) {
    const res = await fileMakerService.findRecords(
      dbName,
      layout,
      query,
      offset,
      FM_PAGE_SIZE,
      'reportes',
      portalLimits,
    );
    const page = res.response.data ?? [];
    if (offset === 1) foundCount = res.response.dataInfo?.foundCount ?? 0;
    all.push(...page);
    if (page.length < FM_PAGE_SIZE) break;
  }
  if (foundCount !== all.length) {
    logger.warn(
      'Los registros cambiaron mientras se paginaba el reporte en FileMaker',
      { tenant: dbName, layout, foundCount, returned: all.length },
    );
  }
  return all;
}

/**
 * Un registro que no cumple el esquema es un problema de datos del servidor,
 * no del cliente: se registra y se responde 500 en vez de devolver un reporte
 * incompleto (faltarían filas en los totales).
 */
export function cleanOrThrow<T>(
  logger: Pick<ReportLogger, 'error'>,
  context: Record<string, string>,
  clean: () => T,
): T {
  try {
    return clean();
  } catch (error) {
    logger.error(
      'Registro de FileMaker con formato inesperado',
      error,
      context,
    );
    throw new InternalServerErrorException(
      'Los datos de FileMaker tienen un formato inesperado',
    );
  }
}
