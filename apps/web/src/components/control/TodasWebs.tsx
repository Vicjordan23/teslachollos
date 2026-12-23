"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Comisiones } from "./Comisiones";
import { atrasadosDe, FichaMarca, reels7De, type DatosMarca } from "./FichaMarca";
import { Accesos, Atencion, COLOR, EvolucionDiaria, Ingresos, PANEL, Reparto, type Cifras, type Evolucion, type Resumen, type Web } from "./Tablero";
import { VisitasReels } from "./VisitasReels";

const PERIODOS = [["hoy", "Hoy"], ["ayer", "Ayer"], ["d7", "7 d"], ["d30", "30 d"]] as const;
type Per = (typeof PERIODOS)[number][0];
const CERO: Cifras = { visitas: 0, paginas: 0, clics: 0 };
const num = (v: number) => v.toLocaleString("es-ES");
const suma = (a: Cifras, b: Cifras): Cifras => ({
  visitas: a.visitas + b.visitas,
  paginas: a.paginas + b.paginas,
  clics: a.clics + b.clics,
  // Cestas: solo suman las webs que las miden; si ninguna las mide, se queda sin dato.
  ...(a.cestas === undefined && b.cestas === undefined ? {} : { cestas: (a.cestas ?? 0) + (b.cestas ?? 0) }),
});
const de = (d: Resumen | null, p: Per): Cifras => d?.[p] ?? CERO;
const SIGNOS = [["visitas", "visitas"], ["paginas", "páginas vistas"], ["clics", "clics a Amazon"], ["cestas", "a la cesta de Amazon"]] as const;

/** Compara hoy con ayer hasta la misma hora completa. */
function Cambio({ a, b }: { a: number; b: number }) {
  if (!b) return <span className="ctl-sub">{a ? "nuevo" : "= 0 %"}</span>;
  const c = Math.round(((a - b) / b) * 100);
  return <span className="ctl-sub" style={c ? { color: c > 0 ? "var(--c-ok)" : "var(--c-bad)" } : undefined}>{c > 0 ? "▲ +" : c < 0 ? "▼ " : "= "}{num(c)} %</span>;
}

