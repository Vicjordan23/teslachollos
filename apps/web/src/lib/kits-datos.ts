import type { IdVersion } from "@chollesla/core";
import type { Kit, PiezaKit } from "@/lib/kits";

/** Kits de Chollesla. La lógica común está en kits.ts. Los que dependen del coche se hacen uno por versión. */

export const META_KITS = {
  titulo: "Kits para Tesla: Model Y Juniper y Model 3 Highland",
  h1: "Kits para tu Tesla en un clic",
  descripcion: "Protector, alfombrillas, organizador y más para tu Model Y Juniper o Model 3 Highland, juntos y con el total. Quita lo que ya tengas y a la cesta.",
  intro: "Cada kit lleva solo piezas para la versión que dice su título. Desmarca lo que ya tengas, cambia lo que no te convenza y mándalo todo a la cesta de Amazon con un solo botón.",
};

/** Productos cuyo título solo nombra el otro coche: aunque valgan, confunden. */
const OTRO: Partial<Record<IdVersion, string>> = { "model-y-juniper": "model 3 highland(?!.*(model y|juniper))", "model-3-highland": "juniper(?!.*(model 3|highland))" };

/** Las piezas de la versión Standard no son las mismas: fuera lo que solo es para ella. */
const SOLO_STANDARD = "(juniper|highland|model y|model 3) standard(?!.*(premium|performance))";

function estreno(version: IdVersion, coche: string): Kit {
  const piezas: PiezaKit[] = [
    { nombre: "Protector de pantalla", texto: "Para la pantalla central de 15,4\". Mide la tuya: algunas unidades recientes llevan una de 16\".", version, tipo: "protectores-pantalla", buscar: "protector|vidrio|cristal", sin: "trasera|marco|borde|soporte|16(,\\d)? ?(\"|pulgadas|”)|volante|cepillo", maxEuros: 45 },
    { nombre: "Alfombrillas", texto: "De goma o TPE con borde alto, para que el barro y el agua no lleguen a la moqueta. Mira en la ficha si el juego trae también las de atrás.", version, tipo: "alfombrillas", buscar: "alfombrilla", sin: `carga|consola|maletero|${SOLO_STANDARD}`, minEuros: 80, maxEuros: 200 },
    { nombre: "Organizador de la consola", texto: "Divide el hueco central, que de serie es un pozo.", version, tipo: "organizadores-consola", buscar: "organizador", sin: `papelera|reposabrazos|${OTRO[version]}|${SOLO_STANDARD}`, maxEuros: 45 },
    { nombre: "Protector del umbral del maletero", texto: "Ahí se raya la pintura al cargar y descargar.", version, tipo: "umbrales", buscar: "maletero", sin: SOLO_STANDARD, maxEuros: 70, opcional: true },
  ];
  return {
    id: `estreno-${version}`,
    icono: "✨",
    titulo: `Recién estrenado: ${coche}`,
    texto: `Lo primero que se compra para un ${coche}: proteger la pantalla, el suelo y el maletero, y poner orden en la consola.`,
    en: ["tesla-recien-estrenado"],
    piezas,
  };
}

function barro(version: IdVersion, coche: string): Kit {
  return {
    id: `barro-${version}`,
    icono: "🌧️",
    titulo: `Contra el barro: ${coche}`,
    texto: `Para carreteras mojadas, playa o nieve con tu ${coche}.`,
    en: ["proteger-tu-tesla", "tesla-en-invierno"],
    piezas: [
      { nombre: "Guardabarros", texto: "Los cuatro, sin taladrar. Protegen los bajos de las puertas de la gravilla.", version, tipo: "guardabarros", buscar: "guardabarros", sin: SOLO_STANDARD, maxEuros: 60 },
      { nombre: "Alfombrilla de maletero", texto: "De goma y con borde, para sacarla y pasarle la manguera.", version, tipo: "alfombrillas-maletero", buscar: "maletero", sin: `piel|puerta trasera|6 pzs|delanteras \\+|${SOLO_STANDARD}`, minEuros: 35, maxEuros: 130 },
      { nombre: "Protector del umbral del maletero", texto: "Para apoyar botas y cajas sin rayar.", version, tipo: "umbrales", buscar: "maletero", sin: SOLO_STANDARD, maxEuros: 70, opcional: true },
    ],
  };
}

export const KITS: Kit[] = [
  estreno("model-y-juniper", "Model Y Juniper"),
  estreno("model-3-highland", "Model 3 Highland"),
  {
    id: "cargar-en-casa",
    icono: "🔌",
    titulo: "Cargar en casa y en la calle",
    texto: "Vale para cualquier Tesla europeo, que usa conector Tipo 2. El cargador portátil va a un enchufe normal: que un electricista revise antes la toma, porque trabaja muchas horas seguidas.",
    en: ["cargar-tesla-en-casa"],
    piezas: [
      { nombre: "Cargador portátil", texto: "Para un enchufe Schuko de casa o del garaje. Carga despacio: piensa en toda la noche.", categoria: "carga", buscar: "cargador port[aá]til.*schuko", minEuros: 80, maxEuros: 200 },
      { nombre: "Cable Tipo 2", texto: "Para los puntos públicos sin cable propio. Tu Tesla carga en corriente alterna hasta 11 kW, así que uno trifásico de 16 A ya llega.", categoria: "carga", buscar: "cable de carga.*tipo 2", sin: "soporte|bolsa|organizador|monof[aá]sico|7,4|adaptador", minEuros: 60, maxEuros: 200 },
      { nombre: "Soporte de pared", texto: "Para que el cable no quede en el suelo.", categoria: "carga", buscar: "soporte de pared", maxEuros: 30, opcional: true },
      { nombre: "Bolsa para el cable", texto: "El cable vuelve mojado y sucio: así no mancha el maletero.", categoria: "carga", buscar: "bolsa para el cable", maxEuros: 30, opcional: true },
    ],
  },
  barro("model-y-juniper", "Model Y Juniper"),
  barro("model-3-highland", "Model 3 Highland"),
];
