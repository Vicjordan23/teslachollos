import { describe, expect, it } from "vitest";
import { formatoEuros, porcentajeAhorro, precioFinal } from "./precio";

describe("precioFinal", () => {
  it("Amazon no tiene código: el precio final es el de la tienda", () => {
    expect(precioFinal(2999, "amazon")).toBe(2999);
    expect(precioFinal(1990, null)).toBe(1990);
  });
});

describe("formatoEuros", () => {
  it("usa coma decimal y punto de miles", () => {
    expect(formatoEuros(4199)).toBe("41,99 €");
    expect(formatoEuros(5)).toBe("0,05 €");
    expect(formatoEuros(123456)).toBe("1.234,56 €");
  });
});

describe("porcentajeAhorro", () => {
  it("calcula el % y devuelve 0 sin precio anterior válido", () => {
    expect(porcentajeAhorro(8000, 10000)).toBe(20);
    expect(porcentajeAhorro(8000, null)).toBe(0);
    expect(porcentajeAhorro(8000, 7000)).toBe(0);
  });
});
