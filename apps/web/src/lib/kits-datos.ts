import type { Kit, Pieza } from "@/lib/kits";

/** Kits de Chollesla. La lógica común está en kits.ts. */

export const PAGINA_KITS = {
  titulo: "Kits de accesorios para tu Tesla",
  h1: "Kits en un clic",
  descripcion: "Accesorios que se compran juntos para estrenar un Model Y Juniper o un Model 3 Highland, ordenar el interior o cargar, en tu cesta de Amazon.",
  intro: "Elige tu Tesla o tu plan y tendrás la lista completa: quita lo que ya tengas y añade el resto a tu cesta de Amazon de una vez.",
};

const CUAL = { ruta: "/que-tesla-tengo", texto: "¿No sabes si es Juniper, Highland o Standard? Compruébalo en tres toques" };
const PANTALLA = "Mide la pantalla en diagonal: hay Model Y y Model 3 con 15,4 pulgadas y, los más nuevos, con 16.";

const TARJETERO: Pieza = { nombre: "Funda para la tarjeta llave", porque: "Para no perderla ni doblarla en la cartera.", asins: ["B0DZ6BRHH9", "B0DZ6D2H2L"], busca: { categoria: "electronica", titulo: "portatarjetas|funda para tarjetas de llave" } };
const TRASERA: Pieza = { nombre: "Protector de la pantalla trasera", porque: "La de 8 pulgadas, la que tocan los niños.", asins: ["B0CLGNW253", "B0CMQ25R64"] };
const BOLSA: Pieza = { nombre: "Bolsa para el cable", porque: "El cable vuelve sucio y mojado: mejor aparte.", asins: ["B09XF6HC5N"], busca: { categoria: "carga", titulo: "bolsa.*cable" } };
const SOPORTE: Pieza = { nombre: "Soporte de pared", porque: "Para recoger el cable en el garaje.", asins: ["B0FT13F3Q7", "B0BXXBPSK1", "B0CF8MGM17"], busca: { categoria: "carga", titulo: "soporte de pared" } };

export const KITS_WEB: Kit[] = [
  {
    slug: "model-y-juniper-recien-estrenado",
    icono: "🚙",
    nombre: "Model Y Juniper recién estrenado",
    titulo: "Kit para un Model Y Juniper recién estrenado",
    descripcion: "Alfombrillas, protector de maletero, pantallas, bandeja de consola y funda de la llave para el Model Y Juniper, en tu cesta de Amazon.",
    intro: "Lo que conviene poner la primera semana en un Model Y Juniper, antes de los primeros arañazos.",
    ojo: ["Pensado para el Juniper Premium. El Standard tiene otra consola y no lleva pantalla trasera: quítalas de la lista.", PANTALLA],
    piezas: [
      { nombre: "Alfombrillas", porque: "De TPE y con borde alto: se lavan con agua.", asins: ["B0DY7Z1J52", "B0F1DB83M6"] },
      { nombre: "Alfombrilla de maletero", porque: "Para la compra, la playa y el cable.", asins: ["B0F2SDBMYK", "B0F1DFC8R3"] },
      { nombre: "Protector de pantalla de 15,4\"", porque: "Contra arañazos y huellas.", asins: ["B0FWHLJG8L", "B0FRMQP81S"] },
      TRASERA,
      { nombre: "Bandeja de consola", porque: "Que nada ruede por el hueco central.", asins: ["B0D19WTR58", "B0F1YLMMV2"] },
      TARJETERO,
    ],
    utiles: [CUAL, { ruta: "/checklist-entrega-tesla", texto: "Lista para revisar el coche el día de la entrega" }],
  },
  {
    slug: "model-3-highland-recien-estrenado",
    icono: "🚗",
    nombre: "Model 3 Highland recién estrenado",
    titulo: "Kit para un Model 3 Highland recién estrenado",
    descripcion: "Alfombrillas, protector de maletero, pantallas, organizador de consola y funda de la llave para el Model 3 Highland, en tu cesta de Amazon.",
    intro: "Lo que conviene poner la primera semana en un Model 3 Highland, antes de los primeros arañazos.",
    ojo: ["Para el Model 3 de 2024 en adelante; el anterior usa otras medidas.", PANTALLA],
    piezas: [
      { nombre: "Alfombrillas delanteras", porque: "De goma, a medida y fáciles de lavar.", asins: ["B0CMTWNFD7"] },
      { nombre: "Alfombrilla de maletero", porque: "Para la compra, la playa y el cable.", asins: ["B0DCVLJ2Z1", "B0CP99P4JN"] },
      { nombre: "Protector de pantalla de 15,4\"", porque: "Contra arañazos y huellas.", asins: ["B0FC21DNGX", "B0DSFDM7DH"] },
      TRASERA,
      { nombre: "Organizador de consola", porque: "Que nada ruede por el hueco central.", asins: ["B0D5M318BH", "B0D19WTR58"] },
      TARJETERO,
    ],
    utiles: [CUAL, { ruta: "/checklist-entrega-tesla", texto: "Lista para revisar el coche el día de la entrega" }],
  },
  {
    slug: "cargar-en-casa-y-fuera",
    icono: "🔌",
    nombre: "Cargar en casa y fuera",
    titulo: "Kit para cargar tu Tesla en casa y fuera",
    descripcion: "Cargador portátil para enchufe, cable Tipo 2 para la calle, bolsa y soporte de pared para cargar un Tesla, en tu cesta de Amazon.",
    intro: "Con el portátil cargas en un enchufe normal. Con el cable Tipo 2, en los puntos de la calle que no llevan cable. En un Supercharger no necesitas ninguno.",
    ojo: ["Antes de cargar a diario en un enchufe normal, pide a un electricista que revise esa línea.", "Si vas a cargar siempre en casa, un cargador de pared sale mejor que el portátil."],
    piezas: [
      { nombre: "Cargador portátil para enchufe", porque: "Schuko a Tipo 2, para casa o el pueblo.", asins: ["B0CQK3VXQ4", "B0CQP99M9F", "B0CQLZ3CGB"] },
      { nombre: "Cable Tipo 2", porque: "Para los puntos de la calle.", asins: ["B0CKSPYNT5", "B0CN2Q246Y", "B0CKSG4G98"] },
      BOLSA,
      SOPORTE,
    ],
    utiles: [{ ruta: "/calculadora-coste-carga-tesla", texto: "Calcula cuánto gastas al mes" }],
  },
  {
    slug: "interior-ordenado",
    icono: "🗂️",
    nombre: "Interior ordenado",
    titulo: "Kit para ordenar el interior de tu Tesla",
    descripcion: "Bandeja de consola, hueco oculto bajo la pantalla, hub USB y funda de la llave para Model Y Juniper y Model 3 Highland, en tu cesta de Amazon.",
    intro: "Un Tesla tiene mucho hueco y pocos separadores. Estas piezas valen para el Model Y Juniper y el Model 3 Highland.",
    ojo: ["No son para el Standard, que lleva otra consola.", "El hub USB va en la guantera: comprueba en la ficha que es el de tu año."],
    piezas: [
      { nombre: "Bandeja de consola", porque: "Aprovecha el hueco central.", asins: ["B0D19WTR58"] },
      { nombre: "Organizador bajo la pantalla", porque: "Un hueco discreto para gafas y móvil.", asins: ["B0D7N5CB6X", "B0GYV8X592"] },
      { nombre: "Hub USB", porque: "Más puertos sin cables sueltos.", asins: ["B0FQ2DKXVH", "B0GG6V51Z1"], opcional: true },
      TARJETERO,
    ],
    utiles: [CUAL],
  },
];
