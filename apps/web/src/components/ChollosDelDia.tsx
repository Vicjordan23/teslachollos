import { CuentaAtrasChollos } from "@/components/CuentaAtrasChollos";
import { Seccion } from "@/components/Seccion";
import { TarjetaCompra } from "@/components/TarjetaCompra";
import { formatoFecha, TEXTO_REVISION } from "@/datos/chollos";
import { FECHA_OFERTAS, OFERTAS_HOY } from "@/lib/ofertas";
import { TELEGRAM } from "@/lib/telegram";

const CUANTOS = 54;

/** Los descuentos más altos de hoy, arriba de la portada. Si hoy no hay ninguno real, no se pinta nada. */
export function ChollosDelDia() {
  if (!OFERTAS_HOY.length) return null;
  return (
    <Seccion
      id="chollos-hoy"
      icono="🔥"
      titulo={`Chollos Tesla del ${formatoFecha(FECHA_OFERTAS).slice(0, 5)}`}
      color="#b3141b"
      enlace={{ href: TELEGRAM, texto: "Recíbelos en Telegram →" }}
    >
      <CuentaAtrasChollos fecha={FECHA_OFERTAS} />
      <ul className="rejilla-compra">
        {OFERTAS_HOY.slice(0, CUANTOS).map(({ oferta, chollo }, i) => (
          <TarjetaCompra key={chollo.id} chollo={chollo} oferta={oferta} prioridad={i < 2} />
        ))}
      </ul>
      <p className="text-xs text-texto-suave">
        Precios y descuentos de Amazon.es del {TEXTO_REVISION} (hora peninsular); pueden cambiar. <a href="#aviso-precios" className="underline">Detalles</a>. Mañana habrá chollos nuevos. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos.
      </p>
    </Seccion>
  );
}
