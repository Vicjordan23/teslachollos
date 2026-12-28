import { TEMAS_AJUSTES } from "./ajustes";
import { TEMAS_AVISOS } from "./avisos";
import { TEMAS_BATERIA } from "./bateria";
import { TEMAS_CARGA } from "./carga";
import { TEMAS_COMPARAR } from "./comparar";
import { TEMAS_MEDIDAS } from "./medidas";
import { TEMAS_MONTAJE } from "./montaje";
import { TEMAS_RIVALES } from "./rivales";
import { TEMAS_PROBLEMAS } from "./problemas";
import type { GrupoTema, Tema } from "./tipos";
import { TEMAS_USO } from "./uso";

/** Páginas de /tu-tesla: respuestas para quien ya tiene (o va a tener) un Tesla. */
export const TEMAS: Tema[] = [...TEMAS_MEDIDAS, ...TEMAS_BATERIA, ...TEMAS_COMPARAR, ...TEMAS_RIVALES, ...TEMAS_USO, ...TEMAS_AJUSTES, ...TEMAS_MONTAJE, ...TEMAS_CARGA, ...TEMAS_AVISOS, ...TEMAS_PROBLEMAS];
export const TEMA_POR_SLUG = new Map(TEMAS.map((t) => [t.slug, t]));
export const rutaTema = (slug: string) => `/tu-tesla/${slug}`;

export const GRUPOS_TEMA: { id: GrupoTema; icono: string; titulo: string; color: string }[] = [
  { id: "medidas", icono: "📐", titulo: "Maletero, medidas y ruedas", color: "#1f4e79" },
  { id: "bateria", icono: "🔋", titulo: "Batería y autonomía", color: "#0f6b63" },
  { id: "comparar", icono: "⚖️", titulo: "Qué versión elegir", color: "#5b3a8c" },
  { id: "rivales", icono: "🆚", titulo: "Tesla frente a otras marcas", color: "#24506b" },
  { id: "uso", icono: "🛠️", titulo: "Cómo se hace", color: "#8a4b08" },
  { id: "ajustes", icono: "📱", titulo: "Pantalla, móvil y ajustes", color: "#1d5c8f" },
  { id: "montaje", icono: "🔧", titulo: "Montar y cambiar cosas tú mismo", color: "#4a5a1f" },
  { id: "carga", icono: "⚡", titulo: "Problemas al cargar", color: "#30343b" },
  { id: "avisos", icono: "🚨", titulo: "Códigos de error", color: "#8f1d1d" },
  { id: "problemas", icono: "🔎", titulo: "Problemas conocidos", color: "#6b3f1d" },
];

/** Temas que enlazan a una página: sirve para devolver el enlace desde ella. */
export const temasQueEnlazan = (ruta: string): Tema[] => TEMAS.filter((t) => t.enlaces?.some((e) => e.ruta === ruta)).slice(0, 6);

/** Los que se enlazan desde las páginas de cada modelo. */
export function temasDeModelo(modelo: "model-3" | "model-y"): Tema[] {
  const otro = modelo === "model-3" ? "model-y" : "model-3";
  const propios = TEMAS.filter((t) => t.slug.includes(modelo) && (!t.slug.includes(otro) || t.grupo !== "medidas"));
  const renovado = TEMA_POR_SLUG.get(modelo === "model-3" ? "model-3-highland-diferencias" : "model-y-juniper-diferencias");
  const generales = ["reiniciar-tesla", "codigos-de-error-tesla", "tesla-no-carga"].map((s) => TEMA_POR_SLUG.get(s));
  return [...new Set([...propios, renovado, ...generales])].filter((t) => t !== undefined);
}
