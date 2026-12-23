import { cholloPorSlug } from "@/datos/chollos";
import { desdeLaWeb, esRobot, registrarClic } from "@/lib/clics";
import { nombreDeClic } from "@/lib/kits";
import { clicEnAnalytics } from "@/lib/ga-servidor";
import { cookieNoMedir } from "@/lib/no-medir";
import { leer } from "@/lib/supabase-servidor";

/**
 * Clic en «Ir al chollo». Lo envía el navegador (sendBeacon) cuando una persona pulsa el botón, en todas las tiendas.
 * No se cuenta al pedir /ir/<slug>: muchos robots piden esa dirección sin que nadie pulse nada.
 */
export async function POST(request: Request, { params }: RouteContext<"/api/clic/[slug]">) {
  const { slug } = await params;
  if (desdeLaWeb(request) && /^[a-z0-9-]{1,90}$/.test(slug)) {
    const kit = nombreDeClic(slug);
    const c =
      cholloPorSlug(slug) ??
      (kit ? { tienda: "amazon", titulo: `Kit: ${kit}` } : undefined) ??
      (await leer<{ tienda: string | null; titulo: string | null }>(`chollos_publicos?select=tienda,titulo&slug=eq.${slug}&limit=1`))[0];
    if (c) {
      const consulta = new URL(request.url).searchParams;
      const cesta = consulta.get("tipo") === "cesta";
      await registrarClic({ slug, tienda: c.tienda, titulo: c.titulo, cesta }, request.headers);
      // Quien aceptó las cookies ya llega a Analytics desde su navegador: aquí solo los demás, para no contar doble.
      if (consulta.get("ga") === "servidor" && !esRobot(request.headers.get("user-agent")) && !cookieNoMedir(request.headers.get("cookie"))) {
        await clicEnAnalytics(cesta ? "cesta_amazon" : "ir_al_chollo", slug, c.tienda);
      }
    }
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
