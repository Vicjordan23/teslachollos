"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "@/components/Enlace";
import { useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { Entrar, Icono, noMedir } from "./ControlApp";
import { COLOR, PANEL, type Cifras, type Resumen, type Web } from "./Tablero";
import { TodasWebs } from "./TodasWebs";
import { Cifras as CifrasTrafico, Periodos, PestanaContenido, PestanaOrigen, PestanaProductos, PestanaTrafico, useTrafico } from "./Trafico";

/**
 * Central de las 4 webs (/central): «Todas las webs» y el tráfico de cada web, copiados de los paneles que ya existen.
 * /admin sigue siendo el panel de Chollesla.
 */

const PESTANAS = [["todas", "Todas las webs"], ["chollesla", "Tráfico Chollesla"], ["recetas", "Tráfico Recetas"], ["voltio", "Tráfico Chollovoltio"], ["brico", "Tráfico Chollobrico"]] as const;
type Pestana = (typeof PESTANAS)[number][0];
const pestanaDe = (hash: string): Pestana | null => PESTANAS.find(([id]) => `#${id}` === hash)?.[0] ?? null;
/** Enlaces de «Todas las webs» que apuntan a pestañas de /admin: el tráfico de Chollesla está aquí; el resto abre /admin. */
const EQUIVALE: Record<string, Pestana> = { trafico: "chollesla", todas: "todas" };

const VISTAS = [["trafico", "Tráfico"], ["origen", "De dónde vienen"], ["contenido", "Contenido"], ["productos", "Productos"]] as const;
type Vista = (typeof VISTAS)[number][0];

const num = (v: number) => v.toLocaleString("es-ES");

export function CentralApp() {
  const [sesion, setSesion] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const sb = supabase();
    if (!sb) return queueMicrotask(() => setSesion(null));
    sb.auth.getSession().then(({ data }) => setSesion(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSesion(s));
    return () => data.subscription.unsubscribe();
  }, []);
  if (sesion === undefined) return <div className="ctl-entrar" aria-busy="true" />;
  if (!sesion) return <Entrar volver="/central" titulo="Central · 4 webs" />;
  return <Panel sesion={sesion} />;
}

function Panel({ sesion }: { sesion: Session }) {
  const token = sesion.access_token;
  const router = useRouter();
  const [pestana, setPestana] = useState<Pestana>("todas");
  const [version, setVersion] = useState(0);
  const [acceso, setAcceso] = useState<"cargando" | "ok" | "no-admin">("cargando");
  const [webs, setWebs] = useState<Web[] | null>(null);
  const [errorWebs, setErrorWebs] = useState("");

  useEffect(() => {
    queueMicrotask(() => setPestana(pestanaDe(window.location.hash) ?? "todas"));
  }, []);

  /** Resumen público de las 4 webs: sirve para comprobar que la cuenta es de administrador y para la pestaña de Recetas. */
  const cargar = useCallback(async () => {
    setErrorWebs("");
    const r = await fetch("/api/admin/todas", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
    if (r?.status === 403) return setAcceso("no-admin");
    const j = ((await r?.json().catch(() => ({}))) ?? {}) as { webs?: Web[]; error?: string };
    setAcceso("ok");
    if (r?.ok && j.webs) {
      setWebs(j.webs);
      noMedir();
    } else setErrorWebs(j.error ?? "No se pudieron leer las webs. Pulsa actualizar.");
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargar());
  }, [cargar, version]);

  const ir = (p: Pestana) => {
    setPestana(p);
    history.replaceState(null, "", `#${p}`);
    window.scrollTo(0, 0);
  };
  const irDesdeTodas = (p: string) => {
    const aqui = EQUIVALE[p];
    if (aqui) ir(aqui);
    else router.push(`/admin#${p}`);
  };
  const salir = () => void supabase()?.auth.signOut();

  if (acceso === "no-admin") {
    return (
      <main className="ctl-entrar">
        <div>
          <h1>Sin acceso</h1>
          <p className="ctl-nota">Esta cuenta no es de administrador.</p>
          <button className="ctl-btn sec" onClick={salir}>Salir</button>
        </div>
      </main>
    );
  }

  const marca = (
    <Link className="ctl-brand" href="/central" aria-label="Central de las 4 webs">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" />
      <div><b>Central</b><small>4 webs</small></div>
    </Link>
  );

  return (
    <div className="ctl-app">
      <nav className="ctl-side" aria-label="Secciones y cuenta">
        {marca}
        {PESTANAS.map(([id, t]) => (
          <button key={id} aria-current={pestana === id ? "page" : undefined} onClick={() => ir(id)}>{t}</button>
        ))}
        <Link className="ctl-enlace" href="/admin" style={{ marginTop: 12 }}>Panel de Chollesla →</Link>
        <div className="ctl-pie">
          {sesion.user.email}
          <br />
          <button className="ctl-enlace" style={{ margin: 0, padding: 0 }} onClick={salir}>Salir</button>
        </div>
      </nav>

      <main className="ctl-main">
        <header className="ctl-top">
          {marca}
          <button className="ctl-icono" aria-label="Actualizar" onClick={() => setVersion((x) => x + 1)}>
            <Icono><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></Icono>
          </button>
        </header>
        <nav className="ctl-seg ctl-pestanas" aria-label="Secciones del panel">
          {PESTANAS.map(([id, t]) => (
            <button key={id} aria-pressed={pestana === id} onClick={() => ir(id)}>{t}</button>
          ))}
        </nav>
        {pestana === "todas" && <TodasWebs token={token} refresco={version} ir={irDesdeTodas} />}
        {pestana === "chollesla" && <TraficoWeb token={token} refresco={version} web="chollesla" />}
        {pestana === "voltio" && <TraficoWeb token={token} refresco={version} web="voltio" />}
        {pestana === "brico" && <TraficoWeb token={token} refresco={version} web="brico" />}
        {pestana === "recetas" && <TraficoRecetas web={webs?.find((w) => w.id === "recetas") ?? null} error={errorWebs} cargando={!webs && !errorWebs} />}
      </main>
    </div>
  );
}

