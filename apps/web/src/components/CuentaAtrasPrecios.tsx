"use client";
import { useEffect, useState } from "react";
import { Bangers } from "next/font/google";

const letra = Bangers({ subsets: ["latin"], weight: "400" });

/**
 * La web carga los precios nuevos una vez al día, a las 9:50 de Madrid (lo lanza cron-job.org).
 * El «schedule» cada 3 horas de GitHub no llegó a ejecutarse, así que no se anuncia.
 */
const MINUTO_MADRID = 9 * 60 + 50;

const madrid = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit" });

/** Milisegundos hasta las próximas 9:50 de Madrid (las noches de cambio de hora puede bailar una hora). */
function falta(ahora: Date): number {
  const [h = 0, m = 0, s = 0] = madrid.format(ahora).split(":").map(Number);
  const segundos = MINUTO_MADRID * 60 - (h * 3600 + m * 60 + s);
  return (segundos > 0 ? segundos : segundos + 86400) * 1000;
}

const dos = (n: number) => String(n).padStart(2, "0");

/**
 * Cuenta atrás real hasta la próxima revisión de precios (08/12/2026, idea de Vic).
 * No promete que el precio vaya a subir: solo dice cuándo se vuelve a comprobar.
 */
export function CuentaAtrasPrecios({ compacta = false }: { compacta?: boolean }) {
  const [resta, setResta] = useState<number | null>(null);
  useEffect(() => {
    const tic = () => setResta(falta(new Date()));
    tic();
    const id = setInterval(tic, 1000);
    return () => clearInterval(id);
  }, []);

  const s = resta === null ? null : Math.floor(resta / 1000);
  const reloj = s === null ? "--:--:--" : `${dos(Math.floor(s / 3600))}:${dos(Math.floor((s % 3600) / 60))}:${dos(s % 60)}`;

  if (compacta) {
    return (
      <p className="flex w-fit flex-wrap items-center gap-x-2 rounded-lg border-[3px] border-black bg-[#FFD400] px-3 py-1.5 text-black shadow-[4px_4px_0_#000]">
        <span className="text-sm font-bold">Próxima revisión de precios en</span>
        <span className={`${letra.className} text-2xl tracking-wider tabular-nums`} suppressHydrationWarning>
          {reloj}
        </span>
      </p>
    );
  }

  return (
    <section
      aria-label="Próxima revisión de precios"
      className="flex flex-col items-center gap-1 rounded-2xl border-[5px] border-black bg-[#FFD400] px-4 py-4 text-center text-black shadow-[7px_7px_0_#000] sm:flex-row sm:justify-center sm:gap-6 sm:py-5"
    >
      <div className="flex flex-col">
        <span className={`${letra.className} text-2xl tracking-wide sm:text-4xl`}>⏱ Los precios se revisan otra vez en</span>
        <span className="text-sm font-semibold sm:text-base">Cada mañana, sobre las 9:50, actualizamos los precios: si una oferta te interesa, no la dejes para luego.</span>
      </div>
      <span
        className={`${letra.className} rounded-xl border-[5px] border-black bg-[#E31937] px-4 text-6xl leading-tight tracking-widest text-white tabular-nums [text-shadow:3px_3px_0_#000] sm:text-7xl`}
        suppressHydrationWarning
      >
        {reloj}
      </span>
    </section>
  );
}
