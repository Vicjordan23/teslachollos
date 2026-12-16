"use client";

import { useCallback, useEffect, useState } from "react";

type Cifras = { visitas: number; paginas: number; clics: number };
type Resumen = { hoy: Cifras; ayer?: Cifras; d7: Cifras; d30: Cifras; hasta_hora?: number; hoy_h?: Cifras; ayer_h?: Cifras };
type Web = { id: string; nombre: string; url: string; datos: Resumen | null };

const PERIODOS = [["hoy", "Hoy"], ["ayer", "Ayer"], ["d7", "7 d"], ["d30", "30 d"]] as const;
type Per = (typeof PERIODOS)[number][0];
const CERO: Cifras = { visitas: 0, paginas: 0, clics: 0 };
const num = (v: number) => v.toLocaleString("es-ES");
const suma = (a: Cifras, b: Cifras): Cifras => ({ visitas: a.visitas + b.visitas, paginas: a.paginas + b.paginas, clics: a.clics + b.clics });
const de = (d: Resumen | null, p: Per): Cifras => d?.[p] ?? CERO;
const SIGNOS = [["visitas", "visitas"], ["paginas", "páginas vistas"], ["clics", "clics a Amazon"]] as const;

/** Compara hoy con ayer hasta la misma hora completa. */
function Cambio({ a, b }: { a: number; b: number }) {
  if (!b) return <span className="ctl-sub">{a ? "nuevo" : "= 0 %"}</span>;
  const c = Math.round(((a - b) / b) * 100);
  return <span className="ctl-sub" style={c ? { color: c > 0 ? "var(--c-ok)" : "var(--c-bad)" } : undefined}>{c > 0 ? "▲ +" : c < 0 ? "▼ " : "= "}{num(c)} %</span>;
}

function Bloque({ titulo, cifras, comp, enlace }: { titulo: string; cifras: Cifras; comp?: { cur: Cifras; prev: Cifras } | null; enlace?: string }) {
  return (
    <section className="ctl-card">
      <h2>{enlace ? <a href={enlace} target="_blank" rel="noreferrer">{titulo} ↗</a> : titulo}</h2>
      <div className="ctl-kpis">
        {SIGNOS.map(([k, t]) => (
          <div key={k}>
            <div className="ctl-big">{num(cifras[k])}</div>
            <small>{t}</small>
            {comp && <div><Cambio a={comp.cur[k]} b={comp.prev[k]} /></div>}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Pestaña «Todas las webs»: Recetas Airfryer, Chollesla y Chollo Voltio en una sola pantalla. */
export function TodasWebs({ token, refresco }: { token: string; refresco: number }) {
  const [periodo, setPeriodo] = useState<Per>("hoy");
  const [webs, setWebs] = useState<Web[] | null>(null);
  const [error, setError] = useState("");
  const [generado, setGenerado] = useState<Date | null>(null);
  const cargar = useCallback(async () => {
    const r = await fetch("/api/admin/todas", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
    const j = ((await r?.json().catch(() => ({}))) ?? {}) as { webs?: Web[]; generado?: string; error?: string };
    if (r?.ok && j.webs) { setWebs(j.webs); setGenerado(new Date(j.generado ?? Date.now())); }
    setError(r?.ok ? "" : (j.error ?? "No se pudieron leer las webs."));
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargar());
    const t = setInterval(() => void cargar(), 120000);
    return () => clearInterval(t);
  }, [cargar, refresco]);

  if (!webs) return <div className="ctl-grid dos">{error ? <p className="ctl-error ctl-ancha">{error}</p> : <div className="ctl-vacio ctl-ancha">Cargando…</div>}</div>;
  const total = webs.reduce((s, w) => suma(s, de(w.datos, periodo)), CERO);
  // Comparación hoy / ayer a la misma hora: solo las webs que ya dan las cifras por horas.
  const h = webs.find((w) => w.datos?.hasta_hora)?.datos?.hasta_hora ?? 0;
  const conH = webs.filter((w) => w.datos?.hoy_h && w.datos?.ayer_h);
  const comp = periodo === "hoy" && h > 0 && conH.length === webs.length ? { cur: conH.reduce((s, w) => suma(s, w.datos!.hoy_h!), CERO), prev: conH.reduce((s, w) => suma(s, w.datos!.ayer_h!), CERO) } : null;
  const compDe = (w: Web) => (periodo === "hoy" && h > 0 && w.datos?.hoy_h && w.datos.ayer_h ? { cur: w.datos.hoy_h, prev: w.datos.ayer_h } : null);
  const caidas = webs.filter((w) => !w.datos);
  return (
    <div className="ctl-grid dos">
      <div className="ctl-ancha">
        <div className="ctl-seg" role="group" aria-label="Periodo">
          {PERIODOS.map(([id, t]) => <button key={id} aria-pressed={periodo === id} onClick={() => setPeriodo(id)}>{t}</button>)}
        </div>
      </div>
      {error && <p className="ctl-error ctl-ancha">{error}</p>}
      {caidas.length > 0 && <p className="ctl-error ctl-ancha">Sin datos de: {caidas.map((w) => w.nombre).join(", ")}. El total no los incluye.</p>}
      <div className="ctl-ancha"><Bloque titulo="Todas las webs" cifras={total} comp={comp} /></div>
      {comp && <div className="ctl-upd ctl-ancha">Frente a ayer hasta las {h}:00 (horas completas).</div>}
      {webs.map((w) => <Bloque key={w.id} titulo={w.nombre} cifras={de(w.datos, periodo)} comp={compDe(w)} enlace={w.url} />)}
      <div className="ctl-upd ctl-ancha">Solo cifras: visitas, páginas vistas y clics a Amazon de cada web. Actualizado a las {generado?.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" })}; se refresca solo cada 2 minutos.</div>
    </div>
  );
}
