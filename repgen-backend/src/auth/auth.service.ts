import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FileMakerService } from '../filemaker/filemaker.service';
import { ConfigService } from '@nestjs/config';
import type { ValidateTokenResult } from './iauth';
import { FileMakerCondition } from '../filemaker/ifilemaker';
import { apiAuthFieldMapJson } from './auth-field-map';
import { LoggerService } from '../common/logger/logger.service';
import { DEV_ROLE } from './dev-role';

@Injectable()
export class AuthService {
  private readonly master_key: string;
  private readonly isDevelopment: boolean;
  constructor(
    private jwtService: JwtService,
    private fileMakerService: FileMakerService,
    private logger: LoggerService,
    private configService: ConfigService,
  ) {
    this.master_key = this.configService.get<string>('MASTER_KEY') ?? '';
    // Lista blanca: si NODE_ENV falta o trae un typo, la master key queda apagada.
    this.isDevelopment =
      this.configService.get<string>('NODE_ENV') === 'development';
  }
  /**
   * De momento, simula la validación de un token proporcionado por FileMaker. En una implementación real,
   * esta función debería consultar a FileMaker para verificar la validez del token y obtener la información del usuario asociada.
   * Si el token es válido, se genera un nuevo JWT con la información del usuario y se devuelve junto con los detalles del usuario.
   * @param token El token proporcionado por FileMaker que se desea validar.
   * @returns Payload del JWT generado y la información del usuario si el token es válido, de lo contrario lanza una excepción de no autorizado.
   */
  async validateTokenFileMaker(
    token: string,
    dbName: string,
  ): Promise<ValidateTokenResult> {
    try {
      // Solo bases de FM_DATABASES, con su nombre canónico (las cachés por
      // tenant usan el nombre del JWT). Mismo 401 que un token inválido para
      // no revelar qué bases existen.
      const canonicalDb = this.fileMakerService.resolveDatabase(dbName);
      if (!canonicalDb) {
        this.logger.warn('Login con una base no permitida', { tenant: dbName });
        throw new UnauthorizedException(
          'Token no válido o no encontrado en FileMaker',
        );
      }
      dbName = canonicalDb;

      // La master key es solo para desarrollo: emite un JWT para cualquier tenant permitido.
      if (this.isDevelopment && this.master_key && token === this.master_key) {
        // id 0 = el del desarrollador en FileMaker (comparte sus vistas).
        // Los permisos se deciden por role, nunca por id.
        const payload = {
          id: 0,
          name: 'Developer',
          role: DEV_ROLE,
          tenant: dbName,
        };
        const accessToken = await this.jwtService.signAsync(payload);
        return { accessToken, user: payload };
      }

      if (!this.validateToken(token)) {
        throw new UnauthorizedException('Formato de token inválido');
      }
      const query: FileMakerCondition[] = [
        {
          [apiAuthFieldMapJson.data.token]: `${token}`,
        },
      ];
      const getTokenInfo = await this.fileMakerService.findRecords(
        dbName,
        'api_auth',
        query,
        1,
        1,
      );

      if (
        !getTokenInfo?.response?.data ||
        getTokenInfo.response.data.length === 0
      ) {
        throw new UnauthorizedException(
          'Token no válido o no encontrado en FileMaker',
        );
      }

      const timeStampExp = getTokenInfo.response.data[0].fieldData[
        apiAuthFieldMapJson.data.fecha_expiration
      ] as string | number;

      let realTime = Number(timeStampExp);

      if (isNaN(realTime)) {
        realTime = new Date(timeStampExp).getTime();
      }

      if (isNaN(realTime)) {
        throw new UnauthorizedException(
          'El formato de expiración del token es inválido',
        );
      }

      const recordID = getTokenInfo.response.data[0].recordId;

      if (realTime < new Date().getTime()) {
        try {
          await this.fileMakerService.deleteRecord(
            dbName,
            'api_auth',
            recordID,
          );
        } catch (delError) {
          this.logger.error(
            'No se pudo borrar el registro del token expirado en FileMaker',
            delError as Error,
            { tenant: dbName, recordId: recordID },
          );
        }
        throw new UnauthorizedException('Token expirado');
      }

      const userName = getTokenInfo.response.data[0].fieldData[
        apiAuthFieldMapJson.data.nombre_usuario
      ] as string;
      const rawUserID =
        getTokenInfo.response.data[0].fieldData[
          apiAuthFieldMapJson.data.id_usuario
        ];
      const userID = Number(rawUserID);
      // El desarrollador de FileMaker tiene id 0, así que 0 es válido; pero
      // Number('') también es 0 y un id_usuario vacío no debe pasar por él.
      if (
        (typeof rawUserID !== 'number' &&
          (typeof rawUserID !== 'string' || rawUserID.trim() === '')) ||
        !Number.isInteger(userID) ||
        userID < 0
      ) {
        throw new UnauthorizedException('El token no tiene un usuario válido');
      }

      // Borrar ANTES de firmar es el canje: FileMaker solo deja borrar un
      // registro una vez, así que de dos peticiones simultáneas con el mismo
      // token solo una obtiene el JWT. Si no se pudo borrar, no hay sesión.
      try {
        await this.fileMakerService.deleteRecord(dbName, 'api_auth', recordID);
      } catch (delError) {
        this.logger.error(
          'No se pudo canjear (borrar) el token en FileMaker',
          delError as Error,
          { tenant: dbName, recordId: recordID },
        );
        throw new UnauthorizedException('Token ya utilizado o no canjeable');
      }

      const payload = {
        id: userID,
        name: userName,
        // El id 0 es el desarrollador de FileMaker: no tiene registros en
        // api_permisoBancos, así que recibe el rol que ve todos los bancos.
        role: userID === 0 ? DEV_ROLE : 'api_user',
        tenant: dbName,
      };

      const accessToken = await this.jwtService.signAsync(payload);

      return {
        accessToken,
        user: payload,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        this.logger.warn('Token inválido o expirado en FileMaker', {
          tenant: dbName,
          reason: error.message,
        });
        throw error;
      }
      this.logger.error('Error al validar token en FileMaker', error as Error, {
        tenant: dbName,
      });
      throw new UnauthorizedException('No se pudo validar la autenticación');
    }
  }

  private validateToken(token: string): boolean {
    if (token.length !== 36) return false;
    const regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return regex.test(token);
  }
}
