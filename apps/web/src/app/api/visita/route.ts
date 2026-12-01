import { desdeLaWeb, registrarVisita } from "@/lib/clics";

/** Página vista, avisada por el navegador. Recuento propio sin cookies ni datos de la persona. */
export async function POST(request: Request) {
  const [ruta = "", entrada = ""] = (await request.text().catch(() => "")).slice(0, 220).split("\n");
  if (desdeLaWeb(request) && /^\/[\w\-./%]*$/.test(ruta) && !ruta.startsWith("/admin")) {
    await registrarVisita(ruta, entrada === "entrada", request.headers);
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
