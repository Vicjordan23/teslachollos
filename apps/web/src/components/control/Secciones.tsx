"use client";

import { useCallback, useEffect, useState } from "react";
import { CANALES_TIENDA } from "@/lib/telegram";

/** Secciones Clics, Redes y Enviar de Chollesla Control. Solo cifras reales: lo que no hay sale vacío, nunca inventado. */

const NOMBRE: Record<string, string> = Object.fromEntries([["principal", "teslaaccesorios"], ...CANALES_TIENDA.map((c) => [c.id, c.url.split("/").pop()!])]);
const CANALES = ["principal", ...CANALES_TIENDA.map((c) => c.id)];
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

/* ───────────── Clics ───────────── */

interface Programa { clics: number; pedidos: number; ventas: number; comision: number; incompleto: boolean }
interface Fila { clics: number; programa: Programa | null }
interface DatosClics {
  dias: (Fila & { dia: string })[];
  tiendas: (Fila & { tienda: string })[];
  total: Fila;
  chollos: { slug: string; titulo: string | null; tienda: string | null; clics: number }[];
  ultimos: Record<string, string>;
}

export function SeccionClics({ token, primera }: { token: string; primera: boolean }) {
  const [periodo, setPeriodo] = useState("30");
  const { datos, error, cuando } = useDatos<DatosClics>(`/api/admin/afiliados?periodo=${periodo}`, token);
  const dias = [...(datos?.dias ?? [])].sort((a, b) => a.dia.localeCompare(b.dia));
  const maxDia = Math.max(1, ...dias.map((d) => d.clics));
  const maxTienda = Math.max(1, ...(datos?.tiendas ?? []).map((t) => t.clics));
  const comision = datos?.total.programa?.comision ?? null;

  return (
    <div className={`ctl-grid dos${primera ? " ctl-entra" : ""}`}>
      <div className="ctl-seg ctl-ancha" role="group" aria-label="Periodo">
        {[["7", "7 días"], ["30", "30 días"], ["90", "90 días"]].map(([id, t]) => (
          <button key={id} aria-pressed={periodo === id} onClick={() => setPeriodo(id)}>{t}</button>
        ))}
      </div>
      {error && <p className="ctl-error ctl-ancha">{error}</p>}

      <section className="ctl-card ctl-ancha" style={n(0)}>
        <h2>Clics en «Ir al chollo» · web</h2>
        <div className="ctl-big">{datos ? num(datos.total.clics) : "…"}</div>
        <p className="ctl-nota" style={{ marginTop: 6 }}>
          {comision !== null ? <>Comisión anotada en el periodo: <b>{euros(comision)}</b>{datos?.total.programa?.incompleto ? " (algún día sin detalle)" : ""}</> : "Comisión: sin datos de los programas en este periodo."}
        </p>
        {dias.length > 0 && (
          <>
            <div className="ctl-cols" role="img" aria-label={`Clics por día, del ${diaCorto(dias[0].dia)} al ${diaCorto(dias[dias.length - 1].dia)}`}>
              {dias.map((d) => (
                <span key={d.dia} title={`${diaCorto(d.dia)}: ${d.clics} clics`}><i style={v(d.clics / maxDia)} /></span>
              ))}
            </div>
            <div className="ctl-fila ctl-eje"><span>{diaCorto(dias[0].dia)}</span><span>máx. {maxDia}/día</span><span>{diaCorto(dias[dias.length - 1].dia)}</span></div>
          </>
        )}
        <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)} · clics de la web (sin robots ni tus visitas)` : "Cargando…"}</div>
      </section>

      <section className="ctl-card" style={n(1)}>
        <h2>Por tienda</h2>
        <div className="ctl-lista">
          {(datos?.tiendas ?? []).map((t) => (
            <div className="ctl-li" key={t.tienda}>
              <span>{t.tienda}{t.programa ? <small className="ctl-sub"> · {euros(t.programa.comision)}</small> : null}</span>
              <b>{num(t.clics)}</b>
              <div className="ctl-bar"><span style={v(t.clics / maxTienda)} /></div>
            </div>
          ))}
          {datos && !datos.tiendas.length && <div className="ctl-vacio">Sin clics en este periodo.</div>}
        </div>
        <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)}` : ""}</div>
      </section>

      <section className="ctl-card" style={n(2)}>
        <h2>Chollos más pulsados</h2>
        <div className="ctl-lista">
          {(datos?.chollos ?? []).slice(0, 10).map((c, i) => (
            <div className="ctl-fila ctl-top10" key={c.slug}>
              <span><small className="ctl-sub">{i + 1}.</small> {c.titulo ?? c.slug}<small className="ctl-sub"> · {c.tienda ?? "—"}</small></span>
              <b>{c.clics}</b>
            </div>
          ))}
          {datos && !datos.chollos.length && <div className="ctl-vacio">Sin clics en este periodo.</div>}
        </div>
        <div className="ctl-upd">Los clics desde Telegram, Facebook e Instagram se contarán cuando los posts pasen por chollesla.es/ir (fase 2, necesita GitHub).</div>
      </section>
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
            <p className="ctl-nota">{m ? `seguidores · vistas ${num(m.vistas)} · interacciones ${num(m.interacciones)}` : "Sin datos todavía: anótalos abajo."}</p>
            <div className="ctl-upd">{m ? `Dato del ${diaCorto(m.fecha)} (anotado a mano)` : ""}</div>
          </section>
        );
      })}

      <section className="ctl-card ctl-ancha" style={n(6)}>
        <h2>Anotar cifras de una red</h2>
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
        <div className="ctl-upd">Facebook e Instagram se leerán solos con su API cuando vuelva GitHub (fase 5). Un campo vacío se guarda como «sin dato».</div>
      </section>
    </div>
  );
}

