import { describe, expect, it } from "vitest";
import { contarSitemap, estadoReels, leerTikTok, madridAMs } from "./marcas";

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

  it("cuenta lo que aún está por salir", () => {
    expect(e.porSalir).toBe(1);
    expect(e.total).toBe(4);
  });
});
