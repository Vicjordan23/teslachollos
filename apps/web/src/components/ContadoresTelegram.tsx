"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CANALES_TIENDA, TELEGRAM } from "@/lib/telegram";

type Cifras = Record<string, number | null>;

// Una sola petición aunque la usen varios componentes.
let peticion: Promise<Cifras> | null = null;
function pedir(): Promise<Cifras> {
  peticion ??= fetch("/api/telegram")
    .then((r) => (r.ok ? r.json() : { suscriptores: {} }))
    .then((j: { suscriptores: Cifras }) => j.suscriptores)
    .catch(() => ({}));
  return peticion;
}

function useSuscriptores(): Cifras {
  const [cifras, setCifras] = useState<Cifras>({});
  useEffect(() => {
    pedir().then(setCifras);
  }, []);
  return cifras;
}

const numero = (n: number) => n.toLocaleString("es-ES");

/** Franja fina con los suscriptores del canal principal y el enlace para unirse. */
export function ContadorPrincipal() {
  const n = useSuscriptores().principal;
  return (
    <a href={TELEGRAM} target="_blank" rel="noopener" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[#0b1620] px-4 py-1.5 text-center text-sm text-white hover:brightness-125">
      <span>
        Ya somos <strong className="tabular-nums text-[#2aabee]">{typeof n === "number" ? numero(n) : "…"}</strong> en Telegram
        <span className="max-sm:hidden"> · un chollo cada 30 minutos</span>
      </span>
      <span className="rounded-full bg-[#2aabee] px-3 py-0.5 text-xs font-bold uppercase">Unirme gratis</span>
    </a>
  );
}

/** Noticiario: un canal por tienda que pasa de derecha a izquierda. La segunda tira es la copia que cierra el bucle. */
export function CintaCanales() {
  const tira = (copia: boolean) => (
    <ul className="cinta-tira" aria-hidden={copia || undefined}>
      {CANALES_TIENDA.map((c) => {
        return (
          <li key={c.id}>
            <a href={c.url} target="_blank" rel="noopener" tabIndex={copia ? -1 : undefined} className="flex items-center gap-2 whitespace-nowrap px-5 py-1.5 text-sm hover:underline">
              <Image src={`/canales/${c.id}.webp`} alt="" width={44} height={44} unoptimized className="size-11 rounded-full bg-white" />
              <span>
                Canal de {c.nombre} en Telegram: <b className="text-[#2aabee]">@{c.url.split("/").pop()}</b>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <section aria-label="Tenemos un canal de Telegram por cada tienda" className="cinta border-b border-borde bg-superficie text-texto">
      <div className="cinta-pista">
        {tira(false)}
        {tira(true)}
      </div>
    </section>
  );
}
