import Link from "next/link";
import { Seccion } from "@/components/Seccion";

const HERRAMIENTAS = [
  { ruta: "/kits", icono: "🧺", titulo: "Kits en un clic", texto: "Recién estrenado, carga o barro, todo a la cesta de una vez." },
  { ruta: "/que-tesla-tengo", icono: "🔎", titulo: "¿Qué Tesla tengo?", texto: "Highland, Juniper, Standard o anterior, en tres toques." },
  { ruta: "/calendario-mantenimiento-tesla", icono: "🗓️", titulo: "Calendario de mantenimiento", texto: "Qué toca y cuándo, directo a tu móvil." },
  { ruta: "/calculadora-coste-carga-tesla", icono: "🔌", titulo: "Coste de carga", texto: "Cuánto gastas al mes frente a la gasolina." },
];

/** Las herramientas gratis de la web, a la vista en la portada. */
export function HerramientasPortada() {
  return (
    <Seccion id="herramientas" icono="🧮" titulo="Herramientas gratis" color="#4a4f57">
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {HERRAMIENTAS.map((h) => (
          <li key={h.ruta}>
            <Link href={h.ruta} className="tarjeta-viva flex h-full items-start gap-3 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4 hover:border-verde-boton">
              <span aria-hidden className="text-3xl">{h.icono}</span>
              <span className="flex flex-col gap-1">
                <span className="text-lg font-semibold">{h.titulo}</span>
                <span className="text-sm text-texto-suave">{h.texto}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
