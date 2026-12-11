import { columnasCompras } from "./columnas";

describe("columnas de Compras", () => {
  it("la primera pantalla: la compra, su factura y sus montos", () => {
    expect(columnasCompras.slice(0, 7).map((c) => c.field)).toEqual([
      "compraFechaAprobado",
      "compraId",
      "proveedor",
      "facturaSerieFolio",
      "facturaTipoComprobante",
      "facturaFecha",
      "facturaEstatus",
    ]);
  });

  it("trae una columna por cada campo del contrato", () => {
    expect(columnasCompras).toHaveLength(29);
  });
});
