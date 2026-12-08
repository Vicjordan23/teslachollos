import { cholloPorSlug } from "@/datos/chollos";
import { desdeLaWeb, registrarClic } from "@/lib/clics";
import { leer } from "@/lib/supabase-servidor";

/**
 * Clic en «Ir al chollo». Lo envía el navegador (sendBeacon) cuando una persona pulsa el botón, en todas las tiendas.
 * No se cuenta al pedir /ir/<slug>: muchos robots piden esa dirección sin que nadie pulse nada.
 */
export async function POST(request: Request, { params }: RouteContext<"/api/clic/[slug]">) {
  const { slug } = await params;
  if (desdeLaWeb(request) && /^[a-z0-9-]{1,90}$/.test(slug)) {
    const c =
      cholloPorSlug(slug) ??
      (await leer<{ tienda: string | null; titulo: string | null }>(`chollos_publicos?select=tienda,titulo&slug=eq.${slug}&limit=1`))[0];
    if (c) await registrarClic({ slug, tienda: c.tienda, titulo: c.titulo, cesta: new URL(request.url).searchParams.get("tipo") === "cesta" }, request.headers);
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
