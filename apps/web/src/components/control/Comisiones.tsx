"use client";

/** Comisiones de Amazon: meses desplegables y, dentro, una casilla por día. Se guarda y se suma solo. */
import { useCallback, useEffect, useRef, useState } from "react";
import { ingresosPorMes, leerImporte, type FilaIngreso } from "@chollesla/core";
import { GraficosComisiones } from "./GraficosComisiones";
import { AMAZON_GANANCIAS } from "./Tablero";

/** Mismo orden y nombres que el informe de Amazon Afiliados, para copiarlo de izquierda a derecha (pedido de Vic). */
const CAMPOS = [
  { id: "clics_tienda", t: "Clics", euros: false },
  { id: "pedidos", t: "Productos pedidos", euros: false },
  { id: "ventas_cents", t: "Facturación de productos", euros: true },
  { id: "comision_cents", t: "Ingresos", euros: true },
] as const;
type Campo = (typeof CAMPOS)[number];

const VACIA = { clics_tienda: 0, pedidos: 0, ventas_cents: 0, comision_cents: 0, notas: null };
const euros = (c: number) => (c / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR", useGrouping: "always" });
const num = (v: number) => v.toLocaleString("es-ES", { useGrouping: "always" });
const esResumen = (f: FilaIngreso) => /^\s*resumen/i.test(f.notas ?? "");
const nombreMes = (mes: string) => {
  const t = new Date(`${mes}-15T12:00:00Z`).toLocaleDateString("es-ES", { month: "long", timeZone: "UTC" });
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const nombreDia = (dia: string) => new Date(`${dia}T12:00:00Z`).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", timeZone: "UTC" });
/** Meses de diferencia entre dos «aaaa-mm». */
const distancia = (a: string, b: string) => (Number(b.slice(0, 4)) - Number(a.slice(0, 4))) * 12 + Number(b.slice(5, 7)) - Number(a.slice(5, 7));
const diasDe = (mes: string, hoy: string) => {
  const [a, m] = mes.split("-").map(Number) as [number, number];
  const n = new Date(Date.UTC(a, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${mes}-${String(i + 1).padStart(2, "0")}`).filter((d) => d <= hoy);
};
/** Lo escrito en una casilla: null = vacía, undefined = no se entiende. */
const leer = (texto: string, campo: Campo): number | null | undefined => {
  if (!texto.trim()) return null;
  if (campo.euros) return leerImporte(texto) ?? undefined;
  const t = texto.replace(/[\s.]/g, "");
  return /^\d{1,9}$/.test(t) ? Number(t) : undefined;
};
const escribir = (v: number, campo: Campo) => (campo.euros ? (v / 100).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : num(v));

type Marca = { tipo: "guardando" | "ok" | "mal"; texto?: string };

export function Comisiones({ token, refresco, guardado }: { token: string; refresco: number; guardado: () => void }) {
  const [datos, setDatos] = useState<{ hoy: string; filas: Record<string, FilaIngreso> } | null>(null);
  const [error, setError] = useState("");
  /** Lo escrito y aún sin guardar, por casilla («fecha:campo»). */
  const [borrador, setBorrador] = useState<Record<string, string>>({});
  const [marcas, setMarcas] = useState<Record<string, Marca>>({});
  const [abiertos, setAbiertos] = useState<Record<string, boolean>>({});
  const [todo, setTodo] = useState(true);
  const [extra, setExtra] = useState(0);
  const caja = useRef<HTMLDetailsElement>(null);

  const cargar = useCallback(async () => {
    const r = await fetch("/api/admin/comisiones", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
    const j = ((await r?.json().catch(() => ({}))) ?? {}) as { hoy?: string; filas?: FilaIngreso[]; error?: string };
    if (r?.ok && j.hoy && j.filas) setDatos({ hoy: j.hoy, filas: Object.fromEntries(j.filas.map((f) => [f.fecha, f])) });
    setError(r?.ok ? "" : (j.error ?? "No se pudieron leer las comisiones."));
  }, [token]);
  useEffect(() => {
    queueMicrotask(() => void cargar());
  }, [cargar, refresco]);

  if (!datos) {
    return (
      <section id="comisiones" className="ctl-card ctl-ancha">
        <h2>Comisiones de Amazon</h2>
        {error ? <p className="ctl-error">{error} <button type="button" className="ctl-enlace" onClick={() => void cargar()}>Reintentar</button></p> : <div className="ctl-vacio">Cargando…</div>}
      </section>
    );
  }

  const { hoy, filas } = datos;
  const guardar = async (fecha: string, campo: Campo) => {
    const clave = `${fecha}:${campo.id}`;
    const texto = borrador[clave];
    if (texto === undefined) return;
    const valor = leer(texto, campo);
    if (valor === undefined) return setMarcas((m) => ({ ...m, [clave]: { tipo: "mal", texto: campo.euros ? "Escribe un importe, por ejemplo 12,34" : "Escribe un número entero" } }));
    const limpiar = () => setBorrador((b) => {
      if (b[clave] !== texto) return b; // Ha seguido escribiendo mientras se guardaba.
      const copia = { ...b };
      delete copia[clave];
      return copia;
    });
    if (valor === (filas[fecha]?.[campo.id] ?? null)) {
      limpiar();
      return setMarcas((m) => ({ ...m, [clave]: { tipo: "ok" } }));
    }
    setMarcas((m) => ({ ...m, [clave]: { tipo: "guardando" } }));
    const r = await fetch("/api/admin/comisiones", { method: "PUT", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ fecha, campo: campo.id, valor }) }).catch(() => null);
    const j = ((await r?.json().catch(() => ({}))) ?? {}) as { fila?: FilaIngreso | null; error?: string };
    if (!r?.ok) return setMarcas((m) => ({ ...m, [clave]: { tipo: "mal", texto: j.error ?? "Sin guardar: no hay conexión" } }));
    setDatos((d) => {
      if (!d) return d;
      const copia = { ...d.filas };
      // Solo esta casilla: otra del mismo día puede estar guardándose a la vez.
      if (j.fila) copia[fecha] = { ...(copia[fecha] ?? j.fila), [campo.id]: j.fila[campo.id] };
      else delete copia[fecha];
      return { ...d, filas: copia };
    });
    limpiar();
    setMarcas((m) => ({ ...m, [clave]: { tipo: "ok" } }));
    guardado();
  };

  // Lo guardado más lo que se está escribiendo: así las sumas cambian al teclear.
  const vivas = { ...filas };
  for (const [clave, texto] of Object.entries(borrador)) {
    const [fecha, id] = clave.split(":") as [string, Campo["id"]];
    const v = leer(texto, CAMPOS.find((c) => c.id === id)!);
    if (v === undefined || (v === null && !vivas[fecha])) continue;
    vivas[fecha] = { ...(vivas[fecha] ?? { fecha, ...VACIA }), [id]: v ?? 0 };
  }
  const mesHoy = hoy.slice(0, 7);
  const primero = Object.keys(filas).sort()[0]?.slice(0, 7) ?? mesHoy;
  const meses = ingresosPorMes(Object.values(vivas), mesHoy, Math.max(3, distancia(primero, mesHoy) + 1) + extra).reverse();
  const anios = [...new Set(meses.map((m) => m.mes.slice(0, 4)))];
  const suma = (l: typeof meses) => l.reduce((s, m) => s + m.comision, 0);
  const delAnio = (a: string) => suma(meses.filter((m) => m.mes.startsWith(a)));
  const campos = todo ? CAMPOS : CAMPOS.filter((c) => c.id === "comision_cents");
  const abierto = (mes: string) => abiertos[mes] ?? false;
  const malas = Object.values(marcas).filter((m) => m.tipo === "mal").length;

  const pendiente = diasDe(mesHoy, hoy).find((d) => !vivas[d]);
  const irAPendiente = () => {
    setAbiertos((x) => ({ ...x, [mesHoy]: true }));
    setTodo(true); // Al anotar un día se piden siempre todos los datos (pedido de Vic).
    requestAnimationFrame(() => {
      const casilla = caja.current?.querySelector<HTMLInputElement>(`input[data-clave^="${pendiente}:"]`);
      casilla?.scrollIntoView({ block: "center" });
      casilla?.focus({ preventScroll: true });
    });
  };

  /** Intro pasa a la casilla siguiente: clics, productos pedidos, facturación, ingresos y el día siguiente. */
  const siguiente = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const casillas = [...(caja.current?.querySelectorAll<HTMLInputElement>("input[data-campo]:not(:disabled)") ?? [])];
    const otra = casillas[casillas.indexOf(e.currentTarget) + 1];
    if (otra) otra.focus();
    else e.currentTarget.blur();
  };

  return (
    <details id="comisiones" ref={caja} className="ctl-card ctl-ancha">
      <summary className="ctl-com-titulo">
        <h2>Comisiones de Amazon</h2>
        <span><small>{nombreMes(mesHoy)}</small> <b>{euros(meses[0]!.comision)}</b></span>
      </summary>
      <div className="ctl-kpis cuatro">
        <div><div className="ctl-big">{euros(meses[0]!.comision)}</div><small>este mes ({nombreMes(mesHoy).toLowerCase()})</small></div>
        <div><div className="ctl-big">{euros(meses[1]!.comision)}</div><small>mes pasado ({nombreMes(meses[1]!.mes).toLowerCase()})</small></div>
        <div><div className="ctl-big">{euros(delAnio(mesHoy.slice(0, 4)))}</div><small>año {mesHoy.slice(0, 4)}</small></div>
        <div><div className="ctl-big">{euros(suma(meses))}</div><small>total anotado</small></div>
      </div>
      <div className="ctl-com-acciones">
        {pendiente && <button type="button" className="ctl-btn ctl-com-ir" onClick={irAPendiente}>Anotar el {nombreDia(pendiente)}{pendiente === hoy ? " (hoy)" : ""}</button>}
        <a className="ctl-boton" href={AMAZON_GANANCIAS} target="_blank" rel="noreferrer">Ver en Amazon ↗</a>
      </div>
      <GraficosComisiones filas={Object.fromEntries(Object.entries(vivas).filter(([, f]) => !esResumen(f)))} meses={meses} hoy={hoy} />
      <div className="ctl-com-guia">
        <p className="ctl-nota">Abre un mes y escribe los datos de cada día. Intro guarda y pasa a la casilla siguiente; todo se suma solo.</p>
        <label className="ctl-com-mas"><input type="checkbox" checked={todo} onChange={(e) => setTodo(e.target.checked)} /> Anotar también clics, pedidos y facturación</label>
      </div>
      {error && <p className="ctl-error">{error}</p>}
      {malas > 0 && <p className="ctl-error" role="alert">{malas === 1 ? "Hay una casilla sin guardar" : `Hay ${malas} casillas sin guardar`}, marcada en rojo.</p>}

      {anios.map((anio) => (
        <div key={anio}>
          <div className="ctl-com-anio"><span>{anio}</span><b>{euros(delAnio(anio))}</b></div>
          {meses.filter((m) => m.mes.startsWith(anio)).map((m) => {
            const dias = diasDe(m.mes, hoy);
            const pasados = dias.filter((d) => d < hoy);
            const faltan = pasados.filter((d) => !vivas[d] || esResumen(vivas[d]!)).length;
            const soloResumen = m.dias === 0 && Object.values(vivas).some((f) => f.fecha.startsWith(m.mes));
            const estaAbierto = abierto(m.mes);
            return (
              <div className="ctl-com-mes" key={m.mes}>
                <button type="button" className="ctl-com-cab" aria-expanded={estaAbierto} onClick={() => setAbiertos((x) => ({ ...x, [m.mes]: !estaAbierto }))}>
                  <i aria-hidden="true">{estaAbierto ? "▾" : "▸"}</i>
                  <span>{nombreMes(m.mes)}<small>{soloResumen ? "total de varios días" : m.dias === 0 ? "sin anotar" : faltan ? `faltan ${faltan} ${faltan === 1 ? "día" : "días"}` : "completo"}</small></span>
                  <b>{soloResumen || m.dias ? euros(m.comision) : "—"}</b>
                </button>
                {estaAbierto && (
                  <div className={`ctl-com-dias${todo ? " todo" : ""}`}>
                    {soloResumen && <p className="ctl-nota">Este mes solo tiene guardado un total de varios días. En cuanto escribas un día, contará la suma de los días y no ese total.</p>}
                    <div className="ctl-com-dia ctl-th" aria-hidden="true">
                      <span>Día</span>
                      {campos.map((c) => <span key={c.id}>{c.t}{c.euros ? " (€)" : ""}</span>)}
                      <span>Suma del mes</span>
                    </div>
                    {dias.map((d, i) => {
                      const fila = vivas[d];
                      const bloqueado = !!fila && esResumen(fila);
                      const acumulado = dias.slice(0, i + 1).reduce((s, x) => s + (vivas[x] && !esResumen(vivas[x]!) ? vivas[x]!.comision_cents : 0), 0);
                      const avisos = campos.map((c) => marcas[`${d}:${c.id}`]).filter((x) => x?.tipo === "mal");
                      return (
                        <div className="ctl-com-dia" key={d}>
                          <span className="ctl-com-nombre">{nombreDia(d)}{d === hoy && <small> hoy</small>}</span>
                          {campos.map((c) => {
                            const clave = `${d}:${c.id}`;
                            const marca = marcas[clave];
                            const guardada = filas[d];
                            const cero = !!guardada && !bloqueado && !guardada[c.id];
                            return (
                              <span className={`ctl-com-casilla${marca ? ` ${marca.tipo}` : ""}`} data-t={c.t} key={c.id}>
                                <input
                                  className="ctl-input"
                                  data-campo={c.id}
                                  data-clave={clave}
                                  inputMode={c.euros ? "decimal" : "numeric"}
                                  autoComplete="off"
                                  // El cero va de fondo: suele ser «sin escribir» y no estorba al teclear.
                                  placeholder={cero ? "0" : "—"}
                                  aria-label={`${c.t} del ${nombreDia(d)} de ${nombreMes(m.mes).toLowerCase()}`}
                                  aria-invalid={marca?.tipo === "mal" || undefined}
                                  disabled={bloqueado}
                                  title={bloqueado ? "Este día guarda un total de varios días" : undefined}
                                  value={borrador[clave] ?? (guardada && !bloqueado && !cero ? escribir(guardada[c.id], c) : "")}
                                  onFocus={(e) => e.currentTarget.select()}
                                  onChange={(e) => {
                                    const texto = e.currentTarget.value;
                                    setBorrador((b) => ({ ...b, [clave]: texto }));
                                    setMarcas((x) => { const copia = { ...x }; delete copia[clave]; return copia; });
                                  }}
                                  onBlur={() => void guardar(d, c)}
                                  onKeyDown={(e) => siguiente(e)}
                                />
                                <i aria-hidden="true">{marca?.tipo === "ok" && guardada ? "✓" : marca?.tipo === "guardando" ? "…" : marca?.tipo === "mal" ? "!" : ""}</i>
                              </span>
                            );
                          })}
                          <span className="ctl-com-suma">{fila && !bloqueado ? euros(acumulado) : ""}</span>
                          {avisos.length > 0 && <small className="ctl-com-error" role="alert">{avisos[0]!.texto}</small>}
                        </div>
                      );
                    })}
                    <div className="ctl-com-dia ctl-com-total">
                      <span>Total</span>
                      {campos.map((c) => <b data-t={c.t} key={c.id}>{c.euros ? euros(c.id === "comision_cents" ? m.comision : m.ventas) : num(c.id === "pedidos" ? m.pedidos : m.clics)}</b>)}
                      <span />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <button type="button" className="ctl-enlace" onClick={() => setExtra((x) => x + 1)}>Añadir un mes anterior</button>
      <div className="ctl-upd">Es el total de tu cuenta de Amazon Afiliados, de las 4 webs juntas. «—» es un día sin anotar; si no ganaste nada, escribe 0.</div>
    </details>
  );
}
