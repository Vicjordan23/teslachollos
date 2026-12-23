import type { FilaIngreso } from "@chollesla/core";
import { comprobarAdmin } from "@/lib/admin";
import { diaMadrid } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";

/**
 * Comisiones de Amazon día a día, para escribirlas en /central. Son las mismas filas que usan los gráficos y /admin
 * (tienda «amazon», origen «manual»: totales diarios de toda la cuenta). Solo administradores.
 */

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
const COLUMNAS = "fecha,clics_tienda,pedidos,ventas_cents,comision_cents,notas";
const FILTRO = "tienda=eq.amazon&origen=eq.manual";
const CAMPOS = ["comision_cents", "ventas_cents", "pedidos", "clics_tienda"] as const;
type Campo = (typeof CAMPOS)[number];
const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const esResumen = (f: FilaIngreso) => /^\s*resumen/i.test(f.notas ?? "");

export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const filas: FilaIngreso[] = [];
  for (let i = 0; i < 20; i++) {
    const r = await servicio(`ingresos_afiliados?select=${COLUMNAS}&${FILTRO}&order=fecha.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return respuesta({ error: "No se pudieron leer las comisiones." }, 503);
    const lote = (await r.json()) as FilaIngreso[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  return respuesta({ hoy: diaMadrid(Date.now()), filas });
}

/**
 * Guarda una sola casilla: { fecha, campo, valor }. Los importes van en céntimos; valor null = casilla vaciada.
 * Solo se toca esa columna, para no borrar los clics, pedidos o ventas que ya tuviera el día.
 */
export async function PUT(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const j = (await req.json().catch(() => ({}))) as { fecha?: unknown; campo?: unknown; valor?: unknown };
  const fecha = String(j.fecha ?? "");
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? Date.parse(`${fecha}T12:00:00Z`) : NaN;
  if (Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== fecha) return respuesta({ error: "Fecha no válida." }, 400);
  if (fecha > diaMadrid(Date.now())) return respuesta({ error: "Ese día aún no ha llegado." }, 400);
  const campo = CAMPOS.find((c) => c === j.campo);
  if (!campo) return respuesta({ error: "Dato no válido." }, 400);
  const valor = j.valor === null ? null : j.valor;
  const admiteNegativo = campo.endsWith("_cents"); // Una devolución puede dejar el día en negativo.
  if (valor !== null && (typeof valor !== "number" || !Number.isSafeInteger(valor) || Math.abs(valor) > 1e9 || (valor < 0 && !admiteNegativo))) return respuesta({ error: "Cifra no válida." }, 400);

  const rFila = await servicio(`ingresos_afiliados?select=${COLUMNAS}&${FILTRO}&fecha=eq.${fecha}`);
  if (!rFila?.ok) return respuesta({ error: "No se pudo guardar." }, 503);
  const fila = ((await rFila.json()) as FilaIngreso[])[0] ?? null;
  if (fila && esResumen(fila)) return respuesta({ error: "Ese día guarda un total de varios días y no se puede cambiar aquí." }, 409);

  if (valor === null) {
    if (!fila) return respuesta({ fila: null });
    const quedaAlgo = CAMPOS.some((c: Campo) => c !== campo && fila[c]);
    if (!quedaAlgo) {
      const r = await servicio(`ingresos_afiliados?${FILTRO}&fecha=eq.${fecha}`, { method: "DELETE" });
      return r?.ok ? respuesta({ fila: null }) : respuesta({ error: "No se pudo guardar." }, 503);
    }
  }
  const r = await servicio(`ingresos_afiliados?on_conflict=fecha,tienda,origen&select=${COLUMNAS}`, {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=representation" },
    body: JSON.stringify({ fecha, tienda: "amazon", origen: "manual", [campo]: valor ?? 0 }),
  });
  if (!r?.ok) return respuesta({ error: "No se pudo guardar." }, 503);
  return respuesta({ fila: ((await r.json()) as FilaIngreso[])[0] ?? null });
}
