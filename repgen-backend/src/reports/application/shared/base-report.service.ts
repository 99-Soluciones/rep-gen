import { BadRequestException, Injectable } from '@nestjs/common';
import type { LoggerService as NestLoggerService } from '@nestjs/common';
import type { Cache } from '@nestjs/cache-manager';
import { FileMakerService } from '../../../filemaker/filemaker.service';
import type {
  FileMakerCondition,
  RawRecord,
} from '../../../filemaker/ifilemaker';
import { toFileMakerDate } from '../../../common/utils';
import { fetchCached } from './report-cache';
import { cleanOrThrow, findAllRecords } from './report-query';
import { PaginasCorte } from './report-corte-paginas';

/** Rango de fechas inclusivo en formato YYYY-MM-DD (validado en el DTO). */
export type DateRange = { startDate: string; endDate: string };

export type ReportLogger = Required<
  Pick<NestLoggerService, 'log' | 'debug' | 'warn' | 'error'>
> &
  Partial<NestLoggerService>;

/**
 * Respuesta de un reporte: todos los registros del rango de fechas. El
 * frontend filtra, ordena y pagina en el cliente (AG Grid).
 */
export interface ReportResponse<TRecord> {
  data: TRecord[];
  /** Solo al pedir una página: registros de FileMaker que cumplen el rango. */
  total?: number;
  /** Reportes que se arman al final: ya está en caché, no hace falta pedir páginas. */
  listo?: true;
}

/** Una página del find, en registros de FileMaker (offset desde 1). */
export type ReportPage = { offset: number; limit: number };

/**
 * Configuración de cada reporte: layout de FileMaker, prefijo de caché, campos
 * de fecha sobre los que se aplica el rango, y la función que limpia los datos crudos.
 * @template TRecord El tipo de los registros devueltos en el reporte.
 * @template TPermissions El tipo del caso de uso de permisos (si el reporte filtra por permisos).
 */
export interface ReportConfig<TRecord, TPermissions = void> {
  layoutName: string;
  cachePrefix: string;
  dateField: string[];
  permissionFieldName: string[];
  cleanDataFunction: (rawData: RawRecord[], dateRange: DateRange) => TRecord[];
  /**
   * La limpieza necesita todos los registros juntos (p. ej. los ordena): una
   * página se guarda sin limpiar y responde solo `total`; el reporte se arma en
   * la petición sin página (ver PaginasCorte).
   */
  armarAlFinal?: boolean;
  permissionFiltersFunction?: (
    permissionsUseCase: TPermissions, // Inyectamos el useCase, NO el fileMakerService
    dbName: string,
    user: number,
    bankFieldName: string,
    role?: string,
  ) => Promise<FileMakerCondition[]>;
}

/**
 * Servicio base para los reportes: arma la consulta a FileMaker (rango de
 * fechas + permisos), maneja la caché y transforma los datos crudos con la
 * función de limpieza de cada reporte.
 */
@Injectable()
export abstract class BaseReportService<TRecord, TPermissions = void> {
  protected readonly fileMakerService: FileMakerService;
  protected readonly cacheManager: Cache;
  protected readonly permissionsUseCase?: TPermissions;
  protected readonly config: ReportConfig<TRecord, TPermissions>;
  private readonly inFlightRequests = new Map<
    string,
    Promise<ReportResponse<TRecord>>
  >();
  protected readonly logger: ReportLogger;
  private readonly paginas = new PaginasCorte<'registros'>(['registros']);
  constructor(
    fileMakerService: FileMakerService,
    cacheManager: Cache,
    permissionsUseCase: TPermissions | null | undefined,
    config: ReportConfig<TRecord, TPermissions>,
    logger: ReportLogger,
  ) {
    this.fileMakerService = fileMakerService;
    this.cacheManager = cacheManager;
    this.permissionsUseCase = permissionsUseCase ?? undefined;
    this.config = config;
    this.logger = logger;
  }

