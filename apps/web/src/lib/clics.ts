import { cookieNoMedir } from "@/lib/no-medir";
import { MARCA_CESTA } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";

/** Robots y vistas previas: no son personas pulsando «Ir al chollo». */
const ROBOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|curl|wget|python|go-http|monitor/i;

export function esRobot(userAgent: string | null): boolean {
  return !userAgent || ROBOTS.test(userAgent);
}

/**
 * Solo cuenta lo que envía una página de la propia web desde el navegador. Los robots que piden las direcciones
 * directamente (sin ejecutar la página) no mandan estas cabeceras.
 */
export function desdeLaWeb(request: Request): boolean {
  const sitio = request.headers.get("sec-fetch-site");
  if (sitio) return sitio === "same-origin";
  const origen = request.headers.get("origin");
  return !!origen && URL.canParse(origen) && new URL(origen).host === (request.headers.get("host") ?? new URL(request.url).host);
}

/**
 * Anota un clic en «Ir al chollo»: qué chollo y qué tienda. Ni IP ni identificadores de la persona.
 * Nunca falla hacia fuera: si Supabase no responde, el clic sigue su camino.
 */
export async function registrarClic(clic: { slug: string; tienda: string | null; titulo: string | null; cesta?: boolean }, cabeceras: Headers) {
  if (esRobot(cabeceras.get("user-agent")) || cookieNoMedir(cabeceras.get("cookie"))) return;
  try {
    await servicio("clics_ir", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ slug: clic.slug, tienda: clic.tienda, titulo: clic.cesta ? `${MARCA_CESTA}${clic.titulo ?? ""}`.slice(0, 200) : (clic.titulo?.slice(0, 200) ?? null) }),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    /* sin registro, pero la persona llega a la tienda */
  }
}

/** Marca de las filas que son páginas vistas (se guardan en la misma tabla que los clics). */
export const TIENDA_VISITA = "_visita";

/** Anota una página vista: solo la ruta y si es la entrada a la web. Sin IP, cookies ni identificadores. */
export async function registrarVisita(ruta: string, origen: string | null, cabeceras: Headers) {
  // En la entrada se añade si es móvil u ordenador y el país (lo pone Cloudflare): sirve para el recuento, no identifica a nadie.
  const aparato = /mobi|android|iphone|ipad/i.test(cabeceras.get("user-agent") ?? "") ? "m" : "o";
  const pais = cabeceras.get("cf-ipcountry")?.match(/^[A-Z]{2}$/)?.[0] ?? "";
  await registrarClic({ slug: ruta.slice(0, 200), tienda: TIENDA_VISITA, titulo: origen ? `entrada:${origen}|${aparato}|${pais}` : null }, cabeceras);
}
