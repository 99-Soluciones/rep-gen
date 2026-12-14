import { PaginasCorte } from './report-corte-paginas';

const registros = (n: number, desde = 0) =>
  Array.from({ length: n }, (_, i) => ({
    fieldData: {},
    recordId: `${desde + i}`,
  }));

describe('PaginasCorte', () => {
  it('entrega las dos búsquedas completas, en orden de offset, y las retira', () => {
    const paginas = new PaginasCorte();
    // Llegan en desorden: el frontend las pide varias a la vez.
    paginas.guardar(
      'k',
      { fuente: 'facturas', offset: 3, limit: 2 },
      registros(1, 2),
      3,
    );
    paginas.guardar('k', { fuente: 'bancos', offset: 1, limit: 2 }, [], 0);
    paginas.guardar(
      'k',
      { fuente: 'facturas', offset: 1, limit: 2 },
      registros(2),
      3,
    );

    const crudos = paginas.tomar('k');

    expect(crudos?.facturas.map((r) => r.recordId)).toEqual(['0', '1', '2']);
    expect(crudos?.bancos).toEqual([]);
    expect(paginas.tomar('k')).toBeNull();
  });

  it('no entrega nada si falta una búsqueda, una página o registros', () => {
    const paginas = new PaginasCorte();
    paginas.guardar(
      'k',
      { fuente: 'facturas', offset: 1, limit: 2 },
      registros(2),
      5,
    );
    expect(paginas.tomar('k')).toBeNull(); // falta bancos
    paginas.guardar('k', { fuente: 'bancos', offset: 1, limit: 2 }, [], 0);
    expect(paginas.tomar('k')).toBeNull(); // facturas: 2 de 5
    paginas.guardar(
      'k',
      { fuente: 'facturas', offset: 5, limit: 2 },
      registros(1),
      5,
    );
    expect(paginas.tomar('k')).toBeNull(); // hueco: falta la página del offset 3
    expect(paginas.tomar('otra')).toBeNull();
  });
});
