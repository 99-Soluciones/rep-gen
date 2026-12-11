import { beforeEach, describe, expect, it, vi } from "vitest";
import { partirPorMes } from "../../../../shared/utils/fechas";
import { obtenerReporte } from "./reportes.api";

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
  beforeEach(() => apiFetchMock.mockReset());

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
