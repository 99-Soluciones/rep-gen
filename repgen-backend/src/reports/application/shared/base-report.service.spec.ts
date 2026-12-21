import {
  BaseReportService,
  type ReportConfig,
  type ReportLogger,
} from './base-report.service';
import type { Cache } from '@nestjs/cache-manager';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import type {
  FileMakerCondition,
  FindRecordsResult,
} from '../../../filemaker/ifilemaker';
import {
  FileMakerService,
  type FmSessionUse,
} from '../../../filemaker/filemaker.service';
import { FM_PAGE_SIZE } from './report-query';

class TestReportService extends BaseReportService<unknown, unknown> {}

const OCTOBER = { startDate: '2026-10-01', endDate: '2026-10-31' };
const FM_OCTOBER = '10/01/2026...10/31/2026';

const findResult = (data: FindRecordsResult['response']['data'] = []) => ({
  response: {
    data,
    dataInfo: {
      database: 'db',
      layout: 'layout',
      table: 't',
      totalRecordCount: data.length,
      foundCount: data.length,
      returnedCount: data.length,
    },
  },
});

describe('BaseReportService', () => {
  const makeService = (overrides?: Partial<ReportConfig<unknown, unknown>>) => {
    const findRecords = jest
      .fn<
        Promise<FindRecordsResult>,
        [string, string, FileMakerCondition[], number?, number?, FmSessionUse?]
      >()
      .mockResolvedValue(findResult());
    const fileMakerService = { findRecords } as unknown as FileMakerService;

    const store = new Map<string, unknown>();
    const cacheManager = {
      get: (key: string) => Promise.resolve(store.get(key)),
      set: (key: string, value: unknown) => {
        store.set(key, value);
        return Promise.resolve();
      },
    } as unknown as Cache;

    const logger: ReportLogger = {
      log: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const config: ReportConfig<unknown, unknown> = {
      layoutName: 'layout',
      cachePrefix: 'prefix_',
      dateField: ['date'],
      permissionFieldName: ['bankName'],
      cleanDataFunction: (rawData) => rawData,
      ...overrides,
    };

    const service = new TestReportService(
      fileMakerService,
      cacheManager,
      {},
      config,
      logger,
    );

    return { service, findRecords };
  };

  it('expands every permission condition across every date field', async () => {
    const { service, findRecords } = makeService({
      dateField: ['dateA', 'dateB'],
      permissionFiltersFunction: () =>
        Promise.resolve([{ bankName: '==BANCO_A' }, { bankName: '==BANCO_B' }]),
    });

    await service.fetchReport(OCTOBER, 'db', 123);

    expect(findRecords.mock.calls[0][2]).toEqual([
      { bankName: '==BANCO_A', dateA: FM_OCTOBER },
      { bankName: '==BANCO_A', dateB: FM_OCTOBER },
      { bankName: '==BANCO_B', dateA: FM_OCTOBER },
      { bankName: '==BANCO_B', dateB: FM_OCTOBER },
    ]);
  });

  it('queries only by date when the report has no permission filter', async () => {
    const { service, findRecords } = makeService();

    await service.fetchReport(OCTOBER, 'db', 123);

    expect(findRecords.mock.calls[0][2]).toEqual([{ date: FM_OCTOBER }]);
  });

  it('queries FileMaker on the reports session', async () => {
    const { service, findRecords } = makeService();

    await service.fetchReport(OCTOBER, 'db', 123);

    expect(findRecords.mock.calls[0][5]).toBe('reportes');
  });

  it('pages the find so a long range does not time out in FileMaker', async () => {
    const { service, findRecords } = makeService();
    const rows = (n: number) =>
      Array.from({ length: n }, (_, i) => ({
        fieldData: {},
        recordId: `${i}`,
      }));
    findRecords
      .mockResolvedValueOnce(findResult(rows(FM_PAGE_SIZE)))
      .mockResolvedValueOnce(findResult(rows(3)));

    const result = await service.fetchReport(OCTOBER, 'db', 1);

    expect(findRecords).toHaveBeenCalledTimes(2);
    expect(findRecords.mock.calls.map((c) => [c[3], c[4]])).toEqual([
      [1, FM_PAGE_SIZE],
      [1 + FM_PAGE_SIZE, FM_PAGE_SIZE],
    ]);
    expect(result.data).toHaveLength(FM_PAGE_SIZE + 3);
  });

  it('with a page, asks FileMaker only for that page and returns the found count', async () => {
    const { service, findRecords } = makeService();
    const page = findResult([{ fieldData: {}, recordId: 'r1' }]);
    page.response.dataInfo.foundCount = 2346;
    findRecords.mockResolvedValue(page);

    const result = await service.fetchReport(OCTOBER, 'db', 1, false, {
      offset: 251,
      limit: 250,
    });
    // otra página del mismo rango no reutiliza la caché de la primera
    await service.fetchReport(OCTOBER, 'db', 1, false, {
      offset: 501,
      limit: 250,
    });

    expect(result).toEqual({ data: page.response.data, total: 2346 });
    expect(findRecords.mock.calls.map((c) => [c[3], c[4], c[5]])).toEqual([
      [251, 250, 'reportes'],
      [501, 250, 'reportes'],
    ]);
  });

  it('armarAlFinal: pages are stored raw and the report is cleaned once, with all of them', async () => {
    const cleanDataFunction = jest.fn((rawData: unknown[]) =>
      [...rawData].reverse(),
    );
    const { service, findRecords } = makeService({
      cleanDataFunction,
      armarAlFinal: true,
    });
    const record = (recordId: string) => ({ fieldData: {}, recordId });
    const page = (ids: string[]) => {
      const result = findResult(ids.map(record));
      result.response.dataInfo.foundCount = 3;
      return result;
    };
    findRecords
      .mockResolvedValueOnce(page(['c']))
      .mockResolvedValueOnce(page(['a', 'b']));

    // Las páginas llegan en desorden y no traen filas.
    expect(
      await service.fetchReport(OCTOBER, 'db', 1, false, {
        offset: 3,
        limit: 2,
      }),
    ).toEqual({ data: [], total: 3 });
    await service.fetchReport(OCTOBER, 'db', 1, false, { offset: 1, limit: 2 });
    expect(cleanDataFunction).not.toHaveBeenCalled();

    const result = await service.fetchReport(OCTOBER, 'db', 1);

    expect(result.data).toEqual(['c', 'b', 'a'].map(record));
    expect(findRecords).toHaveBeenCalledTimes(2);
    // Ya armado y en caché: otra página avisa que no hace falta.
    expect(
      await service.fetchReport(OCTOBER, 'db', 1, false, {
        offset: 1,
        limit: 2,
      }),
    ).toEqual({ data: [], total: 0, listo: true });
  });

  it('does not share cached results between users of the same tenant', async () => {
    const { service, findRecords } = makeService();

    await service.fetchReport(OCTOBER, 'db', 1);
    await service.fetchReport(OCTOBER, 'db', 2);
    await service.fetchReport(OCTOBER, 'db', 1);

    // user 2 must hit FileMaker with its own permissions; user 1's repeat is cached
    expect(findRecords).toHaveBeenCalledTimes(2);
  });

  it('refresh skips the cache and replaces it', async () => {
    const { service, findRecords } = makeService();

    await service.fetchReport(OCTOBER, 'db', 1);
    await service.fetchReport(OCTOBER, 'db', 1, true);
    await service.fetchReport(OCTOBER, 'db', 1);

    expect(findRecords).toHaveBeenCalledTimes(2);
  });

  it('responds 500 instead of 400 when a FileMaker record does not match the schema', async () => {
    const { service, findRecords } = makeService({
      cleanDataFunction: () => {
        throw new BadRequestException('record invalido');
      },
    });
    findRecords.mockResolvedValue(
      findResult([{ fieldData: {}, recordId: 'r1' }]),
    );

    await expect(service.fetchReport(OCTOBER, 'db', 1)).rejects.toBeInstanceOf(
      InternalServerErrorException,
    );
  });
});
