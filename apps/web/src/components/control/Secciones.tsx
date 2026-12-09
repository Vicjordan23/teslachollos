"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CANALES_TIENDA } from "@/lib/telegram";

/** Secciones Afiliados, Redes y Moderación del panel /admin. Solo cifras reales: lo que no hay sale vacío, nunca inventado. */

const NOMBRE: Record<string, string> = Object.fromEntries([["principal", "teslaaccesorios"], ...CANALES_TIENDA.map((c) => [c.id, c.url.split("/").pop()!])]);
const REDES = [
  { id: "instagram", texto: "Instagram" },
  { id: "facebook", texto: "Facebook" },
  { id: "tiktok", texto: "TikTok" },
  { id: "youtube", texto: "YouTube" },
  { id: "pinterest", texto: "Pinterest" },
];

const hora = (d: Date) => d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
const hoy = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
const euros = (cents: number) => (cents / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const diaCorto = (dia: string) => new Date(`${dia}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "short" });
const num = (n: number | null | undefined) => (n === null || n === undefined ? "—" : n.toLocaleString("es-ES"));
const v = (x: number) => ({ "--v": x }) as React.CSSProperties;
const n = (i: number) => ({ "--n": i }) as React.CSSProperties;

/** GET autenticado con estado de carga, error y hora de la última lectura. */
function useDatos<T>(url: string, token: string) {
  const [datos, setDatos] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [cuando, setCuando] = useState<Date | null>(null);
  const cargar = useCallback(async () => {
    setError("");
    try {
      const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      const j = (await r.json().catch(() => ({}))) as T & { error?: string };
      if (!r.ok) return setError(j.error ?? "No se pudieron leer los datos.");
      setDatos(j);
      setCuando(new Date());
    } catch {
      setError("Sin conexión. Pulsa actualizar.");
    }
  }, [url, token]);
  useEffect(() => {
    queueMicrotask(() => void cargar());
  }, [cargar]);
  return { datos, error, cuando, cargar };
}

/* ───────────── Afiliados ───────────── */

interface Ingreso { id: number; fecha: string; tienda: string; clics_tienda: number; pedidos: number; ventas_cents: number; comision_cents: number; estado: string; notas: string | null }
interface Programa { clics: number; pedidos: number; ventas: number; comision: number; incompleto: boolean }
interface Fila { clics: number; cestas: number; programa: Programa | null }
interface DatosAfiliados {
  periodo: string;
  visitas?: { entradas: number | null; paginas: number | null };
  fechaDesde: string;
  fechaHasta: string;
  dias: (Fila & { dia: string })[];
  tiendas: (Fila & { tienda: string })[];
  total: Fila;
  chollos: { slug: string; titulo: string | null; tienda: string | null; clics: number; cestas: number }[];
  ingresos: Ingreso[];
  resumenes: Ingreso[];
  ultimos: Record<string, string>;
}

const cuenta = (n: number | null | undefined) => (n == null ? "—" : num(n));
/** a de b en %: «—» si falta un dato o b es 0. */
const porcentaje = (a: number | null | undefined, b: number | null | undefined) => (a == null || !b ? "—" : `${((a / b) * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })} %`);

/** Cifra de la tienda: «—» si no hay dato; «≥» si la tienda ocultó parte del periodo. */
function dato(c: Fila, campo: "pedidos" | "ventas" | "comision"): string {
  const p = c.programa;
  if (!p || (p.incompleto && !p[campo])) return "—";
  const valor = campo === "pedidos" ? num(p.pedidos) : euros(p[campo]);
  return p.incompleto ? `≥ ${valor}` : valor;
}

function TablaCifras({ primera, filas, total }: { primera: string; filas: (Fila & { clave: string; nombre: string })[]; total: Fila }) {
  const celdas = (c: Fila) => (
    <>
      <b role="cell">{num(c.clics)}</b>
      <b role="cell">{num(c.cestas)}</b>
      <span role="cell">{c.programa ? num(c.programa.clics) : "—"}</span>
      <span role="cell">{dato(c, "pedidos")}</span>
      <span role="cell">{dato(c, "ventas")}</span>
      <b role="cell">{dato(c, "comision")}</b>
    </>
  );
  return (
    <div className="ctl-scroll">
      <div className="ctl-tabla ctl-siete" role="table">
        <div className="ctl-tr ctl-th" role="row"><span role="columnheader">{primera}</span><span role="columnheader">Clics web</span><span role="columnheader">A la cesta</span><span role="columnheader">Clics tienda</span><span role="columnheader">Pedidos</span><span role="columnheader">Ventas</span><span role="columnheader">Comisión</span></div>
        {filas.map((f) => (
          <div className="ctl-tr" role="row" key={f.clave}><span role="cell">{f.nombre}</span>{celdas(f)}</div>
        ))}
        <div className="ctl-tr ctl-total" role="row"><span role="cell">Total</span>{celdas(total)}</div>
      </div>
    </div>
  );
}

const PERIODOS = [["hoy", "Hoy"], ["ayer", "Ayer"], ["7", "7 d"], ["30", "30 d"], ["90", "90 d"], ["365", "1 año"]];

export function SeccionAfiliados({ token, primera, extra, refresco = 0 }: { token: string; primera: boolean; extra?: React.ReactNode; refresco?: number }) {
  const [periodo, setPeriodo] = useState("hoy");
  const { datos, error, cuando, cargar } = useDatos<DatosAfiliados>(`/api/admin/afiliados?periodo=${periodo}`, token);
  const [aviso, setAviso] = useState("");
  useEffect(() => {
    if (refresco > 0) queueMicrotask(() => void cargar());
  }, [refresco, cargar]);
  const listos = datos && datos.periodo === periodo ? datos : null;
  const dias = [...(listos?.dias ?? [])].sort((a, b) => a.dia.localeCompare(b.dia));
  const maxDia = Math.max(1, ...dias.map((d) => d.clics));
  const unDia = listos ? listos.fechaDesde === listos.fechaHasta : true;
  const auth = { Authorization: `Bearer ${token}` };

  const guardar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const r = await fetch("/api/admin/afiliados", { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string };
    setAviso(r?.ok ? "Guardado." : (j.error ?? "No se pudo guardar."));
    if (r?.ok) {
      f.reset();
      void cargar();
    }
  };
  const borrar = async (id: number) => {
    if (!confirm("¿Borrar este registro?")) return;
    await fetch(`/api/admin/afiliados?id=${id}`, { method: "DELETE", headers: auth }).catch(() => null);
    void cargar();
  };

  return (
    <div className={`ctl-grid dos${primera ? " ctl-entra" : ""}`}>
      <div className="ctl-seg ctl-ancha" role="group" aria-label="Periodo">
        {PERIODOS.map(([id, t]) => (
          <button key={id} aria-pressed={periodo === id} onClick={() => setPeriodo(id)}>{t}</button>
        ))}
      </div>
      {error && <p className="ctl-error ctl-ancha">{error}</p>}

      <section className="ctl-card ctl-ancha" style={n(0)}>
        <h2>Resumen {listos ? (unDia ? `· ${diaCorto(listos.fechaDesde)}` : `· ${diaCorto(listos.fechaDesde)} – ${diaCorto(listos.fechaHasta)}`) : ""}</h2>
        <div className="ctl-kpis">
          <div><div className="ctl-big">{listos ? cuenta(listos.visitas?.entradas) : "…"}</div><small>visitas</small></div>
          <div><div className="ctl-big">{listos ? cuenta(listos.visitas?.paginas) : "…"}</div><small>páginas vistas</small></div>
          <div><div className="ctl-big">{listos ? num(listos.total.clics) : "…"}</div><small>clics en la web</small></div>
          <div><div className="ctl-big">{listos ? num(listos.total.cestas) : "…"}</div><small>de ellos, a la cesta</small></div>
          <div><div className="ctl-big">{listos ? dato(listos.total, "pedidos") : "…"}</div><small>pedidos</small></div>
          <div><div className="ctl-big">{listos ? dato(listos.total, "comision") : "…"}</div><small>comisión</small></div>
          <div><div className="ctl-big">{listos ? (listos.total.programa ? num(listos.total.programa.clics) : "—") : "…"}</div><small>clics en las tiendas</small></div>
          <div><div className="ctl-big">{listos ? dato(listos.total, "ventas") : "…"}</div><small>ventas</small></div>
          <div><div className="ctl-big">{listos ? porcentaje(listos.total.clics, listos.visitas?.entradas) : "…"}</div><small>clics por visita</small></div>
          <div><div className="ctl-big">{listos ? porcentaje(listos.total.cestas, listos.total.clics) : "…"}</div><small>clics que van a cesta</small></div>
          <div><div className="ctl-big">{listos ? porcentaje(listos.total.programa?.pedidos, listos.total.programa?.clics) : "…"}</div><small>pedidos por clic en tienda</small></div>
          <div><div className="ctl-big">{listos ? (listos.visitas?.paginas && listos.visitas.entradas ? (listos.visitas.paginas / listos.visitas.entradas).toLocaleString("es-ES", { maximumFractionDigits: 1 }) : "—") : "…"}</div><small>páginas por visita</small></div>
        </div>
        {!unDia && dias.length > 0 && (
          <>
            <div className="ctl-cols" role="img" aria-label={`Clics en la web por día, del ${diaCorto(dias[0].dia)} al ${diaCorto(dias[dias.length - 1].dia)}`}>
              {dias.map((d) => (
                <span key={d.dia} title={`${diaCorto(d.dia)}: ${d.clics} clics`}><i style={v(d.clics / maxDia)} /></span>
              ))}
            </div>
            <div className="ctl-fila ctl-eje"><span>{diaCorto(dias[0].dia)}</span><span>máx. {maxDia} clics/día</span><span>{diaCorto(dias[dias.length - 1].dia)}</span></div>
          </>
        )}
        <div className="ctl-upd">
          {cuando ? `Actualizado a las ${hora(cuando)}. ` : "Cargando… "}
          Visitas, páginas vistas y clics los cuenta la propia web, sin cookies, sin tus navegadores excluidos y sin robots que no ejecutan la página. Hasta el 1/12 los clics incluían robots y no se contaban visitas. Google Analytics solo cuenta a quien acepta las cookies, así que dará menos. Pedidos y comisión: lo que anotas de cada programa; «—» es sin dato y «≥» que la tienda ocultó parte.
          {listos && Object.keys(listos.ultimos).length > 0 && ` Último día anotado: ${Object.entries(listos.ultimos).map(([t, d]) => `${t} ${diaCorto(d)}`).join(" · ")}.`}
        </div>
      </section>

      {extra}

      <section className="ctl-card ctl-ancha" style={n(1)}>
        <h2>Por tienda</h2>
        {listos && listos.tiendas.length ? (
          <TablaCifras primera="Tienda" filas={listos.tiendas.map((f) => ({ ...f, clave: f.tienda, nombre: f.tienda }))} total={listos.total} />
        ) : (
          <div className="ctl-vacio">{listos ? "Sin clics ni datos de tiendas en este periodo." : "Cargando…"}</div>
        )}
        {listos && !unDia && (
          <details className="ctl-plegable">
            <summary>Día a día</summary>
            <TablaCifras primera="Día" filas={listos.dias.map((f) => ({ ...f, clave: f.dia, nombre: diaCorto(f.dia) }))} total={listos.total} />
          </details>
        )}
      </section>

      <section className="ctl-card" style={n(2)}>
        <h2>Chollos más pulsados</h2>
        <div className="ctl-lista">
          {(listos?.chollos ?? []).slice(0, 15).map((c, i) => (
            <div className="ctl-fila ctl-top10" key={c.slug}>
              <a href={`/chollo/${c.slug}`} target="_blank" rel="noreferrer"><small className="ctl-sub">{i + 1}.</small> {c.titulo ?? c.slug}<small className="ctl-sub"> · {c.tienda ?? "—"}</small></a>
              <b>{c.clics}{c.cestas > 0 && <small className="ctl-sub"> ({c.cestas} cesta)</small>}</b>
            </div>
          ))}
          {listos && !listos.chollos.length && <div className="ctl-vacio">Sin clics en este periodo.</div>}
        </div>
        <div className="ctl-upd">Los clics desde Telegram, Facebook e Instagram aún van directos a la tienda: solo salen en «Clics tienda».</div>
      </section>

      <section className="ctl-card" style={n(3)}>
        <h2>Anotar resultados de un programa</h2>
        <form onSubmit={guardar} className="ctl-form">
          <label className="ctl-campo">Fecha<input className="ctl-input" name="fecha" type="date" required defaultValue={hoy()} /></label>
          <label className="ctl-campo">Tienda<input className="ctl-input" name="tienda" required placeholder="amazon, aliexpress…" /></label>
          <label className="ctl-campo">Clics<input className="ctl-input" name="clics_tienda" type="number" min="0" inputMode="numeric" /></label>
          <label className="ctl-campo">Pedidos<input className="ctl-input" name="pedidos" type="number" min="0" inputMode="numeric" /></label>
          <label className="ctl-campo">Ventas €<input className="ctl-input" name="ventas" type="number" step="0.01" min="0" inputMode="decimal" /></label>
          <label className="ctl-campo">Comisión €<input className="ctl-input" name="comision" type="number" step="0.01" min="0" inputMode="decimal" /></label>
          <label className="ctl-campo">Estado
            <select className="ctl-input" name="estado">{["pendiente", "aprobada", "pagada", "rechazada"].map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label className="ctl-campo">Notas<input className="ctl-input" name="notas" /></label>
          <button className="ctl-btn">Guardar</button>
        </form>
        {aviso && <p className="ctl-nota" role="status" style={{ marginTop: 8 }}>{aviso}</p>}
      </section>

      {listos && (listos.ingresos.length > 0 || listos.resumenes.length > 0) && (
        <section className="ctl-card ctl-ancha" style={n(4)}>
          <h2>Registros anotados</h2>
          <div className="ctl-lista">
            {listos.ingresos.map((i) => (
              <div className="ctl-fila ctl-registro" key={i.id}>
                <span>{diaCorto(i.fecha)} · <b>{i.tienda}</b> · {i.pedidos} pedidos · ventas {euros(i.ventas_cents)} · comisión <b>{euros(i.comision_cents)}</b> · {i.estado}{i.notas ? ` · ${i.notas}` : ""}</span>
                <button className="ctl-enlace" style={{ margin: 0 }} onClick={() => void borrar(i.id)}>borrar</button>
              </div>
            ))}
            {listos.resumenes.map((i) => (
              <div className="ctl-fila ctl-registro" key={i.id}>
                <span><small className="ctl-sub">Total de varios días (no se suma arriba):</small> <b>{i.tienda}</b> · {i.clics_tienda} clics · {i.pedidos} pedidos · comisión <b>{euros(i.comision_cents)}</b> — {i.notas}</span>
                <button className="ctl-enlace" style={{ margin: 0 }} onClick={() => void borrar(i.id)}>borrar</button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ───────────── Redes ───────────── */

interface DatosRedes {
  telegram: { id: string; usuario: string; suscriptores: number | null; vistas: number | null; posts: number }[];
  metricas: { fecha: string; red: string; seguidores: number | null; vistas: number | null; interacciones: number | null }[];
  aviso: string | null;
}

export function SeccionRedes({ token, primera }: { token: string; primera: boolean }) {
  const { datos, error, cuando, cargar } = useDatos<DatosRedes>("/api/admin/redes", token);
  const [form, setForm] = useState({ red: "instagram", fecha: hoy(), seguidores: "", vistas: "", interacciones: "" });
  const [guardado, setGuardado] = useState<{ ocupado: boolean; texto: string }>({ ocupado: false, texto: "" });
  const ultima = (red: string) => datos?.metricas.find((m) => m.red === red) ?? null;

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardado({ ocupado: true, texto: "" });
    const r = await fetch("/api/admin/redes", { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(form) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string };
    setGuardado({ ocupado: false, texto: r?.ok ? "Guardado." : (j.error ?? "No se pudo guardar.") });
    if (r?.ok) void cargar();
  };
  const campo = (k: "seguidores" | "vistas" | "interacciones", t: string) => (
    <label className="ctl-campo">
      {t}
      <input className="ctl-input" inputMode="numeric" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value.replace(/\D/g, "") })} />
    </label>
  );

  return (
    <div className={`ctl-grid dos${primera ? " ctl-entra" : ""}`}>
      {error && <p className="ctl-error ctl-ancha">{error}</p>}
      <section className="ctl-card ctl-ancha" style={n(0)}>
        <h2>Telegram · en directo</h2>
        <div className="ctl-tabla" role="table" aria-label="Canales de Telegram">
          <div className="ctl-tr ctl-th" role="row"><span role="columnheader">Canal</span><span role="columnheader">Suscriptores</span><span role="columnheader">Vistas últimos posts</span></div>
          {(datos?.telegram ?? []).map((c) => (
            <div className="ctl-tr" role="row" key={c.id}>
              <span role="cell">{NOMBRE[c.id] ?? c.usuario}</span>
              <b role="cell">{num(c.suscriptores)}</b>
              <span role="cell">{c.vistas === null ? "—" : `${num(c.vistas)} en ${c.posts}`}</span>
            </div>
          ))}
        </div>
        <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)} · t.me (público). El principal incluye a Vic y al bot.` : "Cargando…"}</div>
      </section>

      {REDES.map((r, i) => {
        const m = ultima(r.id);
        return (
          <section className="ctl-card" style={n(i + 1)} key={r.id}>
            <h2>{r.texto}</h2>
            <div className="ctl-big">{m ? num(m.seguidores) : "—"}</div>
            <p className="ctl-nota">{m ? `seguidores · vistas ${num(m.vistas)} · interacciones ${num(m.interacciones)}` : "Sin datos todavía."}</p>
            <div className="ctl-upd">{m ? `Dato del ${diaCorto(m.fecha)} (anotado a mano)` : ""}</div>
          </section>
        );
      })}

      <section className="ctl-card ctl-ancha" style={n(6)}>
        <details>
        <summary style={{ cursor: "pointer" }}><h2 style={{ display: "inline" }}>Corregir cifras a mano (opcional)</h2></summary>
        {datos?.aviso && <p className="ctl-error">{datos.aviso}</p>}
        <form onSubmit={guardar} className="ctl-form">
          <label className="ctl-campo">
            Red
            <select className="ctl-input" value={form.red} onChange={(e) => setForm({ ...form, red: e.target.value })}>
              {REDES.map((r) => <option key={r.id} value={r.id}>{r.texto}</option>)}
            </select>
          </label>
          <label className="ctl-campo">
            Fecha
            <input className="ctl-input" type="date" value={form.fecha} max={hoy()} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
          </label>
          {campo("seguidores", "Seguidores")}
          {campo("vistas", "Vistas")}
          {campo("interacciones", "Interacciones")}
          <button className="ctl-btn" disabled={guardado.ocupado}>{guardado.ocupado ? "Guardando…" : "Guardar"}</button>
        </form>
        {guardado.texto && <p className="ctl-nota" role="status" style={{ marginTop: 8 }}>{guardado.texto}</p>}
        </details>
        <div className="ctl-upd">Telegram se lee solo y en directo. Las demás redes aún no se leen solas: sus cifras se anotan arriba, en «Corregir cifras a mano».</div>
      </section>
    </div>
  );
}

