import { beforeEach, describe, expect, it, vi } from "vitest";
import { partirPorMes } from "../../../../shared/utils/fechas";
import { obtenerReporte, obtenerReporteCorte } from "./reportes.api";

const apiFetchMock = vi.hoisted(() => vi.fn());
vi.mock("../../../../shared/api/http", () => ({ apiFetch: apiFetchMock }));

describe("partirPorMes", () => {
  it("deja un rango dentro del mismo mes como un solo tramo", () => {
    expect(partirPorMes("2026-10-05", "2026-10-20")).toEqual([
      { desde: "2026-10-05", hasta: "2026-10-20" },
    ]);
  });

  it("corta en fin de mes, con febrero bisiesto y cambio de año", () => {
    expect(partirPorMes("2023-12-15", "2024-03-10")).toEqual([
      { desde: "2023-12-15", hasta: "2023-12-31" },
      { desde: "2024-01-01", hasta: "2024-01-31" },
      { desde: "2024-02-01", hasta: "2024-02-29" },
      { desde: "2024-03-01", hasta: "2024-03-10" },
    ]);
  });
});

describe("obtenerReporte", () => {
  // Con llaves: si devolviera el mock, vitest lo llamaría como limpieza de cada prueba.
  beforeEach(() => {
    apiFetchMock.mockReset();
  });

  it("pide un tramo por mes, en orden, y concatena los registros", async () => {
    apiFetchMock
      .mockResolvedValueOnce({ data: [{ id: 1 }] })
      .mockResolvedValueOnce({ data: [{ id: 2 }, { id: 3 }] });

    const datos = await obtenerReporte({
      endpoint: "sales",
      rangoFechas: { fechaInicio: "2026-10-15", fechaFin: "2026-11-10" },
      refrescar: true,
    });

    expect(datos).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }]);
    expect(apiFetchMock.mock.calls.map(([, init]) => init.body)).toEqual([
      { dateRange: { startDate: "2026-10-15", endDate: "2026-10-31" }, refresh: true },
      { dateRange: { startDate: "2026-11-01", endDate: "2026-11-10" }, refresh: true },
    ]);
  });

  it("Ventas se pide por páginas: primero el total, luego el resto en orden y con avance real", async () => {
    // 620 registros: una primera página de 50 y páginas de 250 desde el 51.
    apiFetchMock.mockImplementation(async (_ruta: string, init: { body: { offset: number } }) => ({
      data: [{ offset: init.body.offset }],
      total: 620,
    }));
    const avances: number[] = [];

    const datos = await obtenerReporte({
      endpoint: "ventas/buscar",
      rangoFechas: { fechaInicio: "2026-01-01", fechaFin: "2026-12-31" },
      alAvanzar: ({ cargados, total }) => {
        expect(total).toBe(620);
        avances.push(cargados);
      },
    });

    // El rango viaja completo (sin partir por mes) y las filas quedan en orden.
    expect(datos).toEqual([{ offset: 1 }, { offset: 51 }, { offset: 301 }, { offset: 551 }]);
    expect(apiFetchMock.mock.calls.map(([, init]) => init.body)).toEqual(
      [[1, 50], [51, 250], [301, 250], [551, 250]].map(([offset, limit]) => ({
        dateRange: { startDate: "2026-01-01", endDate: "2026-12-31" },
        offset,
        limit,
      })),
    );
    expect(avances).toEqual([50, 300, 550, 620]);
  });

  it("Ventas deja de pedir páginas si se aborta, y falla si el backend no manda total", async () => {
    const control = new AbortController();
    apiFetchMock.mockImplementation(async () => {
      control.abort();
      return { data: [], total: 5000 };
    });
    const solicitud = {
      endpoint: "ventas-por-concepto/buscar",
      rangoFechas: { fechaInicio: "2026-01-01", fechaFin: "2026-12-31" },
    };

    await expect(obtenerReporte({ ...solicitud, signal: control.signal })).rejects.toThrow();
    expect(apiFetchMock).toHaveBeenCalledTimes(1);

    apiFetchMock.mockReset().mockResolvedValue({ data: [{ id: 1 }] });
    await expect(obtenerReporte(solicitud)).rejects.toThrow("total");
  });

  it("Bancos se pide por páginas como Ventas", async () => {
    apiFetchMock.mockResolvedValue({ data: [{ id: 1 }], total: 1 });

    const datos = await obtenerReporte({
      endpoint: "bancos/buscar",
      rangoFechas: { fechaInicio: "2026-01-01", fechaFin: "2026-12-31" },
    });

    expect(datos).toEqual([{ id: 1 }]);
    expect(apiFetchMock.mock.calls.map(([, init]) => init.body)).toEqual([
      { dateRange: { startDate: "2026-01-01", endDate: "2026-12-31" }, offset: 1, limit: 50 },
    ]);
  });

  it("Flujo de efectivo: pide las páginas de pagos y bancos y al final el reporte, con el rango completo", async () => {
    type Cuerpo = { fuente?: string; offset?: number; limit?: number };
    apiFetchMock.mockImplementation(async (_ruta: string, init: { body: Cuerpo }) =>
      init.body.fuente ? { total: init.body.fuente === "pagos" ? 320 : 20 } : { data: [{ id: 1 }] },
    );
    const avances: number[] = [];

    const datos = await obtenerReporte({
      endpoint: "flujo-efectivo-egresos/buscar",
      rangoFechas: { fechaInicio: "2026-01-01", fechaFin: "2026-12-31" },
      alAvanzar: ({ cargados }) => avances.push(cargados),
    });

    expect(datos).toEqual([{ id: 1 }]);
    const cuerpos = apiFetchMock.mock.calls.map(([, init]) => init.body as Cuerpo & { dateRange: unknown });
    expect(cuerpos.map((c) => [c.fuente, c.offset, c.limit])).toEqual([
      ["pagos", 1, 50],
      ["bancos", 1, 50],
      ["pagos", 51, 250],
      ["pagos", 301, 250],
      [undefined, undefined, undefined],
    ]);
    expect(cuerpos.every((c) => JSON.stringify(c.dateRange) === '{"startDate":"2026-01-01","endDate":"2026-12-31"}')).toBe(true);
    expect(avances).toEqual([70, 320, 340]);
  });

  it("si un tramo falla, falla el reporte completo", async () => {
    apiFetchMock
      .mockResolvedValueOnce({ data: [{ id: 1 }] })
      .mockRejectedValueOnce(new Error("502"));

    await expect(
      obtenerReporte({
        endpoint: "sales",
        rangoFechas: { fechaInicio: "2026-10-15", fechaFin: "2026-11-10" },
      }),
    ).rejects.toThrow("502");
  });
});

