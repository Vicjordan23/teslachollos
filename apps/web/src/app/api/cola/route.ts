import { sinRafagas, TIENDA_ROBOT } from "@/lib/robots";
import { colaContenido } from "@/lib/cola-contenido";
import { TIENDA_MODELO, TIENDA_VISITA } from "@/lib/clics";
import { periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Lista pública de lo que toca escribir (sin cifras de clics): la lee la tarea que redacta las reviews. */
export async function GET() {
  const semana = periodo("7");
  const r = await servicio(`clics_ir?select=creado,slug&creado=gte.${semana.desde}&creado=lt.${semana.hasta}&or=(tienda.is.null,tienda.not.in.(${TIENDA_VISITA},${TIENDA_ROBOT},${TIENDA_MODELO}))&order=creado.desc&limit=1000`);
  if (!r?.ok) return Response.json({ error: "Sin datos." }, { status: 503 });
  const cola = colaContenido(sinRafagas((await r.json()) as { creado: string; slug: string }[])).map(({ que, nombre, slugs }) => ({ que, nombre, slugs }));
  return Response.json(cola, { headers: { "Cache-Control": "public, max-age=900, s-maxage=900" } });
}
