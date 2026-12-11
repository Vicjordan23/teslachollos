import { describe, expect, it } from "vitest";
import { fotoConAncho, urlFoto } from "./foto";

describe("fotoConAncho", () => {
  it("Amazon: cambia el modificador de tamaño o lo añade", () => {
    expect(fotoConAncho("https://m.media-amazon.com/images/I/61n8sLuvvrL._AC_SL1200_.jpg", 384)).toBe(
      "https://m.media-amazon.com/images/I/61n8sLuvvrL._AC_SL384_.jpg",
    );
    expect(fotoConAncho("https://m.media-amazon.com/images/I/61n8sLuvvrL.jpg", 640)).toBe(
      "https://m.media-amazon.com/images/I/61n8sLuvvrL._AC_SL640_.jpg",
    );
  });
  it("otros: sin cambios", () => {
    expect(fotoConAncho("/icon.svg", 64)).toBe("/icon.svg");
  });
});

describe("urlFoto", () => {
  it("acepta Amazon tal cual", () => {
    expect(urlFoto("https://m.media-amazon.com/images/I/61n8sLuvvrL._AC_SL1200_.jpg")).toBe(
      "https://m.media-amazon.com/images/I/61n8sLuvvrL._AC_SL1200_.jpg",
    );
  });

  it("desenvuelve el proxy wsrv.nl y devuelve la foto original", () => {
    expect(
      urlFoto(
        "https://wsrv.nl/?url=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2Ffoto.png&output=jpg&w=1080&h=1080&fit=contain&cbg=white&q=90",
      ),
    ).toBe("https://m.media-amazon.com/images/I/foto.png");
  });

  it("rechaza hosts desconocidos, http y basura", () => {
    expect(urlFoto("https://ejemplo.com/foto.jpg")).toBeNull();
    expect(urlFoto("http://m.media-amazon.com/images/I/x.jpg")).toBeNull();
    expect(urlFoto("https://wsrv.nl/?url=https%3A%2F%2Fejemplo.com%2Fx.jpg")).toBeNull();
    expect(urlFoto("no es url")).toBeNull();
    expect(urlFoto(undefined)).toBeNull();
  });
});
