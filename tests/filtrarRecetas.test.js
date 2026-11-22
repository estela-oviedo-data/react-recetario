// Ejecutar con:  npm test   (usa Vitest)
import { describe, it, expect } from "vitest";
import { recetas, filtrarRecetas } from "../src/data/recetas.js";

describe("filtrarRecetas", () => {
  it("sin filtros devuelve todas", () => {
    expect(filtrarRecetas(recetas)).toHaveLength(recetas.length);
  });

  it("busca por nombre sin importar mayúsculas", () => {
    expect(filtrarRecetas(recetas, "TACOS").map(r => r.nombre)).toEqual(["Tacos al pastor"]);
  });

  it("busca por país y por etiqueta", () => {
    expect(filtrarRecetas(recetas, "perú")).toHaveLength(1);
    expect(filtrarRecetas(recetas, "vegetariana")).toHaveLength(2);
  });

  it("respeta el tiempo máximo", () => {
    expect(filtrarRecetas(recetas, "", 25).every(r => r.tiempo <= 25)).toBe(true);
  });

  it("devuelve lista vacía si nada coincide", () => {
    expect(filtrarRecetas(recetas, "sushi")).toEqual([]);
  });
});
