import { TIENDA_VISITA } from "@/lib/clics";
import { COMPARATIVAS } from "@/lib/comparativas";
import { elegirDestacado } from "@/lib/destacado";
import { GUIAS } from "@/lib/guias";
import { servicio } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

const TITULOS = new Map<string, string>([
  ...GUIAS.map((g) => [`/guias/${g.slug}`, g.titulo] as const),
  ...COMPARATIVAS.map((c) => [`/comparativas/${c.id}`, `${c.nombre} para Tesla`] as const),
]);

/** Página de guía o categoría más visitada en los últimos 7 días. Devuelve solo la ruta y su título, ninguna cifra. */
export async function GET() {
  const desde = new Date(Date.now() - 7 * 86_400_000).toISOString();
  const r = await servicio(`clics_ir?select=slug&tienda=eq.${TIENDA_VISITA}&or=(slug.like./guias/*,slug.like./comparativas/*)&creado=gte.${desde}&order=creado.desc&limit=1000`);
  const filas = r?.ok ? ((await r.json()) as { slug: string }[]) : [];
  return Response.json(elegirDestacado(filas.map((f) => f.slug), TITULOS), { headers: { "Cache-Control": "public, max-age=600, s-maxage=1800" } });
}
