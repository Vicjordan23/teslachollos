"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Comisiones } from "./Comisiones";
import { atrasadosDe, FichaMarca, reels7De, type DatosMarca } from "./FichaMarca";
import { LogoRed, type RedSocial } from "./LogoRed";
import { LogoWeb } from "./LogoWeb";
import { guardar, pedir, ultima } from "./pedir";
import { Plegable, useAbiertos } from "./Plegable";
import { Accesos, Atencion, EvolucionDiaria, Ingresos, MesAmazon, PANEL, Reparto, type Amazon, type Cifras, type Resumen, type Series, type Web } from "./Tablero";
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

function Bloque({ titulo, cifras, comp, enlace, panel, children, ancha }: { titulo: string; cifras: Cifras; comp?: { cur: Cifras; prev: Cifras } | null; enlace?: string; panel?: React.ReactNode; children?: React.ReactNode; ancha?: boolean }) {
  return (
    <section className={ancha ? "ctl-card ctl-ancha" : "ctl-card"}>
      <h2>
        <span>{titulo}</span>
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
  const filas: [string, (w: Web, m: DatosMarca | null) => React.ReactNode, redes?: RedSocial[]][] = [
    ["Visitas", (w) => nn(w.datos?.[periodo]?.visitas)],
    ["Páginas vistas", (w) => nn(w.datos?.[periodo]?.paginas)],
    ["Clics a Amazon", (w) => nn(w.datos?.[periodo]?.clics)],
    ["A la cesta de Amazon", (w) => nn(w.datos?.[periodo]?.cestas)],
    ["Clics por visita", (w) => { const c = w.datos?.[periodo]; return c?.visitas ? `${(Math.round((c.clics / c.visitas) * 1000) / 10).toLocaleString("es-ES")} %` : "—"; }],
    ["Páginas por visita", (w) => { const c = w.datos?.[periodo]; return c?.visitas ? (Math.round((c.paginas / c.visitas) * 10) / 10).toLocaleString("es-ES") : "—"; }],
    ["Telegram (suscriptores)", (_, m) => nn(m?.telegram?.suscriptores), ["Telegram"]],
    ["Facebook (seguidores)", (_, m) => (m?.meta?.error ? <span style={{ color: "var(--c-bad)" }}>token caído</span> : nn(m?.meta?.facebook?.seguidores)), ["Facebook"]],
    ["Instagram (seguidores)", (_, m) => (m?.meta?.error ? <span style={{ color: "var(--c-bad)" }}>token caído</span> : nn(m?.meta?.instagram?.seguidores)), ["Instagram"]],
    ["TikTok (seguidores)", (_, m) => nn(m?.tiktok?.seguidores), ["TikTok"]],
    ["YouTube (suscriptores)", (_, m) => nn(m?.redes?.youtube?.seguidores), ["YouTube"]],
    ["X (seguidores)", (_, m) => nn(m?.redes?.x?.seguidores), ["X"]],
    ["Pinterest (seguidores)", (_, m) => nn(m?.redes?.pinterest?.seguidores), ["Pinterest"]],
    ["Vistas reels FB+IG (7 d)", (_, m) => (m?.meta && !m.meta.error && (m.meta.facebook?.reels_leidos || m.meta.instagram?.reels_leidos) ? nn((m.meta.facebook?.vistas ?? 0) + (m.meta.instagram?.vistas ?? 0)) : "—"), ["Facebook", "Instagram"]],
    ["Vistas YouTube y X (7 d)", (_, m) => (m?.redes?.youtube || m?.redes?.x ? nn((m.redes.youtube?.vistas ?? 0) + (m.redes.x?.vistas ?? 0)) : "—"), ["YouTube", "X"]],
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
            {webs.map((w) => <span key={w.id} style={{ textAlign: "right" }}><LogoWeb web={w.id} />{w.nombre}</span>)}
          </div>
          {filas.map(([t, f, redes]) => (
            <div className="ctl-tr" role="row" key={t} style={{ gridTemplateColumns: columnas }}>
              <span>{redes?.map((r) => <LogoRed key={r} red={r} />)}{t}</span>
              {webs.map((w) => <b key={w.id} style={{ textAlign: "right" }}>{f(w, marcas[w.id] ?? null)}</b>)}
            </div>
          ))}
        </div>
      </div>
      <div className="ctl-upd">Visitas, páginas vistas y clics del periodo elegido. «A la cesta»: clics en el botón «Añadir a la cesta de Amazon» (— = esa web no lo mide). Contenido: artículos en Recetas; páginas del sitemap en Chollesla, Chollo Voltio y Chollobrico.</div>
    </section>
  );
}

type Guardado<T> = { datos: T; t: number; copia: boolean };
const hora = (t: number) => new Date(t).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });

