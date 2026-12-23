import type { IdVersion } from "@chollesla/core";

/**
 * Cómo saber qué Model 3 o Model Y tienes (23/12/2026). Solo pistas que se ven a simple vista y que cuentan las fuentes
 * de `FUENTES`. No se usa la palanca de intermitentes: en el Model 3 renovado depende del año y del montaje.
 */
export type IdPregunta = "modelo" | "3-pantalla" | "3-letras" | "y-luz" | "y-techo";

export interface Paso {
  pregunta: string;
  ayuda?: string;
  opciones: { texto: string; lleva: { paso: IdPregunta } | { version: IdVersion } }[];
}

export const PASOS: Record<IdPregunta, Paso> = {
  modelo: {
    pregunta: "¿Qué modelo es?",
    ayuda: "El Model 3 es la berlina, más baja y con maletero de tapa. El Model Y es el alto, con portón trasero.",
    opciones: [
      { texto: "Model 3", lleva: { paso: "3-pantalla" } },
      { texto: "Model Y", lleva: { paso: "y-luz" } },
    ],
  },
  "3-pantalla": {
    pregunta: "¿Hay una pantalla para los asientos de atrás?",
    ayuda: "Está al final de la consola central, mirando a la segunda fila.",
    opciones: [
      { texto: "Sí, hay pantalla detrás", lleva: { version: "model-3-highland" } },
      { texto: "No hay", lleva: { paso: "3-letras" } },
    ],
  },
  "3-letras": {
    pregunta: "¿Qué pone en la tapa del maletero?",
    opciones: [
      { texto: "Solo el logo, una T", lleva: { version: "model-3-legacy" } },
      { texto: "La palabra TESLA con letras", lleva: { version: "model-3-standard" } },
    ],
  },
  "y-luz": {
    pregunta: "¿Una franja de luz cruza todo el frontal?",
    ayuda: "Va de lado a lado, por encima de los faros.",
    opciones: [
      { texto: "Sí, de lado a lado", lleva: { version: "model-y-juniper" } },
      { texto: "No, solo dos faros", lleva: { paso: "y-techo" } },
    ],
  },
  "y-techo": {
    pregunta: "Desde dentro, ¿se ve el cielo por el techo?",
    opciones: [
      { texto: "Sí, el techo es de cristal", lleva: { version: "model-y-legacy" } },
      { texto: "No, está tapado", lleva: { version: "model-y-standard" } },
    ],
  },
};

/** Qué se ve en cada versión, para el resultado y para la tabla. */
export const RASGOS: Partial<Record<IdVersion, { venta: string; rasgos: string[]; compra: string }>> = {
  "model-3-legacy": {
    venta: "2017 a 2023",
    rasgos: ["Logo con la T en el maletero", "Sin pantalla para los asientos de atrás", "Faros grandes que suben por la aleta"],
    compra: "Busca productos que digan 2017-2023. Lo que ponga Highland o 2024 puede no encajar.",
  },
  "model-3-highland": {
    venta: "desde finales de 2023",
    rasgos: ["Faros finos y morro más plano", "Palabra TESLA en el maletero", "Pantalla para los asientos de atrás"],
    compra: "Busca Highland o 2024 en adelante. En pantalla, alfombrillas y consola no te sirve lo del Model 3 anterior.",
  },
  "model-3-standard": {
    venta: "desde finales de 2025",
    rasgos: ["Por fuera, casi igual que el Highland", "Sin pantalla para los asientos de atrás", "Asientos de tela"],
    compra: "Busca que la ficha nombre la versión Standard. Lo de la pantalla trasera del Highland no te vale.",
  },
  "model-y-legacy": {
    venta: "2020 a 2024",
    rasgos: ["Dos faros separados, sin franja de luz", "Logo con la T en el portón", "Techo de cristal a la vista"],
    compra: "Busca productos que digan 2020-2024. Lo que ponga Juniper o 2025 puede no encajar.",
  },
  "model-y-juniper": {
    venta: "desde 2025",
    rasgos: ["Franja de luz de lado a lado delante", "Barra de luz roja detrás", "Pantalla para los asientos de atrás"],
    compra: "Busca Juniper o 2025 en adelante. En pantalla, alfombrillas y maletero no te sirve lo del Model Y anterior.",
  },
  "model-y-standard": {
    venta: "desde finales de 2025",
    rasgos: ["Dos faros separados, sin franja de luz", "Techo tapado por dentro", "Sin pantalla para los asientos de atrás"],
    compra: "Busca que la ficha nombre la versión Standard. Lo del Juniper puede no encajar.",
  },
};

export const FUENTES = [
  { nombre: "Electrive, prueba del Model Y Juniper", url: "https://www.electrive.com/es/2025/03/27/juniper-review-como-tesla-ha-ajustado-el-model-y-para-mayor-comodidad/" },
  { nombre: "Electrive, versiones Standard", url: "https://www.electrive.com/es/2025/10/08/slimmed-down-model-3-and-y-tesla-introduces-new-standard-models/" },
  { nombre: "Híbridos y Eléctricos, Model 3 Standard", url: "https://www.hibridosyelectricos.com/coches/no-solo-es-precio-estas-son-diferencias-mas-importantes-entre-tesla-model-3-mas-barato-mas-vendido_82767_102.html" },
  { nombre: "Tesbros, Model 3 Highland", url: "https://tesbros.com/a/blog/is-the-2024-tesla-model-3-highland-worth-it" },
];
