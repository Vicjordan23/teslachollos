import type { Guia } from "./guias";

/**
 * Guías «Los mejores X para Tesla» (30/11/2026). Mismas reglas que el resto: consejos generales verdaderos,
 * sin notas, pruebas ni opiniones inventadas. Los productos y precios de cada bloque salen del catálogo real.
 */

/** Frase común de transparencia: se dice cómo se elige lo que aparece. */
const CRITERIO =
  "Cuando decimos «mejores» hablamos de las opciones del catálogo que merece la pena comparar, por compatibilidad y precio final: no son productos que hayamos probado ni llevan notas inventadas.";

const NO_PEDALES = "^(?!.*(umbral|bienvenida|welcome|sill)).*(pedales|cubrepedal|pedal(es)? de)";

const PORTAVASOS = "^(?!.*(ilumin|luz|luces)).*(posavasos|portavasos)";

export const GUIAS_MEJORES: Guia[] = [
  {
    slug: "mejores-pedales-para-tesla",
    titulo: "Los mejores pedales para Tesla Model 3 y Model Y (2026)",
    h1: "Mejores pedales para Tesla: cubrepedales de aluminio",
    descripcion: "Cubrepedales para Tesla Model 3, Highland, Model Y y Juniper: cómo se fijan, qué comprobar antes de comprar y precio final en cada tienda.",
    resumen: "Cubrepedales de aluminio: fijación, agarre y compatibilidad, con precio final.",
    intro: [
      "Los cubrepedales cambian el aspecto del puesto de conducción y pueden mejorar el agarre con el calzado mojado. Se montan sobre los pedales de serie, así que lo importante no es el diseño sino que queden firmes.",
      CRITERIO,
    ],
    comoElegir: [
      "Comprueba que la ficha nombre tu modelo y generación: un juego del Model 3 anterior no tiene por qué encajar en el Highland.",
      "Mira cómo se fijan. Deben quedar sin holgura y no moverse al pisar; si el montaje exige perforar, valora una alternativa.",
      "Elige superficie con tacos de goma: el metal liso resbala con la suela mojada.",
      "Tras montarlos, pisa a fondo con el coche parado y confirma que nada roza la alfombrilla ni el suelo.",
    ],
    bloques: [
      { titulo: "Cubrepedales para Tesla", buscar: NO_PEDALES },
      { titulo: "Cubrepedales por menos de 30 €", buscar: NO_PEDALES, maxEuros: 30, orden: "barato" },
    ],
    preguntas: [
      { pregunta: "¿Los cubrepedales anulan la garantía?", respuesta: "Un accesorio que se pone y se quita sin modificar el coche no suele dar problemas, pero la decisión es del fabricante. Evita los que obliguen a taladrar el pedal y consulta las condiciones de tu garantía." },
      { pregunta: "¿Son seguros?", respuesta: "Solo si quedan bien sujetos y no limitan el recorrido. Revísalos de vez en cuando y quítalos si notas holgura." },
    ],
  },
  {
    slug: "mejores-neveras-para-tesla",
    titulo: "Mejores neveras para Tesla: Model 3 y Model Y (2026)",
    h1: "Mejores neveras portátiles para tu Tesla",
    descripcion: "Neveras para consola, maletero y frunk de Tesla: capacidad, alimentación, medidas y precio final con enlace a la tienda.",
    resumen: "Neveras para consola o maletero: capacidad, enchufe y medidas.",
    intro: [
      "Una nevera en el coche resuelve viajes largos, acampadas y compras en verano. Las hay integradas en la consola, para el maletero y bolsas térmicas para el frunk, con precios muy distintos.",
      CRITERIO,
    ],
    comoElegir: [
      "Distingue nevera eléctrica de bolsa isotérmica: la segunda no enfría, solo conserva.",
      "Mide el hueco antes de comprar; las de consola son específicas de cada generación.",
      "Revisa la alimentación (toma de 12 V o USB-C) y la potencia que pide, y que el cable llegue sin cruzar por donde se pisa.",
      "Recuerda que una nevera enchufada consume batería: si el coche la alimenta aparcado, el consumo se nota en la autonomía.",
    ],
    bloques: [
      { titulo: "Neveras y refrigeradores para Tesla", buscar: "nevera|frigor|refrigerador" },
      { titulo: "Organizadores térmicos para el frunk", buscar: "enfriador|isot[eé]rmic|bolsa t[eé]rmica|nevera.{0,40}frunk" },
    ],
    preguntas: [
      { pregunta: "¿Puedo dejar la nevera encendida con el coche aparcado?", respuesta: "Depende de si la toma sigue activa con el coche cerrado y del modo que tengas puesto. Compruébalo en el manual de tu versión antes de dejar comida dentro." },
      { pregunta: "¿Cabe en cualquier Model 3 o Model Y?", respuesta: "No. Las de consola y las de maletero a medida cambian entre generaciones; las portátiles genéricas solo requieren que midas el hueco." },
    ],
  },
  {
    slug: "mejores-colchones-para-dormir-en-tesla",
    titulo: "Mejores colchones para dormir en un Tesla (Model Y y 3)",
    h1: "Mejores colchones para dormir en tu Tesla",
    descripcion: "Colchones hinchables y autoinflables para el maletero del Tesla Model Y y Model 3: medidas, grosor y precio final.",
    resumen: "Colchones a medida para acampar dentro del coche.",
    intro: [
      "Con los asientos traseros abatidos, el Model Y permite dormir con bastante comodidad; el Model 3 también, con menos altura y acceso por el maletero. Un colchón a medida evita huecos y escalones.",
      CRITERIO,
    ],
    comoElegir: [
      "Compra el específico de tu modelo: la forma del maletero cambia entre Model Y, Model 3 y sus generaciones.",
      "Los autoinflables de espuma son más estables que los de solo aire; los de aire ocupan menos recogidos.",
      "Comprueba el largo útil con los asientos delanteros adelantados.",
      "Mira si incluye bomba y bolsa: cambia bastante lo práctico que resulta.",
    ],
    bloques: [
      { titulo: "Colchones para Tesla", buscar: "colch[oó]n" },
      { titulo: "Parasoles y cortinas para dormir sin luz", buscar: "parasol|cortina|visera" },
    ],
    preguntas: [
      { pregunta: "¿Se puede dormir con el climatizador encendido?", respuesta: "Tesla ofrece un modo pensado para mantener la temperatura con el coche parado. Revisa en tu coche cómo funciona y cuánta batería gasta antes de pasar la noche." },
      { pregunta: "¿Qué colchón es más cómodo?", respuesta: "No lo hemos probado. Como orientación, más grosor y espuma suelen dar más estabilidad; mira medidas y material en la ficha." },
    ],
  },
  {
    slug: "mejores-fundas-para-perro-tesla",
    titulo: "Mejores fundas para llevar al perro en un Tesla (2026)",
    h1: "Mejores fundas de coche para perro en Tesla",
    descripcion: "Fundas impermeables y protectores de asiento trasero para viajar con perro en tu Tesla: medidas, anclajes y precio final.",
    resumen: "Protege los asientos traseros si viajas con tu mascota.",
    intro: [
      "Pelo, barro y arañazos son lo habitual cuando viaja un perro. Una funda trasera a medida protege el tapizado y se quita para lavarla.",
      CRITERIO,
    ],
    comoElegir: [
      "Busca tejido impermeable y base antideslizante.",
      "Revisa que deje libres los anclajes de los cinturones si necesitas sujetar al animal o llevar a alguien detrás.",
      "El perro debe ir sujeto: la funda protege el asiento, pero no sustituye a un arnés o transportín.",
      "Comprueba que cubra también los respaldos y los laterales si tu perro es grande.",
    ],
    bloques: [
      { titulo: "Fundas para mascotas", buscar: "perro|mascota" },
      { titulo: "Protectores de respaldo", buscar: "(protector|funda).{0,30}respaldo|respaldo.{0,30}protector" },
    ],
    preguntas: [
      { pregunta: "¿Dónde debe ir el perro en el coche?", respuesta: "En España el conductor no puede llevar al animal de forma que le estorbe; lo habitual es detrás, sujeto con arnés homologado o en transportín. Consulta la normativa vigente." },
      { pregunta: "¿Hay modo para dejar el clima encendido?", respuesta: "Tesla incluye una función para mantener la temperatura con el coche cerrado. Úsala con prudencia, vigila la batería y no dejes al animal sin supervisión." },
    ],
  },
  {
    slug: "mejores-hub-usb-para-tesla",
    titulo: "Mejores hub USB para Tesla Highland y Juniper (2026)",
    h1: "Mejores hub USB para tu Tesla",
    descripcion: "Hub USB para consola y guantera de Tesla: puertos, potencia, compatibilidad por versión y precio final en cada tienda.",
    resumen: "Más puertos en la consola y la guantera sin cables sueltos.",
    intro: [
      "Un hub añade puertos donde Tesla deja pocos: se encaja en la consola o la guantera y permite cargar varios dispositivos a la vez.",
      CRITERIO,
    ],
    comoElegir: [
      "Mira la compatibilidad por versión, no solo por modelo: algunos hubs no valen para los acabados Standard.",
      "Suma la potencia que necesitas. Cargar un portátil exige mucha más que un móvil.",
      "Decide dónde lo quieres: consola trasera, consola central o guantera.",
      "Si grabas con el Modo Centinela, confirma que el hub sirva para datos y no solo para carga.",
    ],
    bloques: [
      { titulo: "Hub USB para Tesla", buscar: "\\bhub\\b" },
      { titulo: "Hub USB para Model Y Juniper", version: "model-y-juniper", buscar: "\\bhub\\b" },
      { titulo: "Hub USB para Model 3 Highland", version: "model-3-highland", buscar: "\\bhub\\b" },
    ],
    preguntas: [
      { pregunta: "¿Vale cualquier hub USB-C?", respuesta: "Uno genérico puede cargar, pero no encaja igual y puede no servir para grabar. Los específicos se adaptan al hueco de cada generación." },
      { pregunta: "¿Sirve para la memoria del Modo Centinela?", respuesta: "Solo si la ficha indica transmisión de datos en el puerto que vayas a usar. Compruébalo antes de comprar." },
    ],
  },
  {
    slug: "mejores-cargadores-inalambricos-para-tesla",
    titulo: "Mejores cargadores inalámbricos y bases para Tesla (2026)",
    h1: "Mejores accesorios de carga inalámbrica para Tesla",
    descripcion: "Bases, cubiertas y soportes de carga inalámbrica para el interior del Tesla: compatibilidad y precio final.",
    resumen: "Bases y accesorios para cargar el móvil sin cables.",
    intro: [
      "Muchos Tesla ya traen bandejas de carga inalámbrica en la consola. Los accesorios sirven para protegerlas, sujetar mejor el móvil o añadir carga en otro sitio.",
      CRITERIO,
    ],
    comoElegir: [
      "Comprueba qué trae tu coche antes de comprar: puede que solo necesites una alfombrilla antideslizante.",
      "Las fundas de móvil muy gruesas o con metal reducen o impiden la carga.",
      "Si el accesorio va sobre la bandeja de serie, verifica que no tape la carga.",
      "Mira si necesita cable propio y por dónde pasa.",
    ],
    bloques: [
      { titulo: "Carga inalámbrica para Tesla", buscar: "(carga|cargador|almohadilla).{0,30}(inal[aá]mbric|wireless)" },
      { titulo: "Carga inalámbrica por menos de 50 €", buscar: "(carga|cargador|almohadilla).{0,30}(inal[aá]mbric|wireless)", maxEuros: 50, orden: "barato" },
    ],
    preguntas: [
      { pregunta: "¿Por qué mi móvil se calienta al cargar?", respuesta: "Es habitual en la carga inalámbrica, sobre todo en verano o con fundas gruesas. Quitar la funda o cargar por cable suele reducirlo." },
      { pregunta: "¿Sirve MagSafe en el coche?", respuesta: "Los soportes magnéticos sujetan los móviles compatibles; para cargar, el soporte tiene que incluir carga y alimentación." },
    ],
  },
  {
    slug: "mejores-protectores-de-umbral-para-tesla",
    titulo: "Mejores protectores de umbral para Tesla (puertas y maletero)",
    h1: "Mejores protectores de umbral para Tesla",
    descripcion: "Protectores de umbral de puertas y maletero para Tesla Model 3 y Model Y: materiales, iluminados o no, y precio final.",
    resumen: "Evita arañazos al entrar, salir y cargar el maletero.",
    intro: [
      "Los umbrales se rayan con el calzado y el borde del maletero con cada bulto. Un protector es barato comparado con reparar la pintura o el plástico.",
      CRITERIO,
    ],
    comoElegir: [
      "Comprueba generación: las molduras cambian entre Model 3 y Highland, y entre Model Y y Juniper.",
      "Elige material: plástico o goma si quieres discreción, acero o fibra si buscas acabado visible.",
      "Los iluminados pueden ir a pilas o cableados; los de pilas se instalan sin tocar el coche.",
      "Limpia y seca bien la superficie antes de pegar y no laves el coche en las horas siguientes.",
    ],
    bloques: [
      { titulo: "Protectores de umbral de puerta", buscar: "^(?!.*maletero).*umbral" },
      { titulo: "Protectores de umbral del maletero", buscar: "umbral.*maletero|maletero.*umbral" },
    ],
    preguntas: [
      { pregunta: "¿Se despegan con el calor?", respuesta: "Un buen adhesivo aguanta si la superficie estaba limpia y se dejó curar. Revisa las esquinas de vez en cuando." },
      { pregunta: "¿Los iluminados gastan batería del coche?", respuesta: "Los que funcionan a pilas no. Los cableados dependen de dónde se conecten; mira las instrucciones." },
    ],
  },
  {
    slug: "mejores-alerones-para-tesla",
    titulo: "Mejores alerones (spoiler) para Tesla Model 3 y Model Y",
    h1: "Mejores alerones para Tesla",
    descripcion: "Alerones para Tesla Model 3, Highland, Model Y y Juniper en ABS y fibra de carbono: montaje, compatibilidad y precio final.",
    resumen: "Spoilers en ABS o fibra de carbono para cada generación.",
    intro: [
      "El alerón es la modificación exterior más habitual en un Tesla. Se diferencia por material, tamaño y forma de fijación, y cada generación tiene el suyo.",
      CRITERIO,
    ],
    comoElegir: [
      "Elige el de tu generación exacta: la tapa del maletero cambia de forma.",
      "El ABS cuesta menos; la fibra de carbono es más cara y conviene saber si es carbono real o acabado imitación.",
      "La mayoría va pegada con cinta de doble cara: la preparación de la superficie es decisiva.",
      "Antes de pegar, presenta la pieza y marca la posición. Consulta las reglas de la ITV sobre piezas exteriores.",
    ],
    bloques: [
      { titulo: "Alerones para Model Y Juniper", version: "model-y-juniper", buscar: "aler[oó]n|spoiler" },
      { titulo: "Alerones para Model 3 Highland", version: "model-3-highland", buscar: "aler[oó]n|spoiler" },
      { titulo: "Alerones por menos de 120 €", buscar: "aler[oó]n|spoiler", maxEuros: 120, orden: "barato" },
    ],
    preguntas: [
      { pregunta: "¿Un alerón mejora la autonomía?", respuesta: "No lo des por hecho: las tiendas no suelen aportar datos comprobables. Trátalo como un cambio estético." },
      { pregunta: "¿Pasa la ITV?", respuesta: "Depende de la pieza y de cómo modifique el vehículo. Consulta en tu estación de ITV antes de montarlo." },
    ],
  },
  {
    slug: "mejores-reposabrazos-y-fundas-consola-tesla",
    titulo: "Mejores fundas y organizadores de reposabrazos para Tesla",
    h1: "Mejores accesorios para el reposabrazos del Tesla",
    descripcion: "Fundas, cojines y bandejas para el reposabrazos del Tesla Model 3 y Model Y: protección, orden y precio final.",
    resumen: "Protege y aprovecha el reposabrazos central.",
    intro: [
      "El reposabrazos se roza a diario y debajo hay un hueco donde todo se mezcla. Hay dos soluciones: fundas para la tapa y bandejas para el interior.",
      CRITERIO,
    ],
    comoElegir: [
      "Decide qué buscas: proteger la tapa, ganar comodidad u ordenar el interior.",
      "Las bandejas son específicas de cada generación; comprueba el año.",
      "Mira que la funda no impida cerrar bien la tapa.",
      "En colores claros, elige materiales que se limpien con un paño.",
    ],
    bloques: [
      { titulo: "Bandejas organizadoras de reposabrazos", buscar: "(bandeja|organizador|caja).{0,40}reposabrazos|reposabrazos.{0,40}(bandeja|organizador)" },
      { titulo: "Fundas y cojines de reposabrazos", buscar: "(funda|coj[ií]n|cubierta|protector).{0,40}reposabrazos" },
    ],
    preguntas: [
      { pregunta: "¿Vale la misma bandeja para Highland y Juniper?", respuesta: "Algunas sí y muchas no. Fíate solo de las fichas que nombren tu versión." },
      { pregunta: "¿La funda se pega?", respuesta: "Hay fundas elásticas, magnéticas y adhesivas. Las que no pegan se quitan sin dejar restos." },
    ],
  },
  {
    slug: "mejores-portavasos-para-tesla",
    titulo: "Mejores portavasos y organizadores de consola para Tesla",
    h1: "Mejores portavasos para Tesla",
    descripcion: "Portavasos, adaptadores y organizadores de consola central para Tesla Model 3 y Model Y, con precio final.",
    resumen: "Vasos firmes y consola ordenada.",
    intro: [
      "Los vasos pequeños bailan en los huecos grandes. Un inserto o adaptador los sujeta y, de paso, protege el acabado de la consola.",
      CRITERIO,
    ],
    comoElegir: [
      "Mide el diámetro de la botella o vaso que usas.",
      "La silicona se saca y se lava; es la opción más práctica.",
      "Comprueba que la tapa de la consola siga cerrando.",
      "Confirma generación: la consola del Highland y del Juniper no es como la anterior.",
    ],
    bloques: [
      { titulo: "Portavasos y adaptadores", buscar: PORTAVASOS },
      { titulo: "Portavasos por menos de 25 €", buscar: PORTAVASOS, maxEuros: 25, orden: "barato" },
    ],
    preguntas: [
      { pregunta: "¿Cabe una botella grande?", respuesta: "En el hueco de serie, solo hasta cierto diámetro; las botellas anchas suelen ir mejor en las puertas. Mide antes de comprar un adaptador." },
      { pregunta: "¿Se limpian en el lavavajillas?", respuesta: "Depende del material; la ficha del fabricante es la que manda. Con agua y jabón nunca fallas." },
    ],
  },
  {
    slug: "mejores-accesorios-para-el-frunk-tesla",
    titulo: "Mejores accesorios para el frunk del Tesla (2026)",
    h1: "Mejores accesorios para el frunk de tu Tesla",
    descripcion: "Organizadores, protectores y cierres para el maletero delantero (frunk) de Tesla Model 3 y Model Y, con precio final.",
    resumen: "Saca partido al maletero delantero.",
    intro: [
      "El frunk es el sitio ideal para el cable de carga, el kit de emergencia o la compra que no quieres dentro del habitáculo. Un organizador evita que todo se mueva.",
      CRITERIO,
    ],
    comoElegir: [
      "El frunk cambia de tamaño y forma entre modelos y generaciones: no compres sin ver el año.",
      "Para llevar el cable de carga, mide la bolsa o caja.",
      "Los cierres y aperturas eléctricas requieren instalación: valora si la haces tú.",
      "No bloquees el tirador de emergencia ni fuerces el capó con piezas que sobresalgan.",
    ],
    bloques: [
      { titulo: "Organizadores y protectores para el frunk", buscar: "(organizador|alfombrilla|protector|caja|divisor).{0,60}frunk|frunk.{0,60}(organizador|alfombrilla|protector|caja|divisor)" },
      { titulo: "Frunk eléctrico y cierres", buscar: "frunk.{0,60}(el[eé]ctric|succi[oó]n|cierre)|(el[eé]ctric|succi[oó]n|cierre).{0,60}frunk|power frunk" },
    ],
    preguntas: [
      { pregunta: "¿Qué se puede guardar en el frunk?", respuesta: "Objetos que aguanten calor y frío y no superen el peso que indica el manual. Evita animales, líquidos mal cerrados y cosas frágiles sin sujetar." },
      { pregunta: "¿El frunk eléctrico se instala en casa?", respuesta: "Algunos kits son de conectar sin cortar cables, pero exigen desmontar embellecedores. Si no te ves, llévalo a un taller." },
    ],
  },
  {
    slug: "mejores-compresores-de-aire-para-tesla",
    titulo: "Mejores compresores e infladores portátiles para Tesla",
    h1: "Mejores compresores de aire para tu Tesla",
    descripcion: "Infladores y compresores portátiles para llevar en el Tesla: alimentación, presión, autoapagado y precio final.",
    resumen: "Un inflador en el maletero te saca de más de un apuro.",
    intro: [
      "Los Model 3 y Model Y no llevan rueda de repuesto, así que un compresor portátil es de lo más sensato que puedes guardar en el coche.",
      CRITERIO,
    ],
    comoElegir: [
      "Elige uno con manómetro digital y parada automática al llegar a la presión fijada.",
      "Decide alimentación: batería propia o toma de 12 V del coche.",
      "La presión correcta de tu coche está en la etiqueta del marco de la puerta del conductor.",
      "Un inflador no repara un pinchazo grande: para eso hace falta kit sellante o asistencia.",
    ],
    bloques: [{ titulo: "Compresores e infladores", buscar: "^(?!.*gato).*(inflador|compresor)" }],
    preguntas: [
      { pregunta: "¿Cada cuánto reviso la presión?", respuesta: "Una vez al mes y antes de viajes largos, con los neumáticos fríos. Además influye en el consumo." },
      { pregunta: "¿Puedo usar la toma de 12 V?", respuesta: "Sí, si el compresor está diseñado para ella y respeta la potencia máxima de la toma que indica el manual." },
    ],
  },
  {
    slug: "mejores-luces-de-puerta-para-tesla",
    titulo: "Mejores luces de puerta y proyectores para Tesla (2026)",
    h1: "Mejores proyectores de puerta para Tesla",
    descripcion: "Luces de bienvenida y proyectores de puerta para Tesla: sustitución de la luz de serie, compatibilidad y precio final.",
    resumen: "Luces de bienvenida que proyectan en el suelo.",
    intro: [
      "Los proyectores sustituyen a la luz inferior de la puerta y dibujan un logo o un color en el suelo al abrir. Es un cambio estético rápido y reversible.",
      CRITERIO,
    ],
    comoElegir: [
      "Confirma que sean enchufar y listo para tu generación, sin empalmes.",
      "Cuenta cuántas unidades incluye: a menudo se venden por pares.",
      "Evita luces visibles desde fuera en marcha o de colores prohibidos.",
      "Guarda las piezas originales para volver atrás.",
    ],
    bloques: [
      { titulo: "Proyectores y luces de bienvenida", buscar: "proyector|luces de bienvenida|luces de charco" },
      { titulo: "Iluminación ambiental interior", categoria: "iluminacion", buscar: "ambient" },
    ],
    preguntas: [
      { pregunta: "¿Cómo se cambian?", respuesta: "Normalmente se saca la lámpara de la parte baja de la puerta con una palanca de plástico y se conecta la nueva. Hazlo con cuidado para no marcar el panel." },
      { pregunta: "¿Gastan mucha batería?", respuesta: "Son LED y solo se encienden con la puerta abierta, así que el consumo es muy pequeño." },
    ],
  },
  {
    slug: "mejores-protectores-de-rejillas-para-tesla",
    titulo: "Mejores protectores de rejillas de ventilación para Tesla",
    h1: "Mejores protectores de rejillas para Tesla",
    descripcion: "Cubiertas para las rejillas bajo los asientos y la rejilla frontal del Tesla Model 3 y Model Y: qué protegen y precio final.",
    resumen: "Evita migas, arena y hojas en las salidas de aire.",
    intro: [
      "Las salidas de aire bajo los asientos traseros acumulan migas y arena, y la entrada frontal puede recoger hojas. Unas rejillas baratas lo evitan.",
      CRITERIO,
    ],
    comoElegir: [
      "Mira qué rejilla protege: trasera bajo asiento, capó/frunk o frontal.",
      "No debe reducir el paso de aire: elige malla abierta.",
      "Comprueba generación y versión.",
      "Instalación limpia: encaje o adhesivo que no deje restos.",
    ],
    bloques: [
      { titulo: "Cubiertas de ventilación bajo asiento", buscar: "(rejilla|cubierta|funda).{0,60}asiento.{0,60}(ventilaci|aire)|(rejilla|cubierta|funda).{0,60}(ventilaci|aire).{0,60}asiento" },
      { titulo: "Rejillas de entrada de aire", buscar: "rejilla.{0,40}(frontal|entrada|admisi[oó]n)" },
    ],
    preguntas: [
      { pregunta: "¿Son necesarias?", respuesta: "No son imprescindibles, pero cuestan poco y ahorran limpiar donde no llega el aspirador." },
      { pregunta: "¿Afectan a la climatización?", respuesta: "Si la malla es abierta y está bien puesta, el efecto debería ser inapreciable. Quítalas si notas ruido o menos caudal." },
    ],
  },
  {
    slug: "mejores-espejos-y-retrovisores-para-tesla",
    titulo: "Mejores espejos y accesorios de retrovisor para Tesla",
    h1: "Mejores accesorios de retrovisor para Tesla",
    descripcion: "Fundas de carbono, cristales gran angular y espejos con pantalla para Tesla: compatibilidad, homologación y precio final.",
    resumen: "Carcasas, cristales y espejos con pantalla.",
    intro: [
      "Bajo «retrovisor» hay cosas muy distintas: carcasas decorativas, cristales de repuesto y espejos interiores con pantalla.",
      CRITERIO,
    ],
    comoElegir: [
      "En carcasas, confirma que encajen sin tapar intermitentes ni cámaras.",
      "En cristales o espejos de sustitución, exige homologación: afecta a la visibilidad y a la ITV.",
      "Los espejos con pantalla necesitan alimentación y, a veces, cámara trasera propia.",
      "Compara generación: los espejos de Highland y Juniper difieren de los anteriores.",
    ],
    bloques: [
      { titulo: "Carcasas de retrovisor", buscar: "(cubierta|carcasa|funda|tapa).{0,40}(retrovisor|espejo)" },
      { titulo: "Cristales y espejos con pantalla", buscar: "(cristal|lente).{0,40}(espejo|retrovisor)|(espejo|retrovisor).{0,50}(angular|pantalla|transmi)" },
    ],
    preguntas: [
      { pregunta: "¿Puedo cambiar el cristal del espejo?", respuesta: "Solo con una pieza homologada para circular. Si la ficha no lo indica, pregunta a la tienda antes de comprar." },
      { pregunta: "¿Una carcasa tapa las cámaras?", respuesta: "No debería. Comprueba tras montarla que las cámaras laterales ven con normalidad y que no aparecen avisos." },
    ],
  },
  {
    slug: "mejores-barras-de-techo-para-tesla",
    titulo: "Mejores barras de techo y portaequipajes para Tesla",
    h1: "Mejores barras de techo para Tesla",
    descripcion: "Barras transversales y portaequipajes de techo para Tesla Model Y y Model 3: carga máxima, anclajes y precio final.",
    resumen: "Para bicicletas, cofres y equipaje sobre el techo.",
    intro: [
      "Las barras de techo permiten llevar cofre, bicicletas o esquís usando los puntos de anclaje del coche.",
      CRITERIO,
    ],
    comoElegir: [
      "Respeta la carga máxima de techo del manual de tu coche; manda la cifra más baja entre coche y barras.",
      "Comprueba que usen los anclajes previstos para tu generación.",
      "Cualquier carga en el techo aumenta el consumo y el ruido: quítalas si no las usas.",
      "Revisa el apriete tras los primeros kilómetros.",
    ],
    bloques: [{ titulo: "Barras de techo y portaequipajes", buscar: "\\bbaca\\b|portaequipaje|barras? (transversal|de techo)|roof rack" }],
    preguntas: [
      { pregunta: "¿Cuánto baja la autonomía?", respuesta: "Depende de la velocidad y de lo que lleves; en autopista el efecto es claro. Planifica las cargas con margen." },
      { pregunta: "¿Puedo abrir el maletero con la carga puesta?", respuesta: "Comprueba la altura de la carga antes de abrir el portón para evitar golpes." },
    ],
  },
  {
    slug: "mejores-limpiaparabrisas-para-tesla",
    titulo: "Mejores limpiaparabrisas para Tesla Model 3 y Model Y",
    h1: "Mejores escobillas limpiaparabrisas para Tesla",
    descripcion: "Escobillas y herramientas para el limpiaparabrisas del Tesla Model 3 y Model Y: medidas, enganche y precio final.",
    resumen: "Escobillas de repuesto con la medida correcta.",
    intro: [
      "Una escobilla gastada deja vetas justo cuando más llueve. En un Tesla lo importante es acertar con las medidas, que cambian según el modelo y el año.",
      CRITERIO,
    ],
    comoElegir: [
      "Comprueba las dos longitudes y el tipo de enganche para tu año.",
      "Usa el modo de servicio de limpiaparabrisas del coche para colocarlas sin forzar.",
      "Cambia las dos a la vez.",
      "Limpia el cristal y la goma antes de culpar a la escobilla.",
    ],
    bloques: [{ titulo: "Escobillas y accesorios de limpiaparabrisas", buscar: "limpiaparabrisas|escobilla" }],
    preguntas: [
      { pregunta: "¿Cada cuánto se cambian?", respuesta: "Cuando dejan vetas, saltan o la goma está cuarteada; el sol y el uso acortan su vida." },
      { pregunta: "¿Dónde está el modo de servicio?", respuesta: "En los menús de la pantalla; su ubicación cambia según la versión del software, así que consulta el manual de tu coche." },
    ],
  },
  {
    slug: "mejores-fundas-de-volante-para-tesla",
    titulo: "Mejores fundas de volante para Tesla (2026)",
    h1: "Mejores fundas de volante para tu Tesla",
    descripcion: "Fundas de volante en piel, napa y fibra de carbono para Tesla Model 3 y Model Y: agarre, montaje y precio final.",
    resumen: "Más agarre y protección sin cambiar el volante.",
    intro: [
      "Una funda protege el volante del sudor y el sol y cambia su tacto sin sustituirlo. Es bastante más barata y sencilla que montar otro volante.",
      CRITERIO,
    ],
    comoElegir: [
      "Comprueba la forma de tu volante y la generación.",
      "La funda debe quedar fija: si gira en las manos, no sirve.",
      "No debe tapar los botones ni los mandos táctiles.",
      "Las cosidas a mano exigen paciencia; las rígidas de carbono van encajadas o pegadas.",
    ],
    bloques: [{ titulo: "Fundas de volante", buscar: "(funda|cubierta).{0,30}volante|volante.{0,15}funda" }],
    preguntas: [
      { pregunta: "¿Afecta a la detección de manos?", respuesta: "Una funda gruesa podría influir en cómo el coche percibe el volante. Prueba tras montarla y retírala si notas avisos raros." },
      { pregunta: "¿Funciona con el volante calefactable?", respuesta: "El calor llega, pero amortiguado según el grosor y el material." },
    ],
  },
  {
    slug: "mejores-cubiertas-de-maletero-para-tesla",
    titulo: "Mejores cubiertas retráctiles de maletero para Tesla",
    h1: "Mejores cubiertas de maletero para Tesla",
    descripcion: "Cortinas y cubiertas de privacidad para el maletero del Tesla Model Y y Juniper: retráctiles o rígidas, con precio final.",
    resumen: "Oculta lo que llevas en el maletero.",
    intro: [
      "En un SUV con portón, lo que llevas atrás se ve desde fuera. Una cubierta retráctil lo oculta y se recoge cuando necesitas toda la altura.",
      CRITERIO,
    ],
    comoElegir: [
      "Elige la de tu generación: los anclajes del Model Y y del Juniper no son iguales.",
      "Retráctil si quieres abrir y cerrar a menudo; rígida o plegable si priorizas que aguante objetos ligeros.",
      "No apoyes peso sobre una cortina de lona.",
      "Mira si hay que pegar soportes y con qué adhesivo.",
    ],
    bloques: [{ titulo: "Cubiertas y cortinas de maletero", buscar: "cubierta (retr[aá]ctil|de privacidad|de carga)|(cubierta|cortina).{0,40}(maletero|carga).{0,30}(retr|privacidad)|bandeja trasera" }],
    preguntas: [
      { pregunta: "¿Se quita fácil?", respuesta: "La mayoría de las retráctiles se desencajan en segundos; las ancladas con soportes pegados dejan los soportes puestos." },
      { pregunta: "¿Sirve para el Model 3?", respuesta: "El Model 3 es una berlina con maletero cerrado, así que estas cubiertas están pensadas sobre todo para el Model Y." },
    ],
  },
];
