import { Controller, Request, Post, Body, HttpCode } from '@nestjs/common';
import {
  GetBankComplementsReportUseCase,
  GetBankReportUseCase,
  GetCashInflowsReportUseCase,
  GetCashOutflowsReportUseCase,
  GetPayablesReportUseCase,
  GetPurchaseItemsReportUseCase,
  GetPurchasesReportUseCase,
  GetReceivablesReportUseCase,
  GetSalesReportUseCase,
  GetSalesitemReportUseCase,
} from '../application';
import type { ReportResponse } from '../application';
import type {
  PayablesResponse,
  ReportPayablesRecord,
  ReportPayablesSupplierRecord,
  ReceivablesResponse,
  ReportBankComplementRecord,
  ReportBankRecord,
  ReportCashInflowRecord,
  ReportCashOutflowRecord,
  ReportPurchaseItemRecord,
  ReportPurchaseRecord,
  ReportReceivablesClientRecord,
  ReportReceivablesRecord,
  ReportSalesRecord,
  ReportSalesItemRecord,
} from '../domain';
import type { AuthenticatedRequest } from '../../auth/guards/ijwt';
import { Throttle } from '@nestjs/throttler/dist/throttler.decorator';
import { SearchCorteDto, SearchPagedReportDto, SearchReportDto } from './dto';
import type { PaginaCorteResponse } from '../application/shared/report-corte-paginas';

// Ventas y los reportes a fecha de corte se piden por páginas (hasta 4 a la
// vez, más el periodo de comparación): son decenas de peticiones por minuto.
const LIMITE_POR_PAGINAS = { default: { limit: 300, ttl: 60000 } };

/**
 * Cada endpoint devuelve todos los registros del rango de fechas que el
 * usuario puede ver; el filtrado y la paginación son del lado del cliente.
 */
@Controller('reports')
export class ReportsController {
  constructor(
    private readonly reportServiceBanks: GetBankReportUseCase,
    private readonly reportServiceSales: GetSalesReportUseCase,
    private readonly reportServiceSalesItem: GetSalesitemReportUseCase,
    private readonly reportServiceReceivables: GetReceivablesReportUseCase,
    private readonly reportServiceCashInflows: GetCashInflowsReportUseCase,
    private readonly reportServiceCashOutflows: GetCashOutflowsReportUseCase,
    private readonly reportServiceBankComplements: GetBankComplementsReportUseCase,
    private readonly reportServicePurchaseItems: GetPurchaseItemsReportUseCase,
    private readonly reportServicePurchases: GetPurchasesReportUseCase,
    private readonly reportServicePayables: GetPayablesReportUseCase,
  ) {}

  /** Compras aprobadas en el rango, un renglón por compra. */
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @Post('compras/buscar')
  @HttpCode(200)
  async getPurchasesReport(
    @Body() { dateRange, refresh }: SearchReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportPurchaseRecord>> {
    return this.reportServicePurchases.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
    );
  }

  /** Compras aprobadas en el rango, un renglón por concepto. */
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @Post('compras-conceptos/buscar')
  @HttpCode(200)
  async getPurchaseItemsReport(
    @Body() { dateRange, refresh }: SearchReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportPurchaseItemRecord>> {
    return this.reportServicePurchaseItems.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
    );
  }

