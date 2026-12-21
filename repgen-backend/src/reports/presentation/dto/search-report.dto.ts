import {
  IsBoolean,
  IsDefined,
  IsIn,
  IsInt,
  IsISO8601,
  IsOptional,
  Matches,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import type { DateRange } from '../../application';
import {
  FUENTES_CORTE,
  FUENTES_FLUJO,
  type FuenteCorte,
  type FuenteFlujo,
} from '../../application/shared/report-corte-paginas';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export class DateRangeDto implements DateRange {
  @Matches(ISO_DATE, { message: 'startDate debe tener formato YYYY-MM-DD' })
  @IsISO8601({ strict: true }, { message: 'startDate no es una fecha válida' })
  startDate!: string;

  @Matches(ISO_DATE, { message: 'endDate debe tener formato YYYY-MM-DD' })
  @IsISO8601({ strict: true }, { message: 'endDate no es una fecha válida' })
  endDate!: string;
}

/**
 * Body de POST /reports/{reporte}/buscar. Solo viaja el rango de fechas: el
 * filtrado, el orden y la paginación se hacen en el cliente (AG Grid).
 */
export class SearchReportDto {
  @IsDefined()
  @ValidateNested()
  @Type(() => DateRangeDto)
  dateRange!: DateRangeDto;

  /** "Actualizar datos": ignora la caché del reporte. */
  @IsOptional()
  @IsBoolean()
  refresh?: boolean;
}

/**
 * Body de los reportes por rango que se piden por páginas: además del rango
 * acepta una página del find, en registros de FileMaker. Con `limit`, la
 * respuesta trae `total`.
 */
export class SearchPagedReportDto extends SearchReportDto {
  /**
   * Reportes que se arman al final (Flujo de efectivo, Bancos con
   * complementos): de cuál de sus búsquedas es la página.
   */
  @IsOptional()
  @IsIn([...FUENTES_FLUJO, 'registros'])
  fuente?: FuenteFlujo | 'registros';

  @IsOptional()
  @IsInt()
  @Min(1)
  offset?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(1000)
  limit?: number;
}

/**
 * Body de POST /reports/cuentas-por-cobrar/buscar: un día de corte. Si falta,
 * el corte es hoy (México).
 */
export class SearchCorteDto {
  @IsOptional()
  @Matches(ISO_DATE, { message: 'fechaCorte debe tener formato YYYY-MM-DD' })
  fechaCorte?: string;

  @IsOptional()
  @IsBoolean()
  refresh?: boolean;

  /**
   * Con `fuente` se pide una página de esa búsqueda (ver PaginasCorte): la
   * respuesta es solo `{ total }` y el reporte se pide después, sin `fuente`.
   */
  @IsOptional()
  @IsIn(FUENTES_CORTE)
  fuente?: FuenteCorte;

  @IsOptional()
  @IsInt()
  @Min(1)
  offset?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(1000)
  limit?: number;
}
