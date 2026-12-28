import Link from "@/components/Enlace";
import { HUBS_VERSION } from "@/lib/contenido";
import { rutaTipo, type PaginaTipo } from "@/lib/version-tipo/indice";

/** Botones a las páginas de accesorio por versión. Con `porCoche` el texto es el coche; si no, el accesorio. */
export function EnlacesTipo({ titulo, paginas, porCoche = false }: { titulo: string; paginas: PaginaTipo[]; porCoche?: boolean }) {
  if (paginas.length === 0) return null;
  return (
    <nav aria-label={titulo} className="flex flex-col gap-3">
      <h2 className="text-2xl font-semibold">{titulo}</h2>
      <ul className="flex flex-wrap gap-2">
        {paginas.map((p) => (
          <li key={rutaTipo(p)}>
            <Link href={rutaTipo(p)} className="block rounded-full border border-borde bg-superficie px-4 py-2 text-sm font-medium hover:border-verde-boton">
              {p.icono} {porCoche ? `${p.nombre} para ${HUBS_VERSION[p.version]!.nombre}` : p.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
