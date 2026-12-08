import { Test, TestingModule } from '@nestjs/testing';
import { FileMakerService } from './filemaker.service';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from '../common/logger';
import {
  ForbiddenException,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';

/** Todas las bases que usan los tests; con espacios para probar el recorte. */
const ALLOWED_DATABASES =
  'db1, db2,dbA,dbB,dbC,dbD,dbE,dbF,dbN,dbP,dbS,dbT,dbU,dbX,../otra/db,Empresa Demo';

describe('FileMakerService', () => {
  let service: FileMakerService;
  const mockConfig = { get: jest.fn() } as unknown as ConfigService;
  const mockLogger = {
    log: jest.fn(),
    debug: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
  } as unknown as LoggerService;

  beforeEach(async () => {
    (mockConfig.get as jest.Mock).mockImplementation((key: string) => {
      if (key === 'FM_SERVER') return 'https://fm.example.com';
      if (key === 'FM_USERNAME') return 'user';
      if (key === 'FM_PASSWORD') return 'pass';
      if (key === 'FM_REQUEST_TIMEOUT_MS') return 5000;
      if (key === 'FM_DATABASES') return ALLOWED_DATABASES;
      return undefined;
    });

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FileMakerService,
        { provide: ConfigService, useValue: mockConfig },
        { provide: LoggerService, useValue: mockLogger },
      ],
    }).compile();

    service = module.get<FileMakerService>(FileMakerService);
    jest.clearAllMocks();
  });

  /** Servicio con algunas variables de entorno distintas a las del beforeEach. */
  const withConfig = (overrides: Record<string, unknown>) =>
    new FileMakerService(
      {
        get: (key: string) =>
          key in overrides
            ? overrides[key]
            : ((mockConfig.get as jest.Mock)(key) as unknown),
      } as unknown as ConfigService,
      mockLogger,
    );

  it('authFileMaker should return token when fetch ok', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      // json: async () => ({ response: { token: 'tkn' } }),
      json: () => ({ response: { token: 'tkn' } }),
    });

    const token = await service.authFileMaker('db1');
    expect(token).toBe('tkn');
  });

  describe('allowed databases (FM_DATABASES)', () => {
    it('refuses to start without FM_DATABASES', () => {
      const emptyConfig = {
        get: (key: string) => (key === 'FM_DATABASES' ? ' , ' : undefined),
      } as unknown as ConfigService;
      expect(() => new FileMakerService(emptyConfig, mockLogger)).toThrow(
        'FM_DATABASES is required',
      );
    });

    it('resolves names ignoring case and returns the canonical one', () => {
      expect(service.resolveDatabase('empresa demo')).toBe('Empresa Demo');
      expect(service.resolveDatabase('db2')).toBe('db2');
      expect(service.resolveDatabase('otra')).toBeUndefined();
    });

    it('never calls FileMaker for a database outside the list', async () => {
      const fetchMock = jest.fn();
      global.fetch = fetchMock;

      await expect(
        service.findRecords('Otra Empresa', 'layout', [{ f: 'v' }]),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  it('authFileMaker should throw on non-ok response', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
    });
    await expect(service.authFileMaker('db2')).rejects.toBeInstanceOf(
      InternalServerErrorException,
    );
  });

  it('findRecords should authenticate and return data', async () => {
    // auth response then find response
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tkn1' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => ({
          response: { data: [{ fieldData: { sample: 'x' }, recordId: 'r1' }] },
        }),
      });

    const res = await service.findRecords(
      'dbA',
      'layoutA',
      [{ sample: 'x' }],
      1,
      10,
    );
    expect(res.response.data[0].fieldData.sample).toBe('x');
  });

  it('findRecords should send portal limits in the find body', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tp' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { data: [] } }),
      });
    global.fetch = fetchMock;

    await service.findRecords('dbP', 'l', [{ f: 'v' }], 1, 10, 'reportes', {
      PagosVenta: 5000,
    });

    const body = JSON.parse(
      (fetchMock.mock.calls as [string, RequestInit][])[1][1].body as string,
    ) as Record<string, unknown>;
    expect(body['limit.PagosVenta']).toBe(5000);
  });

  it('findRecords should retry on 401 and succeed after reauth', async () => {
    // sequence: auth1, find->401, auth2, find->ok
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 't1' } }),
      })
      .mockResolvedValueOnce({ ok: false, status: 401, json: () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 't2' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => ({
          response: { data: [{ fieldData: { val: 'ok' }, recordId: 'r2' }] },
        }),
      });

    const res = await service.findRecords('dbB', 'layoutB', [{ f: 'v' }]);
    expect(res.response.data[0].fieldData.val).toBe('ok');
  });

  it('deleteRecord should retry on 401 and succeed', async () => {
    // auth1 (initial), delete->401, auth2, delete->ok
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'ta' } }),
      })
      .mockResolvedValueOnce({ ok: false, status: 401, json: () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tb' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ message: { code: '0' } }),
      });

    await expect(
      service.deleteRecord('dbC', 'layoutC', 'rec1'),
    ).resolves.toBeUndefined();
  });

  it('createRecord should authenticate and return the new recordId', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tk' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { recordId: 'r10', modId: '0' } }),
      });

    const res = await service.createRecord('dbD', 'layoutD', { campo: 'x' });
    expect(res.response.recordId).toBe('r10');
  });

  it('createRecord should throw on non-ok response', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tk' } }),
      })
      .mockResolvedValueOnce({ ok: false, status: 500, statusText: 'Error' });

    await expect(
      service.createRecord('dbD', 'layoutD', { campo: 'x' }),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });

  it('editRecord should retry on 401 and return modId', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'te1' } }),
      })
      .mockResolvedValueOnce({ ok: false, status: 401, json: () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'te2' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { modId: '3' } }),
      });

    const res = await service.editRecord('dbE', 'layoutE', 'rec9', {
      campo: 'y',
    });
    expect(res.response.modId).toBe('3');
  });

  it('findRecords should return empty data when FileMaker reports no records (code 401)', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tn' } }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: () => ({
          messages: [{ code: '401', message: 'No records match' }],
        }),
      });

    const res = await service.findRecords('dbN', 'layoutN', [{ f: 'v' }]);
    expect(res.response.data).toEqual([]);
    expect(res.response.dataInfo.foundCount).toBe(0);
  });

  it('findRecords should throw on a real FileMaker error instead of returning empty data', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tx' } }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: () => ({
          messages: [{ code: '102', message: 'Field is missing' }],
        }),
      });

    await expect(
      service.findRecords('dbX', 'layoutX', [{ f: 'v' }]),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });

  it('should encode the database name so a tenant cannot alter the URL path', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tu' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { data: [] } }),
      });
    global.fetch = fetchMock;

    await service.findRecords('../otra/db', 'layout', [{ f: 'v' }]);

    const findUrl = (fetchMock.mock.calls as string[][])[1][0];
    expect(findUrl).toBe(
      'https://fm.example.com/fmi/data/vLatest/databases/..%2Fotra%2Fdb/layouts/layout/_find',
    );
  });

  describe('sessions by use', () => {
    const tokenResponse = (token: string) => ({
      ok: true,
      json: () => ({ response: { token } }),
    });
    const findResponse = {
      ok: true,
      status: 200,
      json: () => ({ response: { data: [] } }),
    };
    const isLogin = (url: string) => url.endsWith('/sessions');
    const bearerTokens = (fetchMock: jest.Mock) =>
      (fetchMock.mock.calls as [string, RequestInit][])
        .filter(([url]) => !isLogin(url))
        .map(
          ([, init]) => (init.headers as Record<string, string>).Authorization,
        );

    it('opens one session per use for the same tenant', async () => {
      const fetchMock = jest
        .fn()
        .mockResolvedValueOnce(tokenResponse('tErp'))
        .mockResolvedValueOnce(findResponse)
        .mockResolvedValueOnce(tokenResponse('tRep'))
        .mockResolvedValueOnce(findResponse);
      global.fetch = fetchMock;

      await service.findRecords('dbS', 'l', [{ f: 'v' }]);
      await service.findRecords('dbS', 'l', [{ f: 'v' }], 1, 10, 'reportes');

      expect(bearerTokens(fetchMock)).toEqual(['Bearer tErp', 'Bearer tRep']);
    });

    it('a 401 on the reports session keeps the erp token', async () => {
      const fetchMock = jest
        .fn()
        .mockResolvedValueOnce(tokenResponse('tErp'))
        .mockResolvedValueOnce(findResponse)
        .mockResolvedValueOnce(tokenResponse('tRep1'))
        .mockResolvedValueOnce({ ok: false, status: 401, json: () => ({}) })
        .mockResolvedValueOnce(tokenResponse('tRep2'))
        .mockResolvedValueOnce(findResponse)
        .mockResolvedValueOnce(findResponse);
      global.fetch = fetchMock;

      await service.findRecords('dbT', 'l', [{ f: 'v' }]);
      await service.findRecords('dbT', 'l', [{ f: 'v' }], 1, 10, 'reportes');
      await service.findRecords('dbT', 'l', [{ f: 'v' }]);

      expect(bearerTokens(fetchMock)).toEqual([
        'Bearer tErp',
        'Bearer tRep1',
        'Bearer tRep2',
        'Bearer tErp',
      ]);
    });

    it('with a pool of one, concurrent calls share one session', async () => {
      const pooled = withConfig({ FM_POOL_REPORTES: '1' });
      const fetchMock = jest.fn((url: string) =>
        Promise.resolve(isLogin(url) ? tokenResponse('tOne') : findResponse),
      );
      global.fetch = fetchMock as unknown as typeof fetch;

      await Promise.all([
        pooled.findRecords('dbU', 'l', [{ f: 'v' }], 1, 10, 'reportes'),
        pooled.findRecords('dbU', 'l', [{ f: 'w' }], 1, 10, 'reportes'),
      ]);

      const logins = fetchMock.mock.calls.filter(([url]) => isLogin(url));
      expect(logins).toHaveLength(1);
    });
  });

  describe('session pool', () => {
    /** Sesiones numeradas t1, t2…; cada find responde con lo que devuelva `find`. */
    const routedFetch = (
      find: (url: string, init: RequestInit) => Promise<unknown> = () =>
        Promise.resolve(findResponse),
    ) => {
      let n = 0;
      return jest.fn((url: string, init: RequestInit) =>
        url.endsWith('/sessions')
          ? Promise.resolve(tokenResponse(`t${++n}`))
          : find(url, init),
      );
    };
    const tokenResponse = (token: string) => ({
      ok: true,
      json: () => ({ response: { token } }),
    });
    const findResponse = {
      ok: true,
      status: 200,
      json: () => ({ response: { data: [] } }),
    };
    /** Find que tarda `ms` y, como fetch, se cancela con la señal de abort. */
    const slowFind = (ms: number) => (_url: string, init: RequestInit) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve(findResponse), ms);
        init.signal?.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(new Error('aborted'));
        });
      });
    const isLogin = (url: string) => url.endsWith('/sessions');
    const bearer = (init: RequestInit) =>
      (init.headers as Record<string, string>).Authorization;
    const finds = (fetchMock: jest.Mock) =>
      (fetchMock.mock.calls as [string, RequestInit][]).filter(
        ([url, init]) => !isLogin(url) && init.method !== 'DELETE',
      );
    const report = (svc: FileMakerService, db = 'dbS') =>
      svc.findRecords(db, 'l', [{ f: 'v' }], 1, 10, 'reportes');

    it('opens up to the pool size and reuses sessions after that', async () => {
      const fetchMock = routedFetch();
      global.fetch = fetchMock as unknown as typeof fetch;

      await Promise.all([report(service), report(service), report(service)]);

      const logins = fetchMock.mock.calls.filter(([url]) => isLogin(url));
      expect(logins).toHaveLength(2);
      const tokens = new Set(finds(fetchMock).map(([, init]) => bearer(init)));
      expect(tokens).toEqual(new Set(['Bearer t1', 'Bearer t2']));
    });

    it('a 401 replaces only the session that failed', async () => {
      let expired: string | undefined;
      const fetchMock = routedFetch((_url, init) => {
        if (!expired && bearer(init) === 'Bearer t1') {
          expired = bearer(init);
          return Promise.resolve({ ok: false, status: 401, json: () => ({}) });
        }
        return Promise.resolve(findResponse);
      });
      global.fetch = fetchMock as unknown as typeof fetch;

      // Abre t1 y t2; t1 expira en su primer uso.
      await Promise.all([report(service), report(service)]);
      await report(service);
      await report(service);

      const logins = fetchMock.mock.calls.filter(([url]) => isLogin(url));
      // t1 se descartó y se reemplazó por t3; t2 siguió en uso.
      expect(logins).toHaveLength(3);
      const used = finds(fetchMock).map(([, init]) => bearer(init));
      expect(used).toContain('Bearer t2');
      expect(used.filter((t) => t === 'Bearer t1')).toHaveLength(1);
    });

    it('erp calls do not wait for a running report', async () => {
      const fetchMock = routedFetch((url) =>
        url.includes('/layouts/lento/')
          ? slowFind(200)(url, {})
          : Promise.resolve(findResponse),
      );
      global.fetch = fetchMock as unknown as typeof fetch;

      const reporte = service.findRecords(
        'dbS',
        'lento',
        [{ f: 'v' }],
        1,
        10,
        'reportes',
      );
      const start = Date.now();
      await service.findRecords('dbS', 'rapido', [{ f: 'v' }]);
      expect(Date.now() - start).toBeLessThan(100);
      await reporte;
    });

    it('the timeout counts from when the call has a session', async () => {
      // Cada find tarda 60 ms y el límite es 100 ms; el segundo espera 60 ms
      // en fila, así que con el reloj desde el envío habría pasado de 100.
      const pooled = withConfig({
        FM_POOL_REPORTES: '1',
        FM_REQUEST_TIMEOUT_MS: 100,
      });
      global.fetch = routedFetch(slowFind(60)) as unknown as typeof fetch;

      await expect(
        Promise.all([report(pooled), report(pooled)]),
      ).resolves.toHaveLength(2);
    });

    it('answers 503 when no session frees up in time', async () => {
      const pooled = withConfig({
        FM_POOL_REPORTES: '1',
        FM_POOL_WAIT_MS: '20',
      });
      global.fetch = routedFetch(slowFind(100)) as unknown as typeof fetch;

      const first = report(pooled);
      await expect(report(pooled)).rejects.toBeInstanceOf(
        ServiceUnavailableException,
      );
      await first;
    });

    it('closes an idle session of another tenant when at the global cap', async () => {
      const pooled = withConfig({ FM_MAX_SESSIONS: '1' });
      const fetchMock = routedFetch();
      global.fetch = fetchMock as unknown as typeof fetch;

      await report(pooled, 'dbA');
      await report(pooled, 'dbB');

      const closed = (fetchMock.mock.calls as [string, RequestInit][]).filter(
        ([, init]) => init.method === 'DELETE',
      );
      expect(closed.map(([url]) => url)).toEqual([
        'https://fm.example.com/fmi/data/vLatest/databases/dbA/sessions/t1',
      ]);
    });

    it('waits when the global cap is reached and no session is idle', async () => {
      const pooled = withConfig({
        FM_MAX_SESSIONS: '1',
        FM_POOL_WAIT_MS: '20',
      });
      global.fetch = routedFetch(slowFind(100)) as unknown as typeof fetch;

      const busy = report(pooled, 'dbA');
      await expect(report(pooled, 'dbB')).rejects.toBeInstanceOf(
        ServiceUnavailableException,
      );
      await busy;
    });
  });

  it('getRecord should authenticate and return the record data', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({ response: { token: 'tg' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => ({
          response: { data: [{ fieldData: { campo: 'z' }, recordId: 'r20' }] },
        }),
      });

    const res = await service.getRecord('dbF', 'layoutF', 'r20');
    expect(res.response.data[0].fieldData.campo).toBe('z');
  });
});
