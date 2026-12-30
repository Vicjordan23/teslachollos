import { GUIAS, type Guia } from "@/lib/guias";
import { GUIAS_NAVIDAD } from "@/lib/guias-navidad";
import { GUIAS_TEMPORADA } from "@/lib/guias-temporada";
import { rutaTema, TEMAS } from "@/lib/tu-tesla/indice";
import { resolverTabla } from "@/lib/tu-tesla/tablas";
import type { GrupoTema, Tema } from "@/lib/tu-tesla/tipos";
import { PAGINAS_TIPO, rutaTipo } from "@/lib/version-tipo/indice";

/**
 * Lo que se puede poner en un pin de Pinterest (30/12/2026, igual que en Chollobrico): solo consejos que ya están en la web,
 * sin fotos de Amazon ni precios. Lo lee pines.py (repo tesla-telegram), que dibuja las imágenes y prepara los canales.
 */
export interface Pin {
  id: string;
  tablero: "trucos" | "carga" | "averias" | "comparar" | "accesorios";
  titulo: string;
  /** Línea bajo el título: de qué son los puntos. */
  sub?: string;
  /** [parte destacada, explicación]; la destacada puede ir vacía. */
  puntos: [string, string][];
  texto: string;
  ruta: string;
}

const MAXIMO = 5;
const TABLERO: Record<GrupoTema, Pin["tablero"]> = {
  uso: "trucos", ajustes: "trucos", montaje: "trucos",
  carga: "carga", bateria: "carga",
  avisos: "averias", problemas: "averias",
  comparar: "comparar", rivales: "comparar", medidas: "comparar",
};
/** De las comparativas con otras marcas, lo que más se pregunta. */
const DEL_RIVAL = ["Autonomía real media", "Maletero", "Largo", "Pico de carga rápida", "0 a 100 km/h"];

/** «Ángulo de oscilación: con más ángulo…» → la primera parte va destacada. */
const sueltos = (lista: string[]): [string, string][] =>
  lista.slice(0, MAXIMO).map((t) => {
    const corte = t.lastIndexOf(": ", 45);
    return corte > 0 ? [t.slice(0, corte), t.slice(corte + 2, corte + 3).toUpperCase() + t.slice(corte + 3)] : ["", t];
  });

/** Cada fila, con el nombre de la columna delante si los datos son cortos: «Model Y: 4,79 m. Sealion 7: 4,83 m». */
function deTabla(t: Tema): Pick<Pin, "sub" | "puntos"> | null {
  for (const cruda of t.tablas ?? []) {
    const { cabeceras, filas } = resolverTabla(cruda);
    if (filas.length < 3 || filas.some((f) => f.length < 2)) continue;
    // En las de versiones manda lo que se vende ahora (va al final); en las de otras marcas, lo que más se pregunta.
    const mejores = t.grupo === "rivales" ? DEL_RIVAL.flatMap((d) => filas.filter((f) => f[0] === d)) : cruda.versiones ? filas.slice(-MAXIMO) : filas.slice(0, MAXIMO);
    const columnas = cabeceras.map((c, i) => ({ c, i })).slice(1).filter(({ c }) => c !== "A la venta").slice(0, 3);
    return {
      sub: cruda.titulo,
      puntos: mejores.map((f) => {
        const todas = t.grupo === "comparar" || columnas.every(({ i }) => f[i]!.length <= 24);
        const conNombre = (v: string) => columnas.length > 1 && (todas || v.length <= 12);
        return [f[0]!, columnas.map(({ c, i }) => (conNombre(f[i]!) ? `${c}: ${f[i]}` : f[i]!.replace(/\.$/, ""))).join(". ")];
      }),
    };
  }
  return null;
}

function delTema(t: Tema): Pick<Pin, "sub" | "puntos"> {
  const tabla = deTabla(t);
  if (tabla && (t.grupo === "medidas" || !t.pasos)) return tabla;
  if (t.pasos && t.pasos.lista.length >= 3) return { sub: t.pasos.titulo, puntos: sueltos(t.pasos.lista) };
  // Sin pasos ni tabla: la respuesta y después cada apartado con su título, para que la lista no pierda el sentido.
  const apartados = (t.secciones ?? []).map((s): [string, string] => [s.titulo, s.lista ? s.lista.slice(0, 3).join(" ") : (s.parrafos?.[0] ?? "")]);
  return { puntos: [...sueltos(t.respuesta), ...apartados.filter(([, x]) => x)].slice(0, 4) };
}

/** Las de temporada caducan; las comparativas y análisis son de productos concretos. */
const CADUCAN = new Set([...GUIAS_NAVIDAD, ...GUIAS_TEMPORADA].map((g) => g.slug));
const sirve = (g: Guia) => !CADUCAN.has(g.slug) && !g.comparativa && !/regalo|navidad/.test(g.slug) && g.comoElegir.length >= 3;

export function pines(): Pin[] {
  return [
    ...TEMAS.map((t): Pin => ({
      id: t.slug,
      tablero: TABLERO[t.grupo],
      titulo: t.h1,
      ...delTema(t),
      texto: t.descripcion,
      ruta: rutaTema(t.slug),
    })),
    ...PAGINAS_TIPO.map((p): Pin => ({
      id: `${p.version}-${p.slug}`,
      tablero: "accesorios",
      titulo: p.h1,
      puntos: [...p.respuesta.map((r, i): [string, string] => [i ? "" : "Qué elegir", r]), ...p.noVale.map((x): [string, string] => ["No vale", x])].slice(0, 4),
      texto: p.descripcion,
      ruta: rutaTipo(p),
    })),
    ...GUIAS.filter(sirve).map((g): Pin => ({
      id: g.slug,
      tablero: "accesorios",
      titulo: g.h1,
      sub: g.tituloLista,
      puntos: sueltos(g.comoElegir),
      texto: g.descripcion,
      ruta: `/guias/${g.slug}`,
    })),
  ];
}
