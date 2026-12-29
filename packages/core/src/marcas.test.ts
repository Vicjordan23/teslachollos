import { describe, expect, it } from "vitest";
import { contarSitemap, estadoReels, ingresosPorMes, leerImporte, leerTikTok, madridAMs, proyectarMes } from "./marcas";

describe("madridAMs", () => {
  it("convierte la hora de Madrid a UTC en invierno y verano", () => {
    expect(new Date(madridAMs("2026-12-16 21:00")!).toISOString()).toBe("2026-12-16T20:00:00.000Z");
    expect(new Date(madridAMs("2026-07-01 10:00")!).toISOString()).toBe("2026-07-01T08:00:00.000Z");
    expect(madridAMs("mañana")).toBeNull();
  });
});

describe("leerTikTok", () => {
  it("lee seguidores, vídeos y me gusta del perfil", () => {
    expect(leerTikTok('{"followerCount":145,"heartCount":317,"videoCount":170}')).toEqual({ seguidores: 145, videos: 170, meGusta: 317 });
    expect(leerTikTok("<html>captcha</html>")).toBeNull();
  });
});

describe("contarSitemap", () => {
  it("cuenta las direcciones", () => {
    expect(contarSitemap("<urlset><url><loc>a</loc></url><url><loc>b</loc></url></urlset>")).toBe(2);
    expect(contarSitemap("")).toBe(0);
  });
});

describe("estadoReels", () => {
  const ahora = Date.parse("2026-12-17T09:00:00Z"); // 10:00 en Madrid
  const cola = [
    { id: "dia-2026-12-16-1-A", desde: "2026-12-16 13:00", facebook: "x", instagram: "x", telegram: "x", tiktok: "x" },
    { id: "dia-2026-12-16-2-B", desde: "2026-12-16 19:00", facebook: "x", instagram: "x", telegram: "x", tiktok: "x" },
    { id: "dia-2026-12-17-1-C", desde: "2026-12-17 13:00", facebook: "x", instagram: "x", telegram: "", tiktok: "x" },
    { id: "dia-2026-12-01-1-D", desde: "2026-12-01 13:00", facebook: "x" },
  ];
  const publicados = {
    "dia-2026-12-16-1-A": { facebook: { estado: "publicado", fecha: "2026-12-16 12:02 UTC" }, telegram: { estado: "publicado", fecha: "2026-12-16 12:03 UTC" } },
    "dia-2026-12-16-2-B": { facebook: { estado: "publicado", fecha: "2026-12-16 18:02 UTC" }, telegram: { estado: "revisar", fecha: "2026-12-16 18:03 UTC" } },
  };
  const tiktok = { "dia-2026-12-16-1-A": { estado: "enviado" }, "dia-2026-12-16-2-B": { estado: "enviado" } };
  const e = estadoReels(cola, publicados, tiktok, ["facebook", "instagram", "telegram", "tiktok"], ahora);
  const red = (r: string) => e.redes.find((x) => x.red === r)!;

  it("cuenta publicados en 7 días y el último", () => {
    expect(red("facebook")).toMatchObject({ hoy: 0, d7: 2, atrasados: 0, ultimo: "2026-12-16T18:02:00.000Z" });
    expect(red("tiktok")).toMatchObject({ d7: 2, atrasados: 0 });
  });

  it("marca como atrasado lo que tocaba y no salió (solo últimas 48 h)", () => {
    expect(red("instagram").atrasados).toBe(2);
    expect(red("telegram").atrasados).toBe(1); // «revisar» no cuenta como publicado
  });

  it("no da por atrasado lo que ese TikTok no publica a propósito", () => {
    const c = [...cola, { id: "video-tapa", desde: "2026-12-16 17:00", tiktok: "x" }];
    const atrasados = (solo?: string) => estadoReels(c, {}, {}, ["tiktok"], ahora, solo).redes[0]!.atrasados;
    expect(atrasados()).toBe(3);
    expect(atrasados("video-")).toBe(1);
  });

  it("cuenta lo que aún está por salir", () => {
    expect(e.porSalir).toBe(1);
    expect(e.total).toBe(4);
  });
});

describe("ingresosPorMes", () => {
  const f = (fecha: string, comision: number, notas: string | null = null) => ({ fecha, clics_tienda: 10, pedidos: 1, ventas_cents: comision * 30, comision_cents: comision, notas });
  it("suma los días del mes y rellena los meses vacíos", () => {
    const r = ingresosPorMes([f("2026-12-01", 100), f("2026-12-02", 50), f("2026-10-05", 7)], "2026-12", 3);
    expect(r.map((m) => [m.mes, m.comision, m.dias])).toEqual([["2026-10", 7, 1], ["2026-11", 0, 0], ["2026-12", 150, 2]]);
  });
  it("usa el resumen solo si el mes no tiene días sueltos", () => {
    const r = ingresosPorMes([f("2026-11-01", 900, "RESUMEN de 30 días"), f("2026-12-01", 900, "RESUMEN"), f("2026-12-03", 40)], "2026-12", 2);
    expect(r.map((m) => m.comision)).toEqual([900, 40]);
  });
  it("cruza el cambio de año", () => {
    expect(ingresosPorMes([], "2027-01", 3).map((m) => m.mes)).toEqual(["2026-11", "2026-12", "2027-01"]);
  });
});

describe("proyectarMes", () => {
  it("extiende el ritmo diario al mes entero", () => {
    expect(proyectarMes(300, 10, 31)).toBe(930);
    expect(proyectarMes(0, 0, 31)).toBeNull();
  });
});

describe("leerImporte", () => {
  it("entiende coma, punto, miles, euro y negativos (devoluciones)", () => {
    expect(["12,34", "12.34", "1.234,56", "1.234", "7", "0", "-3,20 €", "0,1"].map(leerImporte)).toEqual([1234, 1234, 123456, 123400, 700, 0, -320, 10]);
  });
  it("rechaza lo que no es un importe", () => {
    expect(["", "abc", "1,2,3", "12,345", "1.23,4", "-"].map(leerImporte)).toEqual([null, null, null, null, null, null]);
  });
});
