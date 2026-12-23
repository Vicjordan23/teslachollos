import versiones from "@/datos/tesla-versiones.json";
import type { Campo, TablaTema } from "./tipos";

export const VERSIONES_TESLA = versiones.versiones;
type Version = (typeof VERSIONES_TESLA)[number];

const GENERACION: Record<string, string> = { anterior: "Generación anterior", highland: "Highland", juniper: "Juniper", standard: "Standard" };

const decimal = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 1 });
const conUnidad = (unidad: string) => (v: unknown) => (typeof v === "number" ? `${v.toLocaleString("es-ES", { useGrouping: "always" })} ${unidad}` : "No consta");
const consumo = (v: unknown) => (typeof v === "number" ? decimal(v / 10) : "No consta");

const COLUMNAS: Record<Campo, { titulo: string; formato: (v: unknown) => string }> = {
  venta: { titulo: "A la venta", formato: String },
  util: { titulo: "Batería útil", formato: conUnidad("kWh") },
  quimica: { titulo: "Tipo", formato: String },
  real: { titulo: "Real de media", formato: conUnidad("km") },
  wltp: { titulo: "Oficial (WLTP)", formato: conUnidad("km") },
  autopista: { titulo: "Autopista, buen tiempo", formato: conUnidad("km") },
  frioAutopista: { titulo: "Autopista, con frío", formato: conUnidad("km") },
  frioMixto: { titulo: "Mixto, con frío", formato: conUnidad("km") },
  consumo: { titulo: "De media", formato: consumo },
  consumoAutopista: { titulo: "Autopista, buen tiempo", formato: consumo },
  consumoAutopistaFrio: { titulo: "Autopista, con frío", formato: consumo },
  dc: { titulo: "Pico en Supercargador", formato: conUnidad("kW") },
  cv: { titulo: "Potencia", formato: conUnidad("CV") },
  kw: { titulo: "En kW", formato: conUnidad("kW") },
  acel: { titulo: "0 a 100 km/h", formato: (v) => (typeof v === "number" ? `${v.toLocaleString("es-ES", { minimumFractionDigits: 1 })} s` : "No consta") },
  peso: { titulo: "Peso", formato: conUnidad("kg") },
  remolque: { titulo: "Remolque con freno", formato: (v) => (v === 0 ? "No admite" : conUnidad("kg")(v)) },
  techo: { titulo: "Carga en el techo", formato: conUnidad("kg") },
  bomba: { titulo: "Bomba de calor", formato: (v) => (v ? "Sí" : "No") },
};

const nombre = (v: Version) => (v.gen === "standard" ? v.nombre : `${v.nombre} (${GENERACION[v.gen]!.toLowerCase().replace("highland", "Highland").replace("juniper", "Juniper")})`);

/** Cabeceras y filas listas para pintar, venga la tabla escrita a mano o de los datos. */
export function resolverTabla(t: TablaTema): { cabeceras: string[]; filas: string[][] } {
  if (!t.versiones) return { cabeceras: t.cabeceras ?? [], filas: t.filas ?? [] };
  const { modelo, gen, campos } = t.versiones;
  const lista = VERSIONES_TESLA.filter((v) => v.modelo === modelo && (!gen || gen.includes(v.gen)));
  return {
    cabeceras: ["Versión", ...campos.map((c) => COLUMNAS[c].titulo)],
    filas: lista.map((v) => [nombre(v), ...campos.map((c) => COLUMNAS[c].formato(v[c]))]),
  };
}
