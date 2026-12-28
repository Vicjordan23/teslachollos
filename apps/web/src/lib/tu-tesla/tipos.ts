import type { PreguntaFrecuente } from "@chollesla/core";
import type { BloqueGuia } from "@/lib/guias";

export type GrupoTema = "medidas" | "bateria" | "comparar" | "rivales" | "uso" | "carga" | "avisos" | "problemas" | "montaje" | "ajustes";

/** Datos de `datos/tesla-versiones.json` que se pueden enseñar en una columna (formato en `tablas.ts`). */
export type Campo =
  | "venta" | "util" | "quimica" | "real" | "wltp" | "autopista" | "frioAutopista" | "frioMixto" | "consumo" | "consumoAutopista"
  | "consumoAutopistaFrio" | "dc" | "cv" | "kw" | "acel" | "peso" | "remolque" | "techo" | "bomba";

export interface TablaTema {
  titulo: string;
  nota?: string;
  /** Tabla escrita a mano: la primera columna es la cabecera de cada fila. */
  cabeceras?: string[];
  filas?: string[][];
  /** Tabla sacada de tesla-versiones.json. */
  versiones?: { modelo: "model-3" | "model-y"; gen?: string[]; campos: Campo[] };
}

export interface Tema {
  slug: string;
  grupo: GrupoTema;
  icono: string;
  /** Nombre corto para tarjetas y enlaces. */
  nombre: string;
  titulo: string;
  h1: string;
  descripcion: string;
  /** La respuesta, lo primero que se lee. */
  respuesta: string[];
  tablas?: TablaTema[];
  pasos?: { titulo: string; lista: string[] };
  secciones?: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  aviso?: string;
  preguntas: PreguntaFrecuente[];
  fuentes: { texto: string; url: string }[];
  /** Fecha de consulta [visible, ISO] si no es la general de `fuentes.ts`. */
  fecha?: [string, string];
  /** Otros temas (slug). */
  relacionados: string[];
  enlaces?: { ruta: string; texto: string }[];
  bloque?: BloqueGuia;
}
