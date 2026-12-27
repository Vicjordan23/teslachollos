import Link from "@/components/Enlace";
import { Seccion } from "@/components/Seccion";
import { TarjetasTema } from "@/components/TarjetasTema";
import { TEMA_POR_SLUG } from "@/lib/tu-tesla/indice";

const HERRAMIENTAS = [
  { ruta: "/que-tesla-tengo", icono: "🔎", titulo: "¿Qué Tesla tengo?", texto: "Highland, Juniper, Standard o anterior, en tres toques." },
  { ruta: "/calendario-mantenimiento-tesla", icono: "🗓️", titulo: "Calendario de mantenimiento", texto: "Qué toca y cuándo, directo a tu móvil." },
  { ruta: "/calculadora-coste-carga-tesla", icono: "🔌", titulo: "Coste de carga", texto: "Cuánto gastas al mes frente a la gasolina." },
];

const DUDAS = ["autonomia-real-tesla-model-y", "maletero-tesla-model-y", "codigos-de-error-tesla", "reiniciar-tesla", "tesla-no-carga", "tesla-model-3-o-model-y"].flatMap((s) => TEMA_POR_SLUG.get(s) ?? []);

/** Las dudas más buscadas de quien tiene un Tesla, con enlace a todas. */
export function DudasPortada() {
  return (
    <Seccion id="dudas" icono="❓" titulo="Dudas de tu Tesla" color="#1f4e79" enlace={{ href: "/tu-tesla", texto: "Ver todas" }}>
      <TarjetasTema temas={DUDAS} />
    </Seccion>
  );
}

/** Las herramientas gratis de la web, a la vista en la portada. */
export function HerramientasPortada() {
  return (
    <Seccion id="herramientas" icono="🧮" titulo="Herramientas gratis" color="#4a4f57">
      <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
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