/* ───────────── Enviar ───────────── */

export function SeccionEnviar({ token, primera }: { token: string; primera: boolean }) {
  const [canal, setCanal] = useState("principal");
  const [texto, setTexto] = useState("");
  const [paso, setPaso] = useState<"escribir" | "revisar">("escribir");
  const [estado, setEstado] = useState<{ ocupado: boolean; texto: string; url?: string }>({ ocupado: false, texto: "" });

  const enviar = async () => {
    setEstado({ ocupado: true, texto: "" });
    const r = await fetch("/api/control/enviar", { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ canal, texto }) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string; url?: string };
    if (r?.ok) {
      setEstado({ ocupado: false, texto: "Publicado.", url: j.url });
      setTexto("");
      setPaso("escribir");
    } else setEstado({ ocupado: false, texto: j.error ?? "No se pudo publicar." });
  };

  return (
    <div className={`ctl-grid${primera ? " ctl-entra" : ""}`}>
      <section className="ctl-card" style={n(0)}>
        <h2>Mensaje a Telegram</h2>
        {paso === "escribir" ? (
          <>
            <label className="ctl-campo">
              Canal
              <select className="ctl-input" value={canal} onChange={(e) => setCanal(e.target.value)}>
                {CANALES.map((c) => <option key={c} value={c}>t.me/{NOMBRE[c]}</option>)}
              </select>
            </label>
            <label className="ctl-campo">
              Texto
              <textarea className="ctl-input ctl-texto" rows={7} maxLength={4000} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe el mensaje. Los enlaces se ven tal cual." />
            </label>
            <div className="ctl-fila"><span className="ctl-nota">Texto sin formato · {texto.trim().length}/4.000</span></div>
            <button className="ctl-btn" disabled={!texto.trim()} onClick={() => { setEstado({ ocupado: false, texto: "" }); setPaso("revisar"); }}>Vista previa</button>
          </>
        ) : (
          <>
            <p className="ctl-nota">Así saldrá en <b>t.me/{NOMBRE[canal]}</b>. Revisa antes de publicar: no se puede deshacer desde aquí.</p>
            <div className="ctl-burbuja">{texto.trim()}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="ctl-btn sec" disabled={estado.ocupado} onClick={() => setPaso("escribir")}>Editar</button>
              <button className="ctl-btn" disabled={estado.ocupado} onClick={() => void enviar()}>{estado.ocupado ? "Publicando…" : "Publicar"}</button>
            </div>
          </>
        )}
        {estado.texto && (
          <p className={estado.url ? "ctl-nota" : "ctl-error"} role="status" style={{ marginTop: 8 }}>
            {estado.texto} {estado.url && <a href={estado.url} target="_blank" rel="noreferrer">Ver en Telegram</a>}
          </p>
        )}
        <div className="ctl-upd">Lo publica @teslaaccesorios_bot. Necesita el secreto TELEGRAM_BOT_TOKEN en Cloudflare.</div>
      </section>
    </div>
  );
}
