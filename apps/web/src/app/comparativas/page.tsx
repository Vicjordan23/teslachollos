import { Comparativas } from "@/components/RejillaComparativas";
import { metaPagina } from "@/lib/seo";

export const metadata = metaPagina({
  titulo: "Comparativas de accesorios para Tesla",
  descripcion: "Comparativas de accesorios para Tesla Model 3 y Model Y: varias opciones de Amazon.es con precio actualizado, pros y contras.",
  ruta: "/comparativas", ingles: "/en",
});

export default function PaginaComparativas() {
  return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-5 px-4 py-6">
      <h1 className="text-3xl font-semibold">Comparativas de accesorios para Tesla</h1>
      <Comparativas />
    </main>
  );
}
