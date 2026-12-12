import type { Guia } from "./guias";

/**
 * Guías de la campaña de Navidad y Reyes (11/12/2026): quien espera su Tesla y compra «chuches» antes de la entrega,
 * y quien quiere regalar algo a alguien con Tesla. Sin plazos de envío prometidos ni opiniones inventadas.
 */

const HIGHLAND_JUNIPER = "Highland es el Model 3 de 2024 en adelante y Juniper el Model Y de 2025 en adelante. Las piezas a medida de las generaciones anteriores suelen no encajar.";
const MARGEN = "Pide con margen: antes de pagar, mira en Amazon la fecha de entrega que aparece en la ficha y el plazo de devolución.";

const UNIVERSAL = "inflador|llavero|hub usb|tapones de válvula|bolsa para el cable|soporte de pared";
const DETALLES = "llavero|tarjeta|pedales|gancho|tapones de válvula";
const MALETERO = "maletero|frunk|trunk|cofre";

export const GUIAS_NAVIDAD: Guia[] = [
  {
    slug: "chuches-para-tesla-antes-de-la-entrega",
    titulo: "Chuches Tesla: qué comprar antes de que te entreguen el coche",
    h1: "Chuches para tu Tesla: la lista para comprar antes de que llegue",
    descripcion:
      "¿Has pedido un Tesla y aún no lo tienes? Estas son las chuches que puedes comprar ya, cuáles conviene esperar y cómo no equivocarte de versión.",
    resumen: "Ya has pedido el coche: qué comprar mientras esperas y qué dejar para después de verlo.",
    intro: [
      "Entre dueños y futuros dueños se llama «chuches» a los accesorios que se van comprando para el Tesla, muchas veces antes de tenerlo. La espera da para mirar mucho y es fácil llenar el carrito de cosas que luego no encajan.",
      "El orden que recomendamos: primero lo que vas a querer puesto el primer día (alfombrillas, protector de pantalla y carga) y después lo que depende de cómo uses el coche.",
    ],
    tituloLista: "Antes de comprar nada",
    comoElegir: [
      "Mira en tu pedido qué modelo, versión y año has encargado: es lo que decide si una pieza encaja.",
      HIGHLAND_JUNIPER,
      "Compra ya lo que protege (alfombrillas y pantalla) y deja para más adelante lo estético: con el coche delante se elige mejor.",
      "Guarda los embalajes y no despegues adhesivos hasta tener el coche: así puedes devolver lo que no encaje.",
      "Si la entrega va para largo, revisa que el plazo de devolución no se agote antes de poder probar la pieza.",
    ],
    bloques: [
      { titulo: "Primera chuche: alfombrillas", categoria: "alfombrillas" },
      { titulo: "Protector para la pantalla", categoria: "pantalla" },
      { titulo: "Para cargar desde el primer día", categoria: "carga" },
      { titulo: "Chuches pequeñas por menos de 20 €", maxEuros: 20, orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Qué son las chuches de Tesla?", respuesta: "Es la forma coloquial de llamar a los accesorios para el coche: desde alfombrillas y protectores hasta llaveros, luces u organizadores." },
      { pregunta: "¿Es buena idea comprarlas antes de la entrega?", respuesta: "Sí con lo básico, si tienes claro el modelo y la versión del pedido y la devolución te da margen. Lo que va muy ajustado, mejor cuando puedas probarlo." },
    ],
  },
  {
    slug: "chuches-tesla-model-y-juniper",
    titulo: "Chuches para Model Y Juniper: qué ir comprando mientras esperas",
    h1: "Esperando tu Model Y Juniper: las chuches que puedes pedir ya",
    descripcion:
      "Lista de chuches para el Model Y Juniper antes de la entrega: alfombrillas, parasol de techo, pantalla, organizadores y carga, con precio en Amazon.",
    resumen: "La lista de espera del Model Y Juniper: protección, sol, orden y carga.",
    version: "model-y-juniper",
    intro: [
      "Si tu pedido es un Model Y Juniper, asegúrate de que cada ficha lo nombre o indique 2025 en adelante. Muchos accesorios del Model Y anterior siguen a la venta y no valen.",
      "Puedes ir preparando una caja con lo esencial para montarlo el mismo día de la entrega.",
    ],
    comoElegir: [
      "Busca «Juniper» o «2025+» en el título o en la descripción.",
      "En alfombrillas, mira si el juego incluye maletero y frunk o solo las plazas.",
      "Para el techo de cristal hay parasoles: elige el que nombre tu versión.",
      "Si tu configuración es la de acceso (Standard), comprueba que la pieza la admita: el interior puede cambiar.",
    ],
    bloques: [
      { titulo: "Alfombrillas Juniper", version: "model-y-juniper", categoria: "alfombrillas" },
      { titulo: "Parasoles para Model Y Juniper", version: "model-y-juniper", buscar: "parasol" },
      { titulo: "Pantalla", version: "model-y-juniper", categoria: "pantalla" },
      { titulo: "Orden en consola y maletero", version: "model-y-juniper", categoria: "organizacion" },
      { titulo: "Carga", version: "model-y-juniper", categoria: "carga" },
    ],
    preguntas: [
      { pregunta: "¿Valen las chuches del Model Y anterior para el Juniper?", respuesta: "Las universales suelen valer. Alfombrillas, protectores de pantalla y piezas de exterior suelen ser distintas: comprueba el año en la ficha." },
      { pregunta: "¿Qué monto el primer día?", respuesta: "Alfombrillas y protector de pantalla. Lo demás puede esperar a que veas cómo usas el coche." },
    ],
  },
  {
    slug: "chuches-tesla-model-3-highland",
    titulo: "Chuches para Model 3 Highland: lista de compra antes de la entrega",
    h1: "Esperando tu Model 3 Highland: qué chuches pedir primero",
    descripcion:
      "Qué comprar para el Model 3 Highland antes de que llegue: alfombrillas, protector de pantalla, organizadores, carga y detalles, con precio en Amazon.",
    resumen: "Protección, orden y carga para estrenar el Model 3 Highland con todo listo.",
    version: "model-3-highland",
    intro: [
      "El Highland cambió bastante por dentro respecto al Model 3 anterior, así que conviene fijarse en el año antes de pedir nada.",
      "Con estas categorías tienes cubierto lo que más se usa las primeras semanas.",
    ],
    comoElegir: [
      "Busca «Highland» o «2024+» en la ficha.",
      "Si quieres proteger la pantalla trasera, el protector tiene que mencionarla.",
      "Los organizadores de consola van a medida: no valen los de generaciones anteriores salvo que lo diga el vendedor.",
      "En carga, el conector europeo es Tipo 2.",
    ],
    bloques: [
      { titulo: "Alfombrillas Highland", version: "model-3-highland", categoria: "alfombrillas" },
      { titulo: "Pantallas delantera y trasera", version: "model-3-highland", categoria: "pantalla" },
      { titulo: "Organizadores Highland", version: "model-3-highland", categoria: "organizacion" },
      { titulo: "Carga", version: "model-3-highland", categoria: "carga" },
      { titulo: "Para el interior", version: "model-3-highland", categoria: "interior" },
    ],
    preguntas: [
      { pregunta: "¿Qué compro primero para el Highland?", respuesta: "Alfombrillas a medida y protector de pantalla. Después, el cable de carga si vas a cargar en casa." },
      { pregunta: "¿Cómo sé que una pieza es para Highland?", respuesta: "La ficha debe nombrarlo o indicar 2024 en adelante. Si no dice año, es mejor no arriesgar." },
    ],
  },
  {
    slug: "errores-al-comprar-accesorios-antes-de-tener-el-tesla",
    titulo: "7 errores al comprar chuches antes de tener tu Tesla",
    h1: "Antes de que llegue tu Tesla: los errores que salen caros",
    descripcion:
      "Evita comprar accesorios que no encajan: los errores más habituales mientras esperas tu Tesla y qué comprobar en cada ficha antes de pagar.",
    resumen: "Versión equivocada, devoluciones caducadas, compras repetidas: cómo no tirar el dinero.",
    intro: [
      "Las ganas de estrenar hacen comprar deprisa. Casi todos los disgustos vienen de lo mismo: no mirar la versión o descubrir que ya no se puede devolver.",
      "Repasa esta lista antes de confirmar el pedido de cualquier chuche.",
    ],
    tituloLista: "Los 7 errores",
    comoElegir: [
      "Comprar por la foto sin leer el año: el mismo modelo tiene generaciones distintas.",
      "Pedir piezas de Highland para un Juniper, o al revés.",
      "Agotar el plazo de devolución con la caja sin abrir mientras llega el coche.",
      "Comprar un cargador sin saber qué enchufe o instalación tienes donde vas a aparcar.",
      "Repetir cosas que alguien de casa te va a regalar: comparte tu lista.",
      "Empezar por la estética y dejar sin proteger suelo y pantalla.",
      "Pegar adhesivos o láminas el primer día sin probar antes la posición.",
    ],
    bloques: [
      { titulo: "Compras seguras: no dependen de la versión", buscar: UNIVERSAL },
      { titulo: "Alfombrillas (mira el año)", categoria: "alfombrillas" },
      { titulo: "Carga (mira conector y potencia)", categoria: "carga" },
    ],
    preguntas: [
      { pregunta: "¿Qué puedo comprar sin saber la versión?", respuesta: "Cosas que no van a medida, como un inflador, un llavero o una bolsa para el cable. Aun así, lee lo que indica el vendedor." },
      { pregunta: "¿Y si la pieza no encaja?", respuesta: "Depende de la política del vendedor y de Amazon. Revísala antes de comprar y conserva el embalaje." },
    ],
  },
  {
    slug: "que-llevar-el-dia-de-la-entrega-del-tesla",
    titulo: "Entrega de tu Tesla: qué llevar en la mochila ese día",
    h1: "El día que recoges tu Tesla: qué llevar para estrenarlo",
    descripcion:
      "Las chuches que merece la pena llevar el día de la entrega de tu Tesla: alfombrillas, soporte, cable, organizador y un detalle para las llaves.",
    resumen: "Una mochila preparada para que el coche salga ya protegido y organizado.",
    intro: [
      "El día de la entrega apetece disfrutar, no ponerse a buscar dónde dejar el móvil o la tarjeta llave. Con una bolsa preparada de antes vuelves a casa con el coche listo.",
      "No hace falta llevarlo todo: con lo que protege y lo que usarás en el primer trayecto es suficiente.",
    ],
    tituloLista: "Tu mochila para el día de la entrega",
    comoElegir: [
      "Las alfombrillas delanteras, para ponerlas antes de arrancar.",
      "Un paño de microfibra y calma para revisar el coche antes de poner láminas.",
      "Un llavero o funda para la tarjeta llave.",
      "El soporte o cargador para el móvil, si lo vas a usar.",
      "El cable que necesites para la primera carga fuera de casa.",
    ],
    bloques: [
      { titulo: "Para la tarjeta llave", buscar: "llavero|tarjeta llave" },
      { titulo: "Alfombrillas para ponerlas allí mismo", categoria: "alfombrillas" },
      { titulo: "Soportes para el móvil", categoria: "soportes" },
      { titulo: "Cable y carga", categoria: "carga" },
    ],
    preguntas: [
      { pregunta: "¿Hay que instalar algo con herramientas el primer día?", respuesta: "Para lo básico no: alfombrillas, llavero y organizadores se colocan a mano. Lee las instrucciones de cada producto." },
      { pregunta: "¿Pongo el protector de pantalla el mismo día?", respuesta: "Mejor en casa, sin prisas y en un sitio sin polvo." },
    ],
  },
  {
    slug: "regalos-papa-noel-para-tesla",
    titulo: "Regalos de Papá Noel para un Tesla: ideas que sí se usan",
    h1: "Papá Noel también regala chuches para el Tesla",
    descripcion:
      "Ideas de regalo de Papá Noel para quien tiene un Tesla Model 3 o Model Y: detalles, comodidad, sol y orden, con precio actualizado en Amazon.",
    resumen: "Para poner bajo el árbol: regalos útiles para el coche, de pocos euros en adelante.",
    destacada: { slug: "regalos-sin-saber-de-coches-tesla", texto: "¿No entiendes de coches? Empieza por aquí" },
    intro: [
      "Un buen regalo para el coche es el que se usa todas las semanas. Aquí tienes ideas para debajo del árbol, separadas por lo que hacen.",
      "Antes de elegir algo a medida, averigua el modelo y el año sin estropear la sorpresa: basta con una foto del coche y preguntar de forma casual cuándo lo compró.",
    ],
    comoElegir: [
      "Si no sabes la versión, quédate en lo universal.",
      "Piensa en sus manías: quien odia las migas quiere orden; quien aparca al sol, un parasol.",
      "Evita repetir lo que ya lleva: mira dentro del coche antes.",
      MARGEN,
    ],
    bloques: [
      { titulo: "Detalles que caben en el calcetín", maxEuros: 20, buscar: DETALLES },
      { titulo: "Comodidad al volante y en los asientos", categoria: "asientos", orden: "descuento" },
      { titulo: "Contra el sol", buscar: "parasol" },
      { titulo: "Orden a bordo", categoria: "organizacion", maxEuros: 40 },
    ],
    preguntas: [
      { pregunta: "¿Cuánto cuesta un regalo para un Tesla?", respuesta: "Hay detalles por menos de 20 € y piezas grandes por bastante más. Los bloques de esta guía muestran el precio revisado de cada uno." },
      { pregunta: "¿Llega antes de Nochebuena?", respuesta: "No lo podemos asegurar: la fecha la marca Amazon en la ficha según tu dirección. Mírala antes de pagar." },
    ],
  },
  {
    slug: "regalos-de-reyes-para-tesla",
    titulo: "Regalos de Reyes para fans de Tesla: lista para la carta",
    h1: "Para la carta a los Reyes: regalos para el Tesla",
    descripcion:
      "Ideas de regalo de Reyes para quien conduce o espera un Tesla: carga, maletero, luces y detalles, con precio en Amazon y consejos para acertar.",
    resumen: "Ideas para pedir (o regalar) el 6 de enero: carga, maletero, luz y detalles.",
    intro: [
      "Reyes da unos días más que Papá Noel, pero conviene no dejarlo para el final. Haz la lista pronto y compártela con quien te quiera acertar.",
      "Sirve en las dos direcciones: como carta para pedir y como guía para quien regala.",
    ],
    comoElegir: [
      "Marca en la lista el modelo, la versión y el color que quieres.",
      "Pon dos o tres opciones de distinto precio: así cada persona elige la suya.",
      "En regalos de carga, di qué cable o cargador tienes ya.",
      MARGEN,
    ],
    bloques: [
      { titulo: "Rey Melchor: algo de carga", categoria: "carga" },
      { titulo: "Rey Gaspar: algo para el maletero", categoria: "alfombrillas", buscar: MALETERO },
      { titulo: "Rey Baltasar: luz y ambiente", buscar: "\\bluz\\b|luces|\\bled\\b|ambiental" },
      { titulo: "Los pajes: detalles pequeños", maxEuros: 20, buscar: DETALLES },
    ],
    preguntas: [
      { pregunta: "¿Qué pido si aún no tengo el coche?", respuesta: "Cosas que no dependan de ver el coche, o piezas a medida si ya tienes claro modelo y versión y la devolución da margen." },
      { pregunta: "¿Se pueden devolver los regalos?", respuesta: "Depende del vendedor y de las condiciones de devolución de Amazon. Compruébalo en la ficha antes de comprar." },
    ],
  },
  {
    slug: "amigo-invisible-tesla-menos-de-20-euros",
    titulo: "Amigo invisible Tesla: regalos por menos de 20 € que gustan",
    h1: "Amigo invisible para alguien con Tesla, sin pasar de 20 €",
    descripcion: "Regalos para el amigo invisible de quien tiene un Tesla: llaveros, ganchos, pedales y detalles de interior por menos de 20 €.",
    resumen: "Detalles de hasta 20 € para quedar bien en la oficina o en la cena.",
    intro: [
      "Con un presupuesto de amigo invisible se puede regalar algo que acabe dentro del coche y no en un cajón.",
      "La condición para acertar: que no dependa demasiado de la versión, porque rara vez la sabrás.",
    ],
    comoElegir: [
      "Elige primero llaveros, ganchos y accesorios de la tarjeta llave: valen casi siempre.",
      "En piezas a medida, solo si conoces modelo y año.",
      "Súmale el envío si el pedido no lo incluye: puede pasarte del presupuesto.",
      "Incluye el tique regalo.",
    ],
    bloques: [
      { titulo: "Para las llaves y la tarjeta", maxEuros: 20, buscar: "llavero|tarjeta" },
      { titulo: "Interior por menos de 20 €", maxEuros: 20, categoria: "interior" },
      { titulo: "Orden por menos de 20 €", maxEuros: 20, categoria: "organizacion" },
      { titulo: "Los de 20 € con más descuento", maxEuros: 20, orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Qué regalo de menos de 20 € no falla?", respuesta: "Un llavero o un soporte para la tarjeta llave: no depende de la versión del coche y se usa a diario." },
      { pregunta: "¿Los precios pueden cambiar?", respuesta: "Sí. Se revisan cada día, pero el importe que vale es el que muestra Amazon al pagar." },
    ],
  },
  {
    slug: "regalos-tesla-entre-20-y-50-euros",
    titulo: "Regalos para Tesla hasta 50 €: el punto dulce para acertar",
    h1: "Regalos para un Tesla por hasta 50 €",
    descripcion: "Qué regalar a alguien con Tesla con un presupuesto de hasta 50 €: inflador, organizadores, protector de pantalla, soportes y más.",
    resumen: "El presupuesto más habitual: cosas útiles que se notan a diario.",
    intro: [
      "Hasta 50 € entran los regalos que más se usan: orden en la consola, protección para la pantalla y algún aparato práctico.",
      "Si lo pagáis entre varios, con ese margen podéis juntar dos cosas que se complementen.",
    ],
    comoElegir: [
      "Un regalo práctico gana a uno vistoso si el coche se usa a diario.",
      "Para consola y pantalla necesitas saber modelo y año.",
      "Un pack de piezas pequeñas puede lucir más que una sola.",
      MARGEN,
    ],
    bloques: [
      { titulo: "Prácticos para cualquier viaje", maxEuros: 50, buscar: UNIVERSAL },
      { titulo: "Organizadores hasta 50 €", maxEuros: 50, categoria: "organizacion", orden: "descuento" },
      { titulo: "Pantalla bien protegida", maxEuros: 50, categoria: "pantalla" },
      { titulo: "Soportes de móvil", maxEuros: 50, categoria: "soportes" },
    ],
    preguntas: [
      { pregunta: "¿Qué es lo más útil por menos de 50 €?", respuesta: "Depende de cómo use el coche. Un inflador sirve a cualquiera; un organizador de consola, a quien va cargado de cosas." },
      { pregunta: "¿Mejor un regalo o varios pequeños?", respuesta: "Si no sabes bien sus gustos, varios pequeños reparten el riesgo." },
    ],
  },
  {
    slug: "regalos-premium-para-tesla",
    titulo: "Regalos premium para Tesla: para quedar como un rey",
    h1: "Regalos grandes para un Tesla que se notan",
    descripcion: "Ideas de regalo grande para un Tesla: cargadores, alfombrillas, fundas de asiento y piezas de exterior, con precio en Amazon.",
    resumen: "Para regalar en grupo o darse el capricho: las piezas que cambian el coche.",
    intro: [
      "Cuando el regalo es de varios, o es el único del año, merece la pena ir a por una pieza grande que se vea.",
      "Aquí están las piezas de más presupuesto de cada familia. En este caso sí es obligatorio saber la versión exacta.",
    ],
    comoElegir: [
      "Confirma modelo, versión y año antes de gastar: el coste de equivocarse es mayor.",
      "Para piezas de exterior o de volante, asegúrate de que quiere cambiar el aspecto: es muy personal.",
      "Si hay montaje de por medio (volante, electricidad), cuenta el precio del taller.",
      "Guarda el justificante de compra para la garantía.",
    ],
    bloques: [
      { titulo: "Alfombrillas de gama alta", categoria: "alfombrillas", orden: "caro" },
      { titulo: "Carga en serio", categoria: "carga", orden: "caro" },
      { titulo: "Asientos", categoria: "asientos", orden: "caro" },
      { titulo: "Exterior", categoria: "exterior", orden: "caro" },
    ],
    preguntas: [
      { pregunta: "¿Se puede regalar un volante?", respuesta: "No lo recomendamos como sorpresa: lleva airbag, es muy personal y conviene montarlo en taller." },
      { pregunta: "¿Compensa la pieza cara?", respuesta: "No siempre. Compara qué incluye cada ficha: a veces la diferencia son piezas del pack y a veces solo la marca." },
    ],
  },
  {
    slug: "regalos-sin-saber-de-coches-tesla",
    titulo: "No tengo ni idea: qué regalar a alguien con un Tesla",
    h1: "Quiero regalarle algo para el Tesla y no entiendo de coches",
    descripcion: "Guía sin tecnicismos para familiares: qué regalar a quien tiene un Tesla, qué preguntar con disimulo y qué regalos no fallan.",
    resumen: "Para madres, parejas, abuelos y amigos que quieren acertar sin saber de coches.",
    intro: [
      "No hace falta saber de coches para acertar. Hace falta saber dos cosas: qué modelo es y si se compró hace poco. Con eso, casi todo está resuelto.",
      "Si ni siquiera puedes averiguarlo, quédate en la primera lista: son cosas que no van a medida.",
    ],
    tituloLista: "Preguntas con disimulo",
    comoElegir: [
      "«¿El tuyo es el 3 o la Y?» El Model 3 es una berlina baja; el Model Y, el más alto con portón.",
      "«¿Desde cuándo lo tienes?» Si es reciente, probablemente sea Highland (Model 3) o Juniper (Model Y).",
      "«¿Qué le echas en falta?» Suele salir solo: sitio para las cosas, sol, el móvil o el cable.",
      "Ante la duda, nada que haya que pegar o atornillar.",
      MARGEN,
    ],
    bloques: [
      { titulo: "No fallan: no van a medida", buscar: UNIVERSAL },
      { titulo: "Si sabes que carga en casa o viaja", categoria: "carga" },
      { titulo: "Si sabes que es un Model Y reciente", version: "model-y-juniper", categoria: "organizacion" },
      { titulo: "Si sabes que es un Model 3 reciente", version: "model-3-highland", categoria: "organizacion" },
    ],
    preguntas: [
      { pregunta: "¿Qué le regalo si no sé nada del coche?", respuesta: "Un llavero para la tarjeta llave o un inflador de neumáticos. No dependen de la versión." },
      { pregunta: "¿Cómo distingo un Highland de un Model 3 antiguo?", respuesta: "El renovado tiene los faros más finos y una pantalla para las plazas traseras. Si dudas, el año de compra lo aclara." },
    ],
  },
  {
    slug: "regalo-para-quien-espera-su-tesla",
    titulo: "Ha pedido un Tesla y aún no lo tiene: qué regalarle",
    h1: "Qué regalar a alguien que está esperando su Tesla",
    descripcion: "El regalo para quien ya ha encargado su Tesla: detalles que ilusionan antes de la entrega y chuches que usará el primer día.",
    resumen: "Está contando los días: regalos que ilusionan antes de que llegue el coche.",
    intro: [
      "Esperar un coche nuevo se hace largo, y un regalo para él es una forma de celebrarlo antes de tiempo.",
      "Lo mejor es algo que pueda tener en la mano ya y que estrene el día de la entrega.",
    ],
    comoElegir: [
      "Pregunta qué ha encargado: modelo y versión.",
      "Pregunta también qué ha comprado ya: quien espera suele tener media lista hecha.",
      "Un llavero o un soporte de tarjeta es el regalo más simbólico.",
      "Comprueba que la devolución llegue hasta después de la entrega del coche, o elige algo que no haya que probar.",
    ],
    bloques: [
      { titulo: "Para estrenar la llave", buscar: "llavero|tarjeta llave" },
      { titulo: "Para el primer día: alfombrillas", categoria: "alfombrillas", orden: "descuento" },
      { titulo: "Para la primera carga", categoria: "carga" },
      { titulo: "Para el primer viaje", buscar: "inflador|soporte de móvil|organizador de maletero|bandeja" },
    ],
    preguntas: [
      { pregunta: "¿Y si aún no sabe cuándo se lo entregan?", respuesta: "Regálale algo universal o de pequeño importe que no necesite probar en el coche." },
      { pregunta: "¿Sirve una lista compartida?", respuesta: "Sí: que apunte lo que quiere con su versión y así nadie repite." },
    ],
  },
  {
    slug: "regalos-para-padre-o-madre-con-tesla",
    titulo: "Regalos para padres con Tesla: útiles y sin complicaciones",
    h1: "Qué regalar a tu padre o a tu madre para su Tesla",
    descripcion: "Regalos para un padre o una madre con Tesla: comodidad en el asiento, orden, móvil siempre a mano y protección, con precio en Amazon.",
    resumen: "Comodidad, orden y cero instalaciones raras para quien no quiere líos.",
    intro: [
      "A quien no le gusta trastear le sientan bien los regalos que se colocan en un minuto y se olvidan: un cojín, un organizador, un soporte.",
      "Si puedes, dáselo ya montado: es parte del regalo.",
    ],
    comoElegir: [
      "Prioriza lo que se pone sin herramientas.",
      "Si hace muchos kilómetros, piensa en el asiento y el reposabrazos.",
      "Si aparca en la calle, piensa en el sol.",
      "Evita luces y piezas estéticas salvo que te las haya pedido.",
    ],
    bloques: [
      { titulo: "Para ir más cómodo", categoria: "asientos" },
      { titulo: "Reposabrazos y consola", buscar: "reposabrazos|apoyabrazos" },
      { titulo: "El móvil a la vista", categoria: "soportes" },
      { titulo: "Menos calor en el coche", buscar: "parasol" },
    ],
    preguntas: [
      { pregunta: "¿Qué regalo es más fácil de montar?", respuesta: "Los que apoyan o encajan a presión: organizadores, cojines y fundas de reposabrazos." },
      { pregunta: "¿Qué evito?", respuesta: "Lo que exija desmontar piezas o conectar cables si no vas a hacerlo tú." },
    ],
  },
  {
    slug: "regalos-tesla-para-familias-con-ninos",
    titulo: "Tesla con niños: regalos que salvan la tapicería",
    h1: "Regalos para familias que viajan con niños en su Tesla",
    descripcion: "Chuches para un Tesla familiar: protectores de respaldo, fundas, alfombrillas, organizadores de maletero y parasoles.",
    resumen: "Para quien lleva sillitas, migas y barro: protección y orden.",
    intro: [
      "Con niños a bordo, lo que más se agradece es lo que se limpia con un paño y lo que evita las patadas en el respaldo.",
      "Las sillas infantiles tienen sus propias normas: cualquier funda o protector debe respetar las instrucciones del fabricante de la silla y del coche.",
    ],
    comoElegir: [
      "Busca materiales lavables.",
      "No pongas nada que tape anclajes ISOFIX ni airbags.",
      "Un organizador de maletero evita que vuelen cosas en las curvas.",
      "Comprueba la versión del coche en las piezas a medida.",
    ],
    aviso: "No coloques fundas ni accesorios que interfieran con los airbags, los cinturones o las sillas infantiles. Consulta el manual del vehículo.",
    bloques: [
      { titulo: "Respaldos y asientos", categoria: "asientos", buscar: "respaldo|funda|protector" },
      { titulo: "Suelo a prueba de barro", categoria: "alfombrillas" },
      { titulo: "Orden en el maletero", categoria: "organizacion", buscar: MALETERO },
      { titulo: "Sombra dentro del coche", buscar: "parasol" },
    ],
    preguntas: [
      { pregunta: "¿Las fundas de asiento son compatibles con airbags?", respuesta: "Solo si el fabricante lo indica para tu asiento. En caso de duda, no la montes." },
      { pregunta: "¿Qué protejo primero?", respuesta: "El suelo y los respaldos delanteros, que es donde van las patadas y los zapatos." },
    ],
  },
  {
    slug: "regalos-tesla-para-quien-viaja-mucho",
    titulo: "Regalos para quien hace viajes largos en Tesla",
    h1: "Para quien siempre está en la carretera con su Tesla",
    descripcion: "Regalos para viajar en Tesla: inflador, cargador portátil, organizadores de maletero y frunk, cojines y soportes.",
    resumen: "Inflador, cable, orden y descanso: el kit de viaje.",
    intro: [
      "Quien viaja a menudo valora lo que le quita un problema: una rueda baja, un enchufe lejos del coche o un maletero revuelto.",
      "Estos regalos se pueden combinar en una sola caja como kit de viaje.",
    ],
    comoElegir: [
      "Empieza por seguridad y carga antes que por comodidad.",
      "Mira qué lleva ya en el maletero para no repetir.",
      "Elige cosas plegables o que quepan bajo el piso del maletero.",
      MARGEN,
    ],
    bloques: [
      { titulo: "Cables y cargadores de viaje", categoria: "carga", buscar: "portátil|cable|tipo 2|bolsa" },
      { titulo: "Maletero y frunk en orden", categoria: "organizacion", buscar: MALETERO },
      { titulo: "Descanso y comodidad", buscar: "colchón|almohada|cojín|reposacabezas|reposabrazos" },
      { titulo: "A bordo", buscar: "inflador|hub usb|soporte de móvil|cargador inalámbrico" },
    ],
    preguntas: [
      { pregunta: "¿Qué no debería faltar en un viaje largo?", respuesta: "El cable que necesites para cargar en destino y algo para revisar la presión de los neumáticos." },
      { pregunta: "¿Qué cable es para viajar?", respuesta: "Depende de dónde vayas a cargar: Tipo 2 para postes sin cable y cargador portátil para un enchufe, revisando la instalación." },
    ],
  },
  {
    slug: "regalo-de-ultima-hora-para-tesla",
    titulo: "Regalo de última hora para un Tesla: ideas rápidas",
    h1: "Se te echa la fecha encima: regalos rápidos para un Tesla",
    descripcion: "Ideas de regalo de última hora para quien tiene un Tesla: opciones universales y qué mirar de la entrega antes de pagar.",
    resumen: "Sin tiempo para investigar: elige de estas listas cortas y mira la fecha de entrega.",
    intro: [
      "Cuando quedan pocos días, lo importante es no equivocarse de versión y que llegue a tiempo. Para lo primero, elige universal. Para lo segundo, mira la fecha que da Amazon con tu dirección.",
      "Si ya no llega, imprime la ficha y mételo en un sobre: el regalo es el mismo.",
    ],
    comoElegir: [
      "Elige primero lo que no va a medida.",
      "Comprueba la fecha de entrega en la ficha antes de pagar.",
      "Mira si hay recogida en un punto cercano.",
      "Ten un plan B: la ficha impresa en un sobre.",
    ],
    bloques: [
      { titulo: "Universales", buscar: UNIVERSAL },
      { titulo: "Detalles de menos de 20 €", maxEuros: 20, buscar: DETALLES },
      { titulo: "Carga, que siempre se agradece", categoria: "carga", orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Cuál es el regalo más rápido de elegir?", respuesta: "Un llavero para la tarjeta llave o un inflador: no necesitas saber la versión." },
      { pregunta: "¿Garantizáis que llegue a tiempo?", respuesta: "No. Los plazos los pone Amazon según el producto y tu dirección, y se ven antes de pagar." },
    ],
  },
  {
    slug: "rebajas-de-enero-accesorios-tesla",
    titulo: "Rebajas de enero en accesorios Tesla: descuentos reales en Amazon",
    h1: "Rebajas de enero para tu Tesla: lo que de verdad ha bajado",
    descripcion:
      "Accesorios para Tesla Model 3 y Model Y rebajados en Amazon.es, ordenados por descuento y con el precio revisado cada día. Cómo distinguir una rebaja real.",
    resumen: "Después de Reyes: accesorios con descuento real, por tipo y por precio.",
    destacada: { slug: "regalo-de-ultima-hora-para-tesla", texto: "¿Aún te falta un regalo de Reyes? Ideas rápidas" },
    intro: [
      "Las rebajas de invierno suelen arrancar justo después de Reyes y es buen momento para lo que se quedó fuera de la carta. Esta página se recalcula cada día con el catálogo: los bloques muestran los accesorios con más descuento sobre el precio anterior que hemos visto, no sobre un precio inflado de un día.",
      "Si buscas algo concreto, mira primero si ya tiene un precio bajo en su historial. Una «rebaja» del 40 % sobre un precio que nunca se cobró no es un chollo.",
    ],
    tituloLista: "Cómo saber si una rebaja es de verdad",
    comoElegir: [
      "Compara con el precio de las últimas semanas, no con el PVPR: en las fichas marcamos las bajadas de precio que hemos visto nosotros.",
      "Desconfía de los descuentos enormes en marcas desconocidas: a veces el precio «antes» solo se mostró unos días.",
      "En piezas a medida, comprueba tu versión (Highland, Juniper o anterior) antes de dejarte llevar por el precio.",
      HIGHLAND_JUNIPER,
      "Las ofertas flash duran horas: si una te encaja, no esperes al último día.",
      "Si no corre prisa, únete al canal de Telegram: avisamos cuando un accesorio baja de precio.",
    ],
    bloques: [
      { titulo: "Los mayores descuentos de hoy", orden: "descuento" },
      { titulo: "Rebajas por menos de 20 €", maxEuros: 20, orden: "descuento" },
      { titulo: "Alfombrillas rebajadas", categoria: "alfombrillas", orden: "descuento" },
      { titulo: "Protectores de pantalla rebajados", categoria: "pantalla", orden: "descuento" },
      { titulo: "Carga rebajada", categoria: "carga", orden: "descuento" },
      { titulo: "Orden en consola y maletero", categoria: "organizacion", orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Cuándo empiezan las rebajas de enero?", respuesta: "Cada tienda decide sus fechas. Lo habitual es que empiecen justo después de Reyes y duren varias semanas, con más descuento al principio y al final." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Revisamos el precio de Amazon.es varias veces al día. Aun así, el precio final es el que ves en Amazon al pagar." },
      { pregunta: "¿Qué conviene comprar en rebajas?", respuesta: "Lo que ya sabías que querías y que encaja en tu versión: alfombrillas, protectores y carga suelen tener buenas bajadas. Comprar algo solo porque está rebajado rara vez sale bien." },
    ],
  },
];