  /** Bancos con un renglón por complemento (movimiento × conciliación × complemento). */
  @Throttle(LIMITE_POR_PAGINAS)
  @Post('bancos-complementos/buscar')
  @HttpCode(200)
  async getBankComplementsReport(
    @Body() { dateRange, refresh, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportBankComplementRecord>> {
    return this.reportServiceBankComplements.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
      limit ? { offset: offset ?? 1, limit } : undefined,
      req.role,
    );
  }

  /** Foto al día de corte (no un rango): saldos al cierre de ese día. */
  @Post('cuentas-por-cobrar/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getReceivablesReport(
    @Body() { fechaCorte, refresh, fuente, offset, limit }: SearchCorteDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<
    ReceivablesResponse<ReportReceivablesRecord> | PaginaCorteResponse
  > {
    if (fuente) {
      return this.reportServiceReceivables.fetchPage(
        fechaCorte,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceReceivables.fetchReport(
      fechaCorte,
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Cuentas por pagar al día de corte: compras y movimientos de banco con saldo. */
  @Post('cuentas-por-pagar/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getPayablesReport(
    @Body() { fechaCorte, refresh, fuente, offset, limit }: SearchCorteDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<PayablesResponse<ReportPayablesRecord> | PaginaCorteResponse> {
    if (fuente) {
      return this.reportServicePayables.fetchPage(
        fechaCorte,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServicePayables.fetchReport(
      fechaCorte,
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Cuentas por pagar por proveedor: el detalle sumado por proveedor. */
  @Post('cuentas-por-pagar-por-proveedor/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getPayablesSupplierReport(
    @Body() { fechaCorte, refresh, fuente, offset, limit }: SearchCorteDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<
    PayablesResponse<ReportPayablesSupplierRecord> | PaginaCorteResponse
  > {
    if (fuente) {
      return this.reportServicePayables.fetchPage(
        fechaCorte,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServicePayables.fetchSupplierReport(
      fechaCorte,
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Cuentas por cobrar por cliente: el detalle sumado por cliente. */
  @Post('cuentas-por-cobrar-por-cliente/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getReceivablesClientReport(
    @Body() { fechaCorte, refresh, fuente, offset, limit }: SearchCorteDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<
    ReceivablesResponse<ReportReceivablesClientRecord> | PaginaCorteResponse
  > {
    if (fuente) {
      return this.reportServiceReceivables.fetchPage(
        fechaCorte,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceReceivables.fetchClientReport(
      fechaCorte,
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  @Throttle(LIMITE_POR_PAGINAS)
  @Post('bancos/buscar')
  @HttpCode(200)
  async getBankReports(
    @Body() { dateRange, refresh, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportBankRecord>> {
    return this.reportServiceBanks.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
      limit ? { offset: offset ?? 1, limit } : undefined,
      req.role,
    );
  }

  @Post('ventas/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getSalesReports(
    @Body() { dateRange, refresh, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportSalesRecord>> {
    return this.reportServiceSales.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
      limit ? { offset: offset ?? 1, limit } : undefined,
    );
  }

  @Post('ventas-por-concepto/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getSalesItemReports(
    @Body() { dateRange, refresh, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportSalesItemRecord>> {
    return this.reportServiceSalesItem.fetchReport(
      dateRange,
      req.tenant,
      req.id,
      refresh,
      limit ? { offset: offset ?? 1, limit } : undefined,
    );
  }

  /** Ingresos por pago × factura. */
  @Post('flujo-efectivo-ingresos/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getCashInflowsReport(
    @Body()
    { dateRange, refresh, fuente, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportCashInflowRecord> | PaginaCorteResponse> {
    if (fuente && fuente !== 'registros') {
      return this.reportServiceCashInflows.fetchPage(
        dateRange,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceCashInflows.fetchReport(
      dateRange,
      'factura',
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Los mismos ingresos por pago × factura × concepto. */
  @Post('flujo-efectivo-ingresos-por-concepto/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getCashInflowsItemReport(
    @Body()
    { dateRange, refresh, fuente, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportCashInflowRecord> | PaginaCorteResponse> {
    if (fuente && fuente !== 'registros') {
      return this.reportServiceCashInflows.fetchPage(
        dateRange,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceCashInflows.fetchReport(
      dateRange,
      'concepto',
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Egresos por pago × factura de compra. */
  @Post('flujo-efectivo-egresos/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getCashOutflowsReport(
    @Body()
    { dateRange, refresh, fuente, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportCashOutflowRecord> | PaginaCorteResponse> {
    if (fuente && fuente !== 'registros') {
      return this.reportServiceCashOutflows.fetchPage(
        dateRange,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceCashOutflows.fetchReport(
      dateRange,
      'factura',
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }

  /** Los mismos egresos por pago × factura × concepto. */
  @Post('flujo-efectivo-egresos-por-concepto/buscar')
  @HttpCode(200)
  @Throttle(LIMITE_POR_PAGINAS)
  async getCashOutflowsItemReport(
    @Body()
    { dateRange, refresh, fuente, offset, limit }: SearchPagedReportDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ReportResponse<ReportCashOutflowRecord> | PaginaCorteResponse> {
    if (fuente && fuente !== 'registros') {
      return this.reportServiceCashOutflows.fetchPage(
        dateRange,
        req.tenant,
        req.id,
        { fuente, offset: offset ?? 1, limit: limit ?? 250 },
        refresh,
        req.role,
      );
    }
    return this.reportServiceCashOutflows.fetchReport(
      dateRange,
      'concepto',
      req.tenant,
      req.id,
      refresh,
      req.role,
    );
  }
}
