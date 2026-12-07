import { construirColumnasVentas } from "./columnas";

describe("columnas de Ventas", () => {
  it.each(["factura", "conceptos"] as const)(
    "%s: empieza con serie y folio, fijas a la izquierda",
    (tipo) => {
      const columnas = construirColumnasVentas(tipo);
      expect(columnas.slice(0, 2).map((c) => c.field)).toEqual(["facturaSerie", "facturaFolio"]);
      expect(columnas.filter((c) => c.initialPinned === "left").map((c) => c.field)).toEqual([
        "facturaSerie",
        "facturaFolio",
      ]);
    },
  );
});
