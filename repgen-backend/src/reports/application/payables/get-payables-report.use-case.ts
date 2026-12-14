import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from '@nestjs/cache-manager';
import { FileMakerService } from '../../../filemaker/filemaker.service';
import { GetBankPermissionsUseCase } from '../../../user/application';
import { LoggerService } from '../../../common/logger';
import type { FileMakerCondition } from '../../../filemaker/ifilemaker';
import type {
  PayablesResponse,
  ReportPayablesRecord,
  ReportPayablesSupplierRecord,
} from '../../domain/payables';
import {
  APLICACIONES,
  BAN,
  LAYOUT_BANCOS,
  LAYOUT_FACTURAS,
  PAGOS_COMPRA,
  buildBancosQuery,
  buildFacturasQuery,
  cleanPayablesData,
  resumirPorProveedor,
} from '../../infrastructure/payables';
import { getBankBaseFilters } from '../../infrastructure/banks/banks.permissions.filter';
import { fetchCached } from '../shared/report-cache';
import { cleanOrThrow, findAllRecords } from '../shared/report-query';
import { validarCorte } from '../shared/report-corte';
import {
  PaginasCorte,
  type CrudosCorte,
  type FuenteCorte,
  type PaginaCorte,
  type PaginaCorteResponse,
} from '../shared/report-corte-paginas';

// ponytail: tope por portal; una compra o un cargo con más aplicaciones se recortaría.
const PORTAL_LIMIT = 99999;

type Crudos = CrudosCorte;

/**
 * Cuentas por pagar a una fecha de corte: consulta Facturas (compras) y
 * Bancos y reconstruye el saldo al cierre de ese día. La vista por proveedor
 * suma el detalle; las dos comparten la misma consulta en caché.
 * Ficha: docs/reports/fichas/payables/payables.md
 */
@Injectable()
export class GetPayablesReportUseCase {
  private readonly inFlight = new Map<string, Promise<Crudos>>();
  private readonly paginas = new PaginasCorte();

  constructor(
    private readonly fileMakerService: FileMakerService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly bankPermissions: GetBankPermissionsUseCase,
    private readonly logger: LoggerService,
  ) {}

  /** Detalle por compra y movimiento de banco. */
  async fetchReport(
    fechaCorte: string | undefined,
    dbName: string,
    user: number,
    refresh: boolean = false,
    role?: string,
  ): Promise<PayablesResponse<ReportPayablesRecord>> {
    const corte = validarCorte(fechaCorte);
    return {
      fechaCorte: corte,
      data: await this.detalle(corte, dbName, user, refresh, role),
    };
  }

  /** Resumen: una fila por proveedor con saldo, más los no identificados. */
  async fetchSupplierReport(
    fechaCorte: string | undefined,
    dbName: string,
    user: number,
    refresh: boolean = false,
    role?: string,
  ): Promise<PayablesResponse<ReportPayablesSupplierRecord>> {
    const corte = validarCorte(fechaCorte);
    const filas = await this.detalle(corte, dbName, user, refresh, role);
    return { fechaCorte: corte, data: resumirPorProveedor(filas, corte) };
  }

  /**
   * Lee una página de Facturas o de Bancos y la guarda; no devuelve filas. El
   * frontend pide así todas las páginas y luego el reporte normal, que las
   * encuentra ya leídas (ver PaginasCorte).
   */
  async fetchPage(
    fechaCorte: string | undefined,
    dbName: string,
    user: number,
    pagina: PaginaCorte,
    refresh: boolean = false,
    role?: string,
  ): Promise<PaginaCorteResponse> {
    const corte = validarCorte(fechaCorte);
    const key = this.clave(corte, dbName, user);
    if (!refresh && (await this.cacheManager.get(key))) {
      return { total: 0, listo: true };
    }
    const { layout, query, portalLimits } = await this.consulta(
      pagina.fuente,
      corte,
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
  private clave(corte: string, dbName: string, user: number): string {
    return `cxp_${corte}_${dbName}_${user}`;
  }

  /** Layout, find y portales de cada una de las dos búsquedas. */
  private async consulta(
    fuente: FuenteCorte,
    corte: string,
    dbName: string,
    user: number,
    role?: string,
  ): Promise<{
    layout: string;
    query: FileMakerCondition[];
    portalLimits: Record<string, number>;
  }> {
    if (fuente === 'facturas') {
      return {
        layout: LAYOUT_FACTURAS,
        query: buildFacturasQuery(corte),
        portalLimits: { [PAGOS_COMPRA.portal]: PORTAL_LIMIT },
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
      query: buildBancosQuery(corte, permisos),
      portalLimits: {
        [APLICACIONES.ingreso.portal]: PORTAL_LIMIT,
        [APLICACIONES.egreso.portal]: PORTAL_LIMIT,
      },
    };
  }

  private async detalle(
    corte: string,
    dbName: string,
    user: number,
    refresh: boolean,
    role?: string,
  ): Promise<ReportPayablesRecord[]> {
    // Se cachea lo crudo: las dos vistas comparten una sola consulta a FileMaker.
    const key = this.clave(corte, dbName, user);
    const load = async (): Promise<Crudos> => {
      const [facturas, bancos] = await Promise.all(
        (['facturas', 'bancos'] as const).map(async (fuente) => {
          const c = await this.consulta(fuente, corte, dbName, user, role);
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
      return { facturas, bancos };
    };
    // Si el frontend ya pidió todas las páginas, están leídas: no se vuelve a FileMaker.
    const leidas = this.paginas.tomar(key);
    if (leidas) await this.cacheManager.set(key, leidas);
    const { facturas, bancos } =
      leidas ??
      (await fetchCached(this.cacheManager, this.inFlight, key, load, refresh));
    return cleanOrThrow(
      this.logger,
      { tenant: dbName, report: 'cuentas-por-pagar' },
      () => cleanPayablesData(facturas, bancos, corte),
    );
  }
}
