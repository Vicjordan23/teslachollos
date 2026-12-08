import type { Guia } from "./guias";

/**
 * Análisis, comparativas y presupuestos (07/12/2026), con tabla de productos y botón directo a la tienda.
 * Los datos salen de la ficha del vendedor (leída el 07/12/2026); el precio lo pone la página desde el catálogo.
 * Nada probado ni puntuado: se dice así en el aviso.
 */
const SIN_PROBAR =
  "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 7 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.";

export const GUIAS_COMPARATIVAS: Guia[] = [
  {
    slug: "cargador-portatil-wallbox-o-wall-connector-comparativa",
    titulo: "Cargador portátil, wallbox o Wall Connector: cuál comprar",
    h1: "Cargador portátil, wallbox o Wall Connector: comparativa para tu Tesla",
    descripcion: "Comparamos un cargador portátil Schuko, un wallbox de 7,4 kW y el Tesla Wall Connector: potencia, cable, instalación y precio actual.",
    resumen: "Tres formas de cargar en casa, cara a cara: potencia, instalación y precio.",
    intro: [
      "La duda más cara al estrenar un Tesla es cómo cargarlo en casa. La respuesta depende de cuántos kilómetros haces al día y de si puedes instalar un punto fijo.",
      "En corto: con pocos kilómetros y un enchufe en buen estado, un portátil te saca del paso; si cargas a diario, un punto fijo instalado por un electricista es lo sensato.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      slugs: [
        "cargador-portatil-tipo-2-con-enchufe-schuko-y-pantalla-5-m",
        "wallbox-de-7-4-kw-con-app-y-cable-tipo-2-de-7-5-m",
        "tesla-wall-connector-cargador-de-pared-tipo-2-de-hasta-22-kw",
      ],
      nombres: ["Portátil Schuko VDL Power", "Wallbox 7,4 kW", "Tesla Wall Connector"],
      filas: [
        ["Potencia máxima", "Hasta 3,6 kW", "7,4 kW (monofásico)", "Hasta 22 kW (trifásico)"],
        ["Cable", "5 m", "7,5 m", "7,3 m"],
        ["Instalación", "Enchufe Schuko", "Punto fijo, electricista", "Punto fijo, electricista"],
        ["Gestión", "Pantalla, 6 a 16 A", "App", "App de Tesla"],
        ["Para quién", "Viajes y pocos km", "Carga diaria en casa", "Quien quiere la integración de Tesla"],
      ],
    },
    comoElegir: [
      "Mira la potencia contratada de casa: un punto de 7,4 kW no sirve de mucho si el contrato no lo aguanta.",
      "Los 22 kW solo se alcanzan con instalación trifásica y si tu coche los admite; muchos Tesla cargan en alterna a 11 kW como máximo.",
      "El enchufe doméstico que se usa muchas horas debe revisarlo un electricista.",
      "Mide la distancia real entre el punto y la toma de carga, contando cómo aparcas.",
    ],
    bloques: [{ titulo: "Más cargadores y cables", categoria: "carga" }],
    preguntas: [
      { pregunta: "¿Puedo cargar un Tesla en un enchufe normal?", respuesta: "Sí, con un cargador portátil Schuko, pero es lento y conviene que un electricista revise el enchufe antes de usarlo a diario." },
      { pregunta: "¿Es obligatorio el Wall Connector de Tesla?", respuesta: "No. Cualquier punto de carga Tipo 2 sirve para un Model 3 o un Model Y europeo." },
    ],
    destacada: { slug: "wall-connector-o-wallbox-para-cargar-tesla-en-casa", texto: "Guía completa para cargar en casa" },
  },
  {
    slug: "organizador-consola-tesla-spigen-o-wigoo-comparativa",
    titulo: "Organizador de consola Tesla: Spigen o Wigoo (comparativa)",
    h1: "Organizadores de consola para Tesla Highland y Juniper: Spigen o Wigoo",
    descripcion: "Cajón oculto Spigen bajo la pantalla o juego de 4 piezas Wigoo: qué ordena cada uno, para qué versión vale y cuánto cuesta.",
    resumen: "Dos organizadores muy distintos: cuál resuelve tu desorden y en qué versión encaja.",
    intro: [
      "No compiten por lo mismo: uno crea un cajón donde no había nada y el otro reorganiza el interior de la consola.",
      "Antes de mirar el precio, decide qué es lo que te molesta: cables sueltos, cosas a la vista o falta de huecos.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      slugs: [
        "spigen-tesla-organizador-de-almacenamiento-oculto-debajo-de-la-pantall",
        "organizador-de-consola-central-wigoo",
      ],
      nombres: ["Cajón oculto Spigen", "Wigoo 4 piezas"],
      filas: [
        ["Qué es", "Cajón bajo la pantalla", "Cuatro piezas para la consola"],
        ["Contra ruidos", "Base de silicona antideslizante", "Forro de silicona líquida"],
        ["Detalle", "Cierre con imanes", "Caja oculta magnética"],
        ["Compatibilidad", "Highland y Juniper, también Standard", "Highland y Juniper"],
      ],
    },
    comoElegir: [
      "Comprueba que la ficha nombre tu versión y año: Highland desde 2024 o Juniper desde 2025.",
      "Si quieres que no se vea nada, el cajón oculto; si buscas separar cosas pequeñas, las piezas de consola.",
      "Mira que no te quite el hueco para botellas o vasos grandes.",
    ],
    bloques: [{ titulo: "Más organizadores para Tesla", categoria: "organizacion" }],
    preguntas: [
      { pregunta: "¿Valen para un Model 3 anterior a 2024?", respuesta: "No: los dos son para las versiones Highland y Juniper. Para las anteriores busca un organizador que nombre tu año." },
    ],
    destacada: { slug: "mejores-organizadores-de-consola-para-tesla", texto: "Ver la selección completa de organizadores" },
  },
  {
    slug: "review-tira-led-maletero-delantero-tesla",
    titulo: "Tira LED para el frunk de Tesla: análisis, compatibilidad y precio",
    h1: "Tira LED para el maletero delantero de Tesla: ¿merece la pena?",
    descripcion: "Análisis de la tira LED para el frunk de Model Y Juniper y Model 3 Highland: cómo se conecta, qué promete el vendedor, pegas y precio.",
    resumen: "Luz para el frunk que se enciende sola: qué ofrece y qué mirar antes.",
    intro: [
      "El maletero delantero se queda corto de luz cuando es de noche. Esta tira de silicona rodea todo el borde y, según el vendedor, funciona a la vez que la luz original.",
      "Merece la pena si usas el frunk de noche. Si solo guardas ahí el cable y casi nunca lo abres a oscuras, es más estética que necesidad.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      slugs: ["tira-led-para-el-maletero-delantero-vhuhseda"],
      nombres: ["Tira LED frunk"],
      filas: [
        ["Conexión", "Al cableado de la luz original, sin perforar"],
        ["Funcionamiento", "Se enciende y apaga sola, sin avisos de error"],
        ["Ajuste", "Se puede recortar solo por el extremo"],
        ["Compatibilidad", "Model Y Juniper 2025-2026 y Model 3 Highland 2024-2026"],
      ],
    },
    tituloLista: "A favor y a tener en cuenta",
    comoElegir: [
      "A favor: no pide interruptor ni batería y no obliga a taladrar.",
      "A tener en cuenta: hay que llegar al conector de la luz; si no te ves quitando tapas, pide ayuda.",
      "A tener en cuenta: no es para Model 3 ni Model Y anteriores.",
      "Antes de cortar, preséntala entera: el corte no tiene vuelta atrás.",
    ],
    bloques: [{ titulo: "Más iluminación para Tesla", categoria: "iluminacion" }],
    preguntas: [{ pregunta: "¿Gasta batería con el coche cerrado?", respuesta: "Según el vendedor sigue la apertura y el cierre del maletero, así que se apaga al cerrarlo." }],
    destacada: { slug: "luz-ambiental-y-led-para-tesla", texto: "Guía de luz ambiental y LED" },
  },
  {
    slug: "review-protector-pantalla-spigen-ez-fit-tesla",
    titulo: "Spigen EZ Fit para Tesla: análisis del protector de pantalla mate",
    h1: "Protector Spigen EZ Fit mate para Tesla: análisis y compatibilidad por VIN",
    descripcion: "Análisis del protector de pantalla Spigen EZ Fit de 15,4 pulgadas: alineación automática, acabado mate, cómo saber si te vale y precio.",
    resumen: "El protector que se alinea con una bandeja: mira tu VIN antes de pedirlo.",
    intro: [
      "Lo que da miedo de un protector de pantalla es ponerlo torcido. El EZ Fit trae una bandeja de alineación pensada justo para eso.",
      "El punto delicado es la compatibilidad: depende del año del coche, que se lee en el décimo carácter del VIN.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      slugs: ["protector-de-pantalla-mate-spigen-ez-fit-15-4"],
      nombres: ["Spigen EZ Fit 15,4\""],
      filas: [
        ["Instalación", "Bandeja de alineación automática"],
        ["Acabado", "Mate, antirreflejos y antihuellas"],
        ["Cristal", "AluminaCore 10H+"],
        ["Vale para", "Model 3 2019-2026 y Model Y 2019-2025"],
        ["No vale para", "Model Y 2026 ni Model 3 2027"],
      ],
    },
    tituloLista: "A favor y a tener en cuenta",
    comoElegir: [
      "A favor: la bandeja reduce el riesgo de colocarlo torcido.",
      "A favor: el mate quita reflejos con sol de frente.",
      "A tener en cuenta: un acabado mate suele suavizar algo la nitidez frente a uno brillante.",
      "Imprescindible: confirma que tu pantalla es de 15,4 pulgadas y mira el VIN.",
    ],
    bloques: [{ titulo: "Otros protectores de pantalla", categoria: "pantalla" }],
    preguntas: [{ pregunta: "¿Dónde veo el año de mi Tesla?", respuesta: "En el décimo carácter del VIN, que aparece en la app de Tesla y en la documentación del coche." }],
    destacada: { slug: "protectores-de-pantalla-para-tesla", texto: "Guía de protectores de pantalla" },
  },
  {
    slug: "review-inflador-astroai-para-tesla",
    titulo: "Inflador AstroAI de 12 V para Tesla: análisis y precio",
    h1: "Inflador AstroAI para llevar en el Tesla: análisis",
    descripcion: "Análisis del inflador digital AstroAI de 12 V: apagado automático, longitud del cable, tiempo de inflado que declara el vendedor y precio.",
    resumen: "Inflador con apagado automático para el frunk: datos, límites y precio.",
    intro: [
      "Un inflador en el maletero evita buscar una gasolinera por una presión baja, sobre todo cuando cambia la temperatura.",
      "Este se conecta a la toma de 12 V y se para al llegar a la presión que marques.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      slugs: ["inflador-digital-de-neumaticos-astroai"],
      nombres: ["AstroAI 12 V"],
      filas: [
        ["Alimentación", "Toma de 12 V"],
        ["Cable", "3 m"],
        ["Parada", "Automática al llegar a la presión elegida"],
        ["Extras", "Pantalla con presión en tiempo real y luz LED"],
        ["Velocidad declarada", "De 0 a 36 PSI en unos 5 min (185/55 R14)"],
      ],
    },
    tituloLista: "A favor y a tener en cuenta",
    comoElegir: [
      "A favor: marcas la presión y no tienes que vigilarlo.",
      "A tener en cuenta: las ruedas de un Tesla son bastante mayores que la del ejemplo del vendedor y tardará más.",
      "Comprueba que llega a las ruedas traseras desde la toma de 12 V de tu coche.",
      "Un inflador no repara un pinchazo: solo repone aire.",
    ],
    bloques: [{ titulo: "Otros compresores", buscar: "inflador|compresor de aire|compresor portátil" }],
    preguntas: [{ pregunta: "¿Qué presión pongo?", respuesta: "La que indica la etiqueta del marco de la puerta del conductor de tu coche, con las ruedas frías." }],
    destacada: { slug: "mejores-compresores-de-aire-para-tesla", texto: "Ver más compresores para Tesla" },
  },
  {
    slug: "cuanto-cuesta-equipar-un-tesla-model-y-juniper",
    titulo: "Cuánto cuesta equipar un Model Y Juniper: presupuesto real",
    h1: "Cuánto cuesta equipar un Tesla Model Y Juniper",
    descripcion: "Un presupuesto con productos concretos para el Model Y Juniper: alfombrillas, parasol, umbral, consola, cámaras y luz, con precio actual.",
    resumen: "Seis accesorios, su precio actual y en qué orden comprarlos.",
    version: "model-y-juniper",
    intro: [
      "Este es un ejemplo de equipamiento con seis accesorios para el Model Y Juniper. Abajo ves cada precio y la suma.",
      "No hace falta comprarlo todo de golpe: la lista va en orden de prioridad, primero lo que protege.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      suma: true,
      slugs: [
        "alfombrillas-completas-3w-para-model-y-juniper",
        "3w-protector-de-umbral-maletero-para-tesla-model-y-juniper-2025-2026",
        "parasol-de-techo-vion-para-model-y",
        "organizador-de-consola-central-wigoo",
        "spigen-protector-de-camara-lateral",
        "tira-led-para-el-maletero-delantero-vhuhseda",
      ],
      nombres: ["1. Alfombrillas 3W", "2. Umbral del maletero", "3. Parasol de techo", "4. Organizador Wigoo", "5. Cámaras laterales", "6. Luz del frunk"],
      filas: [],
    },
    comoElegir: [
      "Si el presupuesto es corto, empieza por las alfombrillas y el umbral: son lo que evita marcas.",
      "El parasol se nota en verano; en invierno puede esperar.",
      "Comprueba en cada ficha que nombre tu versión: las alfombrillas 3W son para el Juniper de cinco plazas.",
    ],
    bloques: [{ titulo: "Alternativas en alfombrillas", version: "model-y-juniper", categoria: "alfombrillas" }],
    preguntas: [{ pregunta: "¿Se puede equipar por menos?", respuesta: "Sí: cambiando alfombrillas u organizador por opciones más económicas del catálogo, o dejando la luz y el parasol para más adelante." }],
    destacada: { slug: "accesorios-imprescindibles-model-y-juniper", texto: "Accesorios imprescindibles del Juniper" },
  },
  {
    slug: "pack-model-3-highland-recien-estrenado",
    titulo: "Pack para tu Model 3 Highland recién estrenado (Amazon)",
    h1: "Pack de accesorios para un Model 3 Highland recién estrenado",
    descripcion: "Seis accesorios de Amazon para estrenar el Model 3 Highland: alfombrillas, pantalla, soporte, cámaras, consola y frunk. Añádelos a la cesta de una vez.",
    resumen: "Seis accesorios del Highland y un botón para meterlos todos en la cesta de Amazon.",
    version: "model-3-highland",
    intro: [
      "Lo que más se pide al estrenar un Model 3 Highland, en un solo lugar: primero lo que protege y después lo que hace el día a día más cómodo.",
      "Con el botón naranja los añades todos a tu cesta de Amazon y decides allí qué te quedas.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      suma: true,
      slugs: [
        "alfombrillas-delanteras-gafat-para-model-3-highland",
        "protector-de-pantalla-mate-spigen-ez-fit-15-4",
        "soporte-de-movil-de-aleacion-vion",
        "spigen-protector-de-camara-lateral",
        "spigen-tesla-organizador-de-almacenamiento-oculto-debajo-de-la-pantall",
        "tira-led-para-el-maletero-delantero-vhuhseda",
      ],
      nombres: ["1. Alfombrillas GAFAT", "2. Protector de pantalla Spigen", "3. Soporte de móvil VION", "4. Cubiertas de cámara Spigen", "5. Cajón oculto Spigen", "6. Luz del frunk"],
      filas: [],
    },
    comoElegir: [
      "Antes de pedir, revisa en cada ficha que nombre el Model 3 Highland (desde 2024).",
      "El protector de pantalla depende del VIN: no vale para el Model 3 de 2027.",
      "Si quieres gastar menos, empieza por las alfombrillas y el protector.",
    ],
    bloques: [{ titulo: "Más accesorios para el Highland", version: "model-3-highland", categoria: "organizacion" }],
    preguntas: [{ pregunta: "¿El botón compra algo?", respuesta: "No: solo añade los productos a tu cesta de Amazon. Ahí puedes quitar lo que no quieras antes de pagar." }],
    destacada: { slug: "accesorios-imprescindibles-model-3-highland", texto: "Guía de accesorios imprescindibles del Highland" },
  },
  {
    slug: "pack-viaje-e-invierno-para-tesla",
    titulo: "Pack de viaje e invierno para Tesla (Amazon)",
    h1: "Pack de viaje e invierno para tu Tesla",
    descripcion: "Inflador, cargador portátil Schuko, bolsa para el cable y parasol: lo que conviene llevar en el Tesla en invierno y en viajes largos, con precio actual.",
    resumen: "Lo que conviene llevar siempre en el coche, con un botón para la cesta de Amazon.",
    intro: [
      "En invierno baja la presión de las ruedas y en los viajes largos se agradece poder cargar en cualquier enchufe. Este pack junta lo básico para ir tranquilo.",
    ],
    aviso: SIN_PROBAR,
    comparativa: {
      suma: true,
      slugs: [
        "inflador-digital-de-neumaticos-astroai",
        "cargador-portatil-tipo-2-con-enchufe-schuko-y-pantalla-5-m",
        "bolsa-para-el-cable-de-carga",
        "parasol-de-parabrisas-de-doble-capa",
      ],
      nombres: ["1. Inflador AstroAI", "2. Cargador portátil Schuko", "3. Bolsa para el cable", "4. Parasol de parabrisas"],
      filas: [],
    },
    comoElegir: [
      "El cargador portátil es para salir del paso: un enchufe usado muchas horas debe revisarlo un electricista.",
      "Comprueba que el parasol nombre tu modelo.",
    ],
    bloques: [{ titulo: "Más accesorios de carga", categoria: "carga" }],
    preguntas: [{ pregunta: "¿El botón compra algo?", respuesta: "No: solo añade los productos a tu cesta de Amazon. Ahí puedes quitar lo que no quieras antes de pagar." }],
    destacada: { slug: "accesorios-tesla-para-invierno-frio-y-hielo", texto: "Guía de accesorios para el invierno" },
  },
];
