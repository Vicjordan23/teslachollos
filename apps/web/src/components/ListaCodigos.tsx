import Link from "@/components/Enlace";
import { CODIGOS } from "@/lib/tu-tesla/avisos";
import { rutaTema, TEMAS } from "@/lib/tu-tesla/indice";

const URGENCIA = {
  sigue: "🟢 Puedes seguir",
  cita: "🟠 Pide cita",
  para: "🔴 Para y no fuerces",
};

/** Página propia de un código, si la tiene: se busca «a079» en la dirección o en el nombre del tema. */
function paginaDe(codigo: string): string | null {
  const [sistema, numero] = codigo.split(",")[0]!.toLowerCase().split("_");
  const tema = TEMAS.find((t) => t.grupo === "avisos" && t.slug.startsWith(`aviso-${sistema}-`) && t.titulo.concat(t.h1).toLowerCase().includes(numero!));
  return tema ? rutaTema(tema.slug) : null;
}

/** Todos los códigos del manual, por familias. */
export function ListaCodigos() {
  return (
    <>
      {CODIGOS.map((f) => (
        <section key={f.familia} className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">{f.familia}</h2>
          <p className="text-texto-suave">{f.que}</p>
          <ul className="flex flex-col overflow-hidden rounded-xl border border-borde">
            {f.lista.map(([codigo, significa, urgencia]) => {
              const pagina = paginaDe(codigo);
              return (
                <li key={codigo} className="grid gap-x-4 gap-y-1 border-t border-borde p-3 first:border-t-0 sm:grid-cols-[14rem_1fr_11rem]">
                  <span className="font-semibold">
                    {pagina ? <Link href={pagina} className="text-verde-boton hover:underline">{codigo}</Link> : codigo}
                  </span>
                  <span>{significa}</span>
                  <span className="text-sm">{URGENCIA[urgencia]}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
