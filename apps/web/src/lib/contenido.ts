import type { IdCategoria, IdTienda, IdVersion, PreguntaFrecuente } from "@chollesla/core";

/**
 * Textos editoriales de las páginas de entrada (hubs). Son consejos generales de compra, sin datos inventados:
 * los números (productos, precios, fechas) se calculan aparte con el catálogo real.
 */

export interface HubVersion {
  version: IdVersion;
  /** «Model Y Juniper». */
  nombre: string;
  /** Texto corto para títulos: «Tesla Model Y Juniper (2025 en adelante)». */
  completo: string;
  /** Modelo padre, para enlazar. */
  modelo: "model-y" | "model-3";
  parrafos: string[];
  preguntas: PreguntaFrecuente[];
  /** Párrafo que cambia según la versión en las páginas de categoría. */
  nota: string;
  /** Solo páginas de accesorio con texto propio (lib/version-tipo), sin las automáticas por categoría. */
  soloPropias?: boolean;
}

export const HUBS_VERSION: Record<string, HubVersion> = {
  "model-y-juniper": {
    version: "model-y-juniper",
    nombre: "Model Y Juniper",
    completo: "Tesla Model Y Juniper (2025 en adelante)",
    modelo: "model-y",
    parrafos: [
      "Juniper es el nombre en clave de la renovación del Model Y que se vende desde 2025. Cambió el frontal y la zaga, la iluminación y varios detalles del interior, y por eso muchos accesorios pensados para el Model Y anterior (2020 a 2024) ya no encajan igual.",
      "En esta página reunimos los accesorios cuya ficha dice que valen para el Model Y Juniper, con su precio en Amazon.es. Están agrupados por tipo de producto: alfombrillas, protectores de pantalla, carga, iluminación, organizadores y más. Cada ficha enlaza a Amazon, donde conviene confirmar el año y la versión antes de pagar.",
      "Una regla útil: lo que va a medida (alfombrillas, protectores de pantalla, embellecedores, piezas de exterior) suele ser específico de cada generación, mientras que soportes, organizadores universales y cargadores suelen servir en cualquier versión. Si dudas, mira el año que indica la tienda.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué es el Model Y Juniper?",
        respuesta:
          "Es el nombre en clave de la renovación del Tesla Model Y que se vende desde 2025. Se distingue del Model Y anterior (2020 a 2024) por el rediseño exterior y por varios cambios de interior, así que muchos accesorios a medida son distintos.",
      },
      {
        pregunta: "¿Valen los accesorios del Model Y de 2020 a 2024?",
        respuesta:
          "Depende del accesorio. Los soportes, organizadores universales y cargadores suelen servir. Las alfombrillas, los protectores de pantalla, los embellecedores y las piezas de exterior suelen ser específicos de cada generación: comprueba el año y la versión en la ficha de la tienda antes de comprar.",
      },
      {
        pregunta: "¿Y la versión Standard del Model Y?",
        respuesta:
          "En Chollesla la Standard se trata como una versión aparte. Solo marcamos un accesorio como compatible con ella si la ficha de la tienda la nombra de forma expresa.",
      },
      {
        pregunta: "¿El precio que veo es el final?",
        respuesta:
          "Es el precio de Amazon.es en la última revisión; se actualiza cada día. Confirma el importe en Amazon antes de pagar.",
      },
    ],
    nota: "Para el Model Y Juniper, fíjate en que el producto indique 2025 o posterior (o la palabra Juniper). Un accesorio del Model Y de 2020 a 2024 puede no encajar.",
  },
  "model-3-highland": {
    version: "model-3-highland",
    nombre: "Model 3 Highland",
    completo: "Tesla Model 3 Highland (2024 en adelante)",
    modelo: "model-3",
    parrafos: [
      "Highland es el nombre en clave del Model 3 renovado que se vende desde 2024. Trae un frontal y una zaga rediseñados, nueva iluminación, pantalla para los pasajeros de atrás y un interior distinto, por lo que muchos accesorios del Model 3 anterior no valen.",
      "En esta página reunimos los accesorios cuya ficha dice que valen para el Model 3 Highland, con su precio en Amazon.es. Están agrupados por tipo de producto para que llegues antes a lo que buscas, y cada ficha te lleva a Amazon, donde conviene confirmar el año antes de pagar.",
      "Una regla útil: lo que va a medida (alfombrillas, protectores de pantalla, embellecedores, piezas de exterior) suele ser específico de cada generación, mientras que soportes, organizadores universales y cargadores suelen servir en cualquier versión.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué es el Model 3 Highland?",
        respuesta:
          "Es el nombre en clave del Tesla Model 3 renovado que se vende desde 2024. Cambia el diseño exterior, la iluminación y varios elementos del interior respecto al Model 3 anterior, y eso afecta a los accesorios a medida.",
      },
      {
        pregunta: "¿Valen los accesorios del Model 3 de 2017 a 2023?",
        respuesta:
          "Los universales (soportes, organizadores genéricos, cargadores) suelen valer. Las alfombrillas, los protectores de pantalla, los embellecedores y las piezas de exterior suelen ser específicos de cada generación; comprueba el año en la ficha de la tienda.",
      },
      {
        pregunta: "¿Y el Model 3 Standard?",
        respuesta:
          "En Chollesla la versión Standard se trata aparte. Solo marcamos un accesorio como compatible con ella si la ficha de la tienda la nombra de forma expresa.",
      },
      {
        pregunta: "¿El precio que veo es el final?",
        respuesta:
          "Es el precio de Amazon.es en la última revisión; se actualiza cada día. Confirma el importe en Amazon antes de pagar.",
      },
    ],
    nota: "Para el Model 3 Highland, fíjate en que el producto indique 2024 o posterior (o la palabra Highland). Un accesorio del Model 3 anterior puede no encajar.",
  },
  "model-y-standard": {
    version: "model-y-standard",
    soloPropias: true,
    nombre: "Model Y Standard",
    completo: "Tesla Model Y Standard (desde finales de 2025)",
    modelo: "model-y",
    parrafos: [
      "El Model Y Standard es la versión barata del Model Y actual. Por dentro cambia más de lo que parece: no lleva pantalla trasera, la consola central es abierta y más sencilla, los asientos son de tela y el techo de cristal va tapado con un forro.",
      "Por eso muchos accesorios que ponen «Juniper» no le valen, aunque los dos coches sean del mismo año. Fallan sobre todo los organizadores de consola, los protectores de la pantalla trasera, los parasoles de techo, que aquí no hacen falta, y las tiras de luz que se conectan a la original.",
      "Sí suelen valer los cables y cargadores Tipo 2, los soportes de móvil, los infladores y casi todo lo que no va a medida. En esta página solo hay productos cuya ficha nombra la versión Standard o que sirven para cualquier Tesla.",
    ],
    preguntas: [
      { pregunta: "¿Le valen las alfombrillas del Juniper?", respuesta: "No lo des por hecho. Los fijadores y el hueco de la consola pueden cambiar. Busca que la ficha diga Standard o pregunta al vendedor antes de comprar." },
      { pregunta: "¿Qué llanta lleva?", respuesta: "De 18 pulgadas, con neumático 235/55 R18 y tapacubos Aperture. Los tapacubos de 19 pulgadas del Juniper no entran." },
      { pregunta: "¿Necesita parasol de techo?", respuesta: "No. El cristal va cubierto por dentro y no entra el sol. El del parabrisas sí ayuda." },
      { pregunta: "¿Cómo sé si el mío es Standard?", respuesta: "Mira el frontal: el Standard no tiene la franja de luz que cruza de lado a lado. Detrás tampoco hay pantalla para los pasajeros." },
    ],
    nota: "El Model Y Standard no comparte todas las piezas con el Juniper: comprueba que la ficha diga Standard.",
  },
  "model-3-standard": {
    version: "model-3-standard",
    soloPropias: true,
    nombre: "Model 3 Standard",
    completo: "Tesla Model 3 Standard (desde finales de 2025)",
    modelo: "model-3",
    parrafos: [
      "El Model 3 Standard es un Highland con menos equipamiento. Por fuera son casi iguales, así que en exterior la mayoría de piezas de carrocería coinciden. Las diferencias están dentro y en las ruedas.",
      "No lleva pantalla trasera ni luz ambiental, los asientos mezclan tela, el volante se ajusta a mano y los tapacubos son los Prismata de 18 pulgadas en vez de los Photon del Premium.",
      "A diferencia del Model Y Standard, aquí el techo de cristal queda a la vista: un parasol de techo sí tiene sentido en verano. Busca siempre que la ficha nombre la versión Standard en alfombrillas, fundas y consola.",
    ],
    preguntas: [
      { pregunta: "¿Le vale lo que pone Highland?", respuesta: "Por fuera, casi siempre. Por dentro, no te fíes: la consola, los asientos y la zona trasera cambian. Los tapacubos tampoco son los mismos." },
      { pregunta: "¿Qué tapacubos lleva?", respuesta: "Los Prismata, en llanta de 18 pulgadas. Son distintos de los Photon del Model 3 Premium, aunque midan lo mismo." },
      { pregunta: "¿Puedo ponerle luz ambiental?", respuesta: "Hay tiras que se alimentan por USB y no dependen de la original. Las que se conectan al cableado de serie no sirven, porque el Standard no la trae." },
      { pregunta: "¿Cómo sé si el mío es Standard?", respuesta: "Si es un Model 3 con la palabra TESLA en el maletero y sin pantalla para los asientos de atrás, es el Standard." },
    ],
    nota: "El Model 3 Standard comparte carrocería con el Highland, pero no el interior ni los tapacubos: comprueba que la ficha diga Standard.",
  },
  "model-y-legacy": {
    version: "model-y-legacy",
    soloPropias: true,
    nombre: "Model Y 2020-2024",
    completo: "Tesla Model Y anterior a Juniper (2020 a 2024)",
    modelo: "model-y",
    parrafos: [
      "Es el Model Y de los dos faros separados y el logo con la T en el portón, vendido hasta principios de 2025. Hay muchos en la calle, pero las tiendas ya anuncian casi todo para el Juniper, y es fácil comprar la pieza equivocada.",
      "No le valen los guardabarros, alerones ni protectores de paragolpes del Juniper, porque la carrocería cambió. Tampoco los organizadores de consola ni las alfombrillas que solo digan 2025 o posterior.",
      "Antes de comprar, mira también tu año dentro de la generación: los coches hechos desde noviembre de 2021 tienen el USB de datos en la guantera, y los anteriores, en la consola. Afecta a la memoria de la dashcam y a los repartidores USB.",
    ],
    preguntas: [
      { pregunta: "¿Qué tengo que buscar en el título?", respuesta: "Que ponga 2020-2024, o tu año. Si solo dice Juniper o 2025-2026, no es para tu coche." },
      { pregunta: "Mi coche es de principios de 2025, ¿cuál es?", respuesta: "Mira el frontal. Si una franja de luz lo cruza de lado a lado, es el Juniper. Si hay dos faros separados y el techo de cristal se ve por dentro, es el anterior." },
      { pregunta: "¿Qué ruedas lleva?", respuesta: "De 19 pulgadas (255/45), 20 (255/40) o, en el Performance, 21. El diámetro está en el flanco del neumático." },
      { pregunta: "¿Merece la pena gastar en un coche de estos años?", respuesta: "En lo que evita desgaste, sí: alfombrillas, protector de pantalla y maletero. También ayuda a venderlo mejor." },
    ],
    nota: "Para el Model Y de 2020 a 2024, comprueba que la ficha incluya tu año. Lo que solo diga Juniper o 2025 no está hecho para él.",
  },
  "model-3-legacy": {
    version: "model-3-legacy",
    soloPropias: true,
    nombre: "Model 3 2017-2023",
    completo: "Tesla Model 3 anterior a Highland (2017 a 2023)",
    modelo: "model-3",
    parrafos: [
      "Es el Model 3 con palanca de intermitentes, faros grandes y el logo con la T en el maletero. En España se vendió desde 2019 hasta la llegada del Highland, a finales de 2023.",
      "Dentro de esta generación hay un corte importante a finales de 2020: cambió la consola central y llegaron el maletero eléctrico y la bomba de calor. Un organizador de consola para 2021-2023 no entra en un coche de 2019 o 2020.",
      "Lo que ponga Highland o 2024 en adelante puede no encajar en pantalla, consola, alfombrillas ni carrocería. Aquí solo hay productos que nombran estos años o que sirven para cualquier Tesla.",
    ],
    preguntas: [
      { pregunta: "¿Cómo sé si mi consola es la de 2021?", respuesta: "La antigua es de plástico negro brillante con tapas que se abren hacia arriba. La de 2021 a 2023 tiene acabado mate y tapa deslizante." },
      { pregunta: "¿Qué ruedas lleva?", respuesta: "De 18 pulgadas con tapacubos Aero, de 19 o, en el Performance, de 20. Los tapacubos del Highland no valen." },
      { pregunta: "¿Dónde va el USB de la dashcam?", respuesta: "En los coches hechos desde noviembre de 2021, en la guantera. En los anteriores, en los puertos delanteros de la consola." },
      { pregunta: "¿Sirven los accesorios del Model Y de esos años?", respuesta: "Algunos del salpicadero y la consola, sí, porque los dos coches se parecían mucho por dentro. Las alfombrillas, el maletero y el exterior, no." },
    ],
    nota: "Para el Model 3 de 2017 a 2023, comprueba que la ficha incluya tu año. Lo que solo diga Highland o 2024 puede no encajar.",
  },
};

