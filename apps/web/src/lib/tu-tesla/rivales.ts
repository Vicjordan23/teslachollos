import versiones from "../../datos/tesla-versiones.json" with { type: "json" };
import { F } from "./fuentes";
import type { Tema } from "./tipos";

/**
 * Tesla frente a los coches con los que la gente lo compara en Google (24/12/2026). Los datos son de EV Database, versión
 * a versión; `null` = la fuente no lo da y se pinta «No consta». Los precios cambian cada mes: no se dan.
 * Al cambiar un dato hay que releer la respuesta y las listas de ese coche, que están escritas a mano.
 */
interface Coche {
  nombre: string;
  largo: number;
  alto: number;
  maletero: number;
  maleteroMax: number;
  frunk: number | null;
  util: number;
  wltp: number;
  real: number;
  frioAutopista: number;
  dc: number;
  acel: number;
  remolque: number;
  v2l: boolean;
}

const tesla = (ref: number, nombre: string): Coche => {
  const v = versiones.versiones.find((x) => x.ref === ref)!;
  return { ...v, nombre, frunk: v.frunk, v2l: false };
};
const MODEL_Y = tesla(3595, "Model Y Premium RWD");
const MODEL_3 = tesla(3404, "Model 3 Premium RWD");
const MODEL_3_STANDARD = tesla(3740, "Model 3 Standard");

const n = (x: number) => x.toLocaleString("es-ES", { useGrouping: "always" });
const unidad = (x: number | null, u: string) => (x === null ? "No consta" : `${n(x)} ${u}`);
const metros = (mm: number) => `${(mm / 1000).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m`;

const FILAS: [string, (c: Coche) => string][] = [
  ["Largo", (c) => metros(c.largo)],
  ["Alto", (c) => metros(c.alto)],
  ["Maletero", (c) => unidad(c.maletero, "L")],
  ["Con asientos abatidos", (c) => unidad(c.maleteroMax, "L")],
  ["Maletero delantero", (c) => (c.frunk === 0 ? "No tiene" : unidad(c.frunk, "L"))],
  ["Batería útil", (c) => `${c.util.toLocaleString("es-ES")} kWh`],
  ["Autonomía oficial", (c) => unidad(c.wltp, "km")],
  ["Autonomía real media", (c) => unidad(c.real, "km")],
  ["Autopista con mucho frío", (c) => unidad(c.frioAutopista, "km")],
  ["Pico de carga rápida", (c) => unidad(c.dc, "kW")],
  ["0 a 100 km/h", (c) => `${c.acel.toLocaleString("es-ES", { minimumFractionDigits: 1 })} s`],
  ["Remolque con freno", (c) => (c.remolque === 0 ? "No admite" : unidad(c.remolque, "kg"))],
  ["Da corriente a otros aparatos (V2L)", (c) => (c.v2l ? "Sí" : "No")],
];

interface Rival extends Coche {
  slug: string;
  frente: Coche;
  /** Nombre corto para títulos. */
  corto: string;
  ficha: string;
  descripcion: string;
  respuesta: string[];
  mejorTesla: string[];
  mejorRival: string[];
  relacionado: string;
}

