"use client";

/** Evolución de clics, productos pedidos, facturación e ingresos de Amazon: un gráfico por dato (cada uno con su escala), por días o por meses. */
import { useState } from "react";
import type { FilaIngreso, MesIngresos } from "@chollesla/core";

const DATOS = [
  { id: "clics_tienda", mes: "clics", t: "Clics", euros: false },
  { id: "pedidos", mes: "pedidos", t: "Productos pedidos", euros: false },
  { id: "ventas_cents", mes: "ventas", t: "Facturación de productos", euros: true },
  { id: "comision_cents", mes: "comision", t: "Ingresos", euros: true },
] as const;
type Dato = (typeof DATOS)[number];

const RANGOS = [["30", "30 días"], ["90", "90 días"], ["meses", "Por meses"]] as const;
type Rango = (typeof RANGOS)[number][0];

const cifra = (v: number, d: Dato, dec = 2) =>
  d.euros
    ? (v / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR", useGrouping: "always", minimumFractionDigits: dec, maximumFractionDigits: dec })
    : v.toLocaleString("es-ES", { useGrouping: "always", maximumFractionDigits: 1 });
const sumarDias = (dia: string, n: number) => new Date(Date.parse(`${dia}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const fecha = (dia: string, opciones: Intl.DateTimeFormatOptions) => new Date(`${dia}T12:00:00Z`).toLocaleDateString("es-ES", { ...opciones, timeZone: "UTC" });
/** Tope redondo del eje: 1, 2, 2,5 o 5 por una potencia de 10. */
const tope = (max: number) => {
  const paso = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 2.5, 5, 10].map((k) => k * paso).find((v) => v >= max) ?? max;
};

/** Un día o un mes del eje. `dias` = días anotados que suma; 0 = sin anotar (no es un cero). */
interface Punto { clave: string; corto: string; largo: string; dias: number; hay: boolean; valor: (d: Dato) => number }
/** Suma y días anotados de un periodo, para comparar por día y no por total (un mes a medias siempre saldría peor). */
interface Tramo { dias: number; valor: (d: Dato) => number }

export function GraficosComisiones({ filas, meses, hoy }: { filas: Record<string, FilaIngreso>; meses: MesIngresos[]; hoy: string }) {
  const [rango, setRango] = useState<Rango>("30");
  const [sobre, setSobre] = useState<number | null>(null);
  const anotados = Object.keys(filas).sort();
  if (!anotados.length) return null;

  let puntos: Punto[];
  let actual: Tramo;
  let previo: Tramo | null;
  let frente: string;
  if (rango === "meses") {
    const lista = meses.slice(0, 12).reverse();
    const primero = lista.findIndex((m) => m.dias || m.comision || m.clics);
    puntos = lista.slice(Math.max(0, primero)).map((m) => ({
      clave: m.mes,
      corto: fecha(`${m.mes}-15`, { month: "short" }),
      largo: fecha(`${m.mes}-15`, { month: "long", year: "numeric" }),
      dias: m.dias,
      hay: m.dias > 0 || m.comision !== 0 || m.clics !== 0,
      valor: (d) => m[d.mes],
    }));
    const [este, pasado] = meses;
    actual = { dias: este?.dias ?? 0, valor: (d) => este?.[d.mes] ?? 0 };
    previo = pasado?.dias ? { dias: pasado.dias, valor: (d) => pasado[d.mes] } : null;
    frente = pasado ? fecha(`${pasado.mes}-15`, { month: "long" }) : "";
  } else {
    const n = Number(rango);
    // Hoy casi nunca está anotado aún: si falta, el periodo acaba ayer.
    const fin = filas[hoy] ? hoy : sumarDias(hoy, -1);
    const tramo = (hasta: string): Tramo => {
      const desde = sumarDias(hasta, 1 - n);
      const l = anotados.filter((x) => x >= desde && x <= hasta).map((x) => filas[x]!);
      return { dias: l.length, valor: (d) => l.reduce((s, f) => s + f[d.id], 0) };
    };
    const dias = Array.from({ length: n }, (_, i) => sumarDias(fin, i + 1 - n));
    puntos = dias.slice(Math.max(0, dias.findIndex((x) => x >= anotados[0]!))).map((x) => ({
      clave: x,
      corto: fecha(x, { day: "numeric", month: "short" }),
      largo: fecha(x, { weekday: "long", day: "numeric", month: "long" }),
      dias: filas[x] ? 1 : 0,
      hay: !!filas[x],
      valor: (d) => filas[x]?.[d.id] ?? 0,
    }));
    actual = tramo(fin);
    const antes = tramo(sumarDias(fin, -n));
    previo = antes.dias >= n / 2 ? antes : null; // Con menos de la mitad anotada, comparar engaña.
    frente = `los ${n} días anteriores`;
  }

  const total = rango === "meses" ? "este mes" : puntos.length < Number(rango) ? `desde el ${puntos[0]?.corto}` : `en ${rango} días`;
  const hueco = puntos.length > 45 ? 1 : 2;
  return (
    <div className="ctl-gra">
      <div className="ctl-gra-cab">
        <div className="ctl-th">Evolución</div>
        <div className="ctl-seg" role="group" aria-label="Periodo de los gráficos">
          {RANGOS.map(([id, t]) => <button key={id} type="button" aria-pressed={rango === id} onClick={() => { setRango(id); setSobre(null); }}>{t}</button>)}
        </div>
      </div>
      <div className="ctl-gra-lista">
        {DATOS.map((d) => {
          const valores = puntos.map((p) => p.valor(d));
          const max = tope(Math.max(d.euros ? 100 : 1, ...valores));
          const min = Math.min(0, ...valores); // Un día con devoluciones puede quedar en negativo.
          const alto = max - min;
          const base = (-min / alto) * 100;
          const media = actual.dias ? actual.valor(d) / actual.dias : null;
          const mediaPrevia = previo ? previo.valor(d) / previo.dias : null;
          const cambio = media !== null && mediaPrevia && mediaPrevia > 0 ? Math.round((media / mediaPrevia - 1) * 100) : null;
          const p = sobre === null ? null : puntos[sobre];
          const x = sobre === null ? 0 : ((sobre + 0.5) / puntos.length) * 100;
          return (
            <figure className="ctl-gra-uno" key={d.id}>
              <figcaption>
                <span className="ctl-gra-nombre">{d.t}</span>
                <span className="ctl-gra-total"><b>{cifra(actual.valor(d), d)}</b> <small>{total}</small></span>
                <span className="ctl-sub">
                  {media === null ? "Sin días anotados" : <>{cifra(Math.round(media * (d.euros ? 1 : 10)) / (d.euros ? 1 : 10), d)} de media al día</>}
                  {cambio !== null && <span style={cambio ? { color: cambio > 0 ? "var(--c-ok)" : "var(--c-bad)" } : undefined} title={`Media por día frente a ${frente}`}> · {cambio === 0 ? `igual que ${frente}` : `${cambio > 0 ? "▲" : "▼"} ${Math.abs(cambio).toLocaleString("es-ES")} % ${cambio > 0 ? "más" : "menos"} que ${frente}`}</span>}
                </span>
              </figcaption>
              <div className="ctl-gra-plano" role="img" aria-label={`${d.t}, ${rango === "meses" ? "por meses" : `últimos ${rango} días`}: ${cifra(actual.valor(d), d)} ${total}`} onPointerLeave={() => setSobre(null)}>
                <span className="ctl-gra-linea" style={{ bottom: "100%" }}><i>{cifra(max, d, 0)}</i></span>
                <span className="ctl-gra-linea" style={{ bottom: `${base + (max / alto) * 50}%` }} />
                <span className="ctl-gra-linea cero" style={{ bottom: `${base}%` }} />
                <div className="ctl-gra-barras" style={{ gap: hueco }}>
                  {puntos.map((q, i) => {
                    const v = valores[i]!;
                    const h = (Math.abs(v) / alto) * 100;
                    return (
                      <span key={q.clave} className={sobre === i ? "activa" : undefined} onPointerEnter={() => setSobre(i)} onPointerDown={() => setSobre(i)}>
                        {v !== 0 && <i className={v < 0 ? "neg" : q.clave === hoy.slice(0, 7) ? "curso" : undefined} style={{ height: `${h}%`, bottom: `${v < 0 ? base - h : base}%` }} />}
                      </span>
                    );
                  })}
                </div>
                {p && (
                  <div className="ctl-tip" style={{ left: `${x}%`, bottom: "calc(100% + 4px)", transform: `translateX(-${x}%)` }}>
                    {p.largo}: <b>{p.hay ? cifra(p.valor(d), d) : "sin anotar"}</b>
                  </div>
                )}
              </div>
              {rango === "meses" ? (
                <div className="ctl-ejex">{puntos.map((q) => <span key={q.clave}>{q.corto}</span>)}</div>
              ) : (
                <div className="ctl-fila ctl-eje"><span>{puntos[0]?.corto}</span><span>{puntos[puntos.length - 1]?.corto}</span></div>
              )}
            </figure>
          );
        })}
      </div>
      <div className="ctl-upd">{rango === "meses" ? "En rojo, el mes en curso. " : "Los huecos son días sin anotar o con cero. "}La subida o bajada compara la media por día anotado.</div>
    </div>
  );
}
