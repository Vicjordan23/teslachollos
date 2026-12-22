import type { Guia } from "./guias";

/**
 * Guías de temporada (22/12/2026), escritas con antelación y programadas con `publicar` (calendario.ts). Las direcciones y
 * los textos no llevan año: cada temporada se reutiliza la misma página. Cuándo se destaca cada una: temporadas.ts.
 * Consejos generales verdaderos; los precios los pone el catálogo en cada build.
 */

export const GUIAS_TEMPORADA: Guia[] = [
  {
    slug: "regalos-san-valentin-tesla",
    publicar: "2027-01-18",
    titulo: "Regalos de San Valentín para alguien con Tesla: ideas y precios",
    h1: "Regalos de San Valentín para quien tiene un Tesla",
    descripcion: "Detalles de San Valentín para el Tesla de tu pareja: luz ambiental, llaveros, organizadores y accesorios de viaje, con el precio de hoy en Amazon.es.",
    resumen: "Detalles para el Tesla de tu pareja, del llavero a la escapada.",
    tituloLista: "Cómo acertar",
    intro: [
      "Quien tiene un Tesla suele hablar mucho de él, así que las pistas ya las tienes. Lo difícil no es la idea, es la versión: muchas piezas cambian entre un Model 3 o un Model Y y su actualización.",
      "Los detalles pequeños, como una funda para la tarjeta o un gancho para el bolso, no dan problemas de talla. Para lo demás, mira antes el año del coche.",
    ],
    comoElegir: [
      "Highland es el Model 3 de 2024 en adelante y Juniper el Model Y de 2025 en adelante. Las piezas a medida de las generaciones anteriores suelen no encajar.",
      "Si no sabes la versión, elige algo universal: llavero, funda de tarjeta, cojín o cargador.",
      "La luz ambiental luce mucho, pero comprueba cómo se conecta y si hay que desmontar algo.",
      "Un regalo que también es un plan: noche de cine en el coche. La pantalla ya la tiene.",
    ],
    bloques: [
      { titulo: "Detalles con el coche en la mano", buscar: "llavero|tarjeta|funda de llave" },
      { titulo: "Luz ambiental", categoria: "iluminacion" },
      { titulo: "Comodidad a bordo", categoria: "asientos", maxEuros: 50 },
      { titulo: "Por menos de 20 €", maxEuros: 20, orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Llegará a tiempo para San Valentín?", respuesta: "Depende del vendedor y de tu código postal. Mira la fecha de entrega que enseña Amazon en la ficha antes de pagar." },
      { pregunta: "¿Cómo averiguo la versión sin preguntar?", respuesta: "El año de matriculación da la pista. En la aplicación de Tesla y en la pantalla del coche, en el apartado de software, también sale el modelo." },
      { pregunta: "¿Puedo devolverlo si no acierto?", respuesta: "En una compra por internet tienes por ley 14 días para echarte atrás desde que lo recibes, salvo excepciones. Mira en la ficha de Amazon el plazo y las condiciones de ese vendedor." },
    ],
  },
  {
    slug: "viaje-semana-santa-tesla",
    publicar: "2027-02-22",
    titulo: "Semana Santa en Tesla: preparar el viaje y qué llevar",
    h1: "Semana Santa en Tesla: cómo preparar un viaje largo",
    descripcion: "Cómo preparar un viaje largo en Tesla en Semana Santa: Superchargers, presión, equipaje en maletero y frunk, y accesorios que ayudan en ruta.",
    resumen: "Superchargers, presión, equipaje y lista para un viaje largo en Tesla.",
    tituloLista: "Lista antes de salir",
    intro: [
      "El navegador del Tesla calcula las paradas de carga por ti, y eso quita la mitad del trabajo. La otra mitad es lo que en Semana Santa hace todo el mundo a la vez: salir, comer y cargar.",
      "Esta lista sirve sin comprar nada. Abajo tienes los accesorios que más se usan en un viaje largo.",
    ],
    comoElegir: [
      "Pon el destino en el navegador del coche, no solo en el móvil: así elige los Superchargers y prepara la batería antes de llegar.",
      "Si una parada aparece muy llena, come antes o después: mover la parada media hora suele ahorrar espera.",
      "Deja el enchufe libre al terminar. En los Superchargers con mucha ocupación, Tesla puede cobrar por seguir conectado.",
      "Revisa la presión en frío. El valor recomendado está en la etiqueta del marco de la puerta del conductor.",
      "Reparte el equipaje: lo que no necesites en ruta, al frunk; lo pesado, abajo y pegado a los asientos.",
      "Lleva la baliza V16 a mano y el cable Tipo 2 por si duermes en un sitio con punto de carga.",
    ],
    bloques: [
      { titulo: "Orden en maletero y frunk", categoria: "organizacion" },
      { titulo: "Comodidad en el viaje", categoria: "asientos", buscar: "cojin|almohada|cojín|reposacabezas" },
      { titulo: "Carga en destino", categoria: "carga", buscar: "cable|tipo 2" },
    ],
    preguntas: [
      { pregunta: "¿Hay que reservar en los Superchargers?", respuesta: "No, se usan por orden de llegada. La ocupación aparece en la pantalla del coche y en la aplicación." },
      { pregunta: "¿Cuánto cargo en cada parada?", respuesta: "Lo que diga el navegador. Suele salir más a cuenta parar más veces y menos tiempo, porque la carga es más rápida con la batería baja." },
      { pregunta: "¿Puedo dormir en el coche?", respuesta: "El modo camping mantiene la temperatura. Que esté permitido dormir ahí depende del sitio y de la norma local." },
    ],
  },
  {
    slug: "tesla-en-verano-calor",
    publicar: "2027-05-10",
    titulo: "Tesla en verano: cómo proteger el coche y la batería del calor",
    h1: "Tu Tesla en verano: calor, techo de cristal y batería",
    descripcion: "Qué hacer con tu Tesla cuando aprieta el calor: protección contra sobrecalentamiento, preclimatización, parasoles, carga y accesorios útiles.",
    resumen: "Ajustes del coche y accesorios para llevar mejor el calor.",
    tituloLista: "Ajustes y costumbres para el calor",
    intro: [
      "El techo de cristal filtra buena parte de la radiación, pero en julio, al sol, el habitáculo se calienta como el de cualquier coche. El Tesla trae ajustes que ayudan mucho y que bastante gente no usa.",
      "Empieza por ellos, que son gratis. Después, si aparcas al sol a diario, un parasol de techo o de parabrisas se agradece.",
    ],
    comoElegir: [
      "Activa la protección contra el sobrecalentamiento del habitáculo en los ajustes de clima. Consume algo de batería, así que mira en qué modo la dejas.",
      "Preclimatiza desde la aplicación antes de salir, mejor con el coche enchufado.",
      "Si no vas a viajar, no dejes el coche al 100 % varios días al sol. Mira el límite de carga recomendado para tu batería en la pantalla.",
      "Comprueba la presión en frío, por la mañana.",
      "Limpia la crema solar de los asientos claros cuanto antes: es de lo que más mancha.",
      "No dejes niños ni animales solos en el coche. El modo perro es para esperas cortas, contigo pendiente de la aplicación y con batería suficiente.",
    ],
    bloques: [
      { titulo: "Parasoles", buscar: "parasol" },
      { titulo: "Ventilación de asiento", buscar: "ventila" },
      { titulo: "Fundas de asiento", categoria: "asientos", buscar: "funda", orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Hace falta un parasol si el cristal ya filtra?", respuesta: "Para trayectos cortos o garaje, no. Si aparcas al sol o te molesta la luz en la cabeza, sí que se nota." },
      { pregunta: "¿Se carga más despacio con calor?", respuesta: "Puede pasar en los cargadores rápidos: el coche dedica energía a enfriar la batería y limita la potencia para protegerla." },
      { pregunta: "¿Baja la autonomía en verano?", respuesta: "Algo, por el aire acondicionado, pero normalmente menos que en invierno con la calefacción." },
    ],
  },
  {
    slug: "prime-day-accesorios-tesla",
    publicar: "2027-05-24",
    titulo: "Prime Day en accesorios Tesla: cómo prepararse y qué mirar",
    h1: "Prime Day para tu Tesla: llega con la lista hecha",
    descripcion: "Cómo aprovechar Prime Day para comprar accesorios Tesla: qué preparar antes, cómo ver si la oferta es real y los precios de hoy en Amazon.es.",
    resumen: "Qué preparar antes de Prime Day para tu Model 3 o Model Y.",
    tituloLista: "Prepárate antes",
    intro: [
      "En Prime Day las ofertas duran poco y no hay tiempo para comprobar compatibilidades. Déjalas miradas antes: versión del coche, volante a la izquierda y qué incluye el juego.",
      "Usa los precios de hoy como referencia y compáralos cuando empiece.",
    ],
    comoElegir: [
      "Highland es el Model 3 de 2024 en adelante y Juniper el Model Y de 2025 en adelante. Las piezas a medida de las generaciones anteriores suelen no encajar.",
      "Apunta lo que te falta y su precio actual.",
      "En cada ficha tienes «Avísame si baja»: dejas tu email o usas Telegram y te escribimos una sola vez, cuando baje el precio.",
      "En España, cuando una tienda anuncia una rebaja, el precio «antes» debe ser el más bajo de los 30 días anteriores. El «precio recomendado» es otra cosa: no te dice a cuánto se vendía la semana pasada.",
      "Para carga, decide antes la potencia de tu instalación: una oferta en un equipo que no puedes aprovechar no es una oferta.",
    ],
    bloques: [
      { titulo: "Lo que más ha bajado hoy", orden: "descuento" },
      { titulo: "Alfombrillas", categoria: "alfombrillas", orden: "descuento" },
      { titulo: "Carga", categoria: "carga", orden: "descuento" },
      { titulo: "Protectores de pantalla", categoria: "pantalla", orden: "descuento" },
      { titulo: "Organización", categoria: "organizacion", orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Cuándo es Prime Day?", respuesta: "Amazon anuncia las fechas con unas semanas de antelación y cambian de un año a otro: en 2025 fue en julio y en 2026, a finales de junio." },
      { pregunta: "¿Hace falta ser cliente Prime?", respuesta: "Sí, las ofertas de Prime Day son solo para clientes Prime. Amazon suele ofrecer un periodo de prueba gratis a quien no lo ha tenido hace poco; si no quieres seguir, acuérdate de cancelarlo antes de que termine." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Los revisamos varias veces al día con los datos de Amazon.es. El precio que vale es siempre el que ves en Amazon al pagar." },
    ],
  },
  {
    slug: "black-friday-accesorios-tesla",
    publicar: "2027-10-18",
    titulo: "Black Friday en accesorios Tesla: descuentos y precios de hoy",
    h1: "Black Friday para tu Tesla",
    descripcion: "Black Friday en accesorios para Tesla Model 3 y Model Y: qué merece la pena, cómo comprobar el descuento y los precios de hoy en Amazon.es.",
    resumen: "Qué merece la pena en Black Friday para tu Model 3 o Model Y.",
    tituloLista: "Cómo comprar bien",
    intro: [
      "Black Friday es buen momento para lo que llevas meses mirando: alfombrillas, carga o protección exterior antes del invierno. Los bloques ponen primero lo que más ha bajado hoy.",
      "Un descuento grande en una pieza que no es de tu versión acaba en devolución. Primero compatibilidad, después precio.",
    ],
    comoElegir: [
      "Highland es el Model 3 de 2024 en adelante y Juniper el Model Y de 2025 en adelante. Las piezas a medida de las generaciones anteriores suelen no encajar.",
      "En España, cuando una tienda anuncia una rebaja, el precio «antes» debe ser el más bajo de los 30 días anteriores. El «precio recomendado» es otra cosa: no te dice a cuánto se vendía la semana pasada.",
      "Empieza por lo caro: en un cargador o unas alfombrillas completas el ahorro se nota de verdad.",
      "Si es un regalo de Navidad, mira hasta cuándo se puede devolver.",
      "En cada ficha tienes «Avísame si baja»: dejas tu email o usas Telegram y te escribimos una sola vez, cuando baje el precio.",
    ],
    bloques: [
      { titulo: "Lo que más ha bajado hoy", orden: "descuento" },
      { titulo: "Alfombrillas", categoria: "alfombrillas", orden: "descuento" },
      { titulo: "Carga", categoria: "carga", orden: "descuento" },
      { titulo: "Exterior", categoria: "exterior", orden: "descuento" },
      { titulo: "Por menos de 20 €", maxEuros: 20, orden: "descuento" },
    ],
    preguntas: [
      { pregunta: "¿Cuándo es Black Friday?", respuesta: "El viernes siguiente al cuarto jueves de noviembre. Muchas tiendas empiezan antes y alargan las ofertas hasta el lunes, el Cyber Monday." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Los revisamos varias veces al día con los datos de Amazon.es. El precio que vale es siempre el que ves en Amazon al pagar." },
      { pregunta: "¿Puedo devolverlo si no acierto?", respuesta: "En una compra por internet tienes por ley 14 días para echarte atrás desde que lo recibes, salvo excepciones. Mira en la ficha de Amazon el plazo y las condiciones de ese vendedor." },
    ],
  },
];
