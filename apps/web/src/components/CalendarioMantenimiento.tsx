"use client";

import Link from "@/components/Enlace";
import { useMemo, useState } from "react";
import { BotonImprimir } from "@/components/BotonImprimir";
import { ANOS, calendarioIcs, citasDe, proximas, type DatosCoche } from "@/lib/mantenimiento";
import { urlFiltro } from "@/lib/explorar";
import { TELEGRAM } from "@/lib/telegram";

const campo = "w-full rounded-lg border border-borde bg-fondo px-3 py-2 text-texto";
const fechaLarga = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const hoyLocal = () => new Date().toLocaleDateString("sv-SE");

/** Fechas de mantenimiento a partir de la matriculación, con descarga para el calendario del móvil. Nada sale del navegador. */
export function CalendarioMantenimiento({ sitio }: { sitio: string }) {
  const [coche, setCoche] = useState<DatosCoche>({ matricula: "", kmAnuales: 15000, hepa: false, sal: false });
  const [bajado, setBajado] = useState(false);
  const cambiar = (c: Partial<DatosCoche>) => (setCoche({ ...coche, ...c }), setBajado(false));

  const valida = /^20[12]\d-\d\d-\d\d$/.test(coche.matricula);
  const citas = useMemo(() => (valida ? citasDe(coche, hoyLocal()) : []), [coche, valida]);

  const bajar = () => {
    const url = URL.createObjectURL(new Blob([calendarioIcs(citas, sitio, new Date())], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "mantenimiento-tesla.ics";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    setBajado(true);
  };

  return (
    <section aria-label="Tu calendario" className="flex ancho-texto flex-col gap-4 rounded-xl border border-borde bg-superficie p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium">
          ¿Cuándo se matriculó tu Tesla?
          <input type="date" min="2019-01-01" max="2029-12-31" value={coche.matricula} onChange={(e) => cambiar({ matricula: e.target.value })} className={campo} />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          ¿Cuántos kilómetros haces al año?
          <select value={coche.kmAnuales} onChange={(e) => cambiar({ kmAnuales: Number(e.target.value) })} className={campo}>
            {[5000, 10000, 15000, 20000, 25000, 30000, 40000].map((k) => (
              <option key={k} value={k}>
                {k.toLocaleString("es-ES", { useGrouping: "always" })} km
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-col gap-2 text-sm">
        <label className="flex items-start gap-2">
          <input type="checkbox" checked={coche.hepa} onChange={(e) => cambiar({ hepa: e.target.checked })} className="mt-1" />
          <span>Lleva filtro HEPA. Si no lo sabes, déjalo sin marcar: te avisará antes.</span>
        </label>
        <label className="flex items-start gap-2">
          <input type="checkbox" checked={coche.sal} onChange={(e) => cambiar({ sal: e.target.checked })} className="mt-1" />
          <span>En invierno conduzco por carreteras con sal.</span>
        </label>
      </div>

      <div aria-live="polite" className="flex flex-col gap-3">
        {!valida ? (
          <p className="text-texto-suave">Pon la fecha y verás qué toca y cuándo.</p>
        ) : (
          <>
            <h2 className="text-xl font-semibold">Lo próximo que toca</h2>
            <ul className="flex flex-col divide-y divide-borde">
              {proximas(citas).map(({ tarea, fecha }) => (
                <li key={tarea.id} className="flex flex-col gap-0.5 py-3">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <strong>{tarea.nombre}</strong>
                    <span className="font-semibold tabular-nums">{fechaLarga(fecha)}</span>
                  </span>
                  <span className="text-sm text-texto-suave">
                    Plazo: {tarea.cada}. {tarea.que}
                  </span>
                  {tarea.buscar && (
                    <Link href={urlFiltro({ q: tarea.buscar })} className="w-fit text-sm font-medium text-verde-boton hover:underline print:hidden">
                      Ver {tarea.buscar === "filtro" ? "filtros" : "escobillas"} con el precio de hoy →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 print:hidden">
              <button type="button" onClick={bajar} className="w-fit rounded-lg bg-verde-boton px-4 py-2 text-sm font-medium text-white hover:opacity-90">
                📅 Añadir a mi calendario ({ANOS} años)
              </button>
              <BotonImprimir texto="Imprimir" />
            </div>
            {bajado && (
              <p className="rounded-lg border border-borde p-3 text-sm print:hidden">
                Abre el archivo descargado y acepta los eventos: te avisará una semana antes de cada uno. ¿Quieres también los chollos en accesorios para tu Tesla?{" "}
                <a href={TELEGRAM} target="_blank" rel="noopener" className="font-semibold text-verde-boton hover:underline">
                  Únete gratis al canal de Telegram
                </a>
                .
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
