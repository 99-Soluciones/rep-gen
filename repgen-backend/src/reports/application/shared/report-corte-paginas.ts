import type { RawRecord } from '../../../filemaker/ifilemaker';

/** Las dos búsquedas de un reporte a fecha de corte (Cuentas por cobrar y por pagar). */
export const FUENTES_CORTE = ['facturas', 'bancos'] as const;
export type FuenteCorte = (typeof FUENTES_CORTE)[number];
export type CrudosCorte = Record<FuenteCorte, RawRecord[]>;

/** Las dos búsquedas de Flujo de efectivo (ingresos y egresos). */
export const FUENTES_FLUJO = ['pagos', 'bancos'] as const;
export type FuenteFlujo = (typeof FUENTES_FLUJO)[number];

/** Una página de una de las búsquedas, en registros de FileMaker (offset desde 1). */
export type PaginaCorte = {
  fuente: FuenteCorte;
  offset: number;
  limit: number;
};

/**
 * Respuesta al pedir una página: no trae filas (el reporte se arma con todas
 * juntas). `listo`: el reporte ya está en caché y no hace falta pedir páginas.
 */
export type PaginaCorteResponse = { total: number; listo?: true };

/** Un lote a medias se descarta si nadie lo toca en este tiempo. */
const VIGENCIA_MS = 15 * 60_000;

type Lote = {
  tocado: number;
  fuentes: Record<string, { total: number; paginas: Map<number, RawRecord[]> }>;
};

/**
 * Páginas crudas de un reporte que se arma con todo junto (los de fecha de
 * corte, Flujo de efectivo, Bancos con complementos), mientras el frontend las pide
 * una por una (así ninguna petición pasa de los 120 s del proxy y hay avance
 * real). El reporte no se puede limpiar por página: ordena y suma todas las
 * filas juntas. Por eso se guardan aquí y la petición final las toma completas.
 */
// ponytail: memoria del proceso. Con más de una instancia del backend la
// petición final puede caer en otra y leer todo de nuevo; ahí, pasar a Redis.
export class PaginasCorte<F extends string = FuenteCorte> {
  private readonly lotes = new Map<string, Lote>();

  /** @param nombres Las búsquedas del reporte; sin indicar, las de fecha de corte. */
  constructor(
    private readonly nombres: readonly F[] = FUENTES_CORTE as unknown as readonly F[],
  ) {}

  guardar(
    clave: string,
    { fuente, offset }: { fuente: F; offset: number; limit?: number },
    registros: RawRecord[],
    total: number,
  ): void {
    const ahora = Date.now();
    for (const [k, lote] of this.lotes) {
      if (ahora - lote.tocado > VIGENCIA_MS) this.lotes.delete(k);
    }
    const lote = this.lotes.get(clave) ?? {
      tocado: ahora,
      fuentes: Object.fromEntries(
        this.nombres.map((nombre) => [
          nombre,
          { total: -1, paginas: new Map<number, RawRecord[]>() },
        ]),
      ),
    };
    lote.tocado = ahora;
    lote.fuentes[fuente].total = total;
    lote.fuentes[fuente].paginas.set(offset, registros);
    this.lotes.set(clave, lote);
  }

  /**
   * Lo guardado, si cubre todas las búsquedas completas y sin huecos; lo retira.
   * Si falta algo devuelve null y quien llama lee todo de FileMaker.
   */
  tomar(clave: string): Record<F, RawRecord[]> | null {
    const lote = this.lotes.get(clave);
    if (!lote) return null;
    const crudos = Object.fromEntries(
      this.nombres.map((nombre) => [nombre, [] as RawRecord[]]),
    ) as Record<F, RawRecord[]>;
    for (const fuente of this.nombres) {
      const { total, paginas } = lote.fuentes[fuente];
      if (total < 0) return null;
      const offsets = [...paginas.keys()].sort((a, b) => a - b);
      for (const offset of offsets) {
        if (offset !== crudos[fuente].length + 1) return null;
        crudos[fuente].push(...(paginas.get(offset) ?? []));
      }
      if (crudos[fuente].length < total) return null;
    }
    this.lotes.delete(clave);
    return crudos;
  }
}
