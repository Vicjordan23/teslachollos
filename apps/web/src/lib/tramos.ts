/** Reparto de los días ya cerrados en tramos fijos de 7, para guardar cada uno una sola vez. Funciones puras. */
import { sumarDias } from "@/lib/panel";

const DIA = 864e5;
const LARGO = 7;

/** Tramos de `desde` a `hasta` (días incluidos). Los cortes son siempre los mismos, pida quien pida: así la copia vale semanas. */
export function tramos(desde: string, hasta: string): { desde: string; hasta: string }[] {
  const salida: { desde: string; hasta: string }[] = [];
  for (let d = desde; d <= hasta; ) {
    const n = Math.floor(Date.parse(`${d}T00:00:00Z`) / DIA);
    const inicio = sumarDias(d, -(n % LARGO));
    const fin = sumarDias(inicio, LARGO - 1);
    salida.push({ desde: inicio, hasta: fin < hasta ? fin : hasta });
    d = sumarDias(fin, 1);
  }
  return salida;
}
