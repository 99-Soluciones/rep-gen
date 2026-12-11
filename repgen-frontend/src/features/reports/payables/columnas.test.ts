import { describe, expect, it } from "vitest";
import { construirColumnasCxp, construirColumnasCxpProveedores } from "./columnas";
import proveedores from "../../../../../repgen-backend/src/reports/infrastructure/payables/__golden__/esperado-proveedor.json";
import ejemplo from "../../../../../repgen-backend/docs/reports/fichas/payables/api_response.json";

describe("columnas de Cuentas por pagar", () => {
  it("hay una columna por cada llave del contrato, menos los ID de ingreso y egreso", () => {
    const campos = construirColumnasCxp().map((c) => c.field);
    const llaves = Object.keys(ejemplo.data[0]).filter((k) => k !== "ingresoId" && k !== "egresoId");
    expect([...campos].sort()).toEqual(llaves.sort());
  });

  it("todas las columnas empiezan visibles", () => {
    expect(construirColumnasCxp().filter((c) => c.hide)).toEqual([]);
  });

  it("la vista por proveedor tiene una columna por cada llave de su contrato", () => {
    const campos = construirColumnasCxpProveedores().map((c) => c.field);
    expect([...campos].sort()).toEqual(Object.keys(proveedores[0]).sort());
  });
});
