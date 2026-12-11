import { urlCestaAmazon } from "@/lib/amazon";
import { atributosSalida } from "@/lib/salida";

const BASE = "inline-block whitespace-nowrap rounded-full bg-[#FFA41C] text-center font-bold text-black hover:bg-[#FA8900]";

/** «Añadir a la cesta» junto a un enlace de compra. Solo se pinta si ese enlace es un producto de amazon.es. */
export function BotonCesta({
  compra,
  slug,
  titulo,
  className = "px-3 py-2 text-sm",
  texto = "🛒 A la cesta",
}: {
  compra: string | null | undefined;
  slug: string;
  titulo: string;
  className?: string;
  texto?: string;
}) {
  const asin = /amazon\.es\/dp\/([A-Z0-9]{10})/.exec(compra ?? "")?.[1];
  if (!asin) return null;
  return (
    <a href={urlCestaAmazon([asin])} rel="sponsored nofollow noopener" target="_blank" {...atributosSalida(slug, titulo, "amazon", true)} className={`${BASE} ${className}`}>
      {texto}
    </a>
  );
}
