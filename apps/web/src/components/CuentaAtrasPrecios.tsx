"use client";
import { useEffect, useState } from "react";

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
export function CuentaAtrasPrecios() {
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
  const urgente = resta !== null && resta <= 3600 * 1000;

  // Una "tira" se repite varias veces para cubrir el ancho; la segunda copia (aria-hidden) hace el bucle sin saltos.
  const tira = (oculta: boolean) => (
    <div className="cuenta-banda-tira" aria-hidden={oculta || undefined}>
      {[0, 1, 2, 3].map((k) => (
        <span key={k} className="cuenta-banda-item">
          <span className="cuenta-fomo-reloj-icono">⏱</span>
          <span>{reciente ? "¡Los precios pueden cambiar en!" : "¡Buscamos bajadas de precio!"}</span>
          <span className="cuenta-fomo-reloj tabular-nums" suppressHydrationWarning>
            {reciente ? reloj : "6 veces al día"}
          </span>
          <span className="cuenta-banda-sep" aria-hidden>
            ◆
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`cuenta-banda ${urgente ? "cuenta-fomo-urgente" : ""}`} role="timer" aria-label={reciente ? `Próxima revisión de precios en ${reloj}` : "Revisamos los precios 6 veces al día"}>
      <div className="cuenta-banda-pista">
        {tira(false)}
        {tira(true)}
      </div>
    </div>
  );
}
