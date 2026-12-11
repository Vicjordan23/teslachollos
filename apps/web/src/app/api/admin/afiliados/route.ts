import { CHOLLOS, ULTIMA_REVISION } from "@/datos/chollos";
import stock from "@/datos/stock.json";
import { comprobarAdmin } from "@/lib/admin";
import { FECHA_OFERTAS, OFERTAS_HOY } from "@/lib/ofertas";
import { TIENDA_VISITA } from "@/lib/clics";
import { esCesta, esResumen, MARCA_CESTA, periodo, tablas, type Clic, type Ingreso } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";

interface ClicChollo extends Clic {
  slug: string;
  titulo: string | null;
}

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

/** Número de filas que cumplen el filtro, sin traerlas (Supabase devuelve como mucho 1.000 por petición). */
async function contar(filtro: string): Promise<number | null> {
  const r = await servicio(`clics_ir?select=id&${filtro}`, { method: "HEAD", headers: { Prefer: "count=exact" } });
  const n = Number(r?.headers.get("content-range")?.split("/")[1]);
  return r?.ok && Number.isFinite(n) ? n : null;
}

/** Resumen para el panel: clics en «Ir al chollo» e ingresos de afiliados del periodo, por día, tienda y chollo. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const per = periodo(new URL(req.url).searchParams.get("periodo") ?? "");
  const fechas = `creado=gte.${per.desde}&creado=lt.${per.hasta}`;
  const [rc, ri, paginas, entradas] = await Promise.all([
    servicio(`clics_ir?select=creado,slug,tienda,titulo&${fechas}&or=(tienda.is.null,tienda.neq.${TIENDA_VISITA})&order=creado.desc&limit=50000`),
    // Solo los totales diarios de la cuenta de Amazon: las importaciones antiguas (solo Tesla u otras tiendas) duplicarían cifras.
    servicio("ingresos_afiliados?select=*&tienda=eq.amazon&origen=eq.manual&order=fecha.desc&limit=5000"),
    contar(`${fechas}&tienda=eq.${TIENDA_VISITA}`),
    contar(`${fechas}&tienda=eq.${TIENDA_VISITA}&titulo=like.entrada*`),
  ]);
  if (!rc?.ok || !ri?.ok) return respuesta({ error: "Falta crear las tablas (migración 20261123000000)." }, 503);
  const clics = (await rc.json()) as ClicChollo[];
  const todos = (await ri.json()) as Ingreso[];

  const porChollo = new Map<string, { slug: string; titulo: string | null; tienda: string | null; clics: number; cestas: number }>();
  for (const c of clics) {
    const titulo = esCesta(c) ? c.titulo!.slice(MARCA_CESTA.length) || null : c.titulo;
    const f = porChollo.get(c.slug) ?? { slug: c.slug, titulo, tienda: c.tienda, clics: 0, cestas: 0 };
    f.clics++;
    if (esCesta(c)) f.cestas++;
    porChollo.set(c.slug, f);
  }
  const ultimos: Record<string, string> = {};
  for (const i of todos) if (!esResumen(i) && (ultimos[i.tienda] ?? "") < i.fecha) ultimos[i.tienda] = i.fecha;

  const horas = Array.from({ length: 24 }, () => 0);
  for (const c of clics) horas[Number(new Date(c.creado).toLocaleString("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Madrid" }))]!++;
  const estados = Object.values((stock as { items: Record<string, { t?: string; deal?: object }> }).items);

  return respuesta({
    horas,
    ofertas: OFERTAS_HOY.map(({ oferta, chollo }) => ({ slug: chollo.slug, titulo: chollo.titulo, ahora: oferta.ahora, antes: oferta.antes, pct: oferta.pct, flash: oferta.flash, clics: porChollo.get(chollo.slug)?.clics ?? 0 })),
    catalogo: {
      productos: CHOLLOS.length,
      revisado: ULTIMA_REVISION,
      fechaOfertas: FECHA_OFERTAS,
      sinStock: estados.filter((e) => e.t && e.t !== "IN_STOCK").length,
      flash: estados.filter((e) => e.deal).length,
    },
    periodo: per.etiqueta,
    visitas: { entradas, paginas },
    fechaDesde: per.fechaDesde,
    fechaHasta: per.fechaHasta,
    ...tablas(clics, todos, per.fechaDesde, per.fechaHasta),
    chollos: [...porChollo.values()].sort((x, y) => y.clics - x.clics).slice(0, 100),
    ingresos: todos.filter((i) => !esResumen(i) && i.fecha >= per.fechaDesde && i.fecha <= per.fechaHasta),
    resumenes: todos.filter(esResumen),
    ultimos,
  });
}

/** Alta manual (o actualización del mismo día/tienda) de un resultado de afiliado. */
export async function POST(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const j = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const euros = (v: unknown) => Math.round(Number(v) * 100) || 0;
  const entero = (v: unknown) => Math.max(0, Math.trunc(Number(v)) || 0);
  const tienda = String(j.tienda ?? "").trim().toLowerCase().slice(0, 40);
  const fecha = String(j.fecha ?? "");
  if (!tienda || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return respuesta({ error: "Indica tienda y fecha." }, 400);
  const estado = ["pendiente", "aprobada", "pagada", "rechazada"].includes(String(j.estado)) ? String(j.estado) : "pendiente";
  const r = await servicio("ingresos_afiliados?on_conflict=fecha,tienda,origen", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      fecha,
      tienda,
      clics_tienda: entero(j.clics_tienda),
      pedidos: entero(j.pedidos),
      ventas_cents: euros(j.ventas),
      comision_cents: euros(j.comision),
      estado,
      origen: "manual",
      notas: String(j.notas ?? "").slice(0, 300) || null,
    }),
  });
  return r?.ok ? respuesta({ ok: true }) : respuesta({ error: "No se pudo guardar." }, 500);
}

export async function DELETE(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) return respuesta({ error: "Id no válido." }, 400);
  const r = await servicio(`ingresos_afiliados?id=eq.${id}`, { method: "DELETE" });
  return r?.ok ? respuesta({ ok: true }) : respuesta({ error: "No se pudo borrar." }, 500);
}
