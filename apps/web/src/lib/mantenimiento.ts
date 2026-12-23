/**
 * Calendario de mantenimiento de un Tesla Model 3 o Model Y (23/12/2026). Plazos del manual de Tesla («Intervalos de
 * mantenimiento») y de la ITV (Real Decreto 920/2017). Todo se calcula en el navegador: no se guarda ni se envía nada.
 */

export interface DatosCoche {
  /** Fecha de matriculación, AAAA-MM-DD. */
  matricula: string;
  kmAnuales: number;
  hepa: boolean;
  /** Carreteras con sal en invierno. */
  sal: boolean;
}

export interface Tarea {
  id: string;
  nombre: string;
  cada: string;
  /** Qué hacer, en una frase. */
  que: string;
  /** Búsqueda en el catálogo, si hay algo que comprar. */
  buscar?: string;
}

export interface Cita {
  tarea: Tarea;
  fecha: string;
}

/** Años del calendario que se descarga. */
export const ANOS = 5;
const KM_ROTACION = 10000;

const dos = (n: number) => String(n).padStart(2, "0");

/** Suma meses sin saltar de mes: 31 de enero + 1 mes = 28 o 29 de febrero. */
export function sumarMeses(iso: string, meses: number): string {
  const [a, m, d] = iso.split("-").map(Number);
  const total = a * 12 + (m - 1) + meses;
  const ano = Math.floor(total / 12);
  const mes = total % 12;
  const ultimo = new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
  return `${ano}-${dos(mes + 1)}-${dos(Math.min(d, ultimo))}`;
}

/** Meses entre rotaciones de neumáticos según los kilómetros al año (entre 1 y 24). */
export const mesesRotacion = (km: number) => Math.min(24, Math.max(1, Math.round((KM_ROTACION / Math.max(km, 1)) * 12)));

export function tareasDe(d: DatosCoche): (Tarea & { meses: number })[] {
  const lista: (Tarea & { meses: number })[] = [
    {
      id: "neumaticos",
      nombre: "Rotar los neumáticos",
      cada: "cada 10.000 km, o antes si el dibujo se diferencia en 1,5 mm",
      que: "Mide el dibujo de los cuatro. Con llantas de distinto ancho delante y detrás no se pueden cruzar de eje: pregunta en el taller.",
      meses: mesesRotacion(d.kmAnuales),
    },
    { id: "escobillas", nombre: "Cambiar las escobillas", cada: "cada año", que: "Si puedes elegir, antes de las lluvias de otoño. Mira que sean de tu versión.", buscar: "escobillas", meses: 12 },
    d.hepa
      ? { id: "filtro", nombre: "Cambiar los filtros HEPA y de carbón", cada: "cada 3 años", que: "Compra el juego que nombre tu modelo y tu año.", buscar: "filtro", meses: 36 }
      : { id: "filtro", nombre: "Cambiar el filtro del habitáculo", cada: "cada 2 años", que: "Compra el que nombre tu modelo y tu año.", buscar: "filtro", meses: 24 },
    { id: "frenos", nombre: "Revisar el líquido de frenos", cada: "cada 4 años", que: "Se comprueba su estado y se cambia si hace falta. Es trabajo de taller.", meses: 48 },
  ];
  if (d.sal) lista.push({ id: "pinzas", nombre: "Limpiar y lubricar las pinzas de freno", cada: "cada año o 20.000 km si pisas carreteras con sal", que: "Es trabajo de taller. Hazlo al acabar el invierno.", meses: 12 });
  return lista;
}

const ITV: Tarea = { id: "itv", nombre: "Pasar la ITV", cada: "la primera a los 4 años, luego cada 2 y anual a partir de los 10", que: "Pide cita con unas semanas de margen. La fecha que manda es la de tu tarjeta de ITV." };

/** Fechas de ITV de un turismo particular: 4, 6, 8, 10 años y después cada año. */
function mesesItv(hastaMes: number): number[] {
  const salida: number[] = [];
  for (let m = 48; m <= hastaMes; m += m < 120 ? 24 : 12) salida.push(m);
  return salida;
}

/** Todas las citas desde hoy, en orden, para los próximos ANOS años. */
export function citasDe(d: DatosCoche, hoy: string): Cita[] {
  const fin = sumarMeses(hoy, ANOS * 12);
  const [ah, mh] = hoy.split("-").map(Number);
  const [am, mm] = d.matricula.split("-").map(Number);
  const tope = (ah - am) * 12 + (mh - mm) + ANOS * 12 + 1;
  const citas: Cita[] = [];
  const poner = (tarea: Tarea, meses: number) => {
    const fecha = sumarMeses(d.matricula, meses);
    if (fecha >= hoy && fecha <= fin) citas.push({ tarea, fecha });
  };
  for (const { meses, ...tarea } of tareasDe(d)) for (let m = meses; m <= tope; m += meses) poner(tarea, m);
  for (const m of mesesItv(tope)) poner(ITV, m);
  return citas.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.tarea.id.localeCompare(b.tarea.id));
}

/** La próxima vez de cada tarea. */
export function proximas(citas: Cita[]): Cita[] {
  const vistas = new Set<string>();
  return citas.filter((c) => !vistas.has(c.tarea.id) && vistas.add(c.tarea.id));
}

const escapar = (t: string) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** RFC 5545: líneas de 75 octetos como mucho; las siguientes empiezan por un espacio. */
function plegar(linea: string): string {
  const bytes = new TextEncoder();
  const partes: string[] = [];
  let actual = "";
  for (const letra of linea) {
    if (bytes.encode(actual + letra).length > 73) {
      partes.push(actual);
      actual = "";
    }
    actual += letra;
  }
  return [...partes, actual].join("\r\n ");
}

/** Archivo .ics con un evento de día completo por cita y aviso una semana antes. */
export function calendarioIcs(citas: Cita[], sitio: string, ahora: Date): string {
  const sello = ahora.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const eventos = citas.flatMap(({ tarea, fecha }) => {
    const [a, m, d] = fecha.split("-").map(Number);
    const siguiente = new Date(Date.UTC(a, m - 1, d + 1)).toISOString().slice(0, 10);
    return [
      "BEGIN:VEVENT",
      `UID:${tarea.id}-${fecha}@chollesla.es`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${fecha.replaceAll("-", "")}`,
      `DTEND;VALUE=DATE:${siguiente.replaceAll("-", "")}`,
      `SUMMARY:${escapar(`Tesla: ${tarea.nombre.charAt(0).toLowerCase()}${tarea.nombre.slice(1)}`)}`,
      `DESCRIPTION:${escapar(`${tarea.que} Plazo: ${tarea.cada}. Comprueba antes la pantalla del coche: Controles > Servicio > Mantenimiento. ${sitio}/calendario-mantenimiento-tesla`)}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapar(tarea.nombre)}`,
      "TRIGGER:-P7D",
      "END:VALARM",
      "END:VEVENT",
    ];
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Chollesla//Mantenimiento//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Mantenimiento de mi Tesla", ...eventos, "END:VCALENDAR", ""].map(plegar).join("\r\n");
}