/* ───────────── Moderación ───────────── */

interface Pendiente { id: number; slug: string; titulo: string; enlace: string; precio_final: number; creado: string; perfiles: { alias: string } | null }
interface Reporte { id: number; motivo: string; detalle: string | null; creado: string; chollo_id: number; chollos: { slug: string; titulo: string; tipo: string; estado: string } | null }

export function SeccionModeracion({ token, usuario, primera }: { token: string; usuario: string; primera: boolean }) {
  const [esAdmin, setEsAdmin] = useState<boolean | null>(null);
  const [pendientes, setPendientes] = useState<Pendiente[]>([]);
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [version, setVersion] = useState(0);
  const [aviso, setAviso] = useState("");
  const [cuando, setCuando] = useState<Date | null>(null);

  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    void (async () => {
      const { data: p } = await sb.from("perfiles").select("rol").eq("id", usuario).maybeSingle();
      setEsAdmin(p?.rol === "admin");
      if (p?.rol !== "admin") return;
      const [a, b] = await Promise.all([
        sb.from("chollos").select("id, slug, titulo, enlace, precio_final, creado, perfiles(alias)").eq("estado", "pendiente").order("creado"),
        sb.from("reportes").select("id, motivo, detalle, creado, chollo_id, chollos(slug, titulo, tipo, estado)").eq("estado", "abierto").order("creado"),
      ]);
      setPendientes((a.data as unknown as Pendiente[]) ?? []);
      setReportes((b.data as unknown as Reporte[]) ?? []);
      setCuando(new Date());
    })();
  }, [usuario, version]);

  const moderar = async (cuerpo: object, pedirMotivo: boolean) => {
    const motivo = pedirMotivo ? prompt("Motivo (lo verá el autor):")?.trim() : "";
    if (pedirMotivo && !motivo) return;
    const r = await fetch("/api/moderar", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ ...cuerpo, motivo }) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string };
    setAviso(r?.ok ? "Hecho." : (j.error ?? "Error"));
    setVersion((x) => x + 1);
  };
  const ruta = (slug: string, tipo = "comunidad") => (tipo === "oficial" ? `/chollo/${slug}` : `/c/${slug}`);

  if (esAdmin === false) {
    return (
      <section className="ctl-card">
        <h2>Moderación</h2>
        <div className="ctl-vacio">Tu perfil de la web no tiene rol de administrador.</div>
      </section>
    );
  }
  return (
    <div className={`ctl-grid dos${primera ? " ctl-entra" : ""}`}>
      {aviso && <p className="ctl-nota ctl-ancha" role="status">{aviso}</p>}
      <section className="ctl-card" style={n(0)}>
        <h2>Pendientes de revisión <span className="ctl-fase">{pendientes.length}</span></h2>
        <div className="ctl-lista">
          {pendientes.map((c) => (
            <article className="ctl-item" key={c.id}>
              <b>{c.titulo}</b>
              <small className="ctl-sub">@{c.perfiles?.alias} · {euros(c.precio_final)} · {new Date(c.creado).toLocaleString("es-ES")}</small>
              <a href={c.enlace} target="_blank" rel="noopener noreferrer nofollow" className="ctl-url">{c.enlace}</a>
              <div className="ctl-acciones">
                <button className="ctl-btn" onClick={() => void moderar({ accion: "publicar", chollo_id: c.id }, false)}>Publicar</button>
                <button className="ctl-btn sec" onClick={() => void moderar({ accion: "retirar", chollo_id: c.id }, true)}>Rechazar</button>
                <button className="ctl-btn sec" onClick={() => void moderar({ accion: "suspender", chollo_id: c.id }, true)}>Rechazar y suspender</button>
              </div>
            </article>
          ))}
          {esAdmin && !pendientes.length && <div className="ctl-vacio">Nada pendiente.</div>}
          {esAdmin === null && <div className="ctl-vacio">Cargando…</div>}
        </div>
        <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)}` : ""}</div>
      </section>
      <section className="ctl-card" style={n(1)}>
        <h2>Reportes abiertos <span className="ctl-fase">{reportes.length}</span></h2>
        <div className="ctl-lista">
          {reportes.map((r) => (
            <article className="ctl-item" key={r.id}>
              <b>{r.motivo}</b>
              {r.chollos && (
                <a href={ruta(r.chollos.slug, r.chollos.tipo)} target="_blank" rel="noreferrer">
                  {r.chollos.titulo} <small className="ctl-sub">({r.chollos.tipo}, {r.chollos.estado})</small>
                </a>
              )}
              {r.detalle && <p className="ctl-nota" style={{ whiteSpace: "pre-line" }}>{r.detalle}</p>}
              <div className="ctl-acciones">
                <button className="ctl-btn sec" onClick={() => void moderar({ accion: "rechazar_reporte", chollo_id: r.chollo_id, reporte_id: r.id }, false)}>Descartar</button>
                <button className="ctl-btn sec" onClick={() => void moderar({ accion: "caducar", chollo_id: r.chollo_id, reporte_id: r.id }, true)}>Caducado</button>
                <button className="ctl-btn" onClick={() => void moderar({ accion: "retirar", chollo_id: r.chollo_id, reporte_id: r.id }, true)}>Retirar</button>
              </div>
            </article>
          ))}
          {esAdmin && !reportes.length && <div className="ctl-vacio">No hay reportes.</div>}
        </div>
        <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)}` : ""}</div>
      </section>
    </div>
  );
}
