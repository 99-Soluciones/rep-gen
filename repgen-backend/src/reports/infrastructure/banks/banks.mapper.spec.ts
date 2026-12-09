import type { RawRecord } from '../../../filemaker/ifilemaker';
import { cleanData } from './banks.mapper';
import { bankFieldMapJson } from './bank-field-map';

const F = bankFieldMapJson.data;

/** Movimiento no bancarizado (_id_banco = 0, portal Banco vacío). */
const noBancarizado = (
  fieldData: Record<string, unknown>,
  portalData: Record<string, unknown[]>,
): RawRecord =>
  ({
    recordId: '1',
    modId: '0',
    fieldData: {
      [F.idBanco]: 0,
      [F.idTransaccionBanco]: 28214,
      [F.fecha]: '09/29/2026',
      [F.formaPago]: '15',
      [F.concepto]: '',
      [F.abono]: '',
      [F.cargo]: '',
      ...fieldData,
    },
    portalData: { Banco: [], contIngreso: [], contEgreso: [], ...portalData },
  }) as unknown as RawRecord;

describe('banks cleanData: movimientos no bancarizados', () => {
  it('abono: "Nota de crédito" con serie-folio y UUID del ingreso', () => {
    const [fila] = cleanData([
      noBancarizado(
        { [F.abono]: 0.04 },
        {
          contIngreso: [
            {
              [F.ingreso.notaCreditoSerieFolio]: 'CRE-6172',
              [F.ingreso.notaUuid]: 'fdbe6cba-a2c4-4c1e-90c4-ff86f3c21e4c',
            },
          ],
        },
      ),
    ]);
    expect(fila).toMatchObject({
      nombre_banco: 'Nota de crédito',
      concepto: 'CRE-6172 fdbe6cba-a2c4-4c1e-90c4-ff86f3c21e4c',
      moneda: 'MXN',
    });
  });

  it('cargo: "Nota de cargo"; conserva el concepto y omite el UUID vacío', () => {
    const [fila] = cleanData([
      noBancarizado(
        { [F.cargo]: 97.37, [F.concepto]: 'AJUSTE' },
        {
          contEgreso: [
            {
              [F.egreso.notaCreditoSerieFolio]: 'NCRED-3',
              [F.egreso.notaUuid]: '',
            },
          ],
        },
      ),
    ]);
    expect(fila).toMatchObject({
      nombre_banco: 'Nota de cargo',
      concepto: 'AJUSTE NCRED-3',
    });
  });

  it('bancarizado: nombre y concepto salen tal cual', () => {
    const r = noBancarizado(
      { [F.idBanco]: 3, [F.abono]: 10, [F.concepto]: 'DEPOSITO' },
      {
        Banco: [{ [F.banco.nombre]: 'BBVA', [F.banco.moneda]: 'USD' }],
        contIngreso: [{ [F.ingreso.notaCreditoSerieFolio]: 'X-1' }],
      },
    );
    expect(cleanData([r])[0]).toMatchObject({
      nombre_banco: 'BBVA',
      concepto: 'DEPOSITO',
      moneda: 'USD',
    });
  });
});