export const RIVALES: Rival[] = [
  {
    slug: "tesla-model-y-vs-byd-sealion-7", frente: MODEL_Y, corto: "BYD Sealion 7", nombre: "Sealion 7 Comfort", ficha: "3070/BYD-SEALION-7-825-kWh-RWD-Comfort",
    largo: 4830, alto: 1620, maletero: 520, maleteroMax: 1789, frunk: 58, util: 82.5, wltp: 482, real: 420, frioAutopista: 300, dc: 150, acel: 6.7, remolque: 750, v2l: true,
    descripcion: "Maletero, autonomía real, carga y remolque del Tesla Model Y y del BYD Sealion 7, cara a cara, y para quién es mejor cada uno.",
    respuesta: ["El Model Y carga más y llega más lejos: 334 litros más de maletero y unos 45 km reales más, aunque su batería es más pequeña.", "El Sealion 7 tiene a su favor que puede dar corriente a otros aparatos (V2L) y que lleva ISOFIX en tres asientos."],
    mejorTesla: ["Llevas mucho equipaje, perro o carrito.", "Viajas a menudo: gasta menos y carga con más pico.", "Vas a remolcar: admite 1.600 kg frente a 750."],
    mejorRival: ["Quieres enchufar una nevera o una cafetera al coche.", "Necesitas ISOFIX en tres asientos: el Model Y lo tiene en dos.", "Prefieres una batería LFP. La del Model Y Premium es NMC."],
    relacionado: "maletero-tesla-model-y",
  },
  {
    slug: "tesla-model-y-vs-xpeng-g6", frente: MODEL_Y, corto: "Xpeng G6", nombre: "G6 Long Range", ficha: "3275/Xpeng-G6-RWD-Long-Range",
    largo: 4758, alto: 1650, maletero: 571, maleteroMax: 1374, frunk: null, util: 80, wltp: 525, real: 450, frioAutopista: 325, dc: 451, acel: 6.7, remolque: 1500, v2l: true,
    descripcion: "Tesla Model Y y Xpeng G6 cara a cara: maletero, autonomía real, potencia de carga rápida y remolque, y cuál te conviene.",
    respuesta: ["En autonomía casi empatan: unos 465 km reales el Model Y y 450 el G6.", "El G6 gana en carga rápida, con 451 kW de pico frente a 250. El Model Y gana en maletero, con 283 litros más."],
    mejorTesla: ["El maletero manda: 854 litros frente a 571.", "Quieres un maletero delantero de tamaño conocido: 117 litros.", "Usas sobre todo Supercargadores, que ya van con el navegador del coche."],
    mejorRival: ["Tienes cerca cargadores de mucha potencia: es donde se nota su pico.", "Quieres sacar corriente del coche (V2L).", "Prefieres una batería LFP."],
    relacionado: "autonomia-real-tesla-model-y",
  },
  {
    slug: "tesla-model-y-vs-byd-atto-3-evo", frente: MODEL_Y, corto: "BYD Atto 3 Evo", nombre: "Atto 3 Evo", ficha: "3474/BYD-ATTO-3-Evo-RWD-Design",
    largo: 4455, alto: 1615, maletero: 490, maleteroMax: 1360, frunk: 101, util: 74.8, wltp: 510, real: 405, frioAutopista: 285, dc: 220, acel: 5.5, remolque: 1500, v2l: true,
    descripcion: "Tesla Model Y y BYD Atto 3 Evo comparados: tamaño, maletero, autonomía real, carga rápida y para quién es mejor cada uno.",
    respuesta: ["El Atto 3 Evo es casi 34 cm más corto, corre lo mismo y remolca casi igual. En ciudad es más fácil de aparcar.", "El Model Y da unos 60 km reales más con una batería parecida y tiene 364 litros más de maletero."],
    mejorTesla: ["Es el coche de viaje de la familia.", "Haces mucha autopista en invierno: unos 50 km más por carga.", "Necesitas maletero de verdad."],
    mejorRival: ["Aparcas en la calle o en una plaza corta.", "Quieres V2L.", "Te basta con 490 litros detrás y 101 delante."],
    relacionado: "medidas-tesla-model-y",
  },
  {
    slug: "tesla-model-y-vs-toyota-c-hr", frente: MODEL_Y, corto: "Toyota C-HR+", nombre: "C-HR+ 77 kWh", ficha: "3394/Toyota-C-HRplus-77-kWh",
    largo: 4520, alto: 1595, maletero: 416, maleteroMax: 1207, frunk: 0, util: 72, wltp: 609, real: 430, frioAutopista: 305, dc: 150, acel: 7.3, remolque: 750, v2l: true,
    descripcion: "Tesla Model Y y Toyota C-HR+ eléctrico cara a cara: autonomía oficial y real, maletero, tamaño, carga y garantía de la batería.",
    respuesta: ["La autonomía oficial es casi igual (603 y 609 km), pero la real estimada da unos 35 km más al Model Y.", "El Model Y dobla en maletero al C-HR+. El Toyota es 27 cm más corto y su batería tiene más garantía: hasta 10 años."],
    mejorTesla: ["Necesitas espacio: 854 litros frente a 416, y otros 117 delante.", "Viajas mucho y quieres cargar con más pico.", "Vas a remolcar más de 750 kg."],
    mejorRival: ["Quieres un coche más pequeño.", "La garantía larga te da tranquilidad. Lee las condiciones: suele pedir revisiones en la marca.", "Quieres V2L."],
    relacionado: "autonomia-real-tesla-model-y",
  },
  {
    slug: "tesla-model-y-vs-skoda-elroq", frente: MODEL_Y, corto: "Skoda Elroq", nombre: "Elroq 85", ficha: "3566/Skoda-Elroq-85",
    largo: 4488, alto: 1625, maletero: 470, maleteroMax: 1580, frunk: 21, util: 77, wltp: 577, real: 450, frioAutopista: 320, dc: 165, acel: 6.6, remolque: 1800, v2l: true,
    descripcion: "Tesla Model Y y Skoda Elroq 85 comparados: autonomía real, maletero, tamaño, remolque y plazas con ISOFIX, y cuál elegir.",
    respuesta: ["Llegan casi igual de lejos: 465 km reales el Model Y y 450 el Elroq 85.", "El Elroq es 30 cm más corto y remolca más. El Model Y tiene 384 litros más de maletero."],
    mejorTesla: ["Cargas mucho equipaje.", "Quieres más pico de carga rápida: 250 kW frente a 165.", "Quieres un maletero delantero que sirva para algo más que el cable."],
    mejorRival: ["Vas a remolcar: 1.800 kg frente a 1.600.", "Necesitas ISOFIX en tres asientos: el Model Y lo tiene en dos.", "Aparcas en sitios justos."],
    relacionado: "bola-de-remolque-tesla",
  },
  {
    slug: "tesla-model-y-vs-kia-ev3", frente: MODEL_Y, corto: "Kia EV3", nombre: "EV3 Long Range", ficha: "3638/Kia-EV3-Long-Range",
    largo: 4300, alto: 1560, maletero: 460, maleteroMax: 1251, frunk: 25, util: 78, wltp: 605, real: 455, frioAutopista: 325, dc: 135, acel: 7.7, remolque: 1000, v2l: true,
    descripcion: "Tesla Model Y y Kia EV3 Long Range cara a cara: misma autonomía y mucho tamaño de diferencia. Maletero, carga y para quién es cada uno.",
    respuesta: ["Hacen casi los mismos kilómetros: 465 reales el Model Y y 455 el EV3 Long Range.", "La diferencia es el tamaño. El EV3 es 49 cm más corto; el Model Y tiene 394 litros más de maletero y carga más rápido."],
    mejorTesla: ["Sois familia y viajáis con el maletero lleno.", "Haces viajes largos: 250 kW de pico frente a 135.", "Quieres más fuerza: 5,6 segundos frente a 7,7."],
    mejorRival: ["Es para el día a día y aparcas en ciudad.", "Quieres mucha autonomía en un coche pequeño.", "Quieres V2L."],
    relacionado: "medidas-tesla-model-y",
  },
  {
    slug: "tesla-model-3-vs-byd-seal", frente: MODEL_3, corto: "BYD Seal", nombre: "Seal Design", ficha: "3515/BYD-SEAL-825-kWh-RWD-Design",
    largo: 4800, alto: 1460, maletero: 485, maleteroMax: 1440, frunk: 72, util: 82.5, wltp: 570, real: 480, frioAutopista: 350, dc: 150, acel: 5.9, remolque: 1000, v2l: true,
    descripcion: "Tesla Model 3 y BYD Seal cara a cara: autonomía real, maletero, carga rápida y medidas, y para quién es mejor cada berlina.",
    respuesta: ["El Model 3 llega unos 100 km reales más lejos con una batería algo más pequeña, y tiene 109 litros más de maletero.", "El Seal abre más hueco con los asientos abatidos, da corriente a otros aparatos y lleva ISOFIX en tres asientos."],
    mejorTesla: ["Haces mucha carretera: gasta menos y llega más lejos.", "Quieres cargar con más pico: 250 kW frente a 150.", "Aparcas justo: mide 8 cm menos."],
    mejorRival: ["Quieres V2L.", "Llevas tres sillas infantiles y quieres ISOFIX en las tres.", "Prefieres una batería LFP. El Model 3 Premium la lleva NMC."],
    relacionado: "autonomia-real-tesla-model-3",
  },
  {
    slug: "tesla-model-3-vs-leapmotor-b05", frente: MODEL_3_STANDARD, corto: "Leapmotor B05", nombre: "B05 67,1 kWh", ficha: "3564/Leapmotor-B05-671-kWh",
    largo: 4430, alto: 1520, maletero: 345, maleteroMax: 1400, frunk: 0, util: 65, wltp: 482, real: 380, frioAutopista: 270, dc: 174, acel: 6.6, remolque: 0, v2l: true,
    descripcion: "Tesla Model 3 Standard y Leapmotor B05 comparados: autonomía real, maletero, tamaño, remolque y para quién es mejor cada uno.",
    respuesta: ["Frente al Model 3 Standard, el más sencillo, el B05 se queda unos 80 km reales por debajo aunque su batería es mayor.", "El B05 es 29 cm más corto y con portón grande. El Model 3 tiene 249 litros más de maletero y admite remolque."],
    mejorTesla: ["Viajas a menudo.", "Llevas equipaje: 594 litros detrás y 88 delante.", "Vas a llevar bola de remolque: el B05 no la admite, según la fuente."],
    mejorRival: ["Buscas un compacto para ciudad.", "Abates mucho los asientos para meter cosas altas.", "Quieres V2L."],
    relacionado: "tesla-standard-o-premium",
  },
  {
    slug: "tesla-model-3-vs-kia-ev3", frente: MODEL_3, corto: "Kia EV3", nombre: "EV3 Long Range", ficha: "3638/Kia-EV3-Long-Range",
    largo: 4300, alto: 1560, maletero: 460, maleteroMax: 1251, frunk: 25, util: 78, wltp: 605, real: 455, frioAutopista: 325, dc: 135, acel: 7.7, remolque: 1000, v2l: true,
    descripcion: "Tesla Model 3 y Kia EV3 Long Range cara a cara: autonomía real, maletero, tamaño y carga rápida, y cuál te conviene según tu uso.",
    respuesta: ["Con casi la misma batería, el Model 3 hace unos 125 km reales más, porque es más bajo y gasta menos.", "El EV3 es 42 cm más corto y 12 cm más alto: se aparca mejor y te agachas menos al entrar."],
    mejorTesla: ["Haces mucha autopista.", "Quieres cargar con más pico: 250 kW frente a 135.", "Te gusta conducir bajo y con fuerza."],
    mejorRival: ["Te mueves sobre todo por ciudad.", "Te cuesta entrar en un coche bajo.", "Quieres V2L."],
    relacionado: "autonomia-real-tesla-model-3",
  },
];

