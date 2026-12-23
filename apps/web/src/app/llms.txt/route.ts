import { SECCIONES } from "@/lib/secciones";
import { SITIO } from "@/lib/sitio";
import { rutaTema, TEMAS } from "@/lib/tu-tesla/indice";

export const dynamic = "force-static";

/** Resumen para asistentes de IA (formato llms.txt). Google no lo usa; es opcional y solo describe lo que ya es público. */
export function GET() {
  const cuerpo = `# Chollesla

> Web gratuita en español con accesorios para Tesla Model 3 y Model Y que se venden en Amazon.es. Cada producto muestra su precio en Amazon, revisado cada día, y hay comparativas y guías por tipo.

## Páginas principales
- [Chollos de esta semana](${SITIO}/chollos-tesla-esta-semana): accesorios con más descuento, con precio revisado en los últimos 7 días.
- [Comparativas](${SITIO}/comparativas): accesorios de Amazon comparados por tipo.
${SECCIONES.map((x) => `- [${x.h1}](${SITIO}/para/${x.slug}): ${x.descripcion}`).join("\n")}
- [Kits en un clic](${SITIO}/kits): listas de productos que se compran juntos, con un botón que los añade todos a la cesta de Amazon.
- [¿Qué Tesla tengo?](${SITIO}/que-tesla-tengo): cómo distinguir un Model 3 Highland, un Model Y Juniper, un Standard y la generación anterior.
- [Calculadora de coste de carga](${SITIO}/calculadora-coste-carga-tesla): cuánto cuesta cargar un Tesla en casa al mes frente a la gasolina.
- [Checklist de entrega](${SITIO}/checklist-entrega-tesla): lista imprimible para revisar un Tesla Model 3 o Model Y el día de la entrega.
- [Calendario de mantenimiento](${SITIO}/calendario-mantenimiento-tesla): fechas de ITV, filtros, escobillas, neumáticos y frenos según la matriculación, para añadir al calendario.
- [Accesorios Model Y Juniper](${SITIO}/modelo/model-y-juniper): accesorios compatibles con el Model Y de 2025 en adelante.
- [Accesorios Model 3 Highland](${SITIO}/modelo/model-3-highland): accesorios compatibles con el Model 3 de 2024 en adelante.
- [Categorías](${SITIO}/categoria/alfombrillas): alfombrillas, protectores de pantalla, carga, iluminación, organización y más.

## Dudas de quien tiene un Tesla
${TEMAS.map((t) => `- [${t.h1}](${SITIO}${rutaTema(t.slug)}): ${t.descripcion}`).join("\n")}

## Notas
- Los precios se revisan a diario y pueden cambiar; la tienda es la fuente final.
- No hay valoraciones ni reseñas inventadas. Chollesla no es una web oficial de Tesla.
- Canal de Telegram: https://t.me/teslaaccesorios
`;
  return new Response(cuerpo, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