  /**
   * Obtiene de FileMaker todos los registros del rango de fechas que el usuario
   * tiene permitido ver, ya limpios. Cachea por tenant + usuario + rango;
   * `refresh` ignora la caché.
   *
   * Con `page` devuelve solo esa página del find y el `total` de registros: el
   * frontend pide las páginas una por una para no pasar de los 120 s del proxy
   * y mostrar avance real. Solo sirve en reportes cuya limpieza es registro por
   * registro (Ventas, Bancos): cada página se limpia por separado. Los demás
   * declaran `armarAlFinal`.
   */
  async fetchReport(
    dateRange: DateRange,
    dbName: string,
    user: number,
    refresh = false,
    page?: ReportPage,
    role?: string,
  ): Promise<ReportResponse<TRecord>> {
    if (dateRange.startDate > dateRange.endDate) {
      throw new BadRequestException(
        'startDate no puede ser posterior a endDate',
      );
    }
    // El usuario forma parte de la clave: los permisos (p. ej. bancos) son por usuario.
    const baseKey = `${this.config.cachePrefix}${this.config.layoutName}_${dateRange.startDate}_${dateRange.endDate}_${dbName}_${user}`;
    const cacheKey = page ? `${baseKey}_${page.offset}_${page.limit}` : baseKey;
    const clean = (rawData: RawRecord[]) =>
      rawData.length
        ? cleanOrThrow(
            this.logger,
            { tenant: dbName, layout: this.config.layoutName },
            () => this.config.cleanDataFunction(rawData, dateRange),
          )
        : [];

    if (this.config.armarAlFinal && page) {
      if (!refresh && (await this.cacheManager.get(baseKey))) {
        return { data: [], total: 0, listo: true };
      }
      const res = await this.fileMakerService.findRecords(
        dbName,
        this.config.layoutName,
        await this.buildQuery(dateRange, dbName, user, role),
        page.offset,
        page.limit,
        'reportes',
      );
      const total = res.response.dataInfo?.foundCount ?? 0;
      this.paginas.guardar(
        baseKey,
        { fuente: 'registros', offset: page.offset },
        res.response.data ?? [],
        total,
      );
      return { data: [], total };
    }
    // Si el frontend ya pidió todas las páginas, están leídas: no se vuelve a FileMaker.
    const leidas = this.config.armarAlFinal && this.paginas.tomar(baseKey);
    if (leidas) {
      const armado = { data: clean(leidas.registros) };
      await this.cacheManager.set(baseKey, armado);
      return armado;
    }

    return fetchCached(
      this.cacheManager,
      this.inFlightRequests,
      cacheKey,
      async () => {
        const fmQuery = await this.buildQuery(dateRange, dbName, user, role);

        this.logger.debug('Consulta construida para FileMaker', {
          tenant: dbName,
          layout: this.config.layoutName,
          queryConditions: fmQuery.length,
        });
        if (page) {
          const res = await this.fileMakerService.findRecords(
            dbName,
            this.config.layoutName,
            fmQuery,
            page.offset,
            page.limit,
            'reportes',
          );
          return {
            data: clean(res.response.data ?? []),
            total: res.response.dataInfo?.foundCount ?? 0,
          };
        }
        const rawData = await findAllRecords(
          this.fileMakerService,
          this.logger,
          dbName,
          this.config.layoutName,
          fmQuery,
        );

        this.logger.log(
          `Datos obtenidos de FileMaker para la clave ${cacheKey}. Registros: ${rawData.length}`,
        );
        return { data: clean(rawData) };
      },
      refresh,
    );
  }

  /**
   * Construye la consulta de FileMaker: cada request se combina con OR, así que
   * se genera una condición por cada permiso × cada campo de fecha.
   */
  private async buildQuery(
    dateRange: DateRange,
    dbName: string,
    user: number,
    role?: string,
  ): Promise<FileMakerCondition[]> {
    let conditions: FileMakerCondition[] = [{}];
    if (this.config.permissionFiltersFunction && this.permissionsUseCase) {
      const permissionConditions = await this.config.permissionFiltersFunction(
        this.permissionsUseCase,
        dbName,
        user,
        this.config.permissionFieldName[0],
        role,
      );
      if (permissionConditions.length > 0) conditions = permissionConditions;
    }

    const range = `${toFileMakerDate(dateRange.startDate)}...${toFileMakerDate(dateRange.endDate)}`;
    return conditions.flatMap((condition) =>
      this.config.dateField.map((field) => ({ ...condition, [field]: range })),
    );
  }
}