const EVDB = "https://ev-database.org/";

export const TEMAS_RIVALES: Tema[] = RIVALES.map((r): Tema => {
  const esY = r.frente === MODEL_Y;
  const modelo = esY ? "Model Y" : "Model 3";
  const id = esY ? "model-y" : "model-3";
  const [masLejos, menosLejos] = r.frente.real >= r.real ? [r.frente, r] : [r, r.frente];
  const [mas, menos] = r.frente.maletero >= r.maletero ? [r.frente, r] : [r, r.frente];
  return {
    slug: r.slug,
    grupo: "rivales",
    icono: "🆚",
    nombre: `${modelo} o ${r.corto}`,
    titulo: `Tesla ${modelo} vs ${r.corto}: cuál elegir`,
    h1: `Tesla ${modelo} o ${r.corto}: diferencias y cuál te conviene`,
    descripcion: r.descripcion,
    respuesta: r.respuesta,
    tablas: [
      {
        titulo: "Cara a cara",
        nota: "Datos de EV Database para estas dos versiones. La autonomía real es una estimación suya. Con mucho frío quiere decir a 10 grados bajo cero y con calefacción.",
        cabeceras: ["", r.frente.nombre, r.nombre],
        filas: FILAS.map(([dato, f]) => [dato, f(r.frente), f(r)]),
      },
    ],
    secciones: [
      { titulo: `Mejor el ${modelo} si…`, lista: r.mejorTesla },
      { titulo: `Mejor el ${r.corto} si…`, lista: r.mejorRival },
      { titulo: "Antes de decidir", parrafos: ["Compara el precio final de las dos versiones el mismo día, con ayudas y seguro: cambian cada mes y aquí no los damos. Y prueba los dos con tu silla de niño, tu carrito o tu maleta."] },
    ],
    preguntas: [
      { pregunta: "¿Cuál tiene más autonomía real?", respuesta: `El ${masLejos.nombre}: unos ${masLejos.real} km de uso mixto, frente a ${menosLejos.real} del ${menosLejos.nombre}, según EV Database.` },
      { pregunta: "¿Cuál tiene más maletero?", respuesta: `El ${mas.nombre}, con ${mas.maletero} litros frente a ${menos.maletero}.` },
      { pregunta: `¿El ${r.corto} puede usar los Supercargadores de Tesla?`, respuesta: "En los que Tesla tiene abiertos a otras marcas, sí, con la app de Tesla. En el mapa de la app ves cuáles son y el precio." },
      { pregunta: "¿Valen los accesorios de un coche en el otro?", respuesta: "Los que van a medida, como alfombrillas o parasoles, no. Los universales, como un cable Tipo 2 o un inflador, sí." },
    ],
    fuentes: [
      { texto: `EV Database, ${r.corto}`, url: `${EVDB}car/${r.ficha}` },
      { texto: `EV Database, Tesla ${r.frente.nombre}`, url: versiones.versiones.find((x) => x.ref === (esY ? 3595 : r.frente === MODEL_3 ? 3404 : 3740))!.url },
      esY ? F.dimensionesY : F.dimensiones3,
    ],
    relacionados: [r.relacionado, "tesla-model-3-o-model-y", ...RIVALES.filter((o) => o.slug !== r.slug && (o.frente === MODEL_Y) === esY).map((o) => o.slug).slice(0, 3)],
    enlaces: [
      { ruta: `/modelo/${id}`, texto: `Accesorios para el ${modelo}` },
      { ruta: "/guias/errores-al-comprar-accesorios-antes-de-tener-el-tesla", texto: "Errores al comprar accesorios antes de tener el coche" },
    ],
    bloque: { titulo: "Lo que vale para cualquiera de los dos", categoria: "carga", buscar: "^(?!.*(hub|usb|inal[aá]mbric|alfombrilla|retr[aá]ctil)).*(cable de carga|cargador|wallbox|wall connector)" },
  };
});