function Bloque({ titulo, cifras, comp, enlace, panel, color, children, ancha }: { titulo: string; cifras: Cifras; comp?: { cur: Cifras; prev: Cifras } | null; enlace?: string; panel?: React.ReactNode; color?: string; children?: React.ReactNode; ancha?: boolean }) {
  return (
    <section className={ancha ? "ctl-card ctl-ancha" : "ctl-card"}>
      <h2>
        <span>{color && <i className="ctl-marca" style={{ background: color }} />}{titulo}</span>
        {(enlace || panel) && (
          <span className="ctl-botones">
            {enlace && <a className="ctl-boton" href={enlace} target="_blank" rel="noreferrer">Web ↗</a>}
            {panel}
          </span>
        )}
      </h2>
      <div className={cifras.cestas === undefined ? "ctl-kpis" : "ctl-kpis cuatro"}>
        {SIGNOS.filter(([k]) => cifras[k] !== undefined).map(([k, t]) => (
          <div key={k}>
            <div className="ctl-big">{num(cifras[k] ?? 0)}</div>
            <small>{t}</small>
            {comp && comp.cur[k] !== undefined && <div><Cambio a={comp.cur[k] ?? 0} b={comp.prev[k] ?? 0} /></div>}
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}

const nn = (v: number | null | undefined) => (v === null || v === undefined ? "—" : v.toLocaleString("es-ES"));

/** Las cifras clave de las 4 marcas una al lado de otra. */
function Comparativa({ webs, marcas, periodo }: { webs: Web[]; marcas: Record<string, DatosMarca | null>; periodo: Per }) {
  const filas: [string, (w: Web, m: DatosMarca | null) => React.ReactNode][] = [
    ["Visitas", (w) => nn(w.datos?.[periodo]?.visitas)],
    ["Páginas vistas", (w) => nn(w.datos?.[periodo]?.paginas)],
    ["Clics a Amazon", (w) => nn(w.datos?.[periodo]?.clics)],
    ["A la cesta de Amazon", (w) => nn(w.datos?.[periodo]?.cestas)],
    ["Clics por visita", (w) => { const c = w.datos?.[periodo]; return c?.visitas ? `${(Math.round((c.clics / c.visitas) * 1000) / 10).toLocaleString("es-ES")} %` : "—"; }],
    ["Páginas por visita", (w) => { const c = w.datos?.[periodo]; return c?.visitas ? (Math.round((c.paginas / c.visitas) * 10) / 10).toLocaleString("es-ES") : "—"; }],
    ["Telegram (suscriptores)", (_, m) => nn(m?.telegram?.suscriptores)],
    ["Facebook (seguidores)", (_, m) => (m?.meta?.error ? <span style={{ color: "var(--c-bad)" }}>token caído</span> : nn(m?.meta?.facebook?.seguidores))],
    ["Instagram (seguidores)", (_, m) => (m?.meta?.error ? <span style={{ color: "var(--c-bad)" }}>token caído</span> : nn(m?.meta?.instagram?.seguidores))],
    ["TikTok (seguidores)", (_, m) => nn(m?.tiktok?.seguidores)],
    ["Vistas reels FB+IG (7 d)", (_, m) => (m?.meta && !m.meta.error && (m.meta.facebook?.reels_leidos || m.meta.instagram?.reels_leidos) ? nn((m.meta.facebook?.vistas ?? 0) + (m.meta.instagram?.vistas ?? 0)) : "—")],
    ["Reels en 7 días", (_, m) => nn(reels7De(m))],
    ["Reels sin salir", (_, m) => {
      const a = atrasadosDe(m);
      return a === null ? "—" : <span style={{ color: a ? "var(--c-bad)" : "var(--c-ok)" }}>{a ? `✗ ${a}` : "✓ 0"}</span>;
    }],
    ["Contenido publicado", (_, m) => nn(m?.contenido.articulos ?? m?.contenido.urls)],
  ];
  const columnas = `minmax(0, 1.3fr) repeat(${webs.length}, minmax(0, 1fr))`;
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Las 4 marcas de un vistazo</h2>
      <div className="ctl-comp">
        <div className="ctl-tabla" role="table">
          <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: columnas }}>
            <span />
            {webs.map((w) => <span key={w.id} style={{ textAlign: "right" }}>{w.nombre}</span>)}
          </div>
          {filas.map(([t, f]) => (
            <div className="ctl-tr" role="row" key={t} style={{ gridTemplateColumns: columnas }}>
              <span>{t}</span>
              {webs.map((w) => <b key={w.id} style={{ textAlign: "right" }}>{f(w, marcas[w.id] ?? null)}</b>)}
            </div>
          ))}
        </div>
      </div>
      <div className="ctl-upd">Visitas, páginas vistas y clics del periodo elegido. «A la cesta»: clics en el botón «Añadir a la cesta de Amazon» (— = esa web no lo mide). Contenido: artículos en Recetas; páginas del sitemap en Chollesla, Chollo Voltio y Chollobrico.</div>
    </section>
  );
}

/** Pestaña «Todas las webs»: Recetas Airfryer, Chollesla, Chollo Voltio y Chollobrico en una sola pantalla. */
export function TodasWebs({ token, refresco, ir }: { token: string; refresco: number; ir: (pestana: string) => void }) {
  const [evolucion, setEvolucion] = useState<Evolucion | null>(null);
  const [errorEvolucion, setErrorEvolucion] = useState("");
  const cargarEvolucion = useCallback(async () => {
    const r = await fetch("/api/admin/evolucion", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
    const j = ((await r?.json().catch(() => ({}))) ?? {}) as Evolucion & { error?: string };
    if (r?.ok && j.series) setEvolucion(j);
    setErrorEvolucion(r?.ok ? "" : (j.error ?? "No se pudieron leer los gráficos."));
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargarEvolucion());
    const t = setInterval(() => void cargarEvolucion(), 600000);
    return () => clearInterval(t);
  }, [cargarEvolucion, refresco]);
  /** Al anotar comisiones se rehacen los gráficos, pero una sola vez cuando se deja de escribir (la petición lee 30 días de clics). */
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);
  const comisionGuardada = useCallback(() => {
    clearTimeout(espera.current);
    espera.current = setTimeout(() => void cargarEvolucion(), 4000);
  }, [cargarEvolucion]);
  const [periodo, setPeriodo] = useState<Per>("hoy");
  const [webs, setWebs] = useState<Web[] | null>(null);
  const [error, setError] = useState("");
  const [generado, setGenerado] = useState<Date | null>(null);
  const [marcas, setMarcas] = useState<Record<string, DatosMarca | null>>({});
  const [erroresMarca, setErroresMarca] = useState<Record<string, string>>({});
  const cargarMarcas = useCallback(async () => {
    await Promise.all(
      ["recetas", "chollesla", "voltio", "brico"].map(async (id) => {
        const r = await fetch(`/api/admin/marcas?web=${id}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
        const j = ((await r?.json().catch(() => ({}))) ?? {}) as { datos?: DatosMarca; error?: string };
        if (r?.ok && j.datos) setMarcas((m) => ({ ...m, [id]: j.datos! }));
        setErroresMarca((e) => ({ ...e, [id]: r?.ok ? "" : (j.error ?? "No se pudieron leer las redes y el contenido.") }));
      }),
    );
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargarMarcas());
    const t = setInterval(() => void cargarMarcas(), 600000);
    return () => clearInterval(t);
  }, [cargarMarcas, refresco]);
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
      {(comp || total.cestas !== undefined) && (
        <div className="ctl-upd ctl-ancha">
          {comp && <>Frente a ayer hasta las {h}:00 (horas completas). </>}
          {total.cestas !== undefined && <>«A la cesta de Amazon» son clics en ese botón, ya incluidos en los clics a Amazon; solo de {webs.filter((w) => w.datos?.[periodo]?.cestas !== undefined).map((w) => w.nombre).join(", ")}.</>}
        </div>
      )}
      <Comisiones token={token} refresco={refresco} guardado={comisionGuardada} />
      <Comparativa webs={webs} marcas={marcas} periodo={periodo} />
      <VisitasReels token={token} refresco={refresco} periodo={periodo} />
      {errorEvolucion && <p className="ctl-error ctl-ancha">{errorEvolucion}</p>}
      <EvolucionDiaria webs={webs} evolucion={evolucion} />
      <Reparto webs={webs} periodo={periodo} titulo={PERIODOS.find(([id]) => id === periodo)![1]} />
      {webs.map((w) => (
        <Bloque
          key={w.id}
          ancha
          titulo={w.nombre}
          color={COLOR[w.id]}
          cifras={de(w.datos, periodo)}
          comp={compDe(w)}
          enlace={w.url}
          panel={PANEL[w.id]?.startsWith("#") ? <button type="button" className="ctl-boton" onClick={() => ir(PANEL[w.id]!.slice(1))}>Panel admin →</button> : PANEL[w.id] ? <a className="ctl-boton" href={PANEL[w.id]} target="_blank" rel="noreferrer">Panel admin ↗</a> : null}
        >
          <FichaMarca datos={marcas[w.id] ?? null} error={erroresMarca[w.id]} />
        </Bloque>
      ))}
      <Atencion webs={webs} marcas={marcas} evolucion={evolucion} ir={ir} />
      <Accesos ir={ir} />
      <Ingresos amazon={evolucion ? evolucion.amazon : errorEvolucion ? null : undefined} clicsMes={webs.every((w) => w.datos) ? webs.reduce((s, w) => s + (w.datos?.d30.clics ?? 0), 0) : null} />
      <div className="ctl-upd ctl-ancha">Visitas, páginas y clics de cada web; redes, reels y contenido de fuentes públicas (Telegram, TikTok, GitHub, WordPress). Cifras actualizadas a las {generado?.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" })}; se refrescan cada 2 minutos (redes y reels, cada 10).</div>
    </div>
  );
}
