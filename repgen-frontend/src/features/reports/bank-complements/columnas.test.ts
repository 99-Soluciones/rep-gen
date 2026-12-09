import { columnasBancosComplementos } from "./columnas";

describe("columnas de Bancos con complementos", () => {
  it("la primera pantalla: movimiento, a quién se aplicó y el complemento", () => {
    expect(columnasBancosComplementos.slice(0, 9).map((c) => c.field)).toEqual([
      "bancoFecha",
      "bancoNombre",
      "bancoConcepto",
      "bancoAbono",
      "bancoCargo",
      "bancoMoneda",
      "tipoTransaccion",
      "clienteProveedor",
      "pagoGranTotalMxn",
    ]);
  });

  it("trae una columna por cada campo del contrato, menos los ID de ingreso y egreso", () => {
    expect(columnasBancosComplementos).toHaveLength(36);
    const campos = columnasBancosComplementos.map((c) => c.field);
    expect(campos).not.toContain("ingresoId");
    expect(campos).not.toContain("egresoId");
  });
});