/**
 * Lee una dirección al abrir, al actualizar y cada `cada` minutos. Si falla, deja lo último bueno de hoy (`copia`) y el aviso.
 */
function useLectura<T>(url: string, clave: string, token: string, refresco: number, cada: number) {
  const [leido, setLeido] = useState<Guardado<T> | null>(null);
  const [error, setError] = useState("");
  const cargar = useCallback(async () => {
    const previa = ultima<T>(clave);
    if (previa) setLeido((v) => v ?? { ...previa, copia: true });
    const r = await pedir<T>(url, token);
    if (r.datos) {
      guardar(clave, r.datos);
      setLeido({ datos: r.datos, t: Date.now(), copia: false });
      setError("");
    } else {
      setLeido((v) => v && { ...v, copia: true });
      setError(r.error || "No ha respondido.");
    }
  }, [url, clave, token]);
  useEffect(() => {
    queueMicrotask(() => void cargar());
    const t = setInterval(() => void cargar(), cada * 60000);
    return () => clearInterval(t);
  }, [cargar, refresco, cada]);
  return { leido, error, cargar };
}

/** Si una web no ha contestado, sus últimas cifras buenas de hoy valen más que un hueco (y se dice de qué hora son). */
function completar(webs: Web[], previas: Record<string, { t: number; datos: Resumen }>): { webs: Web[]; viejas: string[] } {
  const viejas: string[] = [];
  return {
    webs: webs.map((w) => {
      const p = previas[w.id];
      if (w.datos || !p) return w;
      viejas.push(`${w.nombre} (${hora(p.t)})`);
      return { ...w, datos: p.datos };
    }),
    viejas,
  };
}

/** Portada: totales, comisión del mes y las 4 webs, para verlo de un vistazo en el móvil. */
function Portada({ titulo, total, comp, h, webs, periodo, compDe, mes, abrir }: { titulo: string; total: Cifras; comp: { cur: Cifras; prev: Cifras } | null; h: number; webs: Web[]; periodo: Per; compDe: (w: Web) => { cur: Cifras; prev: Cifras } | null; mes: React.ReactNode; abrir: (id: string) => void }) {
  return (
    <section className="ctl-card ctl-ancha ctl-portada">
      <h2>{titulo} {comp && <span className="ctl-sub">frente a ayer a las {h}:00</span>}</h2>
      <div className="ctl-kpis cuatro">
        {SIGNOS.filter(([k]) => total[k] !== undefined).map(([k, t]) => (
          <div key={k}>
            <div className="ctl-big">{num(total[k] ?? 0)}</div>
            <small>{k === "cestas" ? "a la cesta" : t}</small> {comp && comp.cur[k] !== undefined && <Cambio a={comp.cur[k] ?? 0} b={comp.prev[k] ?? 0} />}
          </div>
        ))}
      </div>
      <div className={comp ? "ctl-webs" : "ctl-webs sin-cambio"}>
        <div className="ctl-webs-fila ctl-th"><span>Web</span><span>Visitas</span>{comp && <span>Cambio</span>}<span>Clics</span>{comp && <span>Cambio</span>}</div>
        {webs.map((w) => {
          const c = w.datos?.[periodo];
          const x = compDe(w);
          return (
            <button type="button" key={w.id} className="ctl-webs-fila" onClick={() => abrir(w.id)}>
              <span><LogoWeb web={w.id} />{w.nombre}</span>
              <b>{nn(c?.visitas)}</b>
              {comp && <span>{x && <Cambio a={x.cur.visitas} b={x.prev.visitas} />}</span>}
              <b>{nn(c?.clics)}</b>
              {comp && <span>{x && <Cambio a={x.cur.clics} b={x.prev.clics} />}</span>}
            </button>
          );
        })}
      </div>
      {mes}
    </section>
  );
}

const IDS = ["recetas", "chollesla", "voltio", "brico"] as const;

/** Apartados desplegados al entrar (pedido de Vic, 29/12/2026). */
const DE_ENTRADA = ["vistazo", "evolucion"];

