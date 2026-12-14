import { comprobanteCompra, type CamposComprobante } from './compras';

const C: CamposComprobante = {
  serie: 'serie',
  folio: 'folio',
  sinComprobante: 'sin',
  faltaComprobante: 'falta',
  comprobanteSerieFolio: 'display',
  comprobanteFecha: 'fecha',
};
const CON_DOCUMENTO = { display: 'A-123', fecha: '11/05/2026' };

describe('comprobanteCompra', () => {
  it('XML: el CFDI trae serie o folio', () => {
    expect(
      comprobanteCompra({ ...CON_DOCUMENTO, serie: 'A', folio: 123 }, C),
    ).toEqual({
      facturaSerieFolio: 'A-123',
      facturaFecha: '2026-11-05',
      facturaTipoComprobante: 'CFDI',
    });
  });

  it('PDF: hay comprobante pero el CFDI no trae serie ni folio', () => {
    expect(
      // " - " (apiExport_Compra) sale igual que "-" (los demás layouts).
      comprobanteCompra({ display: 'A - 123', fecha: '11/05/2026' }, C),
    ).toEqual({
      facturaSerieFolio: 'A-123',
      facturaFecha: '2026-11-05',
      facturaTipoComprobante: 'PDF',
    });
  });

  it('la fecha del comprobante acepta ISO y, si no es fecha, queda vacía', () => {
    const conFecha = (fecha: string) =>
      comprobanteCompra({ display: 'A-123', fecha }, C).facturaFecha;
    expect(conFecha('2026-11-05T10:30:00')).toBe('2026-11-05');
    expect(conFecha('2026-11-05')).toBe('2026-11-05');
    expect(conFecha('1/5/2026 10:30:00')).toBe('2026-01-05');
    expect(conFecha('?')).toBeNull();
  });

  it('falta comprobante: el texto va en serie-folio, sin fecha', () => {
    expect(comprobanteCompra({ falta: 1, sin: '' }, C)).toEqual({
      facturaSerieFolio: 'Pendiente',
      facturaFecha: null,
      facturaTipoComprobante: 'Pendiente',
    });
  });

  it('sin comprobante gana sobre falta comprobante', () => {
    expect(comprobanteCompra({ falta: '1', sin: '1' }, C)).toEqual({
      facturaSerieFolio: 'Sin comprobante',
      facturaFecha: null,
      facturaTipoComprobante: 'Sin comprobante',
    });
  });
});
