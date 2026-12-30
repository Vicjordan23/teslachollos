"use client";

/** Piezas del panel principal («Todas las webs»): accesos directos, avisos, ingresos de Amazon, evolución y reparto. */
import { LogoRed } from "./LogoRed";
import { LogoWeb } from "./LogoWeb";
import { useState } from "react";
import { proyectarMes, type MesIngresos } from "@chollesla/core";
import { atrasadosDe, type DatosMarca } from "./FichaMarca";

/** `cestas`: clics en «Añadir a la cesta de Amazon» (solo las webs que lo miden; si falta, no se mide). */
export type Cifras = { visitas: number; paginas: number; clics: number; cestas?: number };
export type Resumen = { hoy: Cifras; ayer?: Cifras; d7: Cifras; d30: Cifras; hasta_hora?: number; hoy_h?: Cifras; ayer_h?: Cifras };
export type Web = { id: string; nombre: string; url: string; datos: Resumen | null };
export type Dia = { dia: string; visitas: number; paginas: number; clics: number };
export interface Amazon { meses: MesIngresos[]; ultima: string | null; hoy: string }
export type Series = Record<string, Dia[] | null>;

/** Objetivo de Vic: 400 € al mes en comisiones (decidido el 26/12/2026; antes 100 y 200 €). */
export const OBJETIVO_CENTS = 40000;
export const AMAZON_GANANCIAS = "https://afiliados.amazon.es/p/reporting/earnings";

/** Color fijo por marca (sigue a la marca, no a su orden). Paleta categórica validada en oscuro sobre la tarjeta. */
export const COLOR: Record<string, string> = { recetas: "#338ced", chollesla: "#e76624", voltio: "#00a888", brico: "#ff8a00" };

/** Panel propio de cada web (Chollesla es este mismo, se abre en la pestaña de tráfico). */
export const PANEL: Record<string, string> = {
  recetas: "https://recetasdeairfryer.com/panel/",
  chollesla: "#trafico",
  voltio: "https://chollovoltio.es/admin",
  brico: "https://chollobrico.es/admin",
};