describe("obtenerReporteCorte", () => {
  beforeEach(() => {
    apiFetchMock.mockReset();
  });
  type Cuerpo = { fuente?: string; offset?: number; limit?: number; refresh?: boolean };
  const cuerpos = () => apiFetchMock.mock.calls.map(([, init]) => init.body as Cuerpo);

  it("pide las páginas de facturas y bancos, informa el avance y al final el reporte", async () => {
    // 320 facturas y 20 movimientos de banco.
    apiFetchMock.mockImplementation(async (_ruta: string, init: { body: Cuerpo }) =>
      init.body.fuente
        ? { total: init.body.fuente === "facturas" ? 320 : 20 }
        : { fechaCorte: "2026-12-14", data: [{ id: 1 }] },
    );
    const avances: number[] = [];

    const resultado = await obtenerReporteCorte({
      endpoint: "cuentas-por-pagar/buscar",
      fechaCorte: "2026-12-14",
      refrescar: true,
      alAvanzar: ({ cargados, total }) => {
        expect(total).toBe(340);
        avances.push(cargados);
      },
    });

    expect(resultado).toEqual({ fechaCorte: "2026-12-14", data: [{ id: 1 }] });
    expect(cuerpos().map((c) => [c.fuente, c.offset, c.limit])).toEqual([
      ["facturas", 1, 50],
      ["bancos", 1, 50],
      ["facturas", 51, 250],
      ["facturas", 301, 250],
      [undefined, undefined, undefined],
    ]);
    expect(cuerpos().every((c) => c.refresh === true)).toBe(true);
    expect(avances).toEqual([70, 320, 340]);
  });

  it("si el backend ya lo tiene en caché, pide el reporte sin más páginas", async () => {
    apiFetchMock.mockImplementation(async (_ruta: string, init: { body: Cuerpo }) =>
      init.body.fuente ? { total: 0, listo: true } : { fechaCorte: "2026-12-14" },
    );

    const resultado = await obtenerReporteCorte({ endpoint: "cuentas-por-cobrar/buscar", fechaCorte: "2026-12-14" });

    expect(resultado).toEqual({ fechaCorte: "2026-12-14", data: [] });
    expect(apiFetchMock).toHaveBeenCalledTimes(3);
  });
});
