import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import type { Cache } from '@nestjs/cache-manager';
import type { FileMakerService } from '../../../filemaker/filemaker.service';
import type { GetBankPermissionsUseCase } from '../../../user/application';
import type { LoggerService } from '../../../common/logger';
import { hoyEnMexico } from '../../../common/utils';
import { GetPayablesReportUseCase } from './get-payables-report.use-case';

const vacio = { response: { data: [], dataInfo: { foundCount: 0 } } };

describe('GetPayablesReportUseCase', () => {
  const make = (findImpl = jest.fn().mockResolvedValue(vacio)) => {
    const store = new Map<string, unknown>();
    const cache = {
      get: (k: string) => Promise.resolve(store.get(k)),
      set: (k: string, v: unknown) => {
        store.set(k, v);
        return Promise.resolve();
      },
    } as unknown as Cache;
    const permisos = {
      getBankPermissions: jest.fn().mockResolvedValue({ banksNames: ['BBVA'] }),
    } as unknown as GetBankPermissionsUseCase;
    const logger = {
      error: jest.fn(),
      warn: jest.fn(),
    } as unknown as LoggerService;
    const fm = { findRecords: findImpl } as unknown as FileMakerService;
    return {
      useCase: new GetPayablesReportUseCase(fm, cache, permisos, logger),
      findImpl,
    };
  };

  it('sin fecha usa hoy en México y consulta los dos layouts con límite de portales', async () => {
    const { useCase, findImpl } = make();
    const res = await useCase.fetchReport(undefined, 'db', 1);

    expect(res).toEqual({ fechaCorte: hoyEnMexico(), data: [] });
    const layouts = findImpl.mock.calls.map((c: unknown[]) => c[1]);
    expect(layouts).toEqual(['apiExport_CxP_Facturas', 'apiExport_CxP_Bancos']);
    for (const call of findImpl.mock.calls as unknown[][]) {
      expect(Object.keys(call[6] as object).length).toBeGreaterThan(0);
    }
  });

  it('cachea por corte: la segunda consulta no va a FileMaker', async () => {
    const { useCase, findImpl } = make();
    await useCase.fetchReport('2026-07-15', 'db', 1);
    await useCase.fetchReport('2026-07-15', 'db', 1);
    expect(findImpl).toHaveBeenCalledTimes(2);
  });

  it('la vista por proveedor usa la misma consulta en caché que el detalle', async () => {
    const { useCase, findImpl } = make();
    await useCase.fetchReport('2026-07-15', 'db', 1);
    const res = await useCase.fetchSupplierReport('2026-07-15', 'db', 1);
    expect(res).toEqual({ fechaCorte: '2026-07-15', data: [] });
    expect(findImpl).toHaveBeenCalledTimes(2);
  });

  it('por páginas: lee cada página una vez y el reporte final no vuelve a FileMaker', async () => {
    const { useCase, findImpl } = make();
    const pagina = (fuente: 'facturas' | 'bancos') =>
      useCase.fetchPage('2026-07-15', 'db', 1, {
        fuente,
        offset: 1,
        limit: 50,
      });

    expect(await pagina('facturas')).toEqual({ total: 0 });
    expect(await pagina('bancos')).toEqual({ total: 0 });
    expect(
      findImpl.mock.calls.map((c: unknown[]) => [c[1], c[3], c[4], c[5]]),
    ).toEqual([
      ['apiExport_CxP_Facturas', 1, 50, 'reportes'],
      ['apiExport_CxP_Bancos', 1, 50, 'reportes'],
    ]);

    await useCase.fetchReport('2026-07-15', 'db', 1);
    expect(findImpl).toHaveBeenCalledTimes(2);
    // Ya en caché: pedir otra página avisa que no hace falta.
    expect(await pagina('facturas')).toEqual({ total: 0, listo: true });
    expect(findImpl).toHaveBeenCalledTimes(2);
  });

  it('rechaza una fecha futura o inválida', async () => {
    const { useCase } = make();
    await expect(
      useCase.fetchReport('2999-01-01', 'db', 1),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      useCase.fetchReport('2026-02-31', 'db', 1),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('un registro con formato inesperado responde 500', async () => {
    const malo = {
      response: {
        data: [{ recordId: '1', fieldData: {} }],
        dataInfo: { foundCount: 1 },
      },
    };
    const { useCase } = make(jest.fn().mockResolvedValue(malo));
    await expect(
      useCase.fetchReport('2026-07-15', 'db', 1),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });
});