export const IDS_HUBS_VERSION = Object.keys(HUBS_VERSION);

/** Consejo de compra por tipo de producto (genérico y verdadero para cualquier versión). */
export const CONSEJOS_CATEGORIA: Record<IdCategoria, string> = {
  alfombrillas:
    "Las alfombrillas a medida cubren mejor el suelo y retienen el agua y el barro, pero cada generación del coche tiene un suelo distinto: comprueba el año y si el juego incluye plazas traseras y maletero. Las de TPE o goma se limpian con agua; las de tela abrigan más pero ensucian antes.",
  pantalla:
    "Un protector de cristal templado reduce arañazos y huellas, y el acabado mate quita reflejos a costa de algo de nitidez. Elige el tamaño exacto de tu pantalla y fíjate en si trae guía de colocación: ponerlo recto a la primera es lo más difícil.",
  carga:
    "Antes de comprar un cargador o un cable, mira el conector (Tipo 2 en Europa), la potencia máxima que admite tu coche y el largo del cable. Un cable de más potencia que la de tu coche no carga más rápido, simplemente no se aprovecha.",
  iluminacion:
    "Las luces de ambiente, las de umbral y las de cortesía se conectan de formas distintas: unas van por USB o por el enchufe de 12 V y otras sustituyen la bombilla original. Comprueba que el producto indique tu año y versión, porque el cableado cambia entre generaciones.",
  organizacion:
    "Los organizadores de consola, maletero y frunk aprovechan huecos concretos del coche, así que el ajuste depende de la generación. Los cajones y bolsas genéricos valen para cualquier versión; los moldeados a medida solo para la que indican.",
  soportes:
    "Para el móvil o la tablet, mira cómo se sujeta (imán, pinza, rejilla) y dónde va montado: algunos soportes tapan salidas de aire o los sensores. Si usas carga inalámbrica, comprueba que el soporte no la bloquee.",
  volante:
    "Las fundas y los cubrevolantes cambian el tacto y el diámetro. Asegúrate de que sean para el volante de tu generación: el de los modelos renovados tiene otra forma y otros mandos, y una funda que no encaja resulta incómoda y poco segura.",
  asientos:
    "Las fundas de asiento a medida respetan airbags laterales y calefacción; las universales no siempre lo hacen. Revisa que indiquen compatibilidad con tu año, el número de plazas y si cubren también los asientos traseros.",
  electronica:
    "Cámaras, hubs USB y accesorios electrónicos dependen de los puertos de tu coche: no todos los Tesla actuales tienen los mismos USB ni la misma ubicación. Comprueba el tipo de conector y que el producto indique tu generación.",
  interior:
    "Los accesorios de interior (embellecedores, fundas, protectores) suelen ser específicos de cada generación, porque la consola, las puertas y el salpicadero cambian con las renovaciones. Fíjate en el año que indica la tienda.",
  exterior:
    "En exterior (protectores, embellecedores, cubiertas, láminas) el ajuste manda: una pieza para otra generación no encaja o queda mal. Comprueba el año, y si es adhesiva, que la superficie esté limpia al colocarla.",
  otros:
    "En esta categoría hay productos variados que no encajan en las demás: revisa en cada ficha para qué modelo y año están pensados antes de comprar.",
};
