import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from '@nestjs/cache-manager';
import { FileMakerService } from '../../../filemaker/filemaker.service';
import type {
  FileMakerCondition,
  RawRecord,
} from '../../../filemaker/ifilemaker';
import { GetBankPermissionsUseCase } from '../../../user/application';
import { LoggerService } from '../../../common/logger';
import type {
  DetalleEgresos,
  ReportCashOutflowRecord,
} from '../../domain/cash-outflows';
import {
  BAN,
  CONCEPTOS,
  LAYOUT_BANCOS,
  LAYOUT_PAGOS,
  PAGOS_COMPRA,
  buildBancosQuery,
  buildPagosQuery,
  cleanCashOutflowsData,
} from '../../infrastructure/cash-outflows';
import { getBankBaseFilters } from '../../infrastructure/banks/banks.permissions.filter';
import type { DateRange, ReportResponse } from '../shared/base-report.service';
import { fetchCached } from '../shared/report-cache';
import { cleanOrThrow, findAllRecords } from '../shared/report-query';
import {
  FUENTES_FLUJO,
  PaginasCorte,
  type FuenteFlujo,
  type PaginaCorteResponse,
} from '../shared/report-corte-paginas';

// ponytail: tope por portal; una factura con más pagos o conceptos se recortaría.
const PORTAL_LIMIT = 99999;

type Crudos = { pagos: RawRecord[]; bancos: RawRecord[] };

/**
 * Flujo de efectivo - Egresos: pagos aplicados a facturas de compra en el rango
 * (prorrateados por lo pagado) más los cargos del rango sin aplicar.
 */
@Injectable()
export class GetCashOutflowsReportUseCase {
  private readonly inFlight = new Map<string, Promise<Crudos>>();
  private readonly paginas = new PaginasCorte<FuenteFlujo>(FUENTES_FLUJO);

  constructor(
    private readonly fileMakerService: FileMakerService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly bankPermissions: GetBankPermissionsUseCase,
    private readonly logger: LoggerService,
  ) {}

  async fetchReport(
    dateRange: DateRange,
    detalle: DetalleEgresos,
    dbName: string,
    user: number,
    refresh: boolean = false,
    role?: string,
  ): Promise<ReportResponse<ReportCashOutflowRecord>> {
    if (dateRange.startDate > dateRange.endDate) {
      throw new BadRequestException(
        'startDate no puede ser posterior a endDate',
      );
    }

    // Se cachea lo crudo: las dos vistas comparten una sola consulta a FileMaker.
    const key = this.clave(dateRange, dbName, user);
    const load = async (): Promise<Crudos> => {
      const [pagos, bancos] = await Promise.all(
        FUENTES_FLUJO.map(async (fuente) => {
          const c = await this.consulta(fuente, dateRange, dbName, user, role);
          return findAllRecords(
            this.fileMakerService,
            this.logger,
            dbName,
            c.layout,
            c.query,
            c.portalLimits,
          );
        }),
      );
      return { pagos, bancos };
    };
    // Si el frontend ya pidió todas las páginas, están leídas: no se vuelve a FileMaker.
    const leidas = this.paginas.tomar(key);
    if (leidas) await this.cacheManager.set(key, leidas);
    const { pagos, bancos } =
      leidas ??
      (await fetchCached(this.cacheManager, this.inFlight, key, load, refresh));

    return cleanOrThrow(
      this.logger,
      { tenant: dbName, report: 'flujo-efectivo-egresos' },
      () => ({
        data: cleanCashOutflowsData(pagos, bancos, dateRange, detalle),
      }),
    );
  }

  /**
   * Lee una página de Pagos o de Bancos y la guarda; no devuelve filas. El
   * frontend pide así todas las páginas y luego el reporte normal, que las
   * encuentra ya leídas (ver PaginasCorte).
   */
  async fetchPage(
    dateRange: DateRange,
    dbName: string,
    user: number,
    pagina: { fuente: FuenteFlujo; offset: number; limit: number },
    refresh: boolean = false,
    role?: string,
  ): Promise<PaginaCorteResponse> {
    if (dateRange.startDate > dateRange.endDate) {
      throw new BadRequestException(
        'startDate no puede ser posterior a endDate',
      );
    }
    const key = this.clave(dateRange, dbName, user);
    if (!refresh && (await this.cacheManager.get(key))) {
      return { total: 0, listo: true };
    }
    const { layout, query, portalLimits } = await this.consulta(
      pagina.fuente,
      dateRange,
      dbName,
      user,
      role,
    );
    const res = await this.fileMakerService.findRecords(
      dbName,
      layout,
      query,
      pagina.offset,
      pagina.limit,
      'reportes',
      portalLimits,
    );
    const total = res.response.dataInfo?.foundCount ?? 0;
    this.paginas.guardar(key, pagina, res.response.data ?? [], total);
    return { total };
  }

  // El usuario va en la clave: los permisos de bancos son suyos.
  private clave(dateRange: DateRange, dbName: string, user: number): string {
    return `egresos_${dateRange.startDate}_${dateRange.endDate}_${dbName}_${user}`;
  }

  /** Layout, find y portales de cada una de las dos búsquedas. */
  private async consulta(
    fuente: FuenteFlujo,
    dateRange: DateRange,
    dbName: string,
    user: number,
    role?: string,
  ): Promise<{
    layout: string;
    query: FileMakerCondition[];
    portalLimits: Record<string, number>;
  }> {
    if (fuente === 'pagos') {
      return {
        layout: LAYOUT_PAGOS,
        query: buildPagosQuery(dateRange),
        portalLimits: {
          [PAGOS_COMPRA.portal]: PORTAL_LIMIT,
          [CONCEPTOS.portal]: PORTAL_LIMIT,
        },
      };
    }
    const permisos = await getBankBaseFilters(
      this.bankPermissions,
      dbName,
      user,
      BAN.banco,
      role,
    );
    return {
      layout: LAYOUT_BANCOS,
      query: buildBancosQuery(dateRange, permisos),
      portalLimits: {},
    };
  }
}
