import type { IdVersion, PreguntaFrecuente } from "@chollesla/core";

/**
 * Páginas de un accesorio para una versión concreta: /modelo/<version>/<slug> (28/12/2026).
 * Cada una lleva texto propio sobre ese coche. No se generan con una plantilla: si no hay nada distinto que contar, no se crea.
 */
export interface PaginaTipo {
  version: IdVersion;
  slug: string;
  icono: string;
  /** Nombre corto para botones y migas. */
  nombre: string;
  titulo: string;
  h1: string;
  descripcion: string;
  /** Lo primero que se lee: qué comprar o qué comprobar. */
  respuesta: string[];
  /** [ASIN, para quién]. Sale de la ficha del vendedor. Si un producto deja de venderse, su tarjeta desaparece sola. */
  elegidos: [string, string][];
  tabla?: { titulo: string; cabeceras: string[]; filas: string[][]; nota?: string };
  /** Lo que no encaja en este coche. */
  noVale: string[];
  consejos?: { titulo: string; lista: string[] };
  /** Tipos del catálogo que entran en «Más opciones». */
  tipos?: string[];
  /** Expresión regular sobre el título. Con `tipos`, se cumplen las dos. */
  buscar?: string;
  /** ASIN mal clasificados que no deben salir. */
  fuera?: string[];
  preguntas: PreguntaFrecuente[];
  enlaces: { ruta: string; texto: string }[];
}
