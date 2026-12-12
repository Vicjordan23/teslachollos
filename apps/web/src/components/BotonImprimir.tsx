"use client";

/** Imprime la página (o la guarda como PDF desde el diálogo del navegador). */
export function BotonImprimir({ texto = "Imprimir o guardar en PDF" }: { texto?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="w-fit rounded-lg bg-verde-boton px-4 py-2 text-sm font-medium text-white hover:opacity-90 print:hidden">
      🖨️ {texto}
    </button>
  );
}
