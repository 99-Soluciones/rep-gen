import type { GetBankPermissionsUseCase } from '../../../user/application';
import { getBankBaseFilters } from './banks.permissions.filter';

const conPermisos = (banksNames: string[]) => {
  const getBankPermissions = jest
    .fn()
    .mockResolvedValue({ banksNames, idUser: 7 });
  return {
    useCase: { getBankPermissions } as unknown as GetBankPermissionsUseCase,
    getBankPermissions,
  };
};

describe('getBankBaseFilters', () => {
  it('el rol dev ve todos los bancos: sin condiciones y sin consultar permisos', async () => {
    const { useCase, getBankPermissions } = conPermisos([]);

    expect(await getBankBaseFilters(useCase, 'db', 0, 'banco', 'dev')).toEqual(
      [],
    );
    expect(getBankPermissions).not.toHaveBeenCalled();
  });

  it('cualquier otro rol sin permisos no ve ningún banco, aunque su id sea 0', async () => {
    const { useCase } = conPermisos([]);

    expect(await getBankBaseFilters(useCase, 'db', 0, 'banco', 'user')).toEqual(
      [{ banco: '===SIN_ACCESO===' }],
    );
  });

  it('con permisos, una condición por banco más los movimientos sin banco', async () => {
    const { useCase } = conPermisos(['BBVA']);

    expect(await getBankBaseFilters(useCase, 'db', 7, 'banco')).toEqual([
      { banco: '==BBVA' },
      { _id_banco: 0 },
    ]);
  });
});
