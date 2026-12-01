import { stateCFDI } from './sales-utils';

describe('stateCFDI', () => {
  // FileMaker entrega fechas MM/DD/YYYY; una de hace años ya rebasó cualquier crédito.
  const fechaVieja = '01/15/2020';

  it('saldo pendiente 0 => Pagada, aunque esté fuera de crédito', () => {
    expect(stateCFDI(fechaVieja, '', 30, 0)).toBe('Pagada');
  });

  it('con saldo pendiente y fuera de crédito => Vencida', () => {
    expect(stateCFDI(fechaVieja, '', 30, 1500)).toBe('Vencida');
  });

  it('con saldo pendiente y dentro de crédito => Vigente', () => {
    expect(stateCFDI(fechaVieja, '', 100000, 1500)).toBe('Vigente');
  });

  it('día > 12 no rompe el cálculo de días (antes daba NaN => Vencida)', () => {
    const haceDiez = new Date(Date.now() - 10 * 86_400_000);
    const fm = `${String(haceDiez.getMonth() + 1).padStart(2, '0')}/${String(haceDiez.getDate()).padStart(2, '0')}/${haceDiez.getFullYear()}`;
    expect(stateCFDI(fm, '', 30, 1500)).toBe('Vigente');
    expect(stateCFDI(fm, '', 5, 1500)).toBe('Vencida');
  });

  it('cancelada gana sobre todo', () => {
    expect(stateCFDI(fechaVieja, '02/01/2020', 30, 0)).toBe('Cancelada');
  });
});
