import { ingresosPorMes, type FilaIngreso } from "@chollesla/core";
import { comprobarAdmin } from "@/lib/admin";
import { ultimosDias } from "@/lib/dias-web";
import { diaMadrid } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
type Dia = { dia: string; visitas: number; paginas: number; clics: number };

/** Visitas, páginas y clics por día de Chollesla en 30 días (de la base propia; los días cerrados salen de la copia). */
async function serieChollesla(): Promise<Dia[] | null> {
  const datos = await ultimosDias(30);
  return datos && datos.dias.map(({ dia, visitas, paginas, clics }) => ({ dia, visitas, paginas, clics }));
}

/** Lo mismo de Chollo Voltio y de Chollobrico con su clave del panel (secretos VOLTIO_ADMIN_CLAVE y BRICO_ADMIN_CLAVE del Worker). */
async function serieOtra(clave: string | undefined, dominio: string): Promise<Dia[] | null> {
  if (!clave) return null;
  try {
    const r = await fetch(`https://${dominio}/api/admin/trafico?periodo=30`, { cache: "no-store", headers: { Authorization: `Bearer ${clave}` }, signal: AbortSignal.timeout(10000) });
    const j = r.ok ? ((await r.json()) as { dias?: { dia: string; entradas: number; paginas: number; clics: number }[] }) : null;
    return Array.isArray(j?.dias) ? j.dias.map((x) => ({ dia: x.dia, visitas: x.entradas, paginas: x.paginas, clics: x.clics })) : null;
  } catch {
    return null;
  }
}

/** Comisiones de Amazon anotadas en «Afiliados», por mes (6 meses). */
async function amazon() {
  const r = await servicio("ingresos_afiliados?select=fecha,clics_tienda,pedidos,ventas_cents,comision_cents,notas&tienda=eq.amazon&origen=eq.manual&order=fecha.desc&limit=5000");
  if (!r?.ok) return null;
  const filas = (await r.json()) as FilaIngreso[];
  const hoy = diaMadrid(Date.now());
  return { meses: ingresosPorMes(filas, hoy.slice(0, 7), 6), ultima: filas.find((f) => !/^\s*resumen/i.test(f.notas ?? ""))?.fecha ?? filas[0]?.fecha ?? null, hoy };
}

/**
 * Datos de «Todas las webs», en dos peticiones para que un fallo no se lleve por delante lo demás:
 * `?parte=amazon`, comisiones por mes; `?parte=series`, evolución diaria de 30 días (Recetas solo da totales). Solo administradores.
 */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  if (new URL(req.url).searchParams.get("parte") === "amazon") {
    const ingresos = await amazon();
    return ingresos ? respuesta({ amazon: ingresos }) : respuesta({ error: "No se pudieron leer las ganancias anotadas." }, 503);
  }
  const [chollesla, voltio, brico] = await Promise.all([serieChollesla(), serieOtra(process.env.VOLTIO_ADMIN_CLAVE, "chollovoltio.es"), serieOtra(process.env.BRICO_ADMIN_CLAVE, "chollobrico.es")]);
  return respuesta({ series: { chollesla, voltio, brico, recetas: null } });
}
