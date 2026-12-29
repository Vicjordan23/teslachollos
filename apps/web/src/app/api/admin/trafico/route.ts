import { comprobarAdmin } from "@/lib/admin";
import { TIENDA_VISITA } from "@/lib/clics";
import { periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { resumirTrafico, totales, type Fila } from "@/lib/trafico";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const MAXIMO = 45;

/** El mismo panel de Chollo Voltio o de Chollobrico: su web calcula lo mismo y se lee con su clave (secreto VOLTIO_ADMIN_CLAVE / BRICO_ADMIN_CLAVE del Worker). */
async function traficoOtra(web: "voltio" | "brico", per: string) {
  const nombre = web === "voltio" ? "Chollo Voltio" : "Chollobrico";
  const clave = web === "voltio" ? process.env.VOLTIO_ADMIN_CLAVE : process.env.BRICO_ADMIN_CLAVE;
  if (!clave) return respuesta({ error: `Falta el secreto ${web === "voltio" ? "VOLTIO" : "BRICO"}_ADMIN_CLAVE en el Worker de Chollesla.` }, 503);
  try {
    const r = await fetch(`https://${web === "voltio" ? "chollovoltio.es" : "chollobrico.es"}/api/admin/trafico?periodo=${encodeURIComponent(per)}`, { cache: "no-store", headers: { Authorization: `Bearer ${clave}` }, signal: AbortSignal.timeout(15000) });
    const j = (await r.json().catch(() => null)) as object | null;
    if (!r.ok || !j) return respuesta({ error: (j as { error?: string } | null)?.error ?? `${nombre} no ha respondido.` }, 502);
    return respuesta(j);
  } catch {
    return respuesta({ error: `${nombre} no ha respondido.` }, 502);
  }
}

/** Visitas, origen, páginas y clics del periodo, y totales del periodo anterior. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const params = new URL(req.url).searchParams;
  const otra = params.get("web");
  if (otra === "voltio" || otra === "brico") return traficoOtra(otra, params.get("periodo") ?? "");
  const per = periodo(params.get("periodo") ?? "");
  // El periodo anterior es el mismo tramo desplazado hacia atrás (si hoy aún no ha acabado, se compara hasta la misma hora).
  const desde = Date.parse(per.desde);
  const largo = Date.parse(per.hasta) - desde;
  const hasta = Math.min(Date.now(), desde + largo);
  // «solo=1»: sin el periodo anterior (quien no compara se ahorra leer la mitad).
  const antes = params.get("solo") === "1" ? 0 : largo;
  const filas: Fila[] = [];
  let recortado = false;
  for (let i = 0; ; i++) {
    if (i === MAXIMO) {
      recortado = true;
      break;
    }
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&creado=gte.${new Date(desde - antes).toISOString()}&creado=lt.${per.hasta}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return respuesta({ error: "No se pudieron leer las visitas." }, 503);
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  const actuales = filas.filter((f) => Date.parse(f.creado) >= desde);
  const anteriores = filas.filter((f) => Date.parse(f.creado) < hasta - largo);
  return respuesta({ recortado, anterior: totales(anteriores, TIENDA_VISITA), ...resumirTrafico(actuales, per.fechaDesde, per.fechaHasta, TIENDA_VISITA) });
}