/** Pestaña «Todas las webs»: arriba, lo que hay que ver cada día; luego el detalle plegado y, al final, reels y avisos. */
export function TodasWebs({ token, refresco, ir }: { token: string; refresco: number; ir: (pestana: string) => void }) {
  const [periodo, setPeriodo] = useState<Per>("hoy");
  const plegado = useAbiertos(DE_ENTRADA);
  const lecturaWebs = useLectura<{ webs: Web[]; generado: string }>("/api/admin/todas", "todas", token, refresco, 2);
  const amazon = useLectura<{ amazon: Amazon }>("/api/admin/evolucion?parte=amazon", "amazon", token, refresco, 10);
  const series = useLectura<{ series: Series }>("/api/admin/evolucion?parte=series", "series", token, refresco, 10);

  // Las últimas cifras buenas de cada web, por si una no contesta en la siguiente lectura.
  const [previas, setPrevias] = useState<Record<string, { t: number; datos: Resumen }>>({});
  const leidas = lecturaWebs.leido;
  useEffect(() => {
    if (!leidas) return;
    queueMicrotask(() => {
      setPrevias((v) => {
        const nuevo = { ...v };
        for (const w of leidas.datos.webs) {
          if (w.datos && !leidas.copia) {
            nuevo[w.id] = { t: leidas.t, datos: w.datos };
            guardar(`web:${w.id}`, w.datos);
          } else if (!w.datos && !nuevo[w.id]) {
            const p = ultima<Resumen>(`web:${w.id}`);
            if (p) nuevo[w.id] = p;
          }
        }
        return nuevo;
      });
    });
  }, [leidas]);

  const [marcas, setMarcas] = useState<Record<string, DatosMarca | null>>({});
  const [erroresMarca, setErroresMarca] = useState<Record<string, string>>({});
  const cargarMarcas = useCallback(async () => {
    await Promise.all(
      IDS.map(async (id) => {
        const r = await pedir<{ datos: DatosMarca }>(`/api/admin/marcas?web=${id}`, token);
        if (r.datos) setMarcas((m) => ({ ...m, [id]: r.datos!.datos }));
        setErroresMarca((e) => ({ ...e, [id]: r.datos ? "" : r.error || "No se pudieron leer las redes y el contenido. Pulsa actualizar." }));
      }),
    );
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargarMarcas());
    const t = setInterval(() => void cargarMarcas(), 600000);
    return () => clearInterval(t);
  }, [cargarMarcas, refresco]);

  /** Al anotar comisiones se rehacen los totales, pero una sola vez cuando se deja de escribir. */
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);
  const cargarAmazon = amazon.cargar;
  const comisionGuardada = useCallback(() => {
    clearTimeout(espera.current);
    espera.current = setTimeout(() => void cargarAmazon(), 4000);
  }, [cargarAmazon]);

  if (!leidas) return <div className="ctl-grid dos">{lecturaWebs.error ? <p className="ctl-error ctl-ancha">No se pudieron leer las webs. Pulsa actualizar.</p> : <div className="ctl-vacio ctl-ancha">Cargando…</div>}</div>;

  const { webs, viejas } = completar(leidas.datos.webs, previas);
  const total = webs.reduce((s, w) => suma(s, de(w.datos, periodo)), CERO);
  // Comparación hoy / ayer a la misma hora: solo las webs que ya dan las cifras por horas.
  const h = webs.find((w) => w.datos?.hasta_hora)?.datos?.hasta_hora ?? 0;
  const compDe = (w: Web) => (periodo === "hoy" && h > 0 && w.datos?.hoy_h && w.datos.ayer_h ? { cur: w.datos.hoy_h, prev: w.datos.ayer_h } : null);
  const comps = webs.map(compDe).filter((c) => c !== null);
  const comp = comps.length === webs.length ? { cur: comps.reduce((s, c) => suma(s, c.cur), CERO), prev: comps.reduce((s, c) => suma(s, c.prev), CERO) } : null;
  const caidas = webs.filter((w) => !w.datos);
  const nombrePeriodo = PERIODOS.find(([id]) => id === periodo)![1];
  const titulo = { hoy: "Hoy", ayer: "Ayer", d7: "Últimos 7 días", d30: "Últimos 30 días" }[periodo];
  const ganancias = amazon.leido ? amazon.leido.datos.amazon : amazon.error ? null : undefined;
  const abrir = (id: string) => {
    plegado.cambiar(id, true);
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(`p-${id}`)?.scrollIntoView({ block: "start" })));
  };
  const pleg = (id: string) => ({ id, abierto: plegado.abierto(id), cambiar: plegado.cambiar });
  return (
    <div className="ctl-grid dos">
      <div className="ctl-ancha">
        <div className="ctl-seg ctl-periodos" role="group" aria-label="Periodo">
          {PERIODOS.map(([id, t]) => <button key={id} aria-pressed={periodo === id} onClick={() => setPeriodo(id)}>{t}</button>)}
        </div>
      </div>
      {lecturaWebs.error && <p className="ctl-viejo ctl-ancha">No se ha podido actualizar: estas cifras son de las {hora(leidas.t)}.</p>}
      {viejas.length > 0 && <p className="ctl-viejo ctl-ancha">No responde ahora; última cifra buena de {viejas.join(", ")}.</p>}
      {caidas.length > 0 && <p className="ctl-error ctl-ancha" style={{ margin: 0 }}>Sin datos de: {caidas.map((w) => w.nombre).join(", ")}. El total no los incluye.</p>}
      <Portada titulo={titulo} total={total} comp={comp} h={h} webs={webs} periodo={periodo} compDe={compDe} abrir={abrir} mes={<MesAmazon amazon={ganancias} copia={!!amazon.error && !!amazon.leido} />} />

      <Plegable {...pleg("vistazo")} titulo="Las 4 marcas de un vistazo" resumen="visitas, redes y reels">
        <Comparativa webs={webs} marcas={marcas} periodo={periodo} />
      </Plegable>
      <Plegable {...pleg("evolucion")} titulo="Evolución y reparto" resumen="día a día">
        {series.error && <p className="ctl-viejo">{series.leido ? `No se ha podido actualizar: la curva es de las ${hora(series.leido.t)}.` : "No se pudieron leer los gráficos. Pulsa actualizar."}</p>}
        <EvolucionDiaria webs={webs} series={series.leido?.datos.series ?? (series.error ? {} : null)} />
        <Reparto webs={webs} periodo={periodo} titulo={nombrePeriodo} />
      </Plegable>
      <Comisiones token={token} refresco={refresco} guardado={comisionGuardada} />
      <Plegable {...pleg("ingresos")} titulo="Ingresos por mes y objetivo" resumen="6 meses">
        <Ingresos amazon={ganancias} clicsMes={webs.every((w) => w.datos) ? webs.reduce((s, w) => s + (w.datos?.d30.clics ?? 0), 0) : null} />
      </Plegable>
      {webs.map((w) => (
        <Plegable key={w.id} {...pleg(w.id)} titulo={w.nombre} web={w.id} resumen="redes, reels y contenido">
          <Bloque
            ancha
            titulo={titulo}
            cifras={de(w.datos, periodo)}
            comp={compDe(w)}
            enlace={w.url}
            panel={PANEL[w.id]?.startsWith("#") ? <button type="button" className="ctl-boton" onClick={() => ir(PANEL[w.id]!.slice(1))}>Panel admin →</button> : PANEL[w.id] ? <a className="ctl-boton" href={PANEL[w.id]} target="_blank" rel="noreferrer">Panel admin ↗</a> : null}
          >
            <FichaMarca datos={marcas[w.id] ?? null} error={erroresMarca[w.id]} />
          </Bloque>
        </Plegable>
      ))}
      <Plegable {...pleg("accesos")} titulo="Accesos directos" resumen="Amazon, Google, redes">
        <Accesos ir={ir} />
      </Plegable>
      <Plegable {...pleg("reels")} titulo="Visitas que traen las redes" resumen={nombrePeriodo}>
        <VisitasReels token={token} refresco={refresco} periodo={periodo} />
      </Plegable>
      <Atencion webs={leidas.datos.webs} marcas={marcas} amazon={ganancias} leido={IDS.every((id) => marcas[id])} ir={ir} />
      <div className="ctl-upd ctl-ancha">
        {comp && <>El cambio compara hoy con ayer hasta las {h}:00. </>}
        {total.cestas !== undefined && <>«A la cesta de Amazon» son clics en ese botón, ya incluidos en los clics; solo de {webs.filter((w) => w.datos?.[periodo]?.cestas !== undefined).map((w) => w.nombre).join(", ")}. </>}
        Cifras de las {hora(leidas.t)}; se refrescan cada 2 minutos (redes y reels, cada 10).
      </div>
    </div>
  );
}
