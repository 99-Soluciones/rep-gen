import { expect, it } from "vitest";
import { guardarUsuario, leerUsuario } from "./session";

it("guarda solo nombre y empresa, aunque el login devuelva id y rol", () => {
  const delLogin = { id: 7, name: "Ana", role: "admin", tenant: "empresa" };

  guardarUsuario(delLogin);

  expect(JSON.parse(localStorage.getItem("usuario:v1") ?? "")).toEqual({ name: "Ana", tenant: "empresa" });
  expect(leerUsuario()).toEqual({ name: "Ana", tenant: "empresa" });
});
