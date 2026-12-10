"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useEstado } from "@/lib/interacciones";
import { supabase } from "@/lib/supabase";
import type { resumirTrafico } from "@/lib/trafico";

type Datos = ReturnType<typeof resumirTrafico> & { recortado: boolean };

const PERIODOS = [
  { id: "hoy", nombre: "Hoy" },
  { id: "ayer", nombre: "Ayer" },
  { id: "7", nombre: "7 días" },
  { id: "30", nombre: "30 días" },
  { id: "90", nombre: "90 días" },
];
const CAJA = "rounded-2xl border border-white/10 bg-[#111113] p-4";
const n = (v: number) => v.toLocaleString("es-ES");

function Columnas({ titulo, datos }: { titulo: string; datos: { etiqueta: string; v: number }[] }) {
  const max = Math.max(1, ...datos.map((d) => d.v));
  return (
    <section className={CAJA}>
      <h2 className="mb-3 text-sm font-semibold">{titulo}</h2>
      <div className="flex h-44 items-end gap-1">
        {datos.map((d) => (
          <div key={d.etiqueta} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1 text-center" title={`${d.etiqueta}: ${n(d.v)}`}>
            {datos.length <= 14 && <span className="text-xs">{n(d.v)}</span>}
            <div className="rounded-t bg-gradient-to-t from-[#d31a20] to-[#ff7a45]" style={{ height: `${(d.v / max) * 85}%`, minHeight: d.v ? 3 : 0 }} />
            {datos.length <= 31 && <span className="truncate text-[10px] text-white/50">{d.etiqueta}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Lista({ titulo, filas, vacio }: { titulo: string; filas: { nombre: string; n: number }[]; vacio: string }) {
  const max = Math.max(1, ...filas.map((f) => f.n));
  return (
    <section className={CAJA}>
      <h2 className="mb-3 text-sm font-semibold">{titulo}</h2>
      {filas.length === 0 ? (
        <p className="text-sm text-white/50">{vacio}</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {filas.map((f) => (
            <li key={f.nombre} className="relative flex justify-between gap-3 overflow-hidden rounded px-2 py-1 text-sm">
              <span aria-hidden className="absolute inset-y-0 left-0 bg-[#d31a20]/25" style={{ width: `${(f.n / max) * 100}%` }} />
              <span className="relative truncate" title={f.nombre}>{f.nombre}</span>
              <span className="relative font-semibold tabular-nums">{n(f.n)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Panel de tráfico: de dónde llega la gente, qué mira, qué busca y dónde pincha. */
export function PanelTrafico() {
  const { sesion, listo } = useEstado();
  const [periodo, setPeriodo] = useState("30");
  const [datos, setDatos] = useState<Datos | null>(null);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    const token = (await supabase()?.auth.getSession())?.data.session?.access_token;
    if (!token) return;
    const r = await fetch(`/api/admin/trafico?periodo=${periodo}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setDatos(j as Datos);
    setError(r.ok ? "" : ((j as { error?: string }).error ?? "No se pudo cargar."));
  }, [periodo]);

  useEffect(() => {
    if (sesion) queueMicrotask(cargar);
  }, [sesion, cargar]);

  if (listo && !sesion)
    return (
      <p className="p-6">
        <Link href="/entrar" className="underline">Entra con tu correo</Link> para ver el panel.
      </p>
    );

  const dia = (d: string) => `${d.slice(8)}/${d.slice(5, 7)}`;
  return (
    <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 py-6 text-white">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin" className="text-xs text-white/50 hover:underline">← Panel</Link>
          <h1 className="text-2xl font-semibold">Tráfico y clics</h1>
        </div>
        <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 p-1 text-sm">
          {PERIODOS.map((p) => (
            <button key={p.id} type="button" onClick={() => setPeriodo(p.id)} className={`rounded-lg px-3 py-1 ${periodo === p.id ? "bg-[#d31a20] font-bold" : ""}`}>
              {p.nombre}
            </button>
          ))}
          <button type="button" onClick={cargar} className="rounded-lg px-3 py-1">🔄</button>
        </div>
      </header>
      {error && <p className="text-sm text-[#ff7a7a]">{error}</p>}
      {!datos ? (
        !error && <p className="text-white/50">Cargando…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["Visitas", n(datos.total.entradas)],
              ["Páginas vistas", n(datos.total.paginas)],
              ["Clics a tiendas", `${n(datos.total.clics)} (${n(datos.total.cestas)} a la cesta)`],
              ["Pinchan de cada 100 visitas", datos.total.entradas ? n(Math.round((datos.total.clics / datos.total.entradas) * 100)) : "—"],
            ].map(([t, v]) => (
              <div key={t} className={CAJA}>
                <p className="text-xs text-white/50">{t}</p>
                <p className="text-2xl font-semibold">{v}</p>
              </div>
            ))}
          </div>
          {datos.recortado && <p className="text-xs text-white/50">Periodo muy grande: solo se cuentan las 40.000 filas más recientes.</p>}
          <div className="grid gap-3 lg:grid-cols-2">
            <Columnas titulo="Visitas por día" datos={datos.dias.map((d) => ({ etiqueta: dia(d.dia), v: d.entradas }))} />
            <Columnas titulo="Clics a tiendas por día" datos={datos.dias.map((d) => ({ etiqueta: dia(d.dia), v: d.clics }))} />
            <Lista titulo="De dónde llegan" filas={datos.origenes} vacio="El origen se anota desde hoy." />
            <Columnas titulo="A qué hora entran" datos={datos.horas.map((v, h) => ({ etiqueta: String(h), v }))} />
            <Lista titulo="Productos en los que pinchan" filas={datos.productos} vacio="Sin clics en el periodo." />
            <Lista titulo="A qué tienda van" filas={datos.tiendas} vacio="Sin clics en el periodo." />
            <Lista titulo="Páginas más vistas" filas={datos.paginas} vacio="Sin visitas." />
            <Lista titulo="Por dónde entran" filas={datos.entradas} vacio="Sin visitas." />
            <Lista titulo="Lo que buscan en la web" filas={datos.busquedas} vacio="Nadie ha usado el buscador (se anota desde hoy)." />
          </div>
        </>
      )}
    </main>
  );
}
