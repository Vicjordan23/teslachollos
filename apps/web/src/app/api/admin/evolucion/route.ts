import { ingresosPorMes, type FilaIngreso } from "@chollesla/core";
import { comprobarAdmin } from "@/lib/admin";
import { TIENDA_VISITA } from "@/lib/clics";
import { diaMadrid, periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { resumirTrafico, type Fila } from "@/lib/trafico";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const MAXIMO = 30;
type Dia = { dia: string; visitas: number; paginas: number; clics: number };
const aDias = (d: { dia: string; entradas: number; paginas: number; clics: number }[]): Dia[] => d.map((x) => ({ dia: x.dia, visitas: x.entradas, paginas: x.paginas, clics: x.clics }));

/** Visitas, páginas y clics por día de Chollesla en 30 días (de la base propia). */
async function serieChollesla(): Promise<Dia[] | null> {
  const per = periodo("30");
  const filas: Fila[] = [];
  for (let i = 0; i < MAXIMO; i++) {
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&creado=gte.${per.desde}&creado=lt.${per.hasta}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return null;
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  return aDias(resumirTrafico(filas, per.fechaDesde, per.fechaHasta, TIENDA_VISITA).dias);
}

/** Lo mismo de Chollo Voltio y de Chollobrico con su clave del panel (secretos VOLTIO_ADMIN_CLAVE y BRICO_ADMIN_CLAVE del Worker). */
async function serieOtra(clave: string | undefined, dominio: string): Promise<Dia[] | null> {
  if (!clave) return null;
  try {
    const r = await fetch(`https://${dominio}/api/admin/trafico?periodo=30`, { cache: "no-store", headers: { Authorization: `Bearer ${clave}` }, signal: AbortSignal.timeout(10000) });
    const j = r.ok ? ((await r.json()) as { dias?: { dia: string; entradas: number; paginas: number; clics: number }[] }) : null;
    return Array.isArray(j?.dias) ? aDias(j.dias) : null;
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
 * Datos para los gráficos de «Todas las webs»: evolución diaria de 30 días (Chollesla y, con su clave, Chollo Voltio;
 * Recetas solo da totales) y comisiones de Amazon por mes. Solo administradores.
 */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const [chollesla, voltio, brico, ingresos] = await Promise.all([serieChollesla(), serieOtra(process.env.VOLTIO_ADMIN_CLAVE, "chollovoltio.es"), serieOtra(process.env.BRICO_ADMIN_CLAVE, "chollobrico.es"), amazon()]);
  return respuesta({ generado: new Date().toISOString(), series: { chollesla, voltio, brico, recetas: null }, amazon: ingresos });
}