/** El panel de tráfico de /admin (mismo cálculo, mismas pestañas), para Chollesla o para Chollo Voltio. */
function TraficoWeb({ token, refresco, web }: { token: string; refresco: number; web: "chollesla" | "voltio" | "brico" }) {
  const trafico = useTrafico(token, refresco, web);
  const [vista, setVista] = useState<Vista>("trafico");
  const d = trafico.datos;
  return (
    <div className="ctl-grid dos">
      <div className="ctl-ancha">
        <div className="ctl-seg" role="group" aria-label="Apartado">
          {VISTAS.map(([id, t]) => (
            <button key={id} aria-pressed={vista === id} onClick={() => setVista(id)}>{t}</button>
          ))}
        </div>
      </div>
      <Periodos periodo={trafico.periodo} cambiar={trafico.setPeriodo} />
      {trafico.error && <p className="ctl-error ctl-ancha">{trafico.error}</p>}
      {!d ? (
        !trafico.error && <div className="ctl-vacio ctl-ancha">Cargando…</div>
      ) : (
        <>
          <CifrasTrafico d={d} periodo={trafico.periodo} />
          {vista === "trafico" && <PestanaTrafico d={d} />}
          {vista === "origen" && <PestanaOrigen d={d} />}
          {vista === "contenido" && <PestanaContenido d={d} />}
          {vista === "productos" && <PestanaProductos d={d} />}
        </>
      )}
      {(web === "voltio" || web === "brico") && (
        <p className="ctl-nota ctl-ancha">
          Datos del panel de {web === "voltio" ? "chollovoltio.es" : "chollobrico.es"}, leídos con su clave. <a className="ctl-enlace" style={{ margin: 0 }} href={PANEL[web]} target="_blank" rel="noreferrer">Abrir su panel ↗</a>
        </p>
      )}
    </div>
  );
}