const num = (v: number) => v.toLocaleString("es-ES");
const euros = (c: number, dec = 2) => (c / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: dec, maximumFractionDigits: dec });
const pct = (a: number, b: number) => (b ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("es-ES")} %` : "—");
const fechaCorta = (dia: string) => new Date(`${dia}T12:00:00Z`).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", timeZone: "UTC" });
const NOMBRE_MES = (mes: string) => new Date(`${mes}-15T12:00:00Z`).toLocaleDateString("es-ES", { month: "short", timeZone: "UTC" }).replace(".", "");

const NOMBRE_MES_LARGO = (mes: string) => new Date(`${mes}-15T12:00:00Z`).toLocaleDateString("es-ES", { month: "long", timeZone: "UTC" });

/* ---------------------------------------------------------------- Accesos directos */

const GRUPOS: { titulo: string; enlaces: { t: string; url: string; nota?: string; web?: string }[] }[] = [
  {
    titulo: "Paneles de cada web",
    enlaces: [
      { t: "Recetas Airfryer", url: PANEL.recetas!, nota: "RAF Chollo", web: "recetas" },
      { t: "Chollesla", url: PANEL.chollesla!, nota: "tráfico completo", web: "chollesla" },
      { t: "Chollo Voltio", url: PANEL.voltio!, nota: "con su clave", web: "voltio" },
      { t: "Chollobrico", url: PANEL.brico!, nota: "con su clave", web: "brico" },
    ],
  },
  {
    titulo: "Analítica",
    enlaces: [
      { t: "Search Console", url: "https://search.google.com/search-console" },
      { t: "Google Analytics", url: "https://analytics.google.com/" },
      { t: "Estadísticas Jetpack", url: "https://wordpress.com/stats/day/recetasdeairfryer.com", nota: "Recetas", web: "recetas" },
    ],
  },
  {
    titulo: "Redes",
    enlaces: [
      { t: "Meta Business Suite", url: "https://business.facebook.com/latest/home" },
      { t: "TikTok Studio", url: "https://www.tiktok.com/tiktokstudio" },
      { t: "Buffer", url: "https://publish.buffer.com/" },
    ],
  },
  {
    titulo: "Gestión",
    enlaces: [
      { t: "WordPress Recetas", url: "https://recetasdeairfryer.com/wp-admin/", web: "recetas" },
      { t: "Cloudflare", url: "https://dash.cloudflare.com/" },
      { t: "Supabase", url: "https://supabase.com/dashboard/projects" },
      { t: "GitHub", url: "https://github.com/Vicjordan23?tab=repositories" },
    ],
  },
];

export function Accesos({ ir }: { ir: (pestana: string) => void }) {
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Accesos directos</h2>
      <div className="ctl-accesos">
        <a className="ctl-acceso destacado" href={AMAZON_GANANCIAS} target="_blank" rel="noreferrer">
          <b>Amazon Afiliados · Ganancias ↗</b>
          <small>Ventas, pedidos y comisiones de todas las etiquetas</small>
        </a>
        {GRUPOS.map((g) => (
          <div key={g.titulo} className="ctl-acceso-grupo">
            <div className="ctl-th">{g.titulo}</div>
            {g.enlaces.map((e) =>
              e.url.startsWith("#") ? (
                <button key={e.t} type="button" className="ctl-acceso" onClick={() => ir(e.url.slice(1))}>
                  <b>{e.web && <LogoWeb web={e.web} />}{e.t} →</b>
                  {e.nota && <small>{e.nota}</small>}
                </button>
              ) : (
                <a key={e.t} className="ctl-acceso" href={e.url} target="_blank" rel="noreferrer">
                  <b>{e.web && <LogoWeb web={e.web} />}{e.t === "TikTok Studio" && <LogoRed red="TikTok" />}{e.t} ↗</b>
                  {e.nota && <small>{e.nota}</small>}
                </a>
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Lo que requiere atención */

type Nivel = "mal" | "ojo" | "info";
const ICONO: Record<Nivel, string> = { mal: "✗", ojo: "!", info: "i" };
const ETIQUETA: Record<Nivel, string> = { mal: "Fallo", ojo: "Revisar", info: "Idea" };

export function Atencion({ webs, marcas, amazon: az, leido, ir }: { webs: Web[]; marcas: Record<string, DatosMarca | null>; amazon: Amazon | null | undefined; leido: boolean; ir: (p: string) => void }) {
  const avisos: { nivel: Nivel; web?: string; texto: string; enlace?: { t: string; url: string } }[] = [];
  for (const w of webs) {
    const m = marcas[w.id] ?? null;
    if (!w.datos) avisos.push({ nivel: "mal", web: w.id, texto: `${w.nombre}: la web no da sus cifras ahora mismo.`, enlace: { t: "Abrir web", url: w.url } });
    const a = atrasadosDe(m);
    if (a) avisos.push({ nivel: "mal", web: w.id, texto: `${w.nombre}: ${a} reel${a === 1 ? "" : "s"} sin salir (suele ser un token caducado).` });
    if (m?.meta?.error) avisos.push({ nivel: "mal", web: w.id, texto: `${w.nombre}: el token de Facebook e Instagram falla.`, enlace: { t: "Meta", url: "https://business.facebook.com/latest/home" } });
    else if (m?.meta?.avisos && Object.keys(m.meta.avisos).length) avisos.push({ nivel: "ojo", web: w.id, texto: `${w.nombre}: Meta no da las vistas de los reels (faltan permisos de estadísticas en el token).` });
    const d = w.datos;
    if (d?.hoy_h && d.ayer_h && d.ayer_h.visitas >= 20 && d.hoy_h.visitas < d.ayer_h.visitas * 0.6)
      avisos.push({ nivel: "ojo", web: w.id, texto: `${w.nombre}: hoy lleva ${num(d.hoy_h.visitas)} visitas frente a ${num(d.ayer_h.visitas)} ayer a esta hora.`, enlace: { t: "Panel", url: PANEL[w.id] ?? w.url } });
    if (m?.contenido.propuestas) avisos.push({ nivel: "info", web: w.id, texto: `${w.nombre}: ${m.contenido.propuestas} propuesta${m.contenido.propuestas === 1 ? "" : "s"} en «Qué crear ahora».` });
  }
  if (az) {
    const dias = az.ultima ? Math.floor((Date.parse(`${az.hoy}T12:00:00Z`) - Date.parse(`${az.ultima}T12:00:00Z`)) / 864e5) : null;
    if (dias === null || dias > 3) avisos.push({ nivel: "ojo", texto: dias === null ? "No hay ganancias de Amazon anotadas." : `Ganancias de Amazon sin anotar desde el ${fechaCorta(az.ultima!)} (${dias} días).`, enlace: { t: "Ver en Amazon", url: AMAZON_GANANCIAS } });
  }
  const orden: Nivel[] = ["mal", "ojo", "info"];
  avisos.sort((a, b) => orden.indexOf(a.nivel) - orden.indexOf(b.nivel));
  const graves = avisos.filter((x) => x.nivel !== "info").length;
  if (!avisos.length && !leido) return <section className="ctl-card ctl-ancha"><h2>Requiere atención</h2><p className="ctl-nota">Comprobando webs, reels y tokens…</p></section>;
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Requiere atención <span className="ctl-sub">{graves || "nada"}</span></h2>
      {!graves && <p className="ctl-nota"><span style={{ color: "var(--c-ok)" }}>✓</span> {leido ? "Todo en orden: las 4 webs responden, los reels salen y los tokens funcionan." : "Sin fallos hasta ahora; aún se están leyendo las redes."}</p>}
      {avisos.map((x) => (
        <div key={x.texto} className={`ctl-aviso ${x.nivel}`}>
          <span className="ctl-aviso-icono" aria-label={ETIQUETA[x.nivel]} title={ETIQUETA[x.nivel]}>{ICONO[x.nivel]}</span>
          <span>{x.web && <LogoWeb web={x.web} />}{x.texto}</span>
          {x.enlace && (x.enlace.url.startsWith("#") ? (
            <button type="button" className="ctl-enlace" style={{ margin: 0 }} onClick={() => ir(x.enlace!.url.slice(1))}>{x.enlace.t} →</button>
          ) : (
            <a href={x.enlace.url} target="_blank" rel="noreferrer" className="ctl-sub">{x.enlace.t} ↗</a>
          ))}
        </div>
      ))}
    </section>
  );
}

/* ---------------------------------------------------------------- Ingresos de Amazon */

/** El bloque de comisiones sale cerrado: se abre y se lleva a la vista. */
export const abrirComisiones = () => {
  const bloque = document.getElementById("comisiones");
  bloque?.setAttribute("open", "");
  bloque?.scrollIntoView({ block: "start" });
};

/** Comisión del mes frente al objetivo, para la portada. Se pulsa para ir a anotar. */
export function MesAmazon({ amazon, copia }: { amazon: Amazon | null | undefined; copia: boolean }) {
  if (!amazon) return <p className="ctl-mes ctl-sub">{amazon === null ? "Comisión del mes: no se ha podido leer ahora." : "Leyendo la comisión del mes…"}</p>;
  const mes = amazon.meses[amazon.meses.length - 1]!;
  const [a, m] = amazon.hoy.split("-").map(Number) as [number, number];
  const fin = proyectarMes(mes.comision, mes.dias, new Date(Date.UTC(a, m, 0)).getUTCDate());
  return (
    <button type="button" className="ctl-mes" onClick={abrirComisiones}>
      <span className="ctl-fila"><span>Comisión de {NOMBRE_MES_LARGO(mes.mes)}</span><span><b>{euros(mes.comision)}</b> de {euros(OBJETIVO_CENTS, 0)}</span></span>
      <span className="ctl-bar rojo" style={{ display: "block" }}><span style={{ "--v": Math.min(1, mes.comision / OBJETIVO_CENTS) } as React.CSSProperties} /></span>
      <span className="ctl-fila ctl-sub" style={{ marginTop: 6 }}>
        <span>{fin === null ? "Aún sin días anotados" : `A este ritmo, ${euros(fin, 0)}`}</span>
        <span>{amazon.ultima ? `anotado hasta el ${fechaCorta(amazon.ultima)}` : ""}{copia ? " · copia" : ""}</span>
      </span>
    </button>
  );
}

export function Ingresos({ amazon, clicsMes }: { amazon: Amazon | null | undefined; clicsMes: number | null }) {
  const [sobre, setSobre] = useState<number | null>(null);
  if (amazon === undefined) return <section className="ctl-card ctl-ancha"><h2>Ingresos de Amazon</h2><div className="ctl-vacio">Cargando…</div></section>;
  if (!amazon) return <section className="ctl-card ctl-ancha"><h2>Ingresos de Amazon</h2><p className="ctl-error">No se pudieron leer las ganancias anotadas.</p></section>;
  const meses = amazon.meses;
  const actual = meses[meses.length - 1]!;
  const anterior = meses[meses.length - 2];
  const [a, m] = amazon.hoy.split("-").map(Number) as [number, number];
  const diasMes = new Date(Date.UTC(a, m, 0)).getUTCDate();
  const proyeccion = proyectarMes(actual.comision, actual.dias, diasMes);
  const max = Math.max(OBJETIVO_CENTS, ...meses.map((x) => x.comision), proyeccion ?? 0);
  const ALTO = 150;
  const y = (c: number) => ALTO - (c / max) * ALTO;
  const ancho = 100 / meses.length;
  return (
    <section className="ctl-card ctl-ancha">
      <h2>
        Ingresos de Amazon
        <span style={{ display: "flex", gap: 12 }}>
          <button type="button" className="ctl-enlace" style={{ margin: 0 }} onClick={abrirComisiones}>Anotar</button>
          <a href={AMAZON_GANANCIAS} target="_blank" rel="noreferrer">Ver ganancias ↗</a>
        </span>
      </h2>
      <div className="ctl-kpis cuatro">
        <div>
          <div className="ctl-big">{euros(actual.comision)}</div>
          <small>comisión de {NOMBRE_MES(actual.mes)}</small>
          {anterior && <div className="ctl-sub">{NOMBRE_MES(anterior.mes)}: {euros(anterior.comision)}</div>}
        </div>
        <div>
          <div className="ctl-big">{proyeccion === null ? "—" : euros(proyeccion, 0)}</div>
          <small>a fin de mes a este ritmo</small>
          <div className="ctl-sub">{actual.dias} de {diasMes} días anotados</div>
        </div>
        <div>
          <div className="ctl-big">{num(actual.pedidos)}</div>
          <small>pedidos · {euros(actual.ventas, 0)} vendidos</small>
          <div className="ctl-sub">conversión {pct(actual.pedidos, actual.clics)} de {num(actual.clics)} clics</div>
        </div>
        <div>
          <div className="ctl-big">{actual.clics ? euros(Math.round(actual.comision / actual.clics)) : "—"}</div>
          <small>ganas por clic en Amazon</small>
          {clicsMes !== null && <div className="ctl-sub">las webs llevan {num(clicsMes)} clics en 30 d</div>}
        </div>
      </div>
      <div className="ctl-fila" style={{ marginTop: 14 }}>
        <span>Objetivo {euros(OBJETIVO_CENTS, 0)}/mes</span>
        <span>{Math.min(100, Math.round((actual.comision / OBJETIVO_CENTS) * 100))} % · faltan {euros(Math.max(0, OBJETIVO_CENTS - actual.comision))}</span>
      </div>
      <div className="ctl-bar rojo"><span style={{ "--v": Math.min(1, actual.comision / OBJETIVO_CENTS) } as React.CSSProperties} /></div>

      <div className="ctl-th" style={{ marginTop: 18 }}>Comisión por mes</div>
      <div className="ctl-grafico" style={{ height: ALTO + 22 }} onMouseLeave={() => setSobre(null)}>
        <svg viewBox={`0 0 100 ${ALTO}`} preserveAspectRatio="none" width="100%" height={ALTO} role="img" aria-label="Comisión de Amazon por mes, últimos 6 meses">
          <line x1="0" x2="100" y1={y(OBJETIVO_CENTS)} y2={y(OBJETIVO_CENTS)} stroke="var(--c-muted)" strokeDasharray="1.5 1.5" vectorEffect="non-scaling-stroke" strokeWidth="1" />
          {meses.map((x, i) => {
            const alto = Math.max(x.comision ? 2 : 0, ALTO - y(x.comision));
            return (
              <g key={x.mes} onMouseEnter={() => setSobre(i)} onFocus={() => setSobre(i)} tabIndex={0}>
                <rect x={i * ancho} y="0" width={ancho} height={ALTO} fill="transparent" />
                <rect x={i * ancho + ancho * 0.3} y={ALTO - alto} width={ancho * 0.4} height={alto} rx="0.8" fill={i === meses.length - 1 ? "var(--c-rojo)" : "var(--c-plata)"} opacity={sobre === null || sobre === i ? 1 : 0.45} />
              </g>
            );
          })}
        </svg>
        <span className="ctl-ref" style={{ top: y(OBJETIVO_CENTS) - 16 }}>objetivo {euros(OBJETIVO_CENTS, 0)}</span>
        <div className="ctl-ejex">{meses.map((x) => <span key={x.mes}>{NOMBRE_MES(x.mes)}</span>)}</div>
        {sobre !== null && (
          <div className="ctl-tip" style={{ left: `${(sobre + 0.5) * ancho}%`, top: Math.max(0, y(meses[sobre]!.comision) - 70) }}>
            <b>{NOMBRE_MES(meses[sobre]!.mes)} {meses[sobre]!.mes.slice(0, 4)}</b>
            <div>Comisión <b>{euros(meses[sobre]!.comision)}</b></div>
            <div>Pedidos <b>{num(meses[sobre]!.pedidos)}</b> · clics <b>{num(meses[sobre]!.clics)}</b></div>
          </div>
        )}
      </div>
      <details className="ctl-plegable" style={{ marginTop: 8 }}>
        <summary>Ver tabla</summary>
        <div className="ctl-tabla ctl-siete" role="table">
          <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: "1fr repeat(5, 1fr)" }}><span>Mes</span><span>Clics</span><span>Pedidos</span><span>Ventas</span><span>Comisión</span><span>Días</span></div>
          {[...meses].reverse().map((x) => (
            <div className="ctl-tr" role="row" key={x.mes} style={{ gridTemplateColumns: "1fr repeat(5, 1fr)" }}>
              <span>{NOMBRE_MES(x.mes)} {x.mes.slice(0, 4)}</span><b>{num(x.clics)}</b><b>{num(x.pedidos)}</b><b>{euros(x.ventas, 0)}</b><b>{euros(x.comision)}</b><b>{x.dias || (x.comision ? "resumen" : "—")}</b>
            </div>
          ))}
        </div>
      </details>
      <div className="ctl-upd">Lo anotado a mano en «Comisiones de Amazon» (Amazon no tiene API). Último día anotado: {amazon.ultima ? fechaCorta(amazon.ultima) : "ninguno"}.</div>
    </section>
  );
}

/* ---------------------------------------------------------------- Evolución de 30 días */

const METRICAS = [["visitas", "Visitas"], ["clics", "Clics a Amazon"], ["paginas", "Páginas"]] as const;
type Metrica = (typeof METRICAS)[number][0];

const RANGOS = [["hoy", "Hoy"], ["ayer", "Ayer"], ["d7", "7 d"], ["d30", "30 d"]] as const;
type Rango = (typeof RANGOS)[number][0];

export function EvolucionDiaria({ webs, series: todas }: { webs: Web[]; series: Series | null }) {
  const [metrica, setMetrica] = useState<Metrica>("visitas");
  const [rango, setRango] = useState<Rango>("hoy");
  const [sobre, setSobre] = useState<number | null>(null);
  const n = rango === "d7" ? 7 : 30;
  const series = webs.map((w) => ({ w, dias: todas?.[w.id]?.slice(-n) ?? null })).filter((s): s is { w: Web; dias: Dia[] } => !!s.dias?.length);
  const sin = webs.filter((w) => !series.some((s) => s.w.id === w.id));
  const unDia = rango === "hoy" || rango === "ayer";
  const maxDia = Math.max(1, ...webs.map((w) => w.datos?.[rango as "hoy" | "ayer"]?.[metrica] ?? 0));
  const dias = series[0]?.dias.map((d) => d.dia) ?? [];
  const W = 600;
  const H = 180;
  const max = Math.max(1, ...series.flatMap((s) => s.dias.map((d) => d[metrica])));
  const escala = (() => {
    const paso = 10 ** Math.floor(Math.log10(max));
    const tope = [1, 2, 2.5, 5, 10].map((k) => k * paso).find((v) => v >= max) ?? max;
    return tope;
  })();
  const x = (i: number) => (dias.length > 1 ? (i / (dias.length - 1)) * W : W / 2);
  const y = (v: number) => H - (v / escala) * H;
  const valor = (s: { dias: Dia[] }, i: number) => s.dias[i]?.[metrica] ?? 0;
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Evolución · {rango === "hoy" ? "hoy" : rango === "ayer" ? "ayer" : `últimos ${n} días`}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        <div className="ctl-seg" role="group" aria-label="Periodo de la evolución">
          {RANGOS.map(([id, t]) => <button key={id} aria-pressed={rango === id} onClick={() => setRango(id)}>{t}</button>)}
        </div>
        <div className="ctl-seg" role="group" aria-label="Métrica">
          {METRICAS.map(([id, t]) => <button key={id} aria-pressed={metrica === id} onClick={() => setMetrica(id)}>{t}</button>)}
        </div>
        {(unDia || series.length > 1) && (
          <div className="ctl-leyenda">
            {(unDia ? webs : series.map((s) => s.w)).map((w) => <span key={w.id}><i style={{ background: COLOR[w.id] }} /><LogoWeb web={w.id} />{w.nombre}</span>)}
          </div>
        )}
      </div>
      {unDia ? (
        <div style={{ marginTop: 14 }}>
          {webs.map((w) => {
            const v = w.datos?.[rango as "hoy" | "ayer"]?.[metrica];
            return (
              <div key={w.id} style={{ marginTop: 8 }}>
                <div className="ctl-fila"><span><LogoWeb web={w.id} />{w.nombre}</span><b>{v === undefined ? "—" : num(v)}</b></div>
                <div className="ctl-pila" role="img" aria-label={`${w.nombre}: ${v === undefined ? "sin dato" : num(v)}`}>
                  {v ? <span style={{ flexGrow: v, background: COLOR[w.id] }} /> : null}
                  {v !== undefined && maxDia > v ? <span style={{ flexGrow: maxDia - v, background: "transparent" }} /> : null}
                </div>
              </div>
            );
          })}
        </div>
      ) : !todas ? (
        <div className="ctl-vacio" style={{ marginTop: 14 }}>Cargando…</div>
      ) : !series.length ? (
        <div className="ctl-vacio" style={{ marginTop: 14 }}>No hay datos diarios.</div>
      ) : (
        <div className="ctl-grafico" style={{ height: H + 24, marginTop: 14 }} onMouseLeave={() => setSobre(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" width="100%" height={H} role="img" aria-label={`${METRICAS.find((m) => m[0] === metrica)![1]} por día en ${n} días`}>
            {[0.5, 1].map((k) => <line key={k} x1="0" x2={W} y1={y(escala * k)} y2={y(escala * k)} stroke="var(--c-line)" vectorEffect="non-scaling-stroke" />)}
            <line x1="0" x2={W} y1={H} y2={H} stroke="var(--c-line)" vectorEffect="non-scaling-stroke" />
            {sobre !== null && <line x1={x(sobre)} x2={x(sobre)} y1="0" y2={H} stroke="var(--c-muted)" vectorEffect="non-scaling-stroke" />}
            {series.map((s) => (
              <polyline key={s.w.id} fill="none" stroke={COLOR[s.w.id]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" points={s.dias.map((_, i) => `${x(i)},${y(valor(s, i))}`).join(" ")} />
            ))}
            {dias.map((d, i) => (
              <rect key={d} x={x(i) - W / dias.length / 2} y="0" width={W / dias.length} height={H} fill="transparent" onMouseEnter={() => setSobre(i)} onTouchStart={() => setSobre(i)} />
            ))}
          </svg>
          {sobre !== null && series.map((s) => (
            <span key={s.w.id} className="ctl-punto" style={{ left: `${(x(sobre) / W) * 100}%`, top: y(valor(s, sobre)), background: COLOR[s.w.id] }} />
          ))}
          <span className="ctl-ref" style={{ top: -2 }}>{num(escala)}</span>
          <span className="ctl-ref" style={{ top: y(escala / 2) - 2 }}>{num(escala / 2)}</span>
          <div className="ctl-fila ctl-eje" style={{ marginTop: 4 }}><span>{dias[0] && fechaCorta(dias[0])}</span><span>{dias[Math.floor(dias.length / 2)] && fechaCorta(dias[Math.floor(dias.length / 2)]!)}</span><span>hoy</span></div>
          {sobre !== null && (
            <div className="ctl-tip" style={{ left: `${(x(sobre) / W) * 100}%`, top: 0 }}>
              <b>{fechaCorta(dias[sobre]!)}</b>
              {series.map((s) => (
                <div key={s.w.id}><i style={{ background: COLOR[s.w.id] }} /><LogoWeb web={s.w.id} />{s.w.nombre} <b>{num(valor(s, sobre))}</b></div>
              ))}
            </div>
          )}
        </div>
      )}
      {!unDia && series.length > 0 && (
        <details className="ctl-plegable" style={{ marginTop: 8 }}>
          <summary>Ver tabla</summary>
          <div className="ctl-scroll">
            <div className="ctl-tabla" role="table" style={{ minWidth: 320 }}>
              <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: `1fr repeat(${series.length}, 1fr)` }}><span>Día</span>{series.map((s) => <span key={s.w.id} style={{ textAlign: "right" }}><LogoWeb web={s.w.id} />{s.w.nombre}</span>)}</div>
              {[...dias].reverse().map((d) => {
                const i = dias.indexOf(d);
                return (
                  <div className="ctl-tr" role="row" key={d} style={{ gridTemplateColumns: `1fr repeat(${series.length}, 1fr)` }}>
                    <span>{fechaCorta(d)}</span>{series.map((s) => <b key={s.w.id} style={{ textAlign: "right" }}>{num(valor(s, i))}</b>)}
                  </div>
                );
              })}
            </div>
          </div>
        </details>
      )}
      <div className="ctl-upd">
        {unDia ? `Total ${rango === "hoy" ? "de hoy hasta ahora" : "de ayer"} de cada web; la curva día a día es de 7 y 30 días.` : sin.length ? `Sin serie diaria: ${sin.map((w) => w.nombre).join(", ")}${sin.some((w) => w.id === "recetas") ? " (el plugin de Recetas solo da totales; su panel sí tiene la gráfica)" : ""}${sin.some((w) => w.id === "voltio") ? " (Chollo Voltio necesita el secreto VOLTIO_ADMIN_CLAVE)" : ""}.` : "Las 4 webs, día a día."}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Reparto entre webs */

export function Reparto({ webs, periodo, titulo }: { webs: Web[]; periodo: "hoy" | "ayer" | "d7" | "d30"; titulo: string }) {
  const filas = (["visitas", "clics"] as const).map((k) => {
    const partes = webs.map((w) => ({ w, v: w.datos?.[periodo]?.[k] ?? 0 }));
    return { k, partes, total: partes.reduce((s, p) => s + p.v, 0) };
  });
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Reparto entre webs · {titulo}</h2>
      <div className="ctl-leyenda" style={{ marginBottom: 8 }}>
        {webs.map((w) => <span key={w.id}><i style={{ background: COLOR[w.id] }} /><LogoWeb web={w.id} />{w.nombre}</span>)}
      </div>
      {filas.map((f) => (
        <div key={f.k} style={{ marginTop: 10 }}>
          <div className="ctl-fila"><span>{f.k === "visitas" ? "Visitas" : "Clics a Amazon"}</span><span className="ctl-sub">{num(f.total)}</span></div>
          <div className="ctl-pila" role="img" aria-label={f.partes.map((p) => `${p.w.nombre} ${pct(p.v, f.total)}`).join(", ")}>
            {f.total > 0 && f.partes.filter((p) => p.v > 0).map((p) => (
              <span key={p.w.id} style={{ flexGrow: p.v, background: COLOR[p.w.id] }} title={`${p.w.nombre}: ${num(p.v)} (${pct(p.v, f.total)})`} />
            ))}
          </div>
          <div className="ctl-fila ctl-eje">
            {f.partes.map((p) => <span key={p.w.id}><LogoWeb web={p.w.id} />{p.w.nombre} {pct(p.v, f.total)}</span>)}
          </div>
        </div>
      ))}
    </section>
  );
}
