/** Tabla con la primera columna fija como cabecera de fila. En el móvil se desliza sin mover la página. */
export function TablaDatos({ titulo, nota, cabeceras, filas }: { titulo: string; nota?: string; cabeceras: string[]; filas: string[][] }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-2xl font-semibold">{titulo}</h2>
      <div className="overflow-x-auto rounded-xl border border-borde" tabIndex={0} role="region" aria-label={titulo}>
        <table className="w-full text-left text-sm" style={{ minWidth: cabeceras.length > 3 ? `${cabeceras.length * 125}px` : undefined }}>
          <thead className="bg-superficie">
            <tr>
              {cabeceras.map((c, i) => (
                <th key={`${c}-${i}`} scope="col" className="p-3">{c || <span className="sr-only">Dato</span>}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.join("|")} className="border-t border-borde align-top">
                {f.map((celda, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="p-3 font-semibold">{celda}</th>
                  ) : (
                    <td key={i} className="p-3">{celda}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {nota && <p className="ancho-texto text-sm text-texto-suave">{nota}</p>}
    </section>
  );
}