const PER_RECETAS = [["hoy", "Hoy"], ["ayer", "Ayer"], ["d7", "7 días"], ["d30", "30 días"]] as const;
type PerRecetas = (typeof PER_RECETAS)[number][0];
const pct = (a: number, b: number) => (b ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("es-ES")} %` : "—");

function Cambio({ a, b }: { a: number; b: number }) {
  if (!b) return <div className="ctl-sub">sin dato anterior</div>;
  const c = Math.round(((a - b) / b) * 100);
  return (
    <div className="ctl-sub" style={c ? { color: c > 0 ? "var(--c-ok)" : "var(--c-bad)" } : undefined}>
      {c > 0 ? "▲ +" : c < 0 ? "▼ " : "= "}{num(c)} % (ayer a esta hora: {num(b)})
    </div>
  );
}

/**
 * Tráfico de Recetas Airfryer: lo que da su plugin RAF Chollo en público (visitas, páginas y clics a Amazon de hoy, ayer, 7 y 30 días).
 * El detalle (origen, recetas más vistas…) solo está en su panel de WordPress.
 */
function TraficoRecetas({ web, error, cargando }: { web: Web | null; error: string; cargando: boolean }) {
  const [per, setPer] = useState<PerRecetas>("hoy");
  const d: Resumen | null = web?.datos ?? null;
  const cifras: Cifras | undefined = d?.[per];
  const comp = per === "hoy" && d?.hoy_h && d.ayer_h ? { cur: d.hoy_h, prev: d.ayer_h } : null;
  const KPIS = [["visitas", "Visitas"], ["paginas", "Páginas vistas"], ["clics", "Clics a Amazon"]] as const;
  return (
    <div className="ctl-grid dos">
      <div className="ctl-ancha">
        <div className="ctl-seg" role="group" aria-label="Periodo">
          {PER_RECETAS.map(([id, t]) => (
            <button key={id} aria-pressed={per === id} onClick={() => setPer(id)}>{t}</button>
          ))}
        </div>
      </div>
      {error && <p className="ctl-error ctl-ancha">{error}</p>}
      {cargando && <div className="ctl-vacio ctl-ancha">Cargando…</div>}
      {!cargando && !error && !d && <p className="ctl-error ctl-ancha">Recetas no ha respondido. Pulsa actualizar.</p>}
      {cifras && (
        <>
          <section className="ctl-card ctl-ancha">
            <h2>
              <span><i className="ctl-marca" style={{ background: COLOR.recetas }} />Recetas Airfryer · {PER_RECETAS.find(([id]) => id === per)?.[1]}</span>
              <span className="ctl-botones">
                <a className="ctl-boton" href="https://recetasdeairfryer.com/" target="_blank" rel="noreferrer">Web ↗</a>
                <a className="ctl-boton" href={PANEL.recetas} target="_blank" rel="noreferrer">Panel completo ↗</a>
              </span>
            </h2>
            <div className="ctl-kpis">
              {KPIS.map(([k, t]) => (
                <div key={k}>
                  <div className="ctl-big">{num(cifras[k])}</div>
                  <small>{t}</small>
                  {comp && <Cambio a={comp.cur[k]} b={comp.prev[k]} />}
                </div>
              ))}
              <div>
                <div className="ctl-big">{pct(cifras.clics, cifras.visitas)}</div>
                <small>Clics por visita</small>
              </div>
            </div>
          </section>
          <section className="ctl-card ctl-ancha">
            <h2>Todos los periodos</h2>
            <div className="ctl-scroll">
              <div className="ctl-tabla" role="table" style={{ minWidth: 420 }}>
                <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: "1.2fr repeat(4, 1fr)" }}>
                  <span role="columnheader">Periodo</span>
                  <span role="columnheader" style={{ textAlign: "right" }}>Visitas</span>
                  <span role="columnheader" style={{ textAlign: "right" }}>Páginas</span>
                  <span role="columnheader" style={{ textAlign: "right" }}>Clics</span>
                  <span role="columnheader" style={{ textAlign: "right" }}>Clics/visita</span>
                </div>
                {PER_RECETAS.map(([id, t]) => {
                  const c = d?.[id];
                  return (
                    <div className="ctl-tr" role="row" key={id} style={{ gridTemplateColumns: "1.2fr repeat(4, 1fr)" }}>
                      <span role="cell">{t}</span>
                      <b role="cell" style={{ textAlign: "right" }}>{c ? num(c.visitas) : "—"}</b>
                      <b role="cell" style={{ textAlign: "right" }}>{c ? num(c.paginas) : "—"}</b>
                      <b role="cell" style={{ textAlign: "right" }}>{c ? num(c.clics) : "—"}</b>
                      <b role="cell" style={{ textAlign: "right" }}>{c ? pct(c.clics, c.visitas) : "—"}</b>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="ctl-upd">
              Recuento del plugin RAF Chollo de Recetas (visita = primera página de la sesión). De dónde vienen y qué recetas se miran está en su{" "}
              <a href={PANEL.recetas} target="_blank" rel="noreferrer">panel completo</a> y en{" "}
              <a href="https://wordpress.com/stats/day/recetasdeairfryer.com" target="_blank" rel="noreferrer">Jetpack</a>.
            </div>
          </section>
        </>
      )}
    </div>
  );
}
