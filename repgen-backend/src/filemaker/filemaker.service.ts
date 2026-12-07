import {
  ForbiddenException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type {
  GetTokenResponse,
  FindRecordsResult,
  GetRecordResponse,
  FileMakerCondition,
  CreateRecordResponse,
  EditRecordResponse,
  FileMakerErrorBody,
} from './ifilemaker';
import { LoggerService } from '../common/logger/';

/** Código de FileMaker para "ningún registro coincide": un find vacío, no un error. */
const FM_NO_RECORDS_MATCH = '401';

/**
 * Cada sesión de la Data API atiende en fila: una llamada corta espera a que
 * termine un reporte de la misma sesión. Por eso los reportes usan las suyas.
 */
export type FmSessionUse = 'erp' | 'reportes';

/** Sesiones abiertas de una empresa para un uso; cada token atiende una llamada a la vez. */
type SessionPool = { dbName: string; idle: string[]; size: number };

/**
 * Servicio para interactuar con la API de FileMaker.
 * Proporciona métodos para autenticarse y realizar operaciones sobre registros en FileMaker.
 * Este servicio maneja la autenticación y el almacenamiento del token de sesión,
 * así como la lógica para reintentar las consultas en caso de que el token haya expirado.
 */
@Injectable()
export class FileMakerService {
  //Variables para entorno .env
  private readonly fmServer: string;
  private readonly username: string;
  private readonly password: string;
  private readonly requestTimeoutMs: number;
  private readonly authCooldownMs: number;
  /** Bases permitidas (FM_DATABASES), por nombre en minúsculas → nombre canónico. */
  private readonly databases: Map<string, string>;

  private readonly poolSize: Record<FmSessionUse, number>;
  private readonly maxSessions: number;
  private readonly poolWaitMs: number;

  // Llave de sessionKey: un pool de sesiones por empresa y uso.
  private pools: Map<string, SessionPool> = new Map();
  private totalSessions = 0;
  /** Llamadas esperando sesión; se despiertan cuando una se libera o se descarta. */
  private waiters: Set<() => void> = new Set();
  private authNextAttemptTime: Map<string, number> = new Map();

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: LoggerService,
  ) {
    this.fmServer = this.configService.get<string>('FM_SERVER') ?? '';
    this.username = this.configService.get<string>('FM_USERNAME') ?? '';
    this.password = this.configService.get<string>('FM_PASSWORD') ?? '';
    // Un reporte de un rango grande tarda cerca de un minuto en FileMaker.
    this.requestTimeoutMs =
      this.configService.get<number>('FM_REQUEST_TIMEOUT_MS') ?? 120000;
    this.authCooldownMs =
      this.configService.get<number>('FM_AUTH_COOLDOWN_MS') ?? 5000;
    // Las variables de entorno llegan como texto.
    const num = (key: string, fallback: number) =>
      Number(this.configService.get<string | number>(key) ?? fallback);
    this.poolSize = {
      erp: num('FM_POOL_ERP', 3),
      reportes: num('FM_POOL_REPORTES', 2),
    };
    // Red de seguridad, no un límite de licencia: FileMaker Server acepta hasta
    // 1000 sesiones de la Data API. Lo que cuida al servidor es el tamaño de
    // cada pool. ponytail: límite en memoria; sirve con una sola instancia del
    // backend (instance_count: 1). Con más, repartirlo o llevarlo a Redis.
    this.maxSessions = num('FM_MAX_SESSIONS', 100);
    this.poolWaitMs = num('FM_POOL_WAIT_MS', 60000);

    // ponytail: lista en una variable; se vuelve un mapa tenant → credenciales
    // cuando cada tenant tenga su propia cuenta de servicio.
    const names = (this.configService.get<string>('FM_DATABASES') ?? '')
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
    if (names.length === 0) {
      throw new Error(
        'FM_DATABASES is required: lista de bases de FileMaker permitidas, separadas por coma',
      );
    }
    this.databases = new Map(names.map((name) => [name.toLowerCase(), name]));
  }

  /**
   * Nombre canónico de la base si está en FM_DATABASES, o undefined. Compara
   * sin distinguir mayúsculas para que "empresa" y "Empresa" sean el mismo tenant.
   */
  resolveDatabase(dbName: string): string | undefined {
    return this.databases.get(dbName.toLowerCase());
  }

  private async fetchWithTimeout(
    url: string,
    init: RequestInit,
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      this.requestTimeoutMs,
    );

    try {
      return await fetch(url, {
        ...init,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * URL de la base de datos en la Data API. dbName y layout se codifican porque
   * el tenant llega del cliente: sin codificar, un "/" o ".." cambiaría la ruta.
   */
  private databaseUrl(dbName: string, path = ''): string {
    return `${this.fmServer}/fmi/data/vLatest/databases/${encodeURIComponent(dbName)}${path}`;
  }

  private layoutPath(layout: string, path = ''): string {
    return `/layouts/${encodeURIComponent(layout)}${path}`;
  }

  private sessionKey(dbName: string, use: FmSessionUse): string {
    return `${dbName}:${use}`;
  }

  /**
   * Abre una sesión nueva de la Data API y devuelve su token. El pool decide
   * cuándo abrir una; las llamadas normales pasan por `acquire`.
   * @param use El uso al que pertenece la sesión (para el bloqueo tras fallar).
   * @returns Promise<string> El token de sesión de FileMaker.
   */
  async authFileMaker(
    dbName: string,
    use: FmSessionUse = 'erp',
  ): Promise<string> {
    this.assertAllowed(dbName);
    const key = this.sessionKey(dbName, use);
    const nextAttemptTime = this.authNextAttemptTime.get(key) || 0;
    if (Date.now() < nextAttemptTime) {
      this.logger.warn(
        `Intento de autenticación bloqueado para la base de datos ${dbName}. Próximo intento permitido en ${new Date(
          nextAttemptTime,
        ).toISOString()}`,
      );
      throw new InternalServerErrorException(
        `Autenticación temporalmente bloqueada para la base de datos ${dbName} por múltiples intentos fallidos.`,
      );
    }

    const credentials = Buffer.from(
      `${this.username}:${this.password}`,
    ).toString('base64');

    try {
      const response = await this.fetchWithTimeout(
        this.databaseUrl(dbName, '/sessions'),
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${credentials}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (!response.ok) {
        throw new InternalServerErrorException(
          `Error al autenticar con FileMaker en ${dbName}`,
        );
      }
      const data = (await response.json()) as GetTokenResponse;
      this.logger.log(`Sesión ${use} abierta para la base de datos ${dbName}`);
      return data.response.token;
    } catch (err) {
      this.authNextAttemptTime.set(key, Date.now() + this.authCooldownMs);
      this.logger.error(`Error al autenticar con FileMaker`, err as Error, {
        tenant: dbName,
      });
      throw err;
    }
  }

  /**
   * Toda llamada a la Data API pasa por aquí: una base fuera de la lista
   * nunca recibe una petición, venga del login o de un JWT ya emitido.
   */
  private assertAllowed(dbName: string): void {
    if (!this.resolveDatabase(dbName)) {
      this.logger.warn(`Base de datos no permitida: ${dbName}`);
      throw new ForbiddenException('Base de datos no permitida');
    }
  }

  /**
   * Toma una sesión libre del pool de `dbName + use`. Si no hay, abre otra
   * mientras el pool y el total lo permitan (cerrando una ociosa de otro pool
   * si hace falta); si no, espera a que alguna se libere, hasta FM_POOL_WAIT_MS.
   */
  private async acquire(dbName: string, use: FmSessionUse): Promise<string> {
    this.assertAllowed(dbName);
    const key = this.sessionKey(dbName, use);
    let pool = this.pools.get(key);
    if (!pool) {
      pool = { dbName, idle: [], size: 0 };
      this.pools.set(key, pool);
    }
    const deadline = Date.now() + this.poolWaitMs;

    for (;;) {
      const token = pool.idle.pop();
      if (token) return token;

      if (
        pool.size < this.poolSize[use] &&
        (this.totalSessions < this.maxSessions || this.closeIdleSession())
      ) {
        pool.size++;
        this.totalSessions++;
        try {
          return await this.authFileMaker(dbName, use);
        } catch (error) {
          pool.size--;
          this.totalSessions--;
          this.wakeWaiters();
          throw error;
        }
      }
      await this.waitForSession(deadline, dbName);
    }
  }

  /** Devuelve la sesión al pool y despierta a quien la espere. */
  private release(key: string, token: string): void {
    this.pools.get(key)?.idle.push(token);
    this.wakeWaiters();
  }

  /**
   * Saca del pool una sesión que ya no sirve (401) o quedó en estado
   * desconocido (timeout, red). ponytail: no se cierra en FileMaker; la
   * cierra él solo a los 15 minutos sin uso.
   */
  private discard(key: string): void {
    const pool = this.pools.get(key);
    if (pool) pool.size--;
    this.totalSessions--;
    this.wakeWaiters();
  }

  /** Cierra una sesión ociosa de cualquier pool para dejar lugar a otra. */
  private closeIdleSession(): boolean {
    for (const pool of this.pools.values()) {
      const token = pool.idle.pop();
      if (!token) continue;
      pool.size--;
      this.totalSessions--;
      // Sin esperar: si falla, FileMaker la cierra al expirar.
      this.fetchWithTimeout(
        this.databaseUrl(pool.dbName, `/sessions/${encodeURIComponent(token)}`),
        { method: 'DELETE' },
      ).catch(() => undefined);
      return true;
    }
    return false;
  }

  private waitForSession(deadline: number, dbName: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => {
          this.waiters.delete(waiter);
          this.logger.warn('Sin sesión de FileMaker disponible a tiempo', {
            tenant: dbName,
          });
          reject(
            new ServiceUnavailableException(
              'FileMaker está ocupado, intenta de nuevo',
            ),
          );
        },
        Math.max(0, deadline - Date.now()),
      );
      const waiter = () => {
        clearTimeout(timer);
        resolve();
      };
      this.waiters.add(waiter);
    });
  }

  // ponytail: despierta a todos y cada uno vuelve a intentar; con pools de
  // pocas sesiones basta. Una cola por pool si hubiera decenas esperando.
  private wakeWaiters(): void {
    const waiters = [...this.waiters];
    this.waiters.clear();
    waiters.forEach((wake) => wake());
  }

  /**
   * Único punto de salida hacia la Data API para operaciones con token:
   * toma una sesión del pool, reautentica una sola vez si FileMaker responde
   * 401 (token expirado o inválido) y convierte cualquier error de FileMaker
   * en una excepción, en vez de devolverlo como datos. El timeout cuenta desde
   * que la llamada tiene sesión, no mientras espera en fila.
   * @param noRecordsResult Si se indica, el código FM 401 ("no records match")
   * se devuelve como este resultado vacío en lugar de lanzar.
   * @param use La sesión de FileMaker que atiende la operación.
   */
  private async request<T>(
    dbName: string,
    path: string,
    init: RequestInit,
    noRecordsResult?: T,
    use: FmSessionUse = 'erp',
  ): Promise<T> {
    const key = this.sessionKey(dbName, use);
    const send = (token: string): Promise<Response> =>
      this.fetchWithTimeout(this.databaseUrl(dbName, path), {
        ...init,
        headers: { ...init.headers, Authorization: `Bearer ${token}` },
      });

    let token: string | undefined;
    let response: Response;
    try {
      token = await this.acquire(dbName, use);
      response = await send(token);
      if (response.status === 401) {
        this.discard(key);
        token = undefined;
        token = await this.acquire(dbName, use);
        response = await send(token);
      }
    } catch (error) {
      if (token) this.discard(key);
      if (error instanceof HttpException) throw error;
      this.logger.error('No se pudo conectar con FileMaker', error as Error, {
        tenant: dbName,
        path,
      });
      throw new InternalServerErrorException(
        'No se pudo conectar con FileMaker',
      );
    }
    // La respuesta ya llegó: la sesión queda libre mientras se lee el cuerpo.
    if (token) this.release(key, token);

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      body = undefined;
    }

    if (response.ok) return body as T;

    const fmMessage = (body as FileMakerErrorBody | undefined)?.messages?.[0];
    if (
      noRecordsResult !== undefined &&
      fmMessage?.code === FM_NO_RECORDS_MATCH
    ) {
      return noRecordsResult;
    }

    this.logger.error(
      `FileMaker respondió ${response.status} (código ${fmMessage?.code ?? 'desconocido'}) en ${init.method} ${path}`,
      undefined,
      {
        tenant: dbName,
        status: response.status,
        fmCode: fmMessage?.code,
        fmMessage: fmMessage?.message,
      },
    );
    throw new InternalServerErrorException(
      'Error al comunicarse con FileMaker',
    );
  }

  private emptyFindResult(dbName: string, layout: string): FindRecordsResult {
    return {
      response: {
        data: [],
        dataInfo: {
          database: dbName,
          layout,
          table: '',
          totalRecordCount: 0,
          foundCount: 0,
          returnedCount: 0,
        },
      },
    };
  }

  /**
   * Obtiene todos los registros de una base de datos y layout.
   * @param dbName El nombre de la base de datos en FileMaker.
   * @param layout El nombre del layout en FileMaker.
   * @param limit Máximo de registros (la Data API devuelve 100 si no se indica).
   * @returns Promise<FindRecordsResult> El resultado de la búsqueda.
   */
  async getAllRecords(
    dbName: string,
    layout: string,
    limit?: number,
  ): Promise<FindRecordsResult> {
    return this.request<FindRecordsResult>(
      dbName,
      this.layoutPath(layout, limit ? `/records?_limit=${limit}` : '/records'),
      { method: 'GET' },
      this.emptyFindResult(dbName, layout),
    );
  }

  /**
   * Realiza una búsqueda de registros en FileMaker.
   * @param dbName El nombre de la base de datos en FileMaker donde se realizará la búsqueda.
   * @param layout El nombre del layout en FileMaker donde se realizará la búsqueda.
   * @param query Un array de objetos que representan los criterios de búsqueda. Cada objeto debe tener la estructura { fieldName: value }.
   * @param offset El número de registro desde el cual comenzar a devolver resultados (paginación). Por defecto es 1.
   * @param limit El número máximo de registros a devolver. Por defecto es 50.
   * @param use La sesión de FileMaker; una búsqueda pesada debe usar 'reportes'.
   * @param portalLimits Renglones máximos por portal ({ nombrePortal: n }). La
   * Data API devuelve solo 50 por portal si no se indica.
   * @returns Promise<FindRecordsResult> El resultado de la búsqueda; vacío si ningún registro coincide.
   */
  async findRecords(
    dbName: string,
    layout: string,
    query: FileMakerCondition[],
    offset: number = 1,
    limit: number = 50,
    use: FmSessionUse = 'erp',
    portalLimits: Record<string, number> = {},
  ): Promise<FindRecordsResult> {
    const portalBody = Object.fromEntries(
      Object.entries(portalLimits).map(([portal, n]) => [`limit.${portal}`, n]),
    );
    const result = await this.request<FindRecordsResult>(
      dbName,
      this.layoutPath(layout, '/_find'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, offset, limit, ...portalBody }),
      },
      this.emptyFindResult(dbName, layout),
      use,
    );
    this.logger.log(
      `Búsqueda realizada en la base de datos ${dbName} con layout ${layout}. Registros: ${result?.response?.data?.length ?? 0}`,
    );
    return result;
  }

  async getRecord(
    dbName: string,
    layout: string,
    recordId: string,
  ): Promise<GetRecordResponse> {
    return this.request<GetRecordResponse>(
      dbName,
      this.layoutPath(layout, `/records/${encodeURIComponent(recordId)}`),
      { method: 'GET' },
    );
  }

  async createRecord(
    dbName: string,
    layout: string,
    fieldData: Record<string, unknown>,
  ): Promise<CreateRecordResponse> {
    const result = await this.request<CreateRecordResponse>(
      dbName,
      this.layoutPath(layout, '/records'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fieldData }),
      },
    );
    this.logger.log(
      `Registro creado en la base de datos ${dbName}, layout ${layout}, recordId ${result.response.recordId}`,
    );
    return result;
  }

  async editRecord(
    dbName: string,
    layout: string,
    recordId: string,
    fieldData: Record<string, unknown>,
  ): Promise<EditRecordResponse> {
    const result = await this.request<EditRecordResponse>(
      dbName,
      this.layoutPath(layout, `/records/${encodeURIComponent(recordId)}`),
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fieldData }),
      },
    );
    this.logger.log(
      `Registro ${recordId} editado en la base de datos ${dbName}`,
    );
    return result;
  }

  async deleteRecord(
    dbName: string,
    layout: string,
    recordId: string,
  ): Promise<void> {
    await this.request<unknown>(
      dbName,
      this.layoutPath(layout, `/records/${encodeURIComponent(recordId)}`),
      { method: 'DELETE' },
    );
    this.logger.log(
      `Registro ${recordId} eliminado en la base de datos ${dbName}`,
    );
  }
}
