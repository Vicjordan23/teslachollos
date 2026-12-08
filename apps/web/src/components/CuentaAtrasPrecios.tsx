"use client";
import { useEffect, useState } from "react";
import { Bangers } from "next/font/google";

const letra = Bangers({ subsets: ["latin"], weight: "400" });

/** La web carga los precios nuevos a estas horas de Madrid (lo lanza cron-job.org: «50 6,9,12,15,18,21 * * *»). */
const MINUTOS_MADRID = [6, 9, 12, 15, 18, 21].map((h) => h * 60 + 50);

const madrid = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit" });

/** Milisegundos hasta la próxima actualización (las noches de cambio de hora puede bailar una hora). */
function falta(ahora: Date): number {
  const [h = 0, m = 0, s = 0] = madrid.format(ahora).split(":").map(Number);
  const ya = h * 3600 + m * 60 + s;
  const hoy = MINUTOS_MADRID.map((x) => x * 60).find((x) => x > ya);
  return ((hoy ?? MINUTOS_MADRID[0]! * 60 + 86400) - ya) * 1000;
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

  // De noche faltan muchas horas: en vez de un contador parado en la mañana, se dice cada cuánto se revisa.
  const reciente = resta === null || resta <= 3 * 3600 * 1000;

  if (compacta) {
    return (
      <p className="flex w-fit flex-wrap items-center gap-x-2 rounded-lg border-[3px] border-black bg-[#FFD400] px-3 py-1.5 text-black shadow-[4px_4px_0_#000]">
        <span className="text-sm font-bold">{reciente ? "Próxima revisión de precios en" : "Precios revisados"}</span>
        <span className={`${letra.className} text-2xl tracking-wider tabular-nums`} suppressHydrationWarning>
          {reciente ? reloj : "6 veces al día"}
        </span>
      </p>
    );
  }

  return (
    <section
      aria-label="Revisión de precios"
      className="flex flex-col items-center gap-1 rounded-2xl border-[5px] border-black bg-[#FFD400] px-4 py-4 text-center text-black shadow-[7px_7px_0_#000] sm:flex-row sm:justify-center sm:gap-6 sm:py-5"
    >
      <div className="flex flex-col">
        <span className={`${letra.className} text-2xl tracking-wide sm:text-4xl`}>⏱ {reciente ? "Próxima revisión de precios en" : "Revisamos los precios"}</span>
        <span className="text-sm font-semibold sm:text-base">Comprobamos tienda por tienda durante todo el día: si una oferta te interesa, no la dejes para luego.</span>
      </div>
      <span
        className={`${letra.className} rounded-xl border-[5px] border-black bg-[#E31937] px-4 text-6xl leading-tight tracking-widest text-white tabular-nums [text-shadow:3px_3px_0_#000] sm:text-7xl`}
        suppressHydrationWarning
      >
        {reciente ? reloj : "6 veces al día"}
      </span>
    </section>
  );
}
