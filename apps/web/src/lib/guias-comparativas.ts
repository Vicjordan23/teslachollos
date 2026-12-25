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
    slug: "organizador-consola-tesla-flocado-abs-o-extension-spigen",
    titulo: "Organizador de consola Tesla: flocado, ABS o extensión Spigen",
    h1: "Organizador de la consola central del Tesla: flocado, ABS o extensión Spigen",
    descripcion: "Tres formas de ordenar la consola central del Model 3 Highland y el Model Y Juniper: bandeja flocada, bandeja rígida o extensión Spigen. Qué es cada una y para qué versión vale.",
    resumen: "Tres organizadores de consola que se comparan mucho: material, versión y para quién es cada uno.",
    intro: [
      "Son los tres organizadores de consola en los que más se ha pinchado esta semana en Chollesla, y no son iguales: dos son bandejas que se meten en el hueco de la consola y el tercero amplía el organizador por arriba.",
      "La diferencia práctica está en el material (forro flocado o plástico rígido) y en la versión del coche que nombra cada ficha.",
    ],
    aviso: SIN_PROBAR.replace("7 de diciembre", "16 de diciembre"),
    comparativa: {
      slugs: [
        "organizador-de-consola-central-con-flocado",
        "organizador-de-consola-central-para-model-3",
        "extension-del-organizador-de-consola-spigen",
      ],
      nombres: ["Bandeja flocada LANTU", "Bandeja rígida LANTU", "Extensión Spigen"],
      filas: [
        ["Qué es", "Caja con compartimentos para el hueco de la consola", "Caja de almacenamiento para el hueco de la consola", "Pieza que amplía el organizador de la consola"],
        ["Material", "Forro flocado", "ABS", "Antideslizante, acabado imitación fibra de carbono"],
        ["Contra ruidos", "El flocado evita que los objetos suenen", "Sin forro según la ficha", "Diseño antideslizante y silencioso"],
        ["Versión que nombra la ficha", "Model Y 2025-2026 y Model 3 2024-2026", "Model 3 2024-2026", "Model Y Juniper 2025-2026"],
        ["Para quién", "Quien lleva gafas, llaves o monedas sueltas", "Quien prefiere un plástico fácil de limpiar", "Quien ya tiene la consola ordenada y quiere más superficie"],
      ],
    },
    comoElegir: [
      "Mira primero la versión: las dos bandejas LANTU son para Highland (desde 2024) y Juniper (desde 2025); la extensión Spigen solo nombra el Juniper.",
      "Si te molesta el ruido de las cosas sueltas al acelerar o frenar, el forro flocado es la opción pensada para eso.",
      "El plástico rígido se limpia con un paño húmedo; el flocado acumula más polvo pero no hace ruido.",
      "Comprueba que no te quite el hueco que usas para vasos o botellas grandes.",
    ],
    bloques: [{ titulo: "Más organizadores para Tesla", categoria: "organizacion" }],
    preguntas: [
      { pregunta: "¿Valen para un Model 3 o Model Y anteriores?", respuesta: "No según sus fichas: las bandejas LANTU nombran el Model 3 de 2024 a 2026 y el Model Y de 2025 a 2026, y la extensión Spigen el Model Y Juniper. Para versiones anteriores busca uno que nombre tu año." },
      { pregunta: "¿Hace falta herramienta para montarlos?", respuesta: "Las fichas las describen como piezas a medida que se encajan en el hueco de la consola, sin obras. Confirma el modelo antes de pedir." },
    ],
    destacada: { slug: "organizador-consola-tesla-spigen-o-wigoo-comparativa", texto: "Otra comparativa: cajón oculto Spigen o piezas Wigoo" },
  },
  {
    slug: "alfombrillas-model-3-highland-suelo-maletero-y-consola",
    titulo: "Alfombrillas Model 3 Highland: suelo, maletero y consola",
    h1: "Alfombrillas para el Model 3 Highland: suelo, maletero y consola en un pack",
    descripcion: "Alfombrillas 3D todo clima, alfombrilla de maletero de TPE y alfombrilla de silicona para la consola del Model 3 Highland: qué cubre cada una y botón para llevarlas a la cesta.",
    resumen: "Las tres alfombrillas que más se miran para el Highland, juntas: qué protege cada una.",
    version: "model-3-highland",
    intro: [
      "El Model 3 Highland trae de serie unas alfombrillas básicas. Si vas a meter barro, nieve o arena, lo que más se pide es cambiar las del habitáculo por unas con bordes altos y añadir una para el maletero.",
      "Aquí tienes las tres en las que más se ha pinchado esta semana en Chollesla, cada una para una zona distinta. Con el botón naranja las añades a tu cesta de Amazon y decides allí cuáles te quedas.",
    ],
    aviso: SIN_PROBAR.replace("7 de diciembre", "16 de diciembre"),
    comparativa: {
      suma: true,
      slugs: [
        "alfombrillas-3d-de-3-piezas-todo-clima",
        "lantu-alfombrilla-del-maletero-para-tesla-model-3-2024-2026-alfombrill",
        "alfombrilla-de-silicona-antideslizante-para-la-consola-central-frani",
      ],
      nombres: ["1. Alfombrillas 3D (habitáculo)", "2. Alfombrilla de maletero LANTU", "3. Alfombrilla de consola frani"],
      filas: [],
    },
    comoElegir: [
      "Las tres fichas nombran el Model 3 de 2024 a 2026 (Highland). No sirven para el Model 3 anterior ni para el Model Y.",
      "Las de habitáculo son de TPE con bordes altos que retienen agua y suciedad: es lo que más se nota en invierno.",
      "La de maletero también es de TPE y se limpia sacándola y pasando agua.",
      "La de silicona de la consola es la más barata y la que menos se ve, pero evita que el móvil y las llaves se deslicen.",
      "Si tienes un Model Y Juniper, busca un set que nombre el Juniper: el de 10 piezas 3W incluye habitáculo y maletero, pero su ficha avisa de que no vale para el New Standard 2026.",
    ],
    bloques: [
      { titulo: "Más alfombrillas para el Highland", version: "model-3-highland", categoria: "alfombrillas" },
      { titulo: "Alfombrillas para el Model Y Juniper", version: "model-y-juniper", categoria: "alfombrillas" },
    ],
    preguntas: [
      { pregunta: "¿El botón compra algo?", respuesta: "No: solo añade los productos a tu cesta de Amazon. Ahí puedes quitar lo que no quieras antes de pagar." },
      { pregunta: "¿Valen para el Model 3 de antes de 2024?", respuesta: "No. Las tres fichas nombran el Model 3 de 2024 a 2026. Para el Model 3 anterior busca alfombrillas que nombren tu año." },
    ],
    destacada: { slug: "alfombrillas-para-tesla-model-3-y-model-y", texto: "Guía completa de alfombrillas para Tesla" },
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
  {
    "slug": "review-escobillas-cyberbeans-tesla-model-3",
    "titulo": "Escobillas CYBERBEANS para Tesla Model 3: análisis",
    "h1": "Escobillas limpiaparabrisas CYBERBEANS para Tesla Model 3",
    "descripcion": "Análisis de las escobillas CYBERBEANS 650 + 475 mm para Tesla Model 3: compatibilidad, material, montaje y qué revisar antes de pedirlas.",
    "resumen": "Juego de dos escobillas de silicona para Model 3: cuándo te vale y qué comprobar.",
    "intro": [
      "Unas escobillas gastadas dejan rayas y ruido justo cuando más falta hace ver bien. Este juego de CYBERBEANS trae las dos, de 650 y 475 mm, con tiras de silicona.",
      "Según el vendedor valen para Tesla Model 3 de 2017 a 2026, incluido el Highland. Son para Model 3: no las pidas para un Model Y."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 25 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "cyberbeans-escobillas-limpiaparabrisas-para-tesla-model-3-650-475-mm"
      ],
      "nombres": [
        "Escobillas CYBERBEANS"
      ],
      "filas": [
        [
          "Coche",
          "Tesla Model 3 de 2017 a 2026, incluido Highland"
        ],
        [
          "Contenido",
          "2 escobillas, de 650 y 475 mm"
        ],
        [
          "Material",
          "Goma de silicona con doble resorte de acero"
        ],
        [
          "Temperatura",
          "De -40 °C a 120 °C, según el vendedor"
        ],
        [
          "Brazos no válidos",
          "Los de gancho en U o en J"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: vienen las dos medidas en el mismo juego.",
      "A favor: según el vendedor la silicona repele el agua, limpia con poco ruido y se cambia en pocos segundos, sin herramientas.",
      "A tener en cuenta: las cifras de ruido, rozamiento y limpieza son del vendedor; no las hemos comprobado.",
      "A tener en cuenta: la ficha dice que no sirven para brazos con gancho en U o en J. Mira cómo engancha la tuya antes de comprar.",
      "A tener en cuenta: la ficha menciona también algunos Audi A3 y S3; para un Tesla, guíate por la compatibilidad con Model 3.",
      "Antes de montarlas, limpia el parabrisas de restos de grasa y quita la tira de plástico que protege la goma. El vendedor recomienda hacerlas funcionar en seco 5 minutos a velocidad media después de montarlas."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios de exterior",
        "categoria": "exterior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen para el Model Y?",
        "respuesta": "La ficha solo declara compatibilidad con Model 3 en Tesla, así que no las damos por válidas para el Model Y."
      },
      {
        "pregunta": "¿Sirven para el Model 3 Highland?",
        "respuesta": "Según el vendedor, sí: cubren el Model 3 de 2017 a 2026, incluida la serie Highland."
      }
    ]
  },
  {
    slug: "review-cubierta-salpicadero-cyberbeans-tesla",
    titulo: "Cubierta de salpicadero CYBERBEANS para Tesla: análisis",
    h1: "Cubierta de salpicadero CYBERBEANS para Model 3 Highland y Model Y Juniper",
    descripcion: "Análisis de la cubierta de salpicadero CYBERBEANS para Tesla Model 3 Highland y Model Y Juniper: material, sujeción, qué versión te vale y precio actual.",
    resumen: "Funda de tacto ante contra los reflejos del salpicadero: cuál es la tuya y qué mirar antes de pedirla.",
    intro: [
      "Los reflejos en el parabrisas y el salpicadero ardiendo después de horas al sol son dos quejas de cualquiera que aparque en la calle. Esta cubierta de CYBERBEANS intenta resolver las dos cosas: es una funda negra de microfibra tipo ante que se apoya encima, sin pegamento.",
      "Merece la pena mirarla si conduces mucho de día o dejas el coche al sol. Si aparcas en garaje y no te molestan los reflejos, es un accesorio más estético que necesario.",
    ],
    aviso: "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    comparativa: {
      slugs: ["cyberbeans-cubierta-de-salpicadero-para-tesla-model-3-highland-2024-20", "cyberbeans-cubierta-de-salpicadero-para-tesla-model-y-juniper-2025-202"],
      nombres: ["Para Model 3 Highland", "Para Model Y Juniper"],
      filas: [
        ["Coche", "Model 3 Highland (2024-2026)", "Model Y Juniper (2025-2026)"],
        ["Material", "Microfibra tipo ante, negra", "Microfibra tipo ante, negra"],
        ["Sujeción", "Base antideslizante, sin adhesivos", "Base antideslizante, sin pegamento ni cinta"],
        ["Rejillas y sensores", "Sigue las curvas y deja libres sensores y ventilación", "Con los recortes para rejillas y sensores"],
        ["Limpieza", "Paño seco o ligeramente húmedo", "Paño seco o ligeramente húmedo"],
      ],
    },
    tituloLista: "A favor y a tener en cuenta",
    comoElegir: [
      "A favor: según el vendedor reduce los reflejos, frena los rayos UV sobre el salpicadero original y ayuda a que acumule menos calor.",
      "A favor: se quita cuando quieras, porque no va pegada.",
      "A tener en cuenta: son dos piezas distintas. La de Model 3 no vale para Model Y, ni ninguna de las dos para los modelos anteriores a Highland o Juniper.",
      "A tener en cuenta: cambia el aspecto del salpicadero; si te gusta el acabado de serie, piénsalo.",
      "Al colocarla, comprueba que quede plana, sin tapar sensores y sin nada añadido encima de la zona del airbag del acompañante.",
    ],
    bloques: [{ titulo: "Más accesorios de interior", categoria: "interior" }],
    preguntas: [
      { pregunta: "¿Hay que pegarla?", respuesta: "No. Según el vendedor la base antideslizante la mantiene en su sitio sin adhesivos." },
      { pregunta: "¿Huele al sacarla?", respuesta: "El vendedor dice que el material se ha elegido para que el olor a nuevo sea mínimo. No lo hemos comprobado." },
    ],
  },
  {
    "slug": "review-cubrepedales-aluminio-tesla-model-3-model-y",
    "titulo": "Cubrepedales de aluminio para Tesla Model 3 y Model Y",
    "h1": "Cubrepedales de aluminio para Tesla Model 3 y Model Y",
    "descripcion": "Análisis de los cubrepedales de aluminio para Tesla Model 3 y Model Y: compatibilidad, montaje, agarre y qué revisar antes de conducir.",
    "resumen": "Aluminio con tiras de goma: cómo se montan y qué comprobar.",
    "intro": [
      "Los pedales de serie son de goma negra y discretos. Este juego cambia la tapa del acelerador y la del freno por unas de aluminio con tiras de goma.",
      "Es un cambio sobre todo estético. Como afecta a los pedales, lo importante es montarlo bien."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "cubrepedales-antideslizantes-de-aluminio"
      ],
      "nombres": [
        "Cubrepedales de aluminio"
      ],
      "filas": [
        [
          "Coches",
          "Model 3 y Model Y desde 2020, incluidos Highland y Juniper"
        ],
        [
          "Piezas",
          "Acelerador y freno, color plata"
        ],
        [
          "Material",
          "Aluminio con tiras de goma negras"
        ],
        [
          "Montaje",
          "Se quita la goma original del freno y se coloca el cubrepedal a presión"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: las tiras de goma buscan que el pie no resbale, según el vendedor.",
      "A favor: no hay que taladrar.",
      "A tener en cuenta: hay que retirar la goma original del freno para montarlo.",
      "A tener en cuenta: antes de arrancar comprueba a mano que ninguna pieza se mueve ni roza, y repítelo de vez en cuando."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen para Highland y Juniper?",
        "respuesta": "Sí, según el vendedor. Comprueba tu modelo antes de comprar."
      },
      {
        "pregunta": "¿Hace falta herramienta?",
        "respuesta": "La ficha describe un montaje a presión, sin taladrar."
      }
    ]
  },
  {
    "slug": "review-parasoles-laterales-zatooto-tesla-model-y",
    "titulo": "Parasoles laterales ZATOOTO para Tesla Model Y: análisis",
    "h1": "Parasoles laterales ZATOOTO para Tesla Model Y: análisis",
    "descripcion": "Parasoles laterales traseros ZATOOTO para Tesla Model Y: adhesión electrostática, semitransparentes, compatibilidad y qué mirar antes.",
    "resumen": "Dos láminas sin pegamento para las ventanillas traseras.",
    "intro": [
      "El sol entra de lleno por las ventanillas traseras, justo donde van los niños o la mascota. Estos parasoles son dos piezas de malla que se adhieren al cristal por electricidad estática.",
      "No oscurecen del todo: son semitransparentes para que se siga viendo fuera."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "zatooto-parasols-lateral-para-tesla-model-y-2020-2024-juniper-camping"
      ],
      "nombres": [
        "ZATOOTO laterales (2 piezas)"
      ],
      "filas": [
        [
          "Coches",
          "Model Y 2020-2024; el vendedor indica también Juniper"
        ],
        [
          "Ventanillas",
          "Laterales traseras"
        ],
        [
          "Sujeción",
          "Adhesión electrostática, sin pegamento ni ventosas"
        ],
        [
          "Material",
          "Malla de PVC semitransparente"
        ],
        [
          "Incluye",
          "Bolsa de almacenamiento"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: se ponen y se quitan en segundos y no dejan residuos, según el vendedor.",
      "A favor: dejan ver el exterior.",
      "A tener en cuenta: la ficha habla del Model Y 2020-2024 para el ajuste: si tienes Juniper, confírmalo antes de pedirlo.",
      "A tener en cuenta: la adherencia estática necesita el cristal limpio.",
      "A tener en cuenta: el vendedor indica usarlos solo con el coche aparcado y no abrir ni cerrar la ventanilla mientras están puestos."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Se pueden llevar puestos en marcha?",
        "respuesta": "No. El vendedor indica usarlos solo con el vehículo estacionado y sin abrir ni cerrar la ventanilla."
      },
      {
        "pregunta": "¿Oscurecen mucho?",
        "respuesta": "No son opacos: reducen la luz y la radiación UV sin tapar la vista."
      },
      {
        "pregunta": "¿Se pueden reutilizar?",
        "respuesta": "Sí, según el vendedor se despegan y se vuelven a colocar."
      }
    ]
  },
  {
    "slug": "review-bandeja-reposabrazos-spigen-tesla",
    "titulo": "Bandeja Spigen para consola y reposabrazos Tesla: análisis",
    "h1": "Bandeja Spigen para consola y reposabrazos Tesla: análisis",
    "descripcion": "Bandeja organizadora Spigen para la consola central de Tesla Model 3 Highland y Model Y Juniper: compatibilidad, materiales y uso.",
    "resumen": "Orden dentro del reposabrazos para Highland y Juniper.",
    "intro": [
      "El hueco bajo el reposabrazos es profundo y todo acaba en el fondo. La bandeja de Spigen añade un nivel superior para lo pequeño.",
      "Está pensada solo para las generaciones nuevas."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "bandeja-organizadora-con-reposabrazos-spigen"
      ],
      "nombres": [
        "Bandeja Spigen"
      ],
      "filas": [
        [
          "Coches",
          "Model 3 Highland y Model Y Juniper"
        ],
        [
          "Material",
          "Policarbonato rígido con detalles de fibra de carbono"
        ],
        [
          "Interior",
          "Acolchado de silicona contra ruidos"
        ],
        [
          "Cables",
          "Dos orificios para pasarlos por debajo"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: el acolchado de silicona busca que las cosas no suenen.",
      "A favor: deja pasar cables de carga.",
      "A tener en cuenta: no vale para Model 3 o Model Y anteriores a las actualizaciones.",
      "A tener en cuenta: quita algo de altura libre en el hueco: mira qué objetos altos sueles guardar."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "asientos"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Hay que atornillar algo?",
        "respuesta": "No: se coloca en su sitio a medida."
      },
      {
        "pregunta": "¿Se puede lavar?",
        "respuesta": "El vendedor indica que usa materiales lavables."
      }
    ]
  },
  {
    "slug": "review-funda-volante-tsldrv-tesla-juniper-highland",
    "titulo": "Funda de volante TSLDRV para Tesla Juniper y Highland",
    "h1": "Funda de volante TSLDRV para Tesla Juniper y Highland",
    "descripcion": "Análisis de la funda de volante TSLDRV de microfibra para Tesla Model Y Juniper y Model 3 Highland: ajuste, material y colocación.",
    "resumen": "Funda de tacto napa para proteger el volante nuevo.",
    "intro": [
      "El volante es lo que más se toca y lo que antes se marca. Esta funda de microfibra tipo napa lo cubre sin modificar nada.",
      "Es específica de la forma del volante nuevo."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "tsldrv-funda-para-volante-de-piel-de-napa-para-tesla-model-y-juniper-a"
      ],
      "nombres": [
        "Funda TSLDRV"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper y Model 3 Highland"
        ],
        [
          "Material",
          "Microfibra con tacto de piel napa, antideslizante"
        ],
        [
          "Protege de",
          "Arañazos, rayos UV y desgaste"
        ],
        [
          "Montaje",
          "Se coloca y se ajusta a mano"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: el vendedor destaca el agarre incluso con las manos húmedas.",
      "A favor: se puede quitar sin dejar marcas en condiciones normales de uso.",
      "A tener en cuenta: no vale para las versiones anteriores del Model 3 y Model Y.",
      "A tener en cuenta: comprueba que queda tensa y no gira sobre el aro antes de conducir."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "volante"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Tapa los botones?",
        "respuesta": "La ficha la describe como hecha a medida del volante nuevo; revisa al colocarla que todos los mandos quedan libres."
      },
      {
        "pregunta": "¿Sirve en verano?",
        "respuesta": "El vendedor afirma que se mantiene fresca en verano y cálida en invierno. No lo hemos comprobado."
      }
    ]
  },
  {
    "slug": "review-protectores-umbral-3w-tesla-model-y-juniper",
    "titulo": "Protectores de umbral 3W para Model Y Juniper: análisis",
    "h1": "Protectores de umbral 3W para Model Y Juniper: análisis",
    "descripcion": "Juego de 9 protectores de umbral 3W de TPE para Tesla Model Y Juniper: qué cubren, cómo se fijan y cómo se limpian.",
    "resumen": "Nueve piezas de TPE para las zonas que más se rozan.",
    "intro": [
      "Al subir y bajar, los zapatos acaban marcando los umbrales. Este juego de 3W cubre esas zonas con piezas de TPE cortadas a medida.",
      "Si lo tuyo es solo el borde del maletero, hay piezas sueltas más sencillas."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "3w-protectores-de-umbral-para-tesla-model-y-juniper-2025-2027"
      ],
      "nombres": [
        "3W umbrales (9 piezas)"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper 2025-2027"
        ],
        [
          "Piezas",
          "9"
        ],
        [
          "Material",
          "TPE resistente a arañazos"
        ],
        [
          "Fijación",
          "Velcro adhesivo; las interiores se encajan en los bordes"
        ],
        [
          "Limpieza",
          "Paño húmedo"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: se montan sin herramientas ni taladros.",
      "A favor: se pueden retirar.",
      "A tener en cuenta: es solo para Juniper.",
      "A tener en cuenta: limpia bien la superficie antes de pegar el velcro para que agarre."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "exterior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Dañan el coche al quitarlos?",
        "respuesta": "El vendedor indica que la fijación por velcro no causa daños."
      },
      {
        "pregunta": "¿Valen para el Model Y anterior?",
        "respuesta": "No, están medidos para el Juniper."
      }
    ]
  },
  {
    "slug": "review-alfombrillas-lantu-model-y-juniper-premium",
    "titulo": "Alfombrillas LANTU para Model Y Juniper con maletero",
    "h1": "Alfombrillas LANTU para Model Y Juniper con maletero",
    "descripcion": "Juego LANTU de 6 alfombrillas TPE y maletero para Tesla Model Y Juniper Premium y Performance: capas, bordes y compatibilidad.",
    "resumen": "Seis piezas con borde alto para habitáculo y maletero.",
    "intro": [
      "Las alfombrillas de serie son de moqueta. Este juego de LANTU las cubre con TPE y borde elevado para agua y barro, maletero incluido.",
      "Antes de pedirlo hay que mirar la versión exacta del coche."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "juego-de-6-alfombrillas-y-alfombrilla-de-maletero"
      ],
      "nombres": [
        "LANTU (6 piezas)"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper Premium y Performance (2025-2026)"
        ],
        [
          "No vale para",
          "Model Y Standard de tracción trasera"
        ],
        [
          "Piezas",
          "6, maletero incluido"
        ],
        [
          "Material",
          "Tres capas: TPE, XPE y base con agarre"
        ],
        [
          "Limpieza",
          "Con agua"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los bordes altos retienen líquidos.",
      "A favor: la capa intermedia busca reducir ruido y vibración.",
      "A tener en cuenta: no es compatible con el Standard: comprueba tu acabado.",
      "A tener en cuenta: revisa que la del conductor queda fija y no alcanza los pedales."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "alfombrillas"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Huelen?",
        "respuesta": "El vendedor indica que el TPE es reciclable y seguro; del olor no damos fe porque no las hemos probado."
      },
      {
        "pregunta": "¿Incluye el maletero delantero?",
        "respuesta": "Revisa las fotos de la ficha: el vendedor habla de habitáculo y maletero, 6 piezas en total."
      }
    ]
  },
  {
    "slug": "review-alfombrillas-3w-model-y-juniper",
    "titulo": "Alfombrillas 3W para Tesla Model Y Juniper: análisis",
    "h1": "Alfombrillas 3W para Tesla Model Y Juniper: análisis",
    "descripcion": "Alfombrillas 3W de TPE para Tesla Model Y Juniper Premium, Performance y Standard 2026: material, ajuste y limpieza.",
    "resumen": "TPE para todo el año, también para el Standard 2026.",
    "intro": [
      "3W hace alfombrillas a medida de TPE para el Juniper. Su punto a favor sobre otros juegos es que también cubre el Standard de 2026.",
      "Si buscas cubrir además todos los huecos del maletero, mira el número de piezas antes."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "3w-alfombrillas-para-tesla-model-y-juniper-2025-2026-standard-2026"
      ],
      "nombres": [
        "Alfombrillas 3W"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper Premium y Performance 2025-2027 y Standard 2026-2027"
        ],
        [
          "Material",
          "TPE (Thorex), antideslizante"
        ],
        [
          "Clima",
          "Lluvia, nieve, barro y sal"
        ],
        [
          "Limpieza",
          "Manguera o paño húmedo"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: se lavan en minutos.",
      "A favor: compatibles con varias versiones del Juniper.",
      "A tener en cuenta: confirma en la ficha qué piezas trae la variante que eliges.",
      "A tener en cuenta: no valen para el Model Y anterior."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "alfombrillas"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Sirven para el Standard?",
        "respuesta": "Sí, para el Standard 2026-2027 según el vendedor."
      },
      {
        "pregunta": "¿Se mueven?",
        "respuesta": "La ficha las describe como antideslizantes. Comprueba la del conductor cada cierto tiempo."
      }
    ]
  },
  {
    "slug": "alfombrillas-tesla-model-y-juniper-comparativa",
    "titulo": "Alfombrillas para Model Y Juniper: comparativa de tres juegos",
    "h1": "Alfombrillas para Model Y Juniper: comparativa de tres juegos",
    "descripcion": "Comparamos tres juegos de alfombrillas para Tesla Model Y Juniper: LANTU, 3W y CYBERBEANS. Versiones compatibles, piezas y material.",
    "resumen": "LANTU, 3W y CYBERBEANS, frente a frente con sus fichas.",
    "intro": [
      "Los tres juegos son de TPE y hechos a medida. La diferencia está en las versiones que admiten y en las piezas que traen.",
      "Regla rápida: mira primero si tu coche es Premium, Performance o Standard."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "juego-de-6-alfombrillas-y-alfombrilla-de-maletero",
        "3w-alfombrillas-para-tesla-model-y-juniper-2025-2026-standard-2026",
        "set-de-6-alfombrillas-para-model-y-juniper"
      ],
      "nombres": [
        "LANTU",
        "3W",
        "CYBERBEANS"
      ],
      "filas": [
        [
          "Versiones",
          "Premium y Performance",
          "Premium, Performance y Standard 2026",
          "Juniper 2025-2026"
        ],
        [
          "Piezas",
          "6 con maletero",
          "Según variante",
          "6: habitáculo, frunk, maletero y hueco inferior"
        ],
        [
          "Material",
          "TPE, XPE y base",
          "TPE",
          "TPE inyectado"
        ],
        [
          "Detalle propio",
          "Tres capas",
          "Admite Standard",
          "Reposapiés de aluminio en la del conductor"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los tres tienen borde para retener agua y suciedad.",
      "A favor: CYBERBEANS incluye el maletero delantero; 3W es la opción para el Standard.",
      "A tener en cuenta: LANTU no vale para el Standard de tracción trasera.",
      "A tener en cuenta: en los tres, revisa que la alfombrilla del conductor no se desplace."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "alfombrillas"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cuál cubre más?",
        "respuesta": "Por las piezas declaradas, CYBERBEANS incluye además maletero delantero y hueco inferior."
      },
      {
        "pregunta": "¿Cuál para un Standard?",
        "respuesta": "De estos tres, 3W lo indica de forma expresa."
      }
    ]
  },
  {
    "slug": "parasol-de-techo-tesla-model-y-juniper-comparativa",
    "titulo": "Parasol de techo para Model Y Juniper: Ywooon o VION",
    "h1": "Parasol de techo para Model Y Juniper: Ywooon o VION",
    "descripcion": "Comparativa de parasoles de techo para Tesla Model Y Juniper: Ywooon y VION. Capas, fijación, plegado y qué cubre cada uno.",
    "resumen": "Dos opciones para que el techo de cristal caliente menos.",
    "intro": [
      "El techo de cristal da luz, y en verano también calor. Estos dos parasoles se fijan por dentro y se guardan en una bolsa.",
      "Uno prioriza reflejar el sol; el otro, no dejar pasar luz."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "ywooon-parasol-techo-para-tesla-model-y-2025-2026-juniper-accesorios-n",
        "parasol-de-techo-vion"
      ],
      "nombres": [
        "Ywooon",
        "VION"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper (no el 2020-2024)",
          "Model Y Juniper"
        ],
        [
          "Enfoque",
          "Capa plateada reflectante",
          "Doble capa, oscurecimiento total"
        ],
        [
          "Estructura",
          "Aro de acero con memoria",
          "Acero con memoria e imanes entre paneles"
        ],
        [
          "Incluye",
          "Bolsa de almacenamiento",
          "Parasol delantero y trasero, bolsa y clips"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los dos se pliegan y se guardan.",
      "A favor: VION busca no dejar huecos gracias a los imanes.",
      "A tener en cuenta: las cifras de protección y temperatura son del vendedor, no las hemos medido.",
      "A tener en cuenta: ninguno vale para el Model Y anterior al Juniper."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cuál oscurece más?",
        "respuesta": "VION declara que no deja pasar luz."
      },
      {
        "pregunta": "¿Hay que taladrar?",
        "respuesta": "No."
      }
    ]
  },
  {
    "slug": "protectores-de-umbral-tesla-model-y-juniper-puertas-o-maletero",
    "titulo": "Protectores de umbral Model Y Juniper: puertas o maletero",
    "h1": "Protectores de umbral Model Y Juniper: puertas o maletero",
    "descripcion": "Qué protector de umbral elegir en el Tesla Model Y Juniper: el juego 3W para las puertas o el de Spigen para el borde del maletero.",
    "resumen": "No protegen lo mismo: elige según dónde se te raya el coche.",
    "intro": [
      "Aquí no hay un ganador: el juego de 3W se centra en los umbrales del habitáculo y el de Spigen en el borde de carga del maletero.",
      "Si cargas maletas, bici o carrito, mira el maletero; si suben niños, las puertas."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "3w-protectores-de-umbral-para-tesla-model-y-juniper-2025-2027",
        "protector-de-umbral-del-maletero-spigen"
      ],
      "nombres": [
        "3W (juego de 9)",
        "Spigen (maletero)"
      ],
      "filas": [
        [
          "Zona",
          "Umbrales de puertas y bordes",
          "Umbral de gamuza del maletero"
        ],
        [
          "Versiones",
          "Juniper 2025-2027",
          "Premium y Performance 2025-2026"
        ],
        [
          "Material",
          "TPE",
          "TPE"
        ],
        [
          "Fijación",
          "Velcro y encaje",
          "Velcro y bajo la goma del maletero"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los dos se montan sin herramientas.",
      "A favor: se pueden combinar si revisas que no se solapen.",
      "A tener en cuenta: Spigen indica solo Premium y Performance.",
      "A tener en cuenta: limpia la zona antes de fijar el velcro."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "exterior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Puedo poner los dos?",
        "respuesta": "Cubren zonas distintas; mira en las fotos del juego 3W si ya incluye pieza para el maletero."
      },
      {
        "pregunta": "¿Valen para Model 3?",
        "respuesta": "No, son para Model Y Juniper."
      }
    ]
  },
  {
    "slug": "organizador-consola-tesla-comparativa-spigen-lantu",
    "titulo": "Organizador de consola Tesla: Spigen o LANTU",
    "h1": "Organizador de consola Tesla: Spigen o LANTU",
    "descripcion": "Comparativa de organizadores de consola central para Tesla: bandeja Spigen frente a organizador LANTU. Modelos, material y uso.",
    "resumen": "Dos formas de ordenar la consola central.",
    "intro": [
      "Los dos sirven para que cables, gafas y monedas no anden sueltos. Cambian el material y los coches que admiten.",
      "Antes de elegir, mira el año de tu coche."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "bandeja-organizadora-con-reposabrazos-spigen",
        "organizador-de-consola-central-para-model-3"
      ],
      "nombres": [
        "Spigen",
        "LANTU"
      ],
      "filas": [
        [
          "Coches",
          "Model 3 Highland y Model Y Juniper",
          "Model 3 2024-2026 y Model Y 2025-2026"
        ],
        [
          "Material",
          "Policarbonato y silicona",
          "ABS y silicona, con flocado"
        ],
        [
          "Montaje",
          "Sin herramientas",
          "Sin herramientas"
        ],
        [
          "Detalle propio",
          "Pasacables",
          "Garantía de 24 meses declarada"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los dos se colocan en un minuto y se pueden sacar para limpiar.",
      "A tener en cuenta: ninguno está pensado para modelos anteriores.",
      "A tener en cuenta: comprueba en las fotos qué hueco ocupa cada uno para no comprar el que no necesitas."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "asientos"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cuál es más silencioso?",
        "respuesta": "Los dos declaran silicona para evitar ruidos; no lo hemos comparado."
      },
      {
        "pregunta": "¿Sirven para un Model 3 de 2021?",
        "respuesta": "No."
      }
    ]
  },
  {
    "slug": "aleron-tesla-model-y-juniper-o-model-3-highland",
    "titulo": "Alerón para Tesla: Model Y Juniper o Model 3 Highland",
    "h1": "Alerón para Tesla: Model Y Juniper o Model 3 Highland",
    "descripcion": "Dos alerones adhesivos para Tesla: TOPABYTE para Model Y Juniper y uno con acabado fibra de carbono para Model 3. Cómo elegir y montar.",
    "resumen": "Cada alerón es para un coche: esto es lo que hay que mirar.",
    "intro": [
      "Un alerón es el cambio exterior más visible que se puede hacer sin taladrar. Lo primero es que sea el de tu carrocería.",
      "Los dos van pegados con cinta adhesiva."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "topabyte-aleron-spoiler-para-tesla-model-y-juniper-2025-2026",
        "aleron-trasero-para-tesla-para-model-3-y-2020-2025-para-model3-highlan"
      ],
      "nombres": [
        "TOPABYTE",
        "Acabado carbono"
      ],
      "filas": [
        [
          "Coche",
          "Model Y Juniper 2025-2026",
          "Model 3 (incluido Highland 2024)"
        ],
        [
          "Material",
          "ABS",
          "ABS con aspecto de fibra de carbono"
        ],
        [
          "Montaje",
          "Cinta adhesiva",
          "Cinta adhesiva, sin taladrar"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: se montan sin agujeros.",
      "A tener en cuenta: pega con el coche limpio y seco; con menos de 10 °C el vendedor de TOPABYTE recomienda calentar el adhesivo y no mojarlo en 48 horas.",
      "A tener en cuenta: las mejoras de aerodinámica o consumo que anuncian las fichas no están verificadas: cómpralo por estética.",
      "A tener en cuenta: la ficha del acabado carbono mezcla modelos y años: confirma la variante antes de pagar."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "exterior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿El carbono es real?",
        "respuesta": "No: es plástico ABS con aspecto de fibra de carbono."
      },
      {
        "pregunta": "¿Se puede quitar?",
        "respuesta": "Va con adhesivo; retirarlo con calor y paciencia reduce el riesgo de marcas."
      }
    ]
  },
  {
    "slug": "cargador-tesla-wall-connector-o-cable-schuko",
    "titulo": "Cargar el Tesla en casa: Wall Connector o cable Schuko",
    "h1": "Cargar el Tesla en casa: Wall Connector o cable Schuko",
    "descripcion": "Wall Connector de Tesla frente a dos cargadores portátiles con enchufe Schuko: potencia, cable, instalación y cuándo conviene cada uno.",
    "resumen": "Punto de pared o enchufe normal: en qué se diferencian.",
    "intro": [
      "La diferencia principal es la velocidad. Un cable con enchufe doméstico ronda los 3,6 kW; un punto de pared puede dar bastante más si la instalación y el coche lo admiten.",
      "El portátil vale para pocos kilómetros al día o como reserva; para cargar a diario, lo razonable es el punto de pared."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "tesla-wall-connector-cargador-de-pared-tipo-2-de-hasta-22-kw",
        "cargador-portatil-tipo-2-con-enchufe-schuko-y-pantalla-5-m",
        "cargador-portatil-tipo-2-schuko-con-bolsa-de-transporte-6-m"
      ],
      "nombres": [
        "Wall Connector",
        "VDL portátil",
        "EVSEdesigner portátil"
      ],
      "filas": [
        [
          "Potencia máxima",
          "Hasta 22 kW",
          "3,68 kW (6-16 A)",
          "3,6 kW (10, 13 o 16 A)"
        ],
        [
          "Cable",
          "7,3 m",
          "5 m",
          "6 m"
        ],
        [
          "Instalación",
          "Fija, por un instalador",
          "Enchufe Schuko",
          "Enchufe Schuko"
        ],
        [
          "Protección declarada",
          "Interior y exterior",
          "IP65",
          "IP66"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: el Wall Connector se gestiona desde la aplicación de Tesla.",
      "A favor: los portátiles no requieren obra y caben en el maletero.",
      "A tener en cuenta: tu coche limita la potencia en alterna: comprueba el máximo antes de pagar por 22 kW.",
      "A tener en cuenta: cargar muchas horas en un Schuko exige un enchufe e instalación en buen estado; ante la duda, que lo revise un electricista."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "carga"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Necesito instalador para el Wall Connector?",
        "respuesta": "Sí, es una instalación fija y debe hacerla un profesional autorizado."
      },
      {
        "pregunta": "¿Sirven para otras marcas?",
        "respuesta": "Los tres declaran conector Tipo 2."
      }
    ]
  },
  {
    "slug": "organizador-maletero-tesla-model-y-juniper-comparativa",
    "titulo": "Organizador de maletero Tesla: Spigen o bandeja GAFAT",
    "h1": "Organizador de maletero Tesla: Spigen o bandeja GAFAT",
    "descripcion": "Comparativa de organizadores para el maletero del Tesla Model Y Juniper: caja plegable de Spigen o bandeja lateral de GAFAT.",
    "resumen": "Caja plegable o bandeja lateral a medida.",
    "intro": [
      "Son dos ideas distintas: una caja que se monta y se pliega, y una bandeja que encaja en el lateral del maletero.",
      "La caja sirve para la compra; la bandeja, para lo que va siempre en el coche."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "spigen-tesla-model-y-2025-juniper-y-model-3-2024-highland-2025-organiz",
        "gafat-tesla-model-y-juniper-standard-2025-2026-2027-organizador-de-mal"
      ],
      "nombres": [
        "Spigen plegable",
        "GAFAT lateral"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper y Model 3 Highland",
          "Model Y Juniper (Standard, Premium y Performance)"
        ],
        [
          "Formato",
          "Caja plegable con dos divisores y asas",
          "Bandeja de lateral con tapa"
        ],
        [
          "Material",
          "Acabado fibra de carbono",
          "TPE impermeable"
        ],
        [
          "Sujeción",
          "Velcro",
          "Encaje a medida"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: la de Spigen se aplana cuando no se usa.",
      "A favor: la de GAFAT aprovecha un hueco que suele quedar vacío.",
      "A tener en cuenta: GAFAT no está indicada para Model 3.",
      "A tener en cuenta: las dos ocupan sitio: piensa qué vas a guardar."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "organizacion"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Se pueden usar a la vez?",
        "respuesta": "Sí, van en zonas distintas."
      },
      {
        "pregunta": "¿Aguantan líquidos?",
        "respuesta": "GAFAT declara TPE impermeable; Spigen no lo indica."
      }
    ]
  },
  {
    "slug": "protector-de-pantalla-tesla-model-y-sktu-o-cyberbeans",
    "titulo": "Protector de pantalla Tesla 16 + 8: SKTU o CYBERBEANS",
    "h1": "Protector de pantalla Tesla 16 + 8: SKTU o CYBERBEANS",
    "descripcion": "Comparativa de protectores de pantalla de 16 y 8 pulgadas para Tesla: SKTU y CYBERBEANS. Compatibilidad, cristal templado y qué medir.",
    "resumen": "Dos juegos de cristal templado para la pantalla central y la trasera.",
    "intro": [
      "Los dos juegos traen dos cristales: el de la pantalla central de 16 pulgadas y el de la trasera de 8. La clave es que el tamaño coincida con tu coche.",
      "Hay Tesla con pantalla de 15,4 pulgadas: para ellos estos juegos no valen."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "protectores-de-pantalla-sktu-2-unidades",
        "cyberbeans-protector-de-pantalla-de-16-8-pulgadas-para-tesla-model-y-2"
      ],
      "nombres": [
        "SKTU",
        "CYBERBEANS"
      ],
      "filas": [
        [
          "Coches según el vendedor",
          "Model Y Performance y Long Wheelbase 2025-2026",
          "Model Y 2026 (catálogo: Model 3 y Y 2025-2026)"
        ],
        [
          "Medidas",
          "16 + 8 pulgadas",
          "16 + 8 pulgadas"
        ],
        [
          "Cristal",
          "Templado 9H, 0,23 mm",
          "Templado 9H"
        ],
        [
          "Detalle propio",
          "Antirreflejos",
          "Alta definición"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: los dos protegen de arañazos las dos pantallas.",
      "A favor: SKTU declara acabado antirreflejos.",
      "A tener en cuenta: mide la diagonal de tu pantalla antes de pedir: con 15,4 pulgadas no sirven.",
      "A tener en cuenta: coloca el cristal con el coche limpio y sin polvo."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "pantalla"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cambia el tacto?",
        "respuesta": "Los vendedores dicen que no afecta a la sensibilidad; no lo hemos comprobado."
      },
      {
        "pregunta": "¿Valen para Highland?",
        "respuesta": "Si tu pantalla es de 15,4 pulgadas, no."
      }
    ]
  },
  {
    "slug": "parasol-tesla-ventanillas-traseras-o-parabrisas",
    "titulo": "Parasol para Tesla: ventanillas traseras o parabrisas",
    "h1": "Parasol para Tesla: ventanillas traseras o parabrisas",
    "descripcion": "Qué parasol necesitas en tu Tesla: láminas laterales traseras ZATOOTO o parasol de parabrisas tipo paraguas con protector de volante.",
    "resumen": "No cubren lo mismo: elige según por dónde entra el sol.",
    "intro": [
      "Uno va en las ventanillas traseras y el otro tapa el parabrisas. Los dos son para usar con el coche aparcado: el vendedor de ZATOOTO lo indica así para sus láminas.",
      "Si quieres proteger las plazas traseras mientras el coche está parado, los laterales; si el problema es el volante ardiendo, el del parabrisas."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 12 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "zatooto-parasols-lateral-para-tesla-model-y-2020-2024-juniper-camping",
        "parasol-plegable-tipo-paraguas-protector-de-volante-anticalor-pack-2-e"
      ],
      "nombres": [
        "ZATOOTO laterales",
        "Paraguas + volante"
      ],
      "filas": [
        [
          "Zona",
          "Ventanillas laterales traseras",
          "Parabrisas y volante"
        ],
        [
          "Cuándo se usa",
          "Solo aparcado",
          "Solo aparcado"
        ],
        [
          "Coches",
          "Model Y (confirma si es Juniper)",
          "Universal"
        ],
        [
          "Sujeción",
          "Adhesión electrostática",
          "Se abre como un paraguas"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: se pueden combinar porque van en sitios distintos.",
      "A tener en cuenta: mide tu parabrisas antes de pedir el de tipo paraguas (140 x 80 cm según su ficha).",
      "A tener en cuenta: no conduzcas con ninguno de los dos puesto.",
      "A tener en cuenta: según el vendedor, no abras ni cierres la ventanilla con los laterales puestos, para que no queden atrapados en la ranura."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cuál reduce más el calor?",
        "respuesta": "El parabrisas es la superficie grande por la que entra el sol al aparcar; no hemos medido temperaturas."
      },
      {
        "pregunta": "¿Valen para Model 3?",
        "respuesta": "El de paraguas es universal; los laterales son de Model Y."
      }
    ]
  },
  {
    "slug": "review-alfombrillas-3d-lantu-tesla-model-3-highland",
    "titulo": "Alfombrillas 3D LANTU para Tesla Model 3 Highland: análisis",
    "h1": "Alfombrillas 3D LANTU de 3 piezas para Tesla Model 3 Highland",
    "descripcion": "Análisis de las alfombrillas LANTU de 3 piezas para Tesla Model 3 Highland (2024-2026): capas, bordes altos, limpieza y qué revisar antes de pedirlas.",
    "resumen": "Tres piezas con bordes altos para el Highland: qué prometen y qué confirmar antes.",
    "intro": [
      "La moqueta de serie recoge todo lo que entra en los zapatos: agua, barro, arena. Este juego de LANTU son tres alfombrillas cortadas para el Model 3 Highland, con el borde levantado para que la suciedad se quede dentro.",
      "Tienen sentido si usas el coche a diario, si llueve mucho donde vives o si suben niños o mascotas. Si buscas el juego completo con maletero y frunk, este no es el anuncio: habla de tres piezas."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 13 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "alfombrillas-3d-de-3-piezas-todo-clima"
      ],
      "nombres": [
        "LANTU (3 piezas)"
      ],
      "filas": [
        [
          "Coche",
          "Model 3 Highland (2024-2026); el vendedor dice que no vale para otros modelos"
        ],
        [
          "Piezas",
          "Tres"
        ],
        [
          "Capas",
          "TPE arriba, XPE en medio y base con puntos de agarre"
        ],
        [
          "Bordes",
          "Elevados"
        ],
        [
          "Limpieza",
          "Se enjuagan con agua"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: el borde alto busca retener lluvia, barro, nieve y arena antes de que lleguen a la moqueta.",
      "A favor: según el vendedor la capa intermedia de XPE reduce vibraciones y ruido, y la base ayuda a que no se muevan.",
      "A favor: el fabricante indica que el TPE es reciclable.",
      "A tener en cuenta: la ficha no detalla en el texto cuáles son las tres piezas. Míralo en las fotos del anuncio antes de comprar.",
      "A tener en cuenta: tampoco distingue entre las versiones del Highland. Confírmalo con el vendedor si el tuyo es Standard.",
      "Antes de arrancar, comprueba que la del conductor quede bien asentada y no estorbe a los pedales."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios para el Highland",
        "version": "model-3-highland",
        "categoria": "alfombrillas"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen para el Model Y?",
        "respuesta": "No. El vendedor las indica solo para el Model 3 Highland de 2024 a 2026."
      },
      {
        "pregunta": "¿Cómo se limpian?",
        "respuesta": "Según el vendedor basta con sacarlas y enjuagarlas. Deja que se sequen antes de volver a colocarlas."
      }
    ]
  },
  {
    "slug": "parasol-tesla-parabrisas-gafat-o-lantu-y-laterales-zatooto",
    "titulo": "Parasoles para Tesla: GAFAT, LANTU o ZATOOTO",
    "h1": "Parasoles para Tesla: GAFAT y LANTU de parabrisas y ZATOOTO laterales",
    "descripcion": "Comparamos según sus fichas los parasoles de parabrisas GAFAT y LANTU para Tesla y los laterales traseros ZATOOTO: compatibilidad, colocación y uso.",
    "resumen": "Dos tapan el parabrisas y uno las ventanillas traseras: cuál pedir según tu coche.",
    "intro": [
      "Los tres son parasoles, pero no tapan lo mismo. GAFAT y LANTU cubren el parabrisas; ZATOOTO son dos láminas para las ventanillas laterales traseras.",
      "La duda real está entre los dos de parabrisas. El de laterales se suma a cualquiera de ellos si el sol da en las plazas de atrás."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declara cada vendedor en su ficha (consultada el 14 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "upgrade-gafat-2017-2026-2027-tesla-model-y-juniper-model-3-highland-pa",
        "lantu-parasol-para-parabrisas-delantero-tesla-model-3-y-pantalla-solar",
        "zatooto-parasols-lateral-para-tesla-model-y-2020-2024-juniper-camping"
      ],
      "nombres": [
        "GAFAT",
        "LANTU",
        "ZATOOTO"
      ],
      "filas": [
        [
          "Qué tapa",
          "Parabrisas",
          "Parabrisas",
          "Ventanillas laterales traseras (2 piezas)"
        ],
        [
          "Coches según el vendedor",
          "Model Y Juniper, Model 3 Highland y Model 3 2017-2023",
          "Model 3 y Model Y 2018-2026",
          "Model Y 2020-2024 (el título incluye Juniper)"
        ],
        [
          "Colocación",
          "Con las dos viseras, sin ventosas",
          "Con el clip de la visera",
          "Adhesión electrostática"
        ],
        [
          "Material",
          "4 capas, nailon y aro de acero",
          "4 capas, nailon y aro de acero",
          "Malla de PVC semitransparente"
        ],
        [
          "Guardado",
          "Se dobla dos veces",
          "Con bolsa incluida",
          "Con bolsa incluida"
        ],
        [
          "Cuándo se usa",
          "Solo aparcado",
          "Solo aparcado",
          "Solo aparcado"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "Si tienes un Model Y anterior al Juniper (2020-2024): para el parabrisas, el LANTU; la ficha de GAFAT no nombra ese modelo.",
      "Si tienes un Juniper, un Highland o un Model 3 anterior: los dos de parabrisas declaran compatibilidad, así que mira cuál te cuadra por colocación y precio.",
      "A favor de los de parabrisas: según sus fichas se ponen sin herramientas y se doblan para guardarlos.",
      "A favor de los laterales: son semitransparentes, sin pegamento ni ventosas, y se pueden reutilizar.",
      "A tener en cuenta: el vendedor de ZATOOTO indica usarlos solo con el coche aparcado y no abrir ni cerrar la ventanilla mientras están puestos.",
      "A tener en cuenta: ningún parasol de parabrisas debe quedarse puesto al conducir."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen los tres para un Juniper?",
        "respuesta": "GAFAT y LANTU lo declaran. ZATOOTO lo pone en el título, pero su ficha habla de Model Y 2020-2024: confírmalo con el vendedor antes de pedir."
      },
      {
        "pregunta": "¿Se pueden combinar?",
        "respuesta": "Sí: uno de parabrisas y los laterales van en cristales distintos."
      }
    ]
  },
  {
    "slug": "review-rejillas-bajo-asiento-tesla-model-y-juniper",
    "titulo": "Rejillas bajo asiento para Tesla Model Y Juniper: análisis",
    "h1": "Rejillas de ventilación bajo asiento para Tesla Model Y Juniper",
    "descripcion": "Análisis del juego de 2 rejillas bajo asiento para Tesla Model Y Juniper: medidas, montaje a presión y qué comprobar antes de pedirlas.",
    "resumen": "Dos piezas para que no caigan migas ni monedas en las salidas de aire bajo los asientos.",
    "intro": [
      "Debajo de los asientos delanteros del Model Y hay salidas de aire para las plazas traseras. Por ahí pueden colarse monedas, migas, piedrecillas u hojas. Este juego de dos rejillas pone una barrera delante.",
      "Tiene sentido si viajas con niños, con sillas infantiles o con bolsas en los pies de atrás. Si el coche suele ir limpio y con pocos ocupantes, es prescindible."
    ],
    "aviso": "No hemos probado este producto: las características son las que declara el vendedor en su ficha (consultada el 21 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "2-rejillas-de-ventilacion-bajo-asiento-para-tesla-model-y-juniper-2026"
      ],
      "nombres": [
        "Juego de 2 rejillas"
      ],
      "filas": [
        [
          "Coches",
          "Model Y Juniper 2026 y Model Y Standard 2026, si coinciden forma y anclajes"
        ],
        [
          "Contenido",
          "Pieza izquierda y pieza derecha"
        ],
        [
          "Medidas aproximadas",
          "195 x 60 x 8 mm cada una"
        ],
        [
          "Material",
          "Plástico ABS negro"
        ],
        [
          "Montaje",
          "Clips a presión, sin taladrar ni pegar"
        ]
      ]
    },
    "tituloLista": "A favor y a tener en cuenta",
    "comoElegir": [
      "A favor: según el vendedor se ponen y se quitan sin herramientas y no dejan adhesivo en la moqueta.",
      "A favor: las ranuras dejan pasar el aire hacia las plazas traseras.",
      "A tener en cuenta: el propio vendedor pide comparar forma, medidas y clips con tu coche antes de comprar.",
      "A tener en cuenta: conviene quitarles el polvo de vez en cuando para que las ranuras no se tapen."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios de asientos",
        "categoria": "asientos"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen para un Model Y anterior al Juniper?",
        "respuesta": "La ficha no los nombra: habla de Model Y Juniper 2026 y Model Y Standard 2026."
      },
      {
        "pregunta": "¿Tapan la calefacción o el aire de atrás?",
        "respuesta": "Según el vendedor la salida sigue abierta si la pieza está bien colocada. No lo hemos comprobado."
      }
    ]
  },
  {
    "slug": "protector-de-pantalla-spigen-ez-fit-mate-o-tesla-pack",
    "titulo": "Protector de pantalla Tesla: Spigen EZ Fit mate o Tesla Pack",
    "h1": "Protector de pantalla para Tesla: Spigen EZ Fit mate o Spigen Tesla Pack",
    "descripcion": "Comparamos el Spigen EZ Fit mate de 15,4 pulgadas y el Spigen Tesla Pack con cepillo: versiones compatibles, qué trae cada uno y cuál pedir.",
    "resumen": "Dos opciones de Spigen que no valen para las mismas versiones: comprueba la tuya.",
    "intro": [
      "Spigen vende más de una forma de proteger la pantalla central del Tesla. Aquí van dos: el protector mate EZ Fit de 15,4 pulgadas y el Tesla Pack, que junta protector y cepillo para pantalla.",
      "La primera pregunta no es cuál es mejor, sino cuál te vale: las fichas no declaran las mismas versiones."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declaran los vendedores en sus fichas (consultadas el 21 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "protector-de-pantalla-mate-spigen-ez-fit-15-4",
        "spigen-tesla-pack-protector-de-pantalla-cepillo-para-pantalla-para-tes"
      ],
      "nombres": [
        "EZ Fit mate 15,4\"",
        "Tesla Pack"
      ],
      "filas": [
        [
          "Model Y Juniper",
          "Premium (2024-2025 según la ficha) con pantalla de 15,4\"",
          "Solo Premium y Performance, 2025-2026"
        ],
        [
          "Model Y Standard",
          "Sí (2024-2025 según la ficha)",
          "No figura"
        ],
        [
          "Model 3 Highland",
          "2024-2026",
          "Solo Premium y Performance, 2024-2026"
        ],
        [
          "Qué trae",
          "Cristal templado y kit de alineación",
          "Protector de pantalla y cepillo"
        ],
        [
          "Acabado",
          "Mate, antirreflejos y antihuellas",
          "La ficha no indica el acabado del cristal"
        ]
      ]
    },
    "tituloLista": "Cuál elegir",
    "comoElegir": [
      "Si tienes un Model Y Standard: de estos dos, solo el EZ Fit lo nombra.",
      "Si quieres acabado mate contra los reflejos: el EZ Fit lo declara. En la ficha del Tesla Pack no consta.",
      "Si quieres también un cepillo para el polvo de la pantalla: el Tesla Pack lo incluye.",
      "A tener en cuenta: el EZ Fit es solo para pantallas de 15,4 pulgadas. El vendedor pide comprobar el décimo dígito del número de bastidor (VIN) antes de comprar."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios de pantalla",
        "categoria": "pantalla"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Valen para un Performance?",
        "respuesta": "El Tesla Pack lo nombra. La ficha del EZ Fit habla de Model Y Standard y Premium y de Model 3: confírmalo por el tamaño de pantalla y el VIN."
      }
    ],
    "destacada": {
      "slug": "review-protector-pantalla-spigen-ez-fit-tesla",
      "texto": "Análisis del Spigen EZ Fit"
    }
  },
  {
    "slug": "protector-umbral-maletero-model-3-highland-o-model-y-juniper",
    "titulo": "Protector de umbral de maletero: Model 3 Highland o Model Y",
    "h1": "Protector del umbral del maletero: BestEvMod para Model 3 o Spigen para Model Y",
    "descripcion": "BestEvMod para Tesla Model 3 Highland y Spigen para Model Y Juniper: material, sujeción y cuál corresponde a cada coche.",
    "resumen": "Dos protectores para el borde del maletero, cada uno para un Tesla distinto.",
    "intro": [
      "El borde del maletero es lo que más roza al meter maletas, carritos o cajas. Estos dos protectores lo cubren, pero no compiten entre sí: el de BestEvMod es para Model 3 Highland y el de Spigen para Model Y Juniper.",
      "Los ponemos juntos para que veas en qué se diferencian y pidas el de tu coche."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declaran los vendedores en sus fichas (consultadas el 21 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "bestevmod-protector-de-parachoques-trasero-y-umbral-de-maletero-2-unid",
        "protector-de-umbral-del-maletero-spigen"
      ],
      "nombres": [
        "BestEvMod",
        "Spigen"
      ],
      "filas": [
        [
          "Coche",
          "Model 3 Highland",
          "Model Y Juniper Premium y Performance (no el Standard)"
        ],
        [
          "Material declarado",
          "Acero inoxidable (el título dice «versión TPE»)",
          "TPE"
        ],
        [
          "Piezas",
          "2 unidades",
          "Protector del umbral"
        ],
        [
          "Sujeción",
          "La ficha no la explica",
          "Velcro y borde bajo la goma del maletero"
        ]
      ]
    },
    "tituloLista": "Cuál elegir",
    "comoElegir": [
      "Si tienes un Model 3 Highland: el de BestEvMod. El de Spigen no te vale.",
      "Si tienes un Model Y Juniper Premium o Performance: el de Spigen. Según el vendedor se instala sin herramientas.",
      "A tener en cuenta: la ficha de BestEvMod habla de acero inoxidable pero el título dice versión TPE. Confirma con el vendedor qué material llega antes de pedirlo.",
      "A tener en cuenta: con un Model Y Standard, Spigen dice expresamente que el suyo no es compatible."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios de exterior",
        "categoria": "exterior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Hay que pegarlos?",
        "respuesta": "El de Spigen usa velcro, según su ficha. La de BestEvMod no dice cómo se fija."
      }
    ],
    "destacada": {
      "slug": "protectores-de-umbral-tesla-model-y-juniper-puertas-o-maletero",
      "texto": "Umbrales del Model Y Juniper: puertas o maletero"
    }
  },
  {
    "slug": "parasol-de-techo-tesla-model-3-highland-wigoo-o-mrikol",
    "titulo": "Parasol de techo Tesla Model 3 Highland: Wigoo o MRIKOL",
    "h1": "Parasol de techo para Tesla Model 3 Highland: Wigoo o MRIKOL",
    "descripcion": "Comparamos los parasoles de techo Wigoo y MRIKOL para Tesla Model 3: compatibilidad, capas, piezas incluidas y cuál elegir.",
    "resumen": "Dos parasoles de techo para el Model 3 con parte delantera y trasera.",
    "intro": [
      "El techo de cristal del Model 3 da luz, pero en verano también calor. Estos dos parasoles cubren la parte delantera y la trasera y se sujetan con clips.",
      "Sobre el papel se parecen mucho. La diferencia está sobre todo en qué años dicen cubrir."
    ],
    "aviso": "No hemos probado estos productos: las características son las que declaran los vendedores en sus fichas (consultadas el 21 de diciembre de 2026). El precio es el último revisado en nuestro catálogo.",
    "comparativa": {
      "slugs": [
        "wigoo-tesla-model-3-parasol-para-techo-color-negro",
        "mrikol-tesla-parasol-de-techo-de-vidrio-para-modelo-3-highhland-2024-t"
      ],
      "nombres": [
        "Wigoo",
        "MRIKOL"
      ],
      "filas": [
        [
          "Coches",
          "Model 3 2020-2026, incluido Highland",
          "Model 3 Highland 2024 (no Model Y)"
        ],
        [
          "Capas",
          "Dos capas, con revestimiento plateado reflectante",
          "Capa exterior reflectante e interior de malla blanca"
        ],
        [
          "Piezas",
          "Delantero y trasero",
          "Delantero y trasero"
        ],
        [
          "Sujeción",
          "Marco de acero con memoria y 10 clips",
          "Marco de acero plegable y 10 clips"
        ],
        [
          "Guardado",
          "Bolsa incluida",
          "Bolsa incluida"
        ]
      ]
    },
    "tituloLista": "Cuál elegir",
    "comoElegir": [
      "Si tu Model 3 es anterior al Highland (2020-2023): el de Wigoo lo declara; MRIKOL solo habla del Highland 2024.",
      "Si tienes un Highland: los dos lo nombran, así que mira precio y color.",
      "A favor: según las fichas los dos se quitan y se guardan en su bolsa.",
      "A tener en cuenta: un parasol de techo quita luz al habitáculo mientras está puesto.",
      "A tener en cuenta: ninguno de los dos vale como dato para el Model Y; MRIKOL dice que no es compatible."
    ],
    "bloques": [
      {
        "titulo": "Más accesorios de interior",
        "categoria": "interior"
      }
    ],
    "preguntas": [
      {
        "pregunta": "¿Cuánto bajan la temperatura?",
        "respuesta": "Los vendedores hablan de aislamiento térmico, pero no dan una cifra comprobable y nosotros no lo hemos medido."
      }
    ]
  },
];
