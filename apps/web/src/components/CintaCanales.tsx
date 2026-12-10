import Image from "next/image";
import { CANALES_TIENDA } from "@/lib/telegram";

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
