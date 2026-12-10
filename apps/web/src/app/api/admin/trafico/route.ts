import { comprobarAdmin } from "@/lib/admin";
import { TIENDA_VISITA } from "@/lib/clics";
import { periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { resumirTrafico, type Fila } from "@/lib/trafico";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const MAXIMO = 40;

/** Visitas, origen, páginas y clics del periodo. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const per = periodo(new URL(req.url).searchParams.get("periodo") ?? "");
  const filas: Fila[] = [];
  let recortado = false;
  for (let i = 0; ; i++) {
    if (i === MAXIMO) {
      recortado = true;
      break;
    }
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&creado=gte.${per.desde}&creado=lt.${per.hasta}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return respuesta({ error: "No se pudieron leer las visitas." }, 503);
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  return respuesta({ recortado, ...resumirTrafico(filas, per.fechaDesde, per.fechaHasta, TIENDA_VISITA) });
}
