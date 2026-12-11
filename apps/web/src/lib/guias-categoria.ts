import type { PreguntaFrecuente } from "@chollesla/core";

/**
 * Guía propia de cada categoría del menú lateral (/comparativas/<id>): qué es, para qué sirve, compatibilidad,
 * instalación, qué mirar al comprar y preguntas frecuentes. Regla: nada de pruebas propias, notas ni cifras inventadas.
 * Lo que depende del fabricante o del manual de Tesla se dice así y se enlaza la fuente.
 */
export interface GuiaCategoria {
  titulo: string;
  descripcion: string;
  queEs: string[];
  paraQue: string[];
  compatibilidad: string;
  /** Orientativo: si se pone sin herramientas, con algo de maña o mejor en taller. */
  dificultad: string;
  pasos: string[];
  /** Advertencia destacada (seguridad, ITV, manual de Tesla). */
  aviso?: string;
  queMirar: string[];
  preguntas: PreguntaFrecuente[];
  /** Otras categorías relacionadas (ids de comparativas). */
  relacionadas: string[];
  /** Guías relacionadas (slugs de /guias). */
  guias: string[];
  fuentes?: { texto: string; url: string }[];
}

const MANUAL_ALFOMBRILLAS = { texto: "Instrucciones de Tesla para sus alfombrillas de todo tiempo (PDF)", url: "https://www.tesla.com/ns_videos/commerce/content/dam/tesla/manuals/All_Weather_Interior_Mat_Instructions.pdf" };
const MANUAL_AIRBAGS = { texto: "Manual del propietario del Model Y: avisos sobre airbags", url: "https://www.tesla.com/ownersmanual/modely/en_au/GUID-DB4A68B7-95DF-4399-BD54-717A2FF01012.html" };
const MANUAL_USB = { texto: "Manual del Model Y: requisitos de la unidad USB para Dashcam y Centinela", url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-F311BBCA-2532-4D04-B88C-DBA784ADEE21.html" };

export const GUIAS_CATEGORIA: Record<string, GuiaCategoria> = {
  "carga": {"titulo": "Cables y cargadores para Tesla: Tipo 2, portátil o wallbox", "descripcion": "Cables Tipo 2, cargadores portátiles, wallbox y soportes de cable para Tesla Model 3 y Model Y: potencia, longitud y qué mirar antes de comprar.", "queEs": ["Aquí entran los cables Tipo 2 para postes públicos, los cargadores portátiles para enchufe, los puntos de pared (wallbox) y los soportes para colgar el cable. Los Tesla europeos usan el conector Tipo 2."], "paraQue": ["Cargar en postes de corriente alterna que no llevan cable propio.", "Cargar en casa o de viaje desde un enchufe.", "Tener el cable ordenado en el garaje o en el maletero."], "compatibilidad": "El conector Tipo 2 vale para los Model 3 y Model Y vendidos en Europa. La potencia real la marca el menor de tres: la instalación, el cargador y el cargador interno del coche.", "dificultad": "Fácil el cable y el portátil; el wallbox, electricista", "pasos": ["Cable Tipo 2: enchufa primero al poste y después al coche.", "Portátil Schuko: usa un enchufe en buen estado, sin alargadores, y limita la intensidad si dudas de la instalación.", "Wallbox: pide la instalación a un electricista autorizado."], "queMirar": ["Intensidad y fases (16 o 32 A, monofásico o trifásico).", "Longitud según cómo aparcas.", "Grado de protección contra agua y polvo si va a estar fuera.", "Certificación CE declarada por el vendedor y condiciones de devolución."], "preguntas": [{"pregunta": "¿Qué cable necesito para un poste público?", "respuesta": "En los postes de alterna sin cable, uno Tipo 2 a Tipo 2."}, {"pregunta": "¿Puedo cargar en un enchufe normal?", "respuesta": "Sí, con un cargador portátil, pero es lento. Conviene que un electricista revise el enchufe antes de usarlo a menudo."}], "relacionadas": ["alfombrillas-maletero", "organizadores-maletero"], "guias": [], "aviso": "La carga usa mucha potencia durante horas. No uses alargadores ni regletas y, ante calor o olor en el enchufe, desconecta."},
  "rejillas-ventilacion": {"titulo": "Rejillas de ventilación para Tesla: bajo asiento, parrilla y salidas", "descripcion": "Cubiertas para las rejillas de ventilación del Model 3 y Model Y: qué zonas protegen, compatibilidad y cómo se colocan.", "queEs": ["Son tapas o mallas que cubren entradas y salidas de aire: las que están bajo los asientos, las traseras y la parrilla delantera exterior."], "paraQue": ["Evitar que entren migas, pelo, hojas o pequeños objetos.", "Facilitar la limpieza."], "compatibilidad": "Las rejillas cambian entre Highland, Juniper y las versiones anteriores. Comprueba en la ficha el modelo, el año y la zona exacta.", "dificultad": "Fácil, a presión o adhesivo", "pasos": ["Limpia la zona.", "Presenta la pieza sin pegar y comprueba que encaja.", "Colócala sin tapar más superficie de la prevista."], "queMirar": ["Que sea malla y no tapa ciega: el aire tiene que pasar.", "Zona exacta (bajo asiento, trasera o parrilla).", "Fijación sin taladrar."], "preguntas": [{"pregunta": "¿Quitan caudal de aire?", "respuesta": "Una malla abierta apenas se nota; una tapa cerrada sí puede estorbar. Comprueba que deja pasar el aire."}], "relacionadas": ["alfombrillas", "organizadores-consola"], "guias": []},
  "reposabrazos": {"titulo": "Funda para el reposabrazos de Tesla: protege la consola central", "descripcion": "Fundas y protectores de reposabrazos para Tesla Model 3 Highland y Model Y Juniper: materiales, ajuste y colocación.", "queEs": ["Es una cubierta a medida para la tapa del reposabrazos central, en piel sintética, silicona o tejido."], "paraQue": ["Proteger la tapa de arañazos, sudor y cremas.", "Cambiar el color o el tacto."], "compatibilidad": "La consola cambia entre generaciones: busca una funda que nombre tu modelo y año.", "dificultad": "Fácil, sin herramientas", "pasos": ["Limpia la tapa.", "Encaja la funda por delante y estira hacia atrás.", "Comprueba que la tapa cierra bien."], "queMirar": ["Ajuste a medida frente a universal.", "Que permita abrir y cerrar el compartimento.", "Si lleva bolsillos, que no estorben al conducir."], "preguntas": [{"pregunta": "¿Se nota que es una funda?", "respuesta": "Depende del ajuste y del material: las hechas a medida suelen quedar más discretas."}], "relacionadas": ["organizadores-consola", "fundas-asiento"], "guias": []},
  volantes: {
    titulo: "Volantes para Tesla Model 3 y Model Y: yoke, forma D e instalación",
    descripcion: "Volantes yoke y en forma de D para Tesla: qué cambian, compatibilidad Highland y Juniper, por qué montarlos en taller y qué mirar antes de comprar.",
    queEs: [
      "Un volante de sustitución cambia el aro original por otro con distinta forma (yoke o en D) o distinto material (napa, alcántara, fibra de carbono). En el Model 3 Highland y el Model Y Juniper los mandos van en el propio volante, así que la pieza tiene que ser específica para tu versión.",
    ],
    paraQue: [
      "Dar otro aspecto al puesto de conducción.",
      "Ver más despejada la pantalla y la carretera en las formas yoke o D, a cambio de acostumbrarte en maniobras.",
      "Cambiar un volante gastado por uno con otro tacto.",
    ],
    compatibilidad: "Comprueba versión exacta (Highland, Juniper o anterior), si tu volante lleva calefacción y que se conserven botones, intermitentes y sensores. Un volante de Highland no vale para un Model 3 anterior.",
    dificultad: "Taller (hay un airbag)",
    pasos: [
      "Pide cita en un taller que haya trabajado con Tesla antes de comprar y pregúntales si montan piezas que lleva el cliente.",
      "El taller desconecta la batería de baja tensión, retira el airbag con su procedimiento y suelta el volante.",
      "Monta el nuevo, conecta mandos y calefacción, recoloca el airbag original y comprueba que no queda ningún aviso en pantalla.",
    ],
    aviso: "El volante afecta a la dirección y al airbag. En España cambiarlo puede considerarse una reforma que hay que pasar por la ITV: pregunta en tu estación antes de comprarlo, y no lo montes tú si no sabes trabajar con airbags.",
    queMirar: [
      "Que sea para tu versión exacta y que use tu airbag original.",
      "Si incluye calefacción y mandos, y si hay que entregar el volante viejo a cambio.",
      "La documentación que aporta el vendedor para la ITV, si la aporta.",
      "Plazo y coste de devolución: es una pieza cara.",
    ],
    preguntas: [
      { pregunta: "¿Puedo montar yo un volante yoke en mi Tesla?", respuesta: "No lo recomendamos: hay que desmontar el airbag. Es trabajo de taller." },
      { pregunta: "¿Pasa la ITV un volante cambiado?", respuesta: "Depende de la pieza y del criterio de la estación. Consúltalo antes de comprar, con la ficha del producto delante." },
      { pregunta: "¿Hay una opción más sencilla para cambiar el tacto?", respuesta: "Sí, una funda o un embellecedor de volante, que no tocan el airbag ni los mandos. Aun así, mira lo que dice el manual de tu coche sobre cubrir el volante." },
    ],
    relacionadas: ["fundas-volante", "pantallas-tras-volante", "pedales"],
    guias: ["volante-para-tesla-model-3-y-model-y-fibra-de-carbono-alcantara", "mejores-fundas-de-volante-para-tesla"],
  },
  alerones: {
    titulo: "Alerón para Tesla Model 3 y Model Y: carbono o ABS e instalación",
    descripcion: "Alerones para Tesla Model Y Juniper y Model 3: diferencias entre carbono y ABS, cómo se pegan paso a paso, ITV y qué mirar antes de comprar.",
    queEs: [
      "El alerón es una pieza que se fija en el borde del portón o de la tapa del maletero. Los hay de fibra de carbono real, de ABS pintado o con acabado imitación carbono, y también pequeños alerones laterales para las esquinas del paragolpes.",
    ],
    paraQue: [
      "Cambiar la silueta de la parte trasera con un aspecto más deportivo.",
      "Personalizar el coche sin tocar la mecánica.",
      "No esperes más autonomía ni más agarre perceptible en conducción normal: es sobre todo estética.",
    ],
    compatibilidad: "El portón del Model Y Juniper no es igual que el del Model Y anterior, y la tapa del Model 3 Highland tampoco. Algunos vendedores excluyen además ciertas versiones (por ejemplo, la Standard).",
    dificultad: "Con maña, sin taladrar en la mayoría",
    pasos: [
      "Presenta la pieza en seco y marca la posición con cinta de carrocero.",
      "Limpia la zona de apoyo con alcohol isopropílico y deja que se seque del todo.",
      "Pon la imprimación si el kit la trae, retira el protector del adhesivo por un extremo y ve pegando sin tirar de golpe.",
      "Presiona toda la pieza y evita lavar el coche el tiempo que indique el fabricante (normalmente uno o dos días).",
      "Hazlo a cubierto y sin frío: el adhesivo agarra peor a baja temperatura.",
    ],
    aviso: "Un elemento exterior añadido puede ser considerado reforma. Consulta en tu ITV, sobre todo si sobresale o es grande.",
    queMirar: [
      "Si es carbono real, ABS o solo película con efecto carbono: la diferencia de precio es grande.",
      "Que indique tu año y versión.",
      "El sistema de fijación (adhesivo de doble cara o tornillos) y si trae imprimación.",
      "Fotos reales de compradores para ver el ajuste en los extremos.",
    ],
    preguntas: [
      { pregunta: "¿Hay que taladrar?", respuesta: "La mayoría se pega con adhesivo de doble cara. Confírmalo en la ficha del producto." },
      { pregunta: "¿Se puede quitar después?", respuesta: "Sí, con calor suave e hilo, pero hay que retirar restos de adhesivo con cuidado para no dañar la pintura." },
      { pregunta: "¿Carbono o ABS?", respuesta: "El carbono real pesa menos y se ve distinto, pero cuesta bastante más y conviene protegerlo del sol. El ABS es más barato y sufrido." },
    ],
    relacionadas: ["tapacubos", "guardabarros", "umbrales"],
    guias: ["mejores-alerones-para-tesla", "tuning-para-tesla-model-3-y-model-y-aleron-fibra-de-carbono"],
  },
  "pantallas-tras-volante": {
    titulo: "Pantalla tras el volante para Tesla (HUD): qué es y cómo se instala",
    descripcion: "Pantallas y cuadros de instrumentos para Tesla Model 3 y Model Y: velocidad ante tus ojos, CarPlay, instalación, riesgos y qué mirar al comprar.",
    queEs: [
      "El Model 3 y el Model Y muestran casi todo en la pantalla central. Estas pantallas añadidas se colocan delante del conductor y enseñan velocidad, batería y otros datos; algunas añaden CarPlay o Android Auto.",
    ],
    paraQue: [
      "Mirar la velocidad sin desviar la vista hacia el centro.",
      "Tener un segundo sitio para la navegación o el móvil.",
      "Ver datos del coche que el modelo muestra más pequeños.",
    ],
    compatibilidad: "Depende mucho de la versión: Highland y Juniper tienen cableado y salpicadero distintos a los anteriores. Una actualización de software de Tesla puede dejar sin datos a un accesorio de terceros hasta que su fabricante lo actualice.",
    dificultad: "Media: suele haber que retirar embellecedores",
    pasos: [
      "Lee las instrucciones o mira el vídeo del fabricante para tu versión antes de empezar.",
      "Pon el coche en aparcamiento, apágalo desde la pantalla y no toques ningún cable naranja (alta tensión).",
      "Suelta los embellecedores con palancas de plástico y conecta el cable donde indique el fabricante.",
      "Pasa el cable oculto, fija la pantalla y comprueba que no tapa la carretera ni queda en la zona de un airbag.",
    ],
    aviso: "Antes de conectar nada a la electrónica del coche, pregunta al vendedor qué pasa con la garantía y con las actualizaciones. Si dudas, que lo monte un taller.",
    queMirar: [
      "Versión compatible y cómo toma los datos y la alimentación.",
      "Brillo suficiente para verse a pleno sol.",
      "Si necesita suscripción o aplicación propia.",
      "Que el montaje no obligue a cortar cables.",
    ],
    preguntas: [
      { pregunta: "¿Es obligatorio taladrar o cortar cables?", respuesta: "Los modelos pensados para Tesla suelen usar conectores propios o USB, pero depende del producto: míralo en la ficha." },
      { pregunta: "¿Sigue funcionando tras actualizar el coche?", respuesta: "No está garantizado. Los fabricantes suelen publicar actualizaciones cuando Tesla cambia algo." },
      { pregunta: "¿Es lo mismo que un HUD sobre el cristal?", respuesta: "No. Un HUD proyecta en el parabrisas; estas pantallas son un cuadro físico detrás del volante." },
    ],
    relacionadas: ["soportes-movil", "carga-movil-usb", "volantes"],
    guias: ["soportes-de-movil-para-tesla", "protectores-de-pantalla-para-tesla"],
  },
  alfombrillas: {
    titulo: "Alfombrillas para Tesla Model 3 y Model Y: cuáles y cómo se ponen",
    descripcion: "Alfombrillas a medida de TPE para Tesla Model 3 Highland y Model Y Juniper: para qué sirven, cómo colocarlas bien, compatibilidad y precios.",
    queEs: [
      "Son alfombrillas con el molde de cada versión que cubren el suelo del habitáculo y, en los juegos completos, los maleteros. Las más habituales son de TPE, un material flexible que no empapa el agua; las hay también textiles o de piel sintética.",
    ],
    paraQue: [
      "Proteger la moqueta de agua, barro, arena y migas.",
      "Limpiar en minutos: se sacan, se aclaran y se secan.",
      "Conservar mejor el interior de cara a la reventa.",
    ],
    compatibilidad: "Model 3 Highland y Model Y Juniper no usan las mismas piezas que sus versiones anteriores. En el Model Y mira además si el juego es para 5 plazas, para la versión larga o para la Standard.",
    dificultad: "Fácil, sin herramientas",
    pasos: [
      "Retira la alfombrilla que lleves puesta: nunca se coloca una encima de otra.",
      "Aspira la moqueta y comprueba que está seca.",
      "Coloca cada pieza en su lado, apoyada en la moqueta y siguiendo las formas del suelo.",
      "Presiona sobre los puntos de sujeción o velcros hasta que queden fijas.",
      "En el asiento del conductor, pisa los pedales a fondo con el coche aparcado y confirma que nada los roza.",
    ],
    aviso: "La alfombrilla del conductor debe quedar bien sujeta y nunca sobre otra: si se desplaza puede estorbar un pedal. Es la advertencia que Tesla repite en sus instrucciones.",
    queMirar: [
      "Versión y año exactos de tu coche.",
      "Si el juego incluye maletero delantero y trasero o solo habitáculo.",
      "Borde elevado para retener líquidos y base antideslizante.",
      "Olor al estrenarlas: algunos compradores lo mencionan; se va aireando.",
    ],
    preguntas: [
      { pregunta: "¿Hay que quitar las de serie?", respuesta: "Sí. No se deben apilar alfombrillas, sobre todo en el puesto del conductor." },
      { pregunta: "¿TPE o textil?", respuesta: "TPE si hay lluvia, playa, niños o perros; textil si priorizas el tacto de serie." },
      { pregunta: "¿Cómo se limpian?", respuesta: "Fuera del coche, con agua y un jabón suave, y se vuelven a poner secas." },
    ],
    relacionadas: ["alfombrillas-maletero", "umbrales", "fundas-asiento"],
    guias: ["alfombrillas-para-tesla-model-3-y-model-y", "mejores-alfombrillas-para-model-y-juniper", "mejores-alfombrillas-para-model-3-highland"],
    fuentes: [MANUAL_ALFOMBRILLAS],
  },
  "alfombrillas-maletero": {
    titulo: "Protectores de maletero para Tesla: bandejas, respaldos y umbral",
    descripcion: "Protectores de maletero para Tesla Model Y y Model 3: bandeja de TPE, respaldos y umbral de carga. Cómo se instalan y cuál elegir según tu uso.",
    queEs: [
      "Hay tres tipos que se combinan: la bandeja o alfombra que cubre el suelo del maletero, las fundas para el dorso de los asientos traseros y el protector del umbral, la pieza que cubre el borde por donde entran las maletas.",
    ],
    paraQue: [
      "Evitar manchas de compra, tierra o equipaje mojado.",
      "Que el borde de carga no se llene de arañazos al meter cochecitos, bicis o cajas.",
      "Viajar con perro sin dejar pelo incrustado en la moqueta.",
    ],
    compatibilidad: "El maletero del Model Y (portón) y el del Model 3 (tapa) son muy distintos, y Juniper y Highland cambian formas respecto a las versiones anteriores. En el Model Y, revisa si el protector cubre también los huecos laterales y el maletero inferior.",
    dificultad: "Fácil; el umbral va pegado o con velcro",
    pasos: [
      "Vacía y aspira el maletero.",
      "Coloca primero la bandeja del suelo y ajusta las esquinas.",
      "Para las fundas del respaldo, comprueba que puedes seguir abatiendo los asientos y usar los anclajes infantiles.",
      "Para el umbral, limpia con alcohol, deja secar, presenta la pieza y pégala presionando de un extremo a otro.",
    ],
    queMirar: [
      "Qué piezas incluye exactamente.",
      "Material lavable y borde elevado.",
      "En el umbral: si es de acero, TPE o plástico, y si el velcro o adhesivo tiene buenas opiniones.",
      "Si lleva luz, de dónde toma la corriente.",
    ],
    preguntas: [
      { pregunta: "¿Puedo abatir los asientos con las fundas puestas?", respuesta: "En los juegos a medida sí, porque van por secciones. Compruébalo en las fotos del producto." },
      { pregunta: "¿El protector de umbral estropea la pintura?", respuesta: "Bien colocado sobre superficie limpia la protege. Al retirarlo, despega despacio y con algo de calor." },
      { pregunta: "¿Sirve para el maletero delantero?", respuesta: "No: el frunk tiene su propia pieza. Mira que el juego la incluya si la quieres." },
    ],
    relacionadas: ["alfombrillas", "organizadores-maletero", "umbrales"],
    guias: ["alfombrillas-de-maletero-tesla", "mejores-cubiertas-de-maletero-para-tesla", "mejores-protectores-de-parachoques-para-tesla"],
  },
  "organizadores-consola": {
    titulo: "Organizador de consola para Tesla Model 3 y Model Y: guía",
    descripcion: "Organizadores de consola central y reposabrazos para Tesla: bandejas, cajas y hubs. Cómo se colocan, compatibilidad Highland y Juniper y cuál elegir.",
    queEs: [
      "La consola central de Tesla tiene huecos grandes y profundos. Estos organizadores son bandejas y cajas hechas a medida que los dividen: debajo del reposabrazos, en el hueco central o delante, junto a los cargadores del móvil.",
    ],
    paraQue: [
      "Encontrar gafas, monedas, tarjetas y cables sin rebuscar.",
      "Evitar que los objetos golpeen y hagan ruido en curvas.",
      "Aprovechar la altura del hueco con dos niveles.",
    ],
    compatibilidad: "La consola cambió en el Model 3 Highland y en el Model Y Juniper. Muchos organizadores valen para los dos, pero no para los modelos anteriores, y algunas versiones Standard tienen una consola distinta.",
    dificultad: "Muy fácil: se encajan",
    pasos: [
      "Vacía el hueco y pásale un paño.",
      "Presenta la bandeja con la orientación de las fotos y encájala sin forzar.",
      "Cierra el reposabrazos: debe cerrar del todo.",
      "Si se mueve, añade las almohadillas antideslizantes que traiga.",
    ],
    queMirar: [
      "Medidas y versión de consola.",
      "Forro flocado o silicona para que no suene.",
      "Que no bloquee el puerto USB ni el cargador inalámbrico.",
      "Si es extraíble para limpiar.",
    ],
    preguntas: [
      { pregunta: "¿Vale el mismo para Model 3 y Model Y?", respuesta: "Entre Highland y Juniper muchos son compartidos, pero hay excepciones: confirma en la ficha." },
      { pregunta: "¿Hay que pegar algo?", respuesta: "Normalmente no; se apoyan o encajan." },
      { pregunta: "¿Silicona o plástico flocado?", respuesta: "La silicona no resbala y se lava; el flocado queda más parecido al acabado de serie." },
    ],
    relacionadas: ["organizadores-maletero", "carga-movil-usb", "soportes-movil"],
    guias: ["mejores-organizadores-de-consola-para-tesla", "organizadores-y-almacenaje-para-tesla", "organizador-consola-tesla-spigen-o-wigoo-comparativa"],
  },
  "organizadores-maletero": {
    titulo: "Organizadores de maletero y frunk para Tesla: guía y precios",
    descripcion: "Organizadores para el maletero y el frunk de Tesla Model Y y Model 3: cajas laterales, separadores y bolsas. Cómo colocarlos y qué mirar.",
    queEs: [
      "Cajas, separadores y bolsas que se adaptan a los huecos del maletero trasero, a los laterales junto a las ruedas y al maletero delantero (frunk).",
    ],
    paraQue: [
      "Que la compra no ruede de lado a lado.",
      "Guardar fijo el cable de carga, el triángulo, el chaleco o los productos de limpieza.",
      "Aprovechar huecos laterales que solos no sirven para nada.",
    ],
    compatibilidad: "Los de huecos laterales y frunk son específicos de modelo y versión; las cajas plegables genéricas valen para cualquiera si caben. Mide antes si no es a medida.",
    dificultad: "Muy fácil: se colocan",
    pasos: [
      "Decide qué quieres guardar y mide el hueco.",
      "Limpia la zona y encaja las piezas laterales siguiendo las fotos.",
      "En el frunk, no sobrepases el borde: el capó debe cerrar sin presión.",
      "Reparte el peso abajo y sujeta lo que pueda salir despedido en un frenazo.",
    ],
    queMirar: [
      "Si es a medida o universal.",
      "Número de compartimentos y si lleva tapa.",
      "Material lavable, sobre todo en el frunk.",
      "Que se pueda sacar rápido cuando necesites todo el espacio.",
    ],
    preguntas: [
      { pregunta: "¿Qué cabe en el frunk?", respuesta: "Depende del modelo. Es buen sitio para el cable de carga y objetos que no quieres en el habitáculo." },
      { pregunta: "¿Las cajas laterales quitan espacio?", respuesta: "Usan un hueco que está medio desaprovechado, pero reducen algo la anchura útil en ese punto." },
      { pregunta: "¿Hay que taladrar?", respuesta: "No: van apoyadas, encajadas o con velcro." },
    ],
    relacionadas: ["alfombrillas-maletero", "organizadores-consola", "alfombrillas"],
    guias: ["organizadores-y-almacenaje-para-tesla", "mejores-accesorios-para-el-frunk-tesla", "mejores-ganchos-y-perchas-para-tesla"],
  },
  parasoles: {
    titulo: "Parasol para Tesla Model 3 y Model Y: techo de cristal y ventanillas",
    descripcion: "Parasoles para el techo de cristal de Tesla: plegables, láminas y persianas eléctricas. Cómo se instalan, cuánto cubren y cuál elegir en verano.",
    queEs: [
      "El techo de cristal es uno de los rasgos del Model 3 y el Model Y, y en verano deja pasar mucho sol. Hay parasoles plegables que se enganchan en los bordes, láminas electrostáticas que se adhieren al cristal, persianas eléctricas y juegos para ventanillas y luneta.",
    ],
    paraQue: [
      "Notar menos sol directo en la cabeza y menos reflejos.",
      "Ayudar a que el habitáculo se caliente menos aparcado.",
      "Dar intimidad para descansar o acampar con los juegos de ventanillas.",
    ],
    compatibilidad: "Las medidas del techo cambian entre Model 3 y Model Y, y entre versiones. Las ventanillas, igual: pide el juego de tu modelo y año.",
    dificultad: "Fácil (plegable) a media (persiana eléctrica)",
    pasos: [
      "Plegable: abre las varillas, apoya un borde en la ranura del embellecedor y engancha el resto.",
      "Lámina: limpia el cristal por dentro, humedece si lo indica el fabricante y alisa para sacar burbujas.",
      "Eléctrico: sigue el vídeo del fabricante; suele llevar guías en los laterales y un cable de alimentación que hay que ocultar.",
      "Ventanillas: encaja cada pieza en su marco. No conduzcas con las delanteras puestas.",
    ],
    aviso: "Los parasoles de las ventanillas delanteras y del parabrisas son solo para el coche aparcado: en marcha quitan visibilidad.",
    queMirar: [
      "Si el tejido refleja el calor o solo tapa la luz.",
      "Que no se combe en el centro.",
      "Compatibilidad con tu año.",
      "Tamaño plegado, para guardarlo en el maletero en invierno.",
    ],
    preguntas: [
      { pregunta: "¿De verdad baja el calor?", respuesta: "Reduce la radiación directa que sientes; el cristal ya lleva tratamiento, así que la mejora se nota sobre todo con el sol alto." },
      { pregunta: "¿Se quita fácil en invierno?", respuesta: "Los plegables sí, en un momento. Las persianas eléctricas se quedan puestas y se abren cuando quieres." },
      { pregunta: "¿Hacen ruido?", respuesta: "Uno mal tensado puede vibrar. Por eso conviene que sea a medida." },
    ],
    relacionadas: ["fundas-asiento", "iluminacion", "protectores-pantalla"],
    guias: ["parasol-para-tesla-model-3-y-model-y", "mejores-colchones-para-dormir-en-tesla"],
  },
  "protectores-pantalla": {
    titulo: "Protector de pantalla para Tesla: mate o brillo y cómo ponerlo",
    descripcion: "Protectores de pantalla para Tesla Model 3 Highland y Model Y Juniper: cristal templado mate o brillo, tamaños, colocación sin burbujas y limpieza.",
    queEs: [
      "Una lámina o cristal templado a medida para la pantalla central y, en las versiones que la tienen, la pantalla trasera.",
    ],
    paraQue: [
      "Evitar rayas de anillos, uñas o llaves.",
      "Reducir reflejos (los mate) y huellas.",
      "Tener una superficie que se sustituye si se estropea.",
    ],
    compatibilidad: "El tamaño cambia según modelo y año (hay pantallas de unas 15 y de 16 pulgadas). Mide la tuya o confírmalo en la ficha antes de pedir: unos milímetros de diferencia hacen que no encaje.",
    dificultad: "Fácil, con paciencia",
    pasos: [
      "Activa el modo de limpieza de pantalla para que no se pulse nada.",
      "Limpia con las toallitas del kit en un sitio sin polvo ni corrientes de aire.",
      "Quita las motas con el adhesivo, coloca el marco guía si lo trae y baja el cristal desde un borde.",
      "Deja que el adhesivo se extienda y empuja las burbujas hacia fuera.",
    ],
    queMirar: [
      "Tamaño exacto en pulgadas y versión.",
      "Mate si tienes reflejos; brillo si priorizas nitidez.",
      "Que traiga marco de colocación.",
      "Opiniones sobre el tacto: el mate cambia la sensación al deslizar.",
    ],
    preguntas: [
      { pregunta: "¿Sigue funcionando igual el táctil?", respuesta: "Los cristales templados a medida están pensados para ello; si queda aire debajo puede fallar en esa zona." },
      { pregunta: "¿Cómo se limpia?", respuesta: "Con paño de microfibra y el modo de limpieza. Evita amoniaco, lejía y papel de cocina." },
      { pregunta: "¿Se puede quitar?", respuesta: "Sí, levantando una esquina despacio. Los restos salen con la microfibra." },
    ],
    relacionadas: ["soportes-movil", "pantallas-tras-volante", "organizadores-consola"],
    guias: ["protectores-de-pantalla-para-tesla", "review-protector-pantalla-spigen-ez-fit-tesla"],
  },
  "soportes-movil": {
    titulo: "Soporte de móvil para Tesla: MagSafe, con carga y dónde ponerlo",
    descripcion: "Soportes de móvil para Tesla Model 3 y Model Y: magnéticos, con carga inalámbrica o para la rejilla. Dónde colocarlos, cómo se fijan y precios.",
    queEs: [
      "Soportes pensados para el interior de Tesla: pegados a un lado de la pantalla central, sobre el salpicadero o en la salida de aire. Muchos son magnéticos (compatibles con MagSafe) y algunos cargan el móvil.",
    ],
    paraQue: [
      "Tener el móvil a la vista sin llevarlo en la mano.",
      "Cargar sin cables a la vista.",
      "Usar aplicaciones que la pantalla del coche no tiene.",
    ],
    compatibilidad: "Highland y Juniper tienen una salida de aire oculta distinta a las rejillas de otros coches, así que no sirven los soportes genéricos de pinza. Para imán, el móvil o la funda deben ser MagSafe o llevar anilla.",
    dificultad: "Fácil: adhesivo o enganche",
    pasos: [
      "Elige el sitio sentado en tu postura de conducción: sin tapar la carretera ni controles importantes de la pantalla.",
      "Limpia con la toallita de alcohol y deja secar.",
      "Pega o engancha el soporte y aprieta unos segundos.",
      "Si lleva carga, pasa el cable por detrás hasta el USB y sujétalo para que no moleste.",
    ],
    aviso: "En marcha no se puede coger el móvil con la mano, esté o no en un soporte: configura la ruta antes de salir.",
    queMirar: [
      "Fuerza del imán, sobre todo con fundas gruesas.",
      "Si carga y con qué potencia.",
      "Dónde se apoya y si el adhesivo deja marca.",
      "Si obliga a ocupar una salida de aire.",
    ],
    preguntas: [
      { pregunta: "¿Se despega con el calor?", respuesta: "Puede pasar con adhesivos malos. Pégalo con la superficie limpia y templada, y deja reposar antes de colgar el móvil." },
      { pregunta: "¿Vale para Android?", respuesta: "Sí con una anilla magnética en el móvil o la funda." },
      { pregunta: "¿No tiene ya el Tesla cargador inalámbrico?", respuesta: "Los modelos recientes llevan bases en la consola; el soporte sirve para tener el móvil a la altura de la vista." },
    ],
    relacionadas: ["carga-movil-usb", "organizadores-consola", "protectores-pantalla"],
    guias: ["soportes-de-movil-para-tesla", "mejores-cargadores-inalambricos-para-tesla"],
  },
  "carga-movil-usb": {
    titulo: "Hub USB para Tesla: guantera, Modo Centinela y carga del móvil",
    descripcion: "Hubs USB y cargadores para Tesla Model 3 y Model Y: qué puerto usar para Dashcam y Centinela, cómo se instalan y qué mirar antes de comprar.",
    queEs: [
      "Adaptadores que multiplican los puertos del coche, en la guantera o en la consola, y cargadores inalámbricos o de cable para el móvil.",
    ],
    paraQue: [
      "Conectar a la vez memoria para la Dashcam, música y accesorios.",
      "Cargar el móvil de los pasajeros.",
      "Alimentar soportes o luces sin cables por medio.",
    ],
    compatibilidad: "La forma y los puertos de la consola cambian entre versiones. La memoria para Dashcam y Modo Centinela debe cumplir los requisitos del manual de Tesla: formato admitido (no NTFS), carpeta TeslaCam y escritura sostenida.",
    dificultad: "Muy fácil: se enchufa",
    pasos: [
      "Comprueba que puertos tiene tu coche (USB-C en el habitáculo; en la guantera, según versión).",
      "Conecta el hub en el puerto para el que está diseñado.",
      "Prepara la memoria desde el propio coche con la opción de formatear.",
      "Verifica en pantalla que aparece el icono de la Dashcam y que graba.",
    ],
    aviso: "Tesla recomienda el puerto de la guantera para la memoria de Centinela y Dashcam, y advierte de que conectar varios dispositivos mediante un hub puede interferir con la carga o con la detección de la memoria. Si deja de grabar, conecta la memoria directa.",
    queMirar: [
      "Tipo de puerto y potencia que ofrece cada salida.",
      "Que encaje a medida y no estorbe el cierre.",
      "Si incluye lector de tarjetas.",
      "Opiniones sobre estabilidad al grabar.",
    ],
    preguntas: [
      { pregunta: "¿Se carga el móvil con el coche aparcado?", respuesta: "Según el manual, la carga se corta al salir del coche salvo que una función como Centinela mantenga los puertos activos." },
      { pregunta: "¿Qué memoria uso?", respuesta: "Una de alta resistencia o un SSD que cumpla los requisitos de Tesla; las memorias baratas fallan al grabar de forma continua." },
      { pregunta: "¿Un hub gasta batería?", respuesta: "Muy poco comparado con la del coche; el consumo importante es el del propio Modo Centinela." },
    ],
    relacionadas: ["soportes-movil", "organizadores-consola", "iluminacion"],
    guias: ["dashcam-y-modo-centinela-para-tesla", "mejores-hub-usb-para-tesla", "mejores-cargadores-inalambricos-para-tesla"],
    fuentes: [MANUAL_USB],
  },
  "fundas-asiento": {
    titulo: "Fundas de asiento para Tesla Model 3 y Model Y: airbags y montaje",
    descripcion: "Fundas de asiento para Tesla: materiales, montaje, lo que dice el manual sobre los airbags laterales y alternativas para proteger la tapicería.",
    queEs: [
      "Cubiertas a medida o semiuniversales para los asientos, en piel sintética, napa o tejido. Hay juegos completos, solo delanteros y protectores para la banqueta trasera.",
    ],
    paraQue: [
      "Proteger la tapicería clara de manchas, tintes de la ropa y pelo de mascotas.",
      "Cambiar el color o el tacto del interior.",
    ],
    compatibilidad: "Los asientos cambian entre Model 3 y Model Y y entre versiones; los ventilados pierden eficacia si los cubres. Comprueba también los anclajes de sillas infantiles.",
    dificultad: "Laborioso: reserva una o dos horas",
    pasos: [
      "Aspira los asientos y templa las fundas para que cedan.",
      "Presenta respaldo y banqueta antes de tensar nada.",
      "Pasa las correas por debajo sin pillar cables ni mover guías.",
      "Remete los bordes con paciencia y comprueba cinturones, anclajes y abatimiento.",
    ],
    aviso: "El manual de Tesla indica que no se usen fundas de asiento porque pueden limitar el despliegue de los airbags laterales de los asientos. Léelo en el manual de tu coche antes de decidir, y valora una protección que no cubra los laterales.",
    queMirar: [
      "Si el fabricante declara costuras laterales preparadas para airbag y con qué respaldo.",
      "Compatibilidad con asientos calefactados y ventilados.",
      "Color: el blanco se tiñe con vaqueros.",
      "Que no impida usar los anclajes Isofix.",
    ],
    preguntas: [
      { pregunta: "¿Son seguras con los airbags?", respuesta: "Tesla las desaconseja en su manual. Algunos fabricantes dicen que sus costuras permiten el airbag, pero no es algo que puedas comprobar tú." },
      { pregunta: "¿Hay alternativas?", respuesta: "Protectores de respaldo, de banqueta trasera para perro o limpieza periódica de la tapicería original." },
      { pregunta: "¿Funciona la calefacción?", respuesta: "El calor llega más lento. La ventilación se nota bastante menos." },
    ],
    relacionadas: ["alfombrillas", "fundas-volante", "parasoles"],
    guias: ["fundas-de-asiento-para-tesla-model-3-y-model-y", "mejores-fundas-para-perro-tesla", "protectores-de-interior-para-tesla-consola-umbral-y-asientos"],
    fuentes: [{ texto: "Manual del propietario del Model 3: asientos y airbags laterales", url: "https://www.tesla.com/ownersmanual/model3/en_co/GUID-533FEEF4-F3D7-4D29-B3EE-378A72152255.html" }],
  },
  iluminacion: {
    titulo: "Luz ambiental para Tesla Model 3 y Model Y: tipos e instalación",
    descripcion: "Luces ambientales y LED para Tesla: tiras para salpicadero y puertas, kits de aspecto original, cómo se instalan y qué mirar antes de comprar.",
    queEs: [
      "Tiras LED, módulos para puertas, luces de maletero y kits que imitan la luz ambiental de serie, con uno o varios colores.",
    ],
    paraQue: [
      "Dar más ambiente por la noche.",
      "Ver mejor en el maletero, el frunk o los pies.",
      "Igualar el aspecto de versiones que traen más iluminación de fábrica.",
    ],
    compatibilidad: "Cada kit es de una versión concreta: conectores y recorrido de cable cambian entre Highland, Juniper y anteriores. Algunos se alimentan del USB de la guantera.",
    dificultad: "Fácil (USB o adhesivo) a alta (kits integrados)",
    pasos: [
      "Mira el vídeo del fabricante para tu versión; si tu coche no coincide, no fuerces.",
      "Aparca, apaga desde la pantalla y usa palancas de plástico para abrir embellecedores.",
      "Coloca la tira en la ranura sin tapar sensores ni zonas de airbag (pilares y bordes del salpicadero).",
      "Prueba que enciende antes de volver a cerrar todo.",
    ],
    aviso: "Luces visibles desde fuera o que deslumbren pueden sancionarse. Mantén la luz interior discreta mientras conduces.",
    queMirar: [
      "Versión compatible y forma de alimentación.",
      "Si se controla con mando, aplicación o se sincroniza con el coche.",
      "Calidad del difusor: las baratas muestran puntos de luz.",
      "Si hay que cortar o empalmar cables (mejor que no).",
    ],
    preguntas: [
      { pregunta: "¿Afecta a la garantía?", respuesta: "Depende de cómo se instale. Pregunta en Tesla o al instalador, y evita empalmes en el cableado del coche." },
      { pregunta: "¿Gasta batería aparcado?", respuesta: "Las alimentadas por USB se apagan cuando el coche corta los puertos." },
      { pregunta: "¿Se puede desinstalar?", respuesta: "Las de conector y adhesivo sí, sin dejar rastro si no forzaste embellecedores." },
    ],
    relacionadas: ["carga-movil-usb", "umbrales", "organizadores-maletero"],
    guias: ["luz-ambiental-y-led-para-tesla", "mejores-luces-de-puerta-para-tesla", "review-tira-led-maletero-delantero-tesla"],
  },
  tapacubos: {
    titulo: "Tapacubos para Tesla Model 3 y Model Y: medidas y colocación",
    descripcion: "Tapacubos para llantas de 18, 19 y 20 pulgadas de Tesla: cómo saber cuál es el tuyo, cómo se ponen y se quitan y qué mirar al comprar.",
    queEs: [
      "Embellecedores que cubren la llanta de aleación. Los hay de estilo aerodinámico, con otros diseños y en distintos colores.",
    ],
    paraQue: [
      "Cambiar el aspecto del coche por mucho menos que unas llantas.",
      "Tapar o proteger llantas marcadas por bordillos.",
      "Los diseños cerrados buscan reducir resistencia al aire; el efecto real depende de cada pieza.",
    ],
    compatibilidad: "Hacen falta la pulgada exacta y el diseño de llanta (por ejemplo Photon en Model 3 Highland o Crossflow en Model Y Juniper). Un tapacubos de otra llanta no sujeta aunque coincida el diámetro.",
    dificultad: "Fácil, sin levantar el coche",
    pasos: [
      "Mira la pulgada en el flanco del neumático y compara tu llanta con las fotos.",
      "Retira el tapacubos anterior tirando con las dos manos para soltar los clips.",
      "Alinea la muesca de la válvula (en los de Tesla, el logotipo apunta a ella).",
      "Presiona el centro y el contorno hasta oír que encajan todos los clips.",
      "Tras unos kilómetros, revisa que siguen firmes.",
    ],
    queMirar: [
      "Pulgada y modelo de llanta.",
      "Número de clips y si trae arandelas de seguridad.",
      "Que la válvula quede accesible.",
      "Peso y material: demasiado rígido se parte con un bordillo.",
    ],
    preguntas: [
      { pregunta: "¿Se pueden caer?", respuesta: "Si no son de tu llanta, sí. Comprueba los clips tras los primeros trayectos y después de cambiar neumáticos." },
      { pregunta: "¿Hay que quitarlos para cambiar rueda?", respuesta: "Sí, para llegar a las tuercas." },
      { pregunta: "¿Mejoran la autonomía?", respuesta: "Los cerrados pueden ayudar algo en carretera, pero no des por buena una cifra del anuncio sin pruebas." },
    ],
    relacionadas: ["guardabarros", "alerones", "umbrales"],
    guias: ["tapacubos-para-tesla-model-3-y-model-y", "mejores-tapones-de-valvula-para-tesla"],
    fuentes: [{ texto: "Tesla: desmontaje e instalación de los tapacubos (Model Y)", url: "https://service.tesla.com/docs/Public/diy/modely/es_es/GUID-377C88DB-7FBE-4320-BC1A-0A01AF48005C.html" }],
  },
  guardabarros: {
    titulo: "Guardabarros (faldillas) para Tesla: cómo se instalan sin taladrar",
    descripcion: "Faldillas guardabarros para Tesla Model Y Juniper y Model 3 Highland: para qué sirven, montaje sin taladrar paso a paso y cuáles elegir.",
    queEs: [
      "Piezas de plástico flexible que se colocan detrás de cada rueda para cortar el agua, el barro y la gravilla que levantan los neumáticos.",
    ],
    paraQue: [
      "Reducir picotazos de piedra en los bajos y las puertas.",
      "Ensuciar menos la carrocería en días de lluvia.",
      "Muy útiles en caminos de tierra, nieve o sal en la carretera.",
    ],
    compatibilidad: "El paso de rueda cambia entre Juniper, Highland y las versiones anteriores. Los kits sin taladro aprovechan fijaciones de fábrica de cada una.",
    dificultad: "Fácil: 15 a 40 minutos",
    pasos: [
      "Gira la dirección para tener hueco en las ruedas delanteras.",
      "Lava la zona, límpiala con alcohol y deja secar.",
      "Presenta cada faldilla (suelen venir marcadas izquierda y derecha).",
      "Retira los clips o tornillos que indiquen las instrucciones y vuelve a fijarlos con la pieza.",
      "Gira las ruedas a tope y comprueba que nada roza.",
    ],
    queMirar: [
      "Que sea «sin taladrar» si no quieres agujeros.",
      "Material flexible, que no se parta con el frío.",
      "Tornillería y clips de repuesto incluidos.",
      "Cuánto sobresalen: demasiado bajos rozan en rampas.",
    ],
    preguntas: [
      { pregunta: "¿Hay que quitar la rueda?", respuesta: "Normalmente no; con la dirección girada hay espacio suficiente." },
      { pregunta: "¿Afectan al consumo?", respuesta: "El efecto es pequeño y depende del diseño." },
      { pregunta: "¿Dañan la pintura?", respuesta: "Si queda arena atrapada entre la faldilla y la carrocería, puede marcar. Limpia bien antes y de vez en cuando." },
    ],
    relacionadas: ["tapacubos", "umbrales", "alerones"],
    guias: ["cubrecoche-y-proteccion-exterior-para-tesla", "accesorios-tesla-para-invierno-frio-y-hielo"],
    fuentes: [{ texto: "Tesla: instalación de faldillas en el Model 3 (2024 en adelante)", url: "https://service.tesla.com/docs/Public/diy/model3/en_us/GUID-6E06A861-950A-45EA-BCEB-E445A9BB2F7A.html" }],
  },
  "fundas-volante": {
    titulo: "Funda de volante para Tesla: materiales, colocación y airbag",
    descripcion: "Fundas y embellecedores de volante para Tesla Model 3 y Model Y: alcántara, carbono o piel, cómo se ponen y qué dice el manual sobre el airbag.",
    queEs: [
      "Fundas que envuelven el aro o embellecedores que cubren solo una parte, en alcántara, piel sintética, silicona o acabado carbono.",
    ],
    paraQue: [
      "Mejorar el agarre o el tacto, sobre todo con frío o sudor.",
      "Proteger el aro del desgaste de anillos y cremas.",
      "Cambiar el aspecto sin sustituir el volante.",
    ],
    compatibilidad: "El volante de Highland y Juniper no es el de las versiones anteriores. Una funda universal se mueve más que una a medida.",
    dificultad: "Fácil (clip) a media (cosida)",
    pasos: [
      "Limpia el volante y deja secar.",
      "Empieza por la parte superior y baja por los lados, estirando de forma uniforme.",
      "En las cosidas, sigue el hilo sin apretar de más hasta completar la vuelta.",
      "Comprueba que no tapa botones ni la zona del airbag y que no gira sobre el aro.",
    ],
    aviso: "El manual de Tesla incluye las fundas de volante entre los objetos que no se deben poner por el airbag (la redacción cambia según el país). Nunca cubras el centro del volante y revisa el manual de tu coche.",
    queMirar: [
      "Ajuste a tu volante exacto.",
      "Grosor: muy gruesas cambian la sensación y pueden resbalar.",
      "Si el volante es calefactado, que deje pasar el calor.",
      "Material fácil de limpiar.",
    ],
    preguntas: [
      { pregunta: "¿Es segura una funda de volante?", respuesta: "Una que se mueva o tape el airbag no lo es. El manual de Tesla las desaconseja, así que decide con esa información." },
      { pregunta: "¿Alcántara o piel?", respuesta: "La alcántara agarra más y se desgasta antes; la piel sintética se limpia mejor." },
      { pregunta: "¿Interfiere con el control de manos en Autopilot?", respuesta: "El coche detecta una ligera resistencia en el volante; si notas avisos más frecuentes con la funda, quítala. No uses pesos ni nada que simule la mano." },
    ],
    relacionadas: ["volantes", "pedales", "fundas-asiento"],
    guias: ["mejores-fundas-de-volante-para-tesla", "volante-para-tesla-model-3-y-model-y-fibra-de-carbono-alcantara"],
    fuentes: [MANUAL_AIRBAGS],
  },
  pedales: {
    titulo: "Pedales deportivos para Tesla: fundas, instalación y seguridad",
    descripcion: "Cubrepedales de aluminio o acero para Tesla Model 3 y Model Y: para qué sirven, cómo se colocan sin herramientas y qué revisar antes de conducir.",
    queEs: [
      "Fundas metálicas con tacos de goma que se encajan sobre el acelerador y el freno originales.",
    ],
    paraQue: [
      "Dar un aspecto más deportivo, parecido al de las versiones Performance.",
      "Tener más agarre con la suela mojada, siempre que lleven tacos de goma.",
    ],
    compatibilidad: "La forma del pedal puede cambiar entre versiones: confirma Highland, Juniper o anterior.",
    dificultad: "Fácil, sin herramientas",
    pasos: [
      "Aparca y limpia los pedales.",
      "Encaja la funda del acelerador por la parte de arriba y tira del borde de goma hasta que abrace todo el pedal.",
      "Haz lo mismo con el freno.",
      "Antes de arrancar, tira con fuerza de cada funda: no debe moverse ni girar. Pisa a fondo y comprueba que no roza.",
    ],
    aviso: "Una funda suelta bajo el pie es peligrosa. Si no queda firme, no conduzcas con ella y vuelve a revisarla de vez en cuando.",
    queMirar: [
      "Base de goma que envuelva el pedal, mejor que solo adhesivo.",
      "Tacos antideslizantes.",
      "Modelo y año.",
      "Opiniones sobre si se sueltan.",
    ],
    preguntas: [
      { pregunta: "¿Hay que desmontar los pedales?", respuesta: "No; van por encima del original." },
      { pregunta: "¿Resbalan con lluvia?", respuesta: "El metal liso sí. Elige los que llevan tacos de goma." },
      { pregunta: "¿Pasan la ITV?", respuesta: "Son un accesorio sobre el pedal; lo que importa es que estén firmes y no cambien su recorrido. Ante la duda, pregunta en tu estación." },
    ],
    relacionadas: ["alfombrillas", "umbrales", "fundas-volante"],
    guias: ["mejores-pedales-para-tesla", "accesorios-imprescindibles-model-3-highland"],
  },
  umbrales: {
    titulo: "Protectores de umbral para Tesla Model 3 y Model Y: guía",
    descripcion: "Protectores de umbral de puerta para Tesla: TPE, acero o iluminados. Cómo se pegan paso a paso y cuál elegir para Highland y Juniper.",
    queEs: [
      "Tiras a medida que cubren el borde inferior del marco de las puertas, donde rozan los zapatos al entrar y salir. Los hay de TPE, de acero o aluminio e iluminados.",
    ],
    paraQue: [
      "Evitar arañazos y marcas de calzado en la pintura.",
      "Facilitar la limpieza de barro.",
      "Los iluminados añaden un detalle visible al abrir la puerta.",
    ],
    compatibilidad: "Cambian entre Model 3 y Model Y, entre versiones y entre puertas delanteras y traseras. Revisa cuántas piezas trae el juego.",
    dificultad: "Fácil; los iluminados, media",
    pasos: [
      "Limpia el umbral y desengrasa con alcohol.",
      "Presenta cada pieza sin quitar el protector del adhesivo.",
      "Pega desde un extremo, presionando bien.",
      "Cierra las puertas y comprueba que no rozan las gomas.",
      "En los iluminados, sigue las instrucciones de alimentación y oculta el cable.",
    ],
    queMirar: [
      "Número de piezas.",
      "Material y adhesivo.",
      "Si los iluminados funcionan con pila o conectados.",
      "Altura: que la puerta cierre sin tocar.",
    ],
    preguntas: [
      { pregunta: "¿Se despegan con el calor?", respuesta: "Con la superficie bien limpia y presionando al colocarlos aguantan; el fallo habitual es pegar sobre suciedad." },
      { pregunta: "¿Se nota que no son de serie?", respuesta: "Los de TPE negro se integran bien; los metálicos y con luz destacan más." },
      { pregunta: "¿También hay para el maletero?", respuesta: "Sí, es otra pieza: el protector de umbral de carga." },
    ],
    relacionadas: ["alfombrillas", "alfombrillas-maletero", "iluminacion"],
    guias: ["mejores-protectores-de-umbral-para-tesla", "protectores-de-interior-para-tesla-consola-umbral-y-asientos"],
  },
  "fundas-llave": {
    titulo: "Funda para llave y tarjeta de Tesla: cuál elegir",
    descripcion: "Fundas y llaveros para la tarjeta llave y el mando de Tesla Model 3 y Model Y: diferencias, cómo usarlos y qué mirar antes de comprar.",
    queEs: [
      "Un Tesla se abre con el móvil, con la tarjeta llave o con el mando opcional. Hay llaveros que guardan la tarjeta y fundas a medida para el mando.",
    ],
    paraQue: [
      "Llevar la tarjeta de reserva sin perderla en la cartera.",
      "Proteger el mando de golpes y arañazos.",
      "Un regalo barato para quien tiene un Tesla.",
    ],
    compatibilidad: "La funda de tarjeta vale para cualquier tarjeta llave de Tesla; la de mando tiene que ser del mando exacto (el de Model 3/Y no es el de Model S/X).",
    dificultad: "Inmediata",
    pasos: [
      "Mete la tarjeta o el mando en la funda.",
      "Engánchala al llavero.",
      "Prueba a abrir y arrancar con la funda puesta antes de fiarte de ella.",
    ],
    queMirar: [
      "Para tarjeta o para mando: no son intercambiables.",
      "Que el material no bloquee la señal.",
      "Cierre seguro y anilla resistente.",
    ],
    preguntas: [
      { pregunta: "¿Funciona la tarjeta dentro de la funda?", respuesta: "En las fundas finas pensadas para ello, sí; pruébalo nada más recibirla." },
      { pregunta: "¿Cómo se usa la tarjeta llave?", respuesta: "Se acerca al pilar central del conductor para abrir y a la zona lectora de la consola para arrancar." },
      { pregunta: "¿Es obligatorio llevarla?", respuesta: "No, pero conviene como reserva por si el móvil se queda sin batería." },
    ],
    relacionadas: ["soportes-movil", "organizadores-consola", "pedales"],
    guias: ["funda-de-llave-y-tarjeta-para-tesla", "regalos-para-quien-tiene-un-tesla"],
  },
};
