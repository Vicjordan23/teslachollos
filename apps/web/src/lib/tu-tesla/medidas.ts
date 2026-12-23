import { F } from "./fuentes";
import type { Tema } from "./tipos";

/** Maletero, medidas, ruedas, remolque y sillas infantiles. */
export const TEMAS_MEDIDAS: Tema[] = [
  {
    slug: "maletero-tesla-model-y",
    grupo: "medidas",
    icono: "🧳",
    nombre: "Maletero del Model Y",
    titulo: "Maletero del Tesla Model Y: litros por versión",
    h1: "Maletero del Tesla Model Y: cuántos litros tiene",
    descripcion: "Litros del maletero del Model Y Juniper, Standard, 7 plazas y anterior: con los asientos puestos, abatidos y sumando el maletero delantero.",
    respuesta: [
      "El Model Y actual de 5 plazas tiene 822 litros detrás de los asientos y 116 litros delante. Con la segunda fila abatida son 2.022 litros detrás y 2.138 en total.",
      "El Standard cambia poco: 835 litros detrás, 114 delante y 2.118 en total.",
    ],
    tablas: [
      {
        titulo: "Litros del Model Y, versión por versión",
        nota: "Las tres primeras filas salen del manual de Tesla. La de la generación anterior es de EV Database, que puede medir de otra forma, así que no compares esas cifras litro a litro.",
        cabeceras: ["Versión", "Maletero", "Asientos abatidos", "Delantero (frunk)", "Máximo"],
        filas: [
          ["Model Y Juniper, 5 plazas", "822 L", "2.022 L", "116 L", "2.138 L"],
          ["Model Y Standard", "835 L", "2.004 L", "114 L", "2.118 L"],
          ["Model Y de 7 plazas", "370 L tras la 3.ª fila; 766 L tras la 2.ª", "1.966 L", "116 L", "2.082 L"],
          ["Model Y anterior (2020-2024)", "854 L", "No lo da aparte", "117 L", "2.158 L"],
        ],
      },
    ],
    secciones: [
      {
        titulo: "¿Cuánto mide por dentro en centímetros?",
        parrafos: [
          "El manual de Tesla da litros, no el ancho y el fondo del hueco. Si vas a meter algo justo, como una bici o un mueble, mide tu coche con una cinta: el ancho entre pasos de rueda y el fondo hasta el respaldo.",
          "Lo que sí da es la altura del portón abierto: unos 2,4 metros desde el suelo. En un garaje bajo puedes fijar una altura menor: para el portón donde quieras y mantén pulsado su botón hasta oír la confirmación.",
        ],
      },
      {
        titulo: "¿Y si lo compras de 7 plazas?",
        parrafos: ["Con las siete plazas en uso quedan 370 litros detrás de la tercera fila, menos de la mitad que en el de cinco. Con la tercera fila plegada subes a 766."],
      },
    ],
    preguntas: [
      { pregunta: "¿Tiene más maletero el Model Y o el Model 3?", respuesta: "El Model Y: 822 litros detrás frente a 594 del Model 3 actual. Además el portón del Y se abre con el cristal, y en el Model 3 es una tapa más pequeña." },
      { pregunta: "¿Cuántos litros tiene el frunk del Model Y?", respuesta: "116 litros en el Juniper y 114 en el Standard, según el manual de Tesla." },
      { pregunta: "¿Se puede dormir en el maletero del Model Y?", respuesta: "Sí. Con los asientos abatidos queda un suelo casi plano, y el modo Camping mantiene la temperatura toda la noche. Conviene un colchón a medida para tapar el escalón." },
    ],
    fuentes: [F.dimensionesY, F.evdb],
    relacionados: ["maletero-tesla-model-3", "medidas-tesla-model-y", "bola-de-remolque-tesla", "tesla-model-3-o-model-y"],
    enlaces: [
      { ruta: "/guias/alfombrillas-de-maletero-tesla", texto: "Alfombrillas de maletero para Tesla" },
      { ruta: "/guias/mejores-colchones-para-dormir-en-tesla", texto: "Colchones para dormir en un Tesla" },
      { ruta: "/comparativas/organizadores-maletero", texto: "Organizadores de maletero comparados" },
    ],
    bloque: { titulo: "Para aprovechar el maletero del Model Y", version: "model-y-juniper", buscar: "maletero|frunk" },
  },
  {
    slug: "maletero-tesla-model-3",
    grupo: "medidas",
    icono: "🧳",
    nombre: "Maletero del Model 3",
    titulo: "Maletero del Tesla Model 3: litros por año",
    h1: "Maletero del Tesla Model 3: cuántos litros tiene",
    descripcion: "Litros del maletero del Model 3 Highland, Standard y de los años 2019 a 2023, con el maletero delantero y la altura de la tapa abierta.",
    respuesta: [
      "El Model 3 actual, Highland o Standard, tiene 594 litros detrás y 88 delante: 682 en total sin abatir nada.",
      "En la generación anterior el de detrás es algo más pequeño: 561 litros desde finales de 2020 y 542 en los de 2019 y 2020.",
    ],
    tablas: [
      {
        titulo: "Litros del Model 3, por generación",
        nota: "La primera fila es del manual de Tesla y las otras dos de EV Database.",
        cabeceras: ["Versión", "Maletero", "Delantero (frunk)"],
        filas: [
          ["Model 3 Highland y Standard", "594 L", "88 L"],
          ["Model 3 de 2020-2023", "561 L", "88 L"],
          ["Model 3 de 2019-2020", "542 L", "No consta"],
        ],
      },
    ],
    secciones: [
      {
        titulo: "¿Caben cosas grandes?",
        parrafos: [
          "Caben más de lo que parece, pero manda la boca. El Model 3 es una berlina: se abre la tapa, no el cristal, y una caja alta puede no pasar aunque haya sitio dentro. Mide el hueco antes de comprar algo voluminoso.",
          "Los respaldos traseros se abaten para meter objetos largos. Con la tapa abierta el coche llega a unos 2 metros de alto, útil si aparcas bajo una viga o un trastero de techo.",
        ],
      },
      {
        titulo: "Tres trucos para ganar sitio",
        lista: [
          "Guarda los cables bajo el piso del maletero y deja el hueco grande para las maletas.",
          "Usa el frunk para lo que huele o mancha: compra, botas o el cable mojado.",
          "Un organizador con separadores evita que las bolsas se vuelquen en cada rotonda.",
        ],
      },
    ],
    preguntas: [
      { pregunta: "¿Cabe un carrito de bebé en el Model 3?", respuesta: "La mayoría de los plegables sí, pero depende del modelo por la forma de la boca. Llévalo a la prueba de conducción y compruébalo en el momento." },
      { pregunta: "¿Cuánto mide el frunk del Model 3?", respuesta: "88 litros según el manual. Sirve para una maleta de cabina blanda, los cables o la compra." },
      { pregunta: "¿Cambió el maletero con el Highland?", respuesta: "Sí, creció. Pasó de 561 a 594 litros." },
    ],
    fuentes: [F.dimensiones3, F.evdb],
    relacionados: ["maletero-tesla-model-y", "medidas-tesla-model-3", "tesla-model-3-o-model-y", "model-3-highland-diferencias"],
    enlaces: [
      { ruta: "/guias/alfombrillas-de-maletero-tesla", texto: "Alfombrillas de maletero para Tesla" },
      { ruta: "/guias/mejores-accesorios-para-el-frunk-tesla", texto: "Accesorios para el frunk" },
      { ruta: "/comparativas/organizadores-maletero", texto: "Organizadores de maletero comparados" },
    ],
    bloque: { titulo: "Para aprovechar el maletero del Model 3", version: "model-3-highland", buscar: "maletero|frunk" },
  },
  {
    slug: "medidas-tesla-model-y",
    grupo: "medidas",
    icono: "📐",
    nombre: "Medidas del Model Y",
    titulo: "Medidas del Tesla Model Y: largo, ancho y alto",
    h1: "Medidas del Tesla Model Y: largo, ancho, alto y peso",
    descripcion: "Cuánto mide y pesa el Model Y Juniper, Standard, Performance y anterior, con y sin espejos, y si te cabe en la plaza de garaje.",
    respuesta: [
      "El Model Y Juniper mide 4,79 m de largo, 1,92 m de ancho sin contar los espejos y 1,62 m de alto. Con los espejos abiertos llega a 2,13 m.",
      "Plegados se queda en 1,98 m. Esa es la medida que importa para entrar en un garaje estrecho.",
    ],
    tablas: [
      {
        titulo: "Medidas exteriores del Model Y",
        nota: "Las del Juniper, Standard y Performance son del manual de Tesla. Las de la generación anterior, de EV Database.",
        cabeceras: ["Medida", "Juniper", "Standard", "Performance", "Anterior"],
        filas: [
          ["Largo", "4.790 mm", "4.794 mm", "4.796 mm", "4.751 mm"],
          ["Ancho sin espejos", "1.920 mm", "1.920 mm", "1.920 mm", "1.921 mm"],
          ["Ancho con espejos plegados", "1.982 mm", "1.982 mm", "1.982 mm", "No consta"],
          ["Ancho con espejos abiertos", "2.129 mm", "2.129 mm", "2.129 mm", "No consta"],
          ["Alto", "1.624 mm", "1.621 mm", "1.611 mm", "1.624 mm"],
          ["Altura libre al suelo", "167 mm", "152-164 mm", "151 mm", "No consta"],
        ],
      },
      { titulo: "Cuánto pesa cada Model Y", nota: "Peso en vacío según la norma europea, que ya cuenta 75 kg de conductor. Fuente: EV Database.", versiones: { modelo: "model-y", campos: ["venta", "peso", "techo"] } },
    ],
    secciones: [
      {
        titulo: "¿Me cabe en la plaza de garaje?",
        parrafos: [
          "Una plaza de 2,50 m de ancho te deja 58 cm a repartir entre los dos lados (2,50 menos 1,92). Se puede, pero abrirás poco la puerta. Con una columna al lado, arrímate a ella por el lado del acompañante.",
          "De largo, cuenta 4,79 m más un palmo por delante para no rozar la pared y algo detrás si quieres abrir el portón dentro.",
        ],
      },
      {
        titulo: "¿Y el lavadero o el parking público?",
        lista: ["De alto no suele haber problema: 1,62 m queda por debajo del límite habitual de los parkings.", "En un túnel de lavado mira el ancho máximo del cartel y pliega los espejos.", "Con cofre o bicis en el techo, súmale su altura antes de entrar en ningún sitio."],
      },
    ],
    preguntas: [
      { pregunta: "¿Cuánto mide de ancho un Model Y con los espejos plegados?", respuesta: "1,982 metros, según el manual de Tesla." },
      { pregunta: "¿Es más largo el Juniper que el Model Y anterior?", respuesta: "Sí, unos 4 centímetros: 4,79 m frente a 4,75 m." },
      { pregunta: "¿Cuánto peso aguanta el techo del Model Y?", respuesta: "75 kg contando las barras, según el manual, y solo con sistemas aprobados por Tesla." },
    ],
    fuentes: [F.dimensionesY, F.cargaVehiculo, F.evdb],
    relacionados: ["medidas-tesla-model-3", "maletero-tesla-model-y", "ruedas-y-presion-tesla-model-y", "tesla-model-3-o-model-y"],
    enlaces: [{ ruta: "/guias/mejores-protectores-de-parachoques-para-tesla", texto: "Protectores de parachoques para plazas estrechas" }, { ruta: "/que-tesla-tengo", texto: "¿No sabes cuál es el tuyo? Míralo en tres toques" }],
    bloque: { titulo: "Para no rozarlo en el garaje", buscar: "parachoques.*model y|model y.*parachoques|borde de puerta" },
  },
  {
    slug: "medidas-tesla-model-3",
    grupo: "medidas",
    icono: "📐",
    nombre: "Medidas del Model 3",
    titulo: "Medidas del Tesla Model 3: largo, ancho y alto",
    h1: "Medidas del Tesla Model 3: largo, ancho, alto y peso",
    descripcion: "Cuánto mide y pesa el Model 3 Highland, Performance y anterior, con y sin espejos, y qué plaza de garaje necesita.",
    respuesta: [
      "El Model 3 Highland mide 4,72 m de largo, 1,85 m de ancho sin los espejos y 1,44 m de alto. Con los espejos abiertos son 2,09 m.",
      "Con los espejos plegados se queda en 1,93 m, casi 5 cm menos que un Model Y.",
    ],
    tablas: [
      {
        titulo: "Medidas exteriores del Model 3",
        nota: "Highland y Performance, del manual de Tesla. La generación anterior, de EV Database.",
        cabeceras: ["Medida", "Highland y Standard", "Performance", "Anterior (2019-2023)"],
        filas: [
          ["Largo", "4.720 mm", "4.724 mm", "4.694 mm"],
          ["Ancho sin espejos", "1.850 mm", "1.850 mm", "1.849 mm"],
          ["Ancho con espejos plegados", "1.933 mm", "1.933 mm", "No consta"],
          ["Ancho con espejos abiertos", "2.089 mm", "2.089 mm", "2.088 mm"],
          ["Alto", "1.440 mm", "1.431 mm", "1.443 mm"],
          ["Altura libre al suelo", "138 mm", "128 mm", "No consta"],
        ],
      },
      { titulo: "Cuánto pesa cada Model 3", nota: "Peso en vacío según la norma europea, que ya cuenta 75 kg de conductor. Fuente: EV Database.", versiones: { modelo: "model-3", campos: ["venta", "peso", "techo"] } },
    ],
    secciones: [
      {
        titulo: "Cuidado con las rampas y los bordillos",
        parrafos: [
          "Lo delicado del Model 3 no es el largo, es lo bajo que va: 13,8 cm libres, y 12,8 en el Performance. En una rampa de garaje empinada entra despacio y en diagonal si tienes sitio, y no te arrimes de morro a un bordillo alto.",
        ],
      },
      {
        titulo: "¿Qué plaza necesita?",
        parrafos: ["En una plaza de 2,50 m de ancho te quedan 65 cm para los dos lados. De largo, con 5 metros vas bien: sobran 28 cm."],
      },
    ],
    preguntas: [
      { pregunta: "¿Cuánto mide de alto el Model 3?", respuesta: "1,44 metros. El Performance, 1,43." },
      { pregunta: "¿Es más grande el Highland que el anterior?", respuesta: "Casi igual: 2,6 cm más largo y el mismo ancho." },
      { pregunta: "¿Se pueden poner barras de techo en el Model 3?", respuesta: "Sí. El límite ronda los 70 kg contando las propias barras, y Tesla pide usar solo sistemas aprobados por la marca." },
    ],
    fuentes: [F.dimensiones3, F.evdb],
    relacionados: ["medidas-tesla-model-y", "maletero-tesla-model-3", "ruedas-y-presion-tesla-model-3", "tesla-model-3-o-model-y"],
    enlaces: [{ ruta: "/guias/mejores-barras-de-techo-para-tesla", texto: "Barras de techo para Tesla" }, { ruta: "/que-tesla-tengo", texto: "¿No sabes cuál es el tuyo? Míralo en tres toques" }],
    bloque: { titulo: "Para proteger los bajos y el parachoques", version: "model-3-highland", buscar: "guardabarros|parachoques" },
  },
  {
    slug: "ruedas-y-presion-tesla-model-y",
    grupo: "medidas",
    icono: "🛞",
    nombre: "Ruedas y presión, Model Y",
    titulo: "Presión y medida de ruedas del Tesla Model Y",
    h1: "Ruedas del Tesla Model Y: medidas y presión",
    descripcion: "Qué neumático lleva el Model Y en 18, 19, 20 y 21 pulgadas, dónde se ve la presión recomendada y cada cuánto se rotan las ruedas.",
    respuesta: [
      "La presión correcta de tu Model Y está en dos sitios: la pegatina del pilar de la puerta del conductor y la pantalla, en Controles > Servicio > Estado y mantenimiento. Hazle caso a eso y no a una cifra de internet, porque cambia con la llanta y la versión.",
      "Se mide en frío, con el coche parado unas tres horas.",
    ],
    tablas: [
      {
        titulo: "Medida de neumático del Model Y según la llanta",
        cabeceras: ["Llanta", "Delante", "Detrás"],
        filas: [["18 pulgadas (Standard)", "235/55 R18", "235/55 R18"], ["19 pulgadas", "255/45 R19", "255/45 R19"], ["20 pulgadas", "255/40 R20", "255/40 R20"], ["21 pulgadas (Performance)", "255/35 R21", "275/35 R21"]],
      },
      { titulo: "Pasar de psi a bar", nota: "Puedes cambiar la unidad del coche en Controles > Pantalla > Presión de neumático.", cabeceras: ["psi", "bar"], filas: [["38 psi", "2,6 bar"], ["40 psi", "2,8 bar"], ["42 psi", "2,9 bar"], ["45 psi", "3,1 bar"]] },
    ],
    secciones: [
      { titulo: "¿Por qué baja la presión en invierno?", parrafos: ["Porque el aire se encoge con el frío: se pierden unos 0,07 bar por cada 6 grados que baja la temperatura. Por eso el aviso salta la primera mañana de helada y se va al rato de conducir. Revísala igual y ajústala en frío."] },
      { titulo: "Rotación y tornillería", lista: ["Tesla pide rotar las ruedas cada 10.000 km, o antes si el dibujo se diferencia en 1,5 mm entre ellas.", "En el Performance de 21 pulgadas no se pueden pasar de delante a detrás, porque miden distinto.", "Las tuercas van a 175 Nm, con llave de vaso de 21 mm."] },
      { titulo: "Cadenas", parrafos: ["Van solo en las ruedas de atrás y a 48 km/h como mucho. Tesla aprueba un modelo distinto para cada llanta: mira la lista del manual antes de comprarlas."] },
    ],
    preguntas: [
      { pregunta: "¿Qué presión llevan las ruedas del Model Y?", respuesta: "La que marca la pegatina del pilar de la puerta del conductor. Depende de la llanta y de la versión, y es la única referencia válida para tu coche." },
      { pregunta: "¿Puedo llevar las ruedas un poco más infladas para gastar menos?", respuesta: "Mejor quedarte en lo que dice la pegatina. Con más presión ganas muy poca autonomía y pierdes comodidad, y el neumático se gasta más por el centro." },
      { pregunta: "¿Qué hago si pincho?", respuesta: "El Model Y no lleva rueda de repuesto. Para en un sitio seguro y usa un kit de reparación o llama a la asistencia." },
    ],
    fuentes: [F.ruedasY, F.neumaticos],
    relacionados: ["ruedas-y-presion-tesla-model-3", "calibrar-presion-neumaticos-tesla", "aviso-vcsec-a221-tesla", "medidas-tesla-model-y"],
    enlaces: [{ ruta: "/guias/mejores-compresores-de-aire-para-tesla", texto: "Compresores de aire para Tesla" }, { ruta: "/guias/pinchazo-tesla-sin-rueda-de-repuesto", texto: "Pinchazo sin rueda de repuesto: qué hacer" }, { ruta: "/guias/cadenas-de-nieve-tesla-model-3-model-y", texto: "Cadenas de nieve para Tesla" }],
    bloque: { titulo: "Para tener las ruedas a punto", buscar: "compresor|inflador|v[aá]lvula|tapacubos.*(model y|juniper)" },
  },
  {
    slug: "ruedas-y-presion-tesla-model-3",
    grupo: "medidas",
    icono: "🛞",
    nombre: "Ruedas y presión, Model 3",
    titulo: "Presión y medida de ruedas del Tesla Model 3",
    h1: "Ruedas del Tesla Model 3: medidas y presión",
    descripcion: "Qué neumático lleva el Model 3 en 18, 19 y 20 pulgadas, dónde se ve la presión recomendada y qué hacer cuando salta el aviso.",
    respuesta: [
      "El Model 3 lleva 235/45 R18 de serie, 235/40 R19 con la llanta opcional y, en el Performance, 235/35 R20 delante y 275/30 R20 detrás.",
      "La presión recomendada está en la pegatina del pilar de la puerta del conductor. También sale en la pantalla, en Controles > Servicio > Estado y mantenimiento.",
    ],
    tablas: [
      { titulo: "Medida de neumático del Model 3 actual", nota: "Si tu coche es de 2019 a 2023, compruébala en el flanco del neumático o en la ficha técnica.", cabeceras: ["Llanta", "Delante", "Detrás"], filas: [["18 pulgadas", "235/45 R18", "235/45 R18"], ["19 pulgadas", "235/40 R19", "235/40 R19"], ["20 pulgadas (Performance)", "235/35 R20", "275/30 R20"]] },
      { titulo: "Pasar de psi a bar", cabeceras: ["psi", "bar"], filas: [["38 psi", "2,6 bar"], ["40 psi", "2,8 bar"], ["42 psi", "2,9 bar"], ["45 psi", "3,1 bar"]] },
    ],
    pasos: { titulo: "Cómo revisar la presión", lista: ["Hazlo por la mañana, con el coche parado al menos tres horas.", "Mira la cifra de la pegatina de la puerta del conductor.", "Mide cada rueda con un manómetro o un inflador con pantalla.", "Añade aire hasta la cifra y vuelve a poner el tapón de la válvula.", "Conduce unos minutos y comprueba en la pantalla que el aviso se ha ido."] },
    secciones: [{ titulo: "¿Llanta de 18 o de 19?", parrafos: ["La de 18 gasta menos, es más cómoda y el neumático suele costar menos. La de 19 cambia sobre todo el aspecto. Si haces mucha autopista, la de 18 es la opción sensata."] }],
    preguntas: [
      { pregunta: "¿A cuántos bares van las ruedas del Model 3?", respuesta: "A los que diga la pegatina del pilar de la puerta del conductor. No hay una cifra única: cambia con la llanta y la versión." },
      { pregunta: "¿Con qué par se aprietan las ruedas?", respuesta: "175 Nm, con llave de vaso de 21 mm, según el manual de Tesla." },
      { pregunta: "¿Puedo pasar las ruedas de delante atrás?", respuesta: "Sí con llantas de 18 y 19, que son iguales en los dos ejes. No en el Performance, que lleva las traseras más anchas." },
    ],
    fuentes: [F.ruedas3, F.neumaticos],
    relacionados: ["ruedas-y-presion-tesla-model-y", "calibrar-presion-neumaticos-tesla", "aviso-vcsec-a221-tesla", "medidas-tesla-model-3"],
    enlaces: [{ ruta: "/guias/tapacubos-para-tesla-model-3-y-model-y", texto: "Tapacubos para Tesla" }, { ruta: "/guias/mejores-compresores-de-aire-para-tesla", texto: "Compresores de aire para Tesla" }],
    bloque: { titulo: "Para tener las ruedas a punto", buscar: "compresor|inflador|v[aá]lvula|tapacubos.*(model 3|highland)" },
  },
  {
    slug: "bola-de-remolque-tesla",
    grupo: "medidas",
    icono: "🚲",
    nombre: "Bola de remolque",
    titulo: "Bola de remolque en un Tesla: cuánto peso tira",
    h1: "Bola de remolque en un Tesla: kilos, bicis y qué versiones la admiten",
    descripcion: "Cuánto puede remolcar un Model Y y un Model 3, cuántas bicis aguanta la bola y qué cambia en la autonomía y en los asistentes.",
    respuesta: [
      "Un Model Y remolca hasta 1.600 kg con un remolque con freno y 750 kg sin él. Un Model 3 se queda en 1.000 kg con freno y también 750 sin él.",
      "Para un portabicis cuenta otro límite: 72 kg sobre la bola en el Model Y y 55 kg en el Model 3, sumando el portabicis y las bicis.",
    ],
    tablas: [
      {
        titulo: "Lo que aguanta la bola de cada Tesla",
        nota: "Datos del manual de Tesla para coches con el paquete de remolque. Lo que manda es la ficha técnica de tu coche.",
        cabeceras: ["", "Model Y", "Model 3"],
        filas: [["Remolque con freno", "1.600 kg", "1.000 kg"], ["Remolque sin freno", "750 kg", "750 kg"], ["Peso vertical con remolque", "100 kg", "100 kg"], ["Portabicis con bicis", "72 kg", "55 kg"], ["Tamaño de la bola", "50 mm", "50 mm"]],
      },
    ],
    secciones: [
      { titulo: "¿Cuántas bicis puedo llevar?", parrafos: ["Haz la suma. Un portabicis de unos 18 kg en un Model 3 deja 37 kg: dos bicis normales, pero no dos eléctricas. En el Model Y quedan 54 kg: dos eléctricas ligeras o tres normales, si el portabicis lo permite."] },
      { titulo: "¿Qué versiones no la llevan?", lista: ["El Model 3 Performance anterior al Highland no está preparado para remolcar.", "El Model 3 Performance actual se queda en 500 kg, según EV Database.", "En el Model 3 solo con llantas de 18 o 19 pulgadas.", "No montes un portabicis de bola en un coche sin el paquete de remolque."] },
      { titulo: "Qué cambia al enganchar algo", lista: ["El modo Remolque se activa solo al conectar las luces de un remolque. Si no, está en Controles > Dinámica.", "Al soltar el remolque hay que quitarlo a mano.", "Con él activo, algunos asistentes y el aviso de marcha atrás pueden no funcionar.", "La autonomía baja bastante: planifica paradas más cortas y más seguidas."] },
    ],
    preguntas: [
      { pregunta: "¿Puede un Tesla tirar de una caravana?", respuesta: "Un Model Y puede con caravanas pequeñas y medianas de hasta 1.600 kg con freno. Mira la masa máxima de la caravana, no lo que pesa vacía." },
      { pregunta: "¿Se puede poner la bola después de comprar el coche?", respuesta: "Pregunta a Tesla con tu número de bastidor, porque depende de la versión y del año. En España, si la bola no viene en la ficha técnica hay que legalizarla en la ITV." },
      { pregunta: "¿Qué presión pongo para remolcar?", respuesta: "El manual pide 2,9 bar (42 psi) en frío, y 3,1 bar (45 psi) en el Model Y de 7 plazas con llantas de 20." },
    ],
    fuentes: [F.remolqueY, F.remolque3, F.evdb],
    relacionados: ["maletero-tesla-model-y", "autonomia-real-tesla-model-y", "medidas-tesla-model-y", "ruedas-y-presion-tesla-model-y"],
    enlaces: [{ ruta: "/guias/mejores-barras-de-techo-para-tesla", texto: "Barras de techo: la alternativa a la bola" }, { ruta: "/para/viajar-con-tesla", texto: "Todo para viajar con un Tesla" }],
    bloque: { titulo: "Para llevar más carga", buscar: "barras? (de techo|transversales)|baca|portabicis|remolque" },
  },
  {
    slug: "isofix-tesla",
    grupo: "medidas",
    icono: "👶",
    nombre: "Sillas de niño e ISOFIX",
    titulo: "ISOFIX en Tesla: dónde está y qué plazas lo llevan",
    h1: "ISOFIX en un Tesla Model 3 y Model Y: plazas y sillas que valen",
    descripcion: "Qué asientos del Model 3 y del Model Y tienen ISOFIX e i-Size, si cabe una silla en el centro y cómo poner una a contramarcha.",
    respuesta: [
      "El Model 3 y el Model Y tienen ISOFIX e i-Size en las dos plazas laterales de atrás, con anclaje superior (Top Tether).",
      "La plaza central no lleva ISOFIX: ahí solo valen las sillas que se sujetan con el cinturón. Delante tampoco hay ISOFIX.",
    ],
    tablas: [{ titulo: "Qué silla va en cada plaza", cabeceras: ["Plaza", "ISOFIX o i-Size", "Silla con cinturón"], filas: [["Laterales traseras", "Sí", "Sí"], ["Central trasera", "No", "Sí"], ["Acompañante", "No", "Consulta el manual y desactiva el airbag si la silla va a contramarcha"]] }],
    pasos: { titulo: "Cómo poner una silla a contramarcha grande", lista: ["Pon el respaldo trasero en su posición normal.", "Adelanta el asiento de delante hasta la mitad de su recorrido, unos 13 cm desde el final.", "Súbelo un par de centímetros y ajusta el respaldo.", "Engancha los dos ISOFIX hasta que los testigos se pongan verdes.", "Fija la pata de apoyo o el Top Tether, lo que pida tu silla.", "Si el reposacabezas empuja la silla, quítalo mientras la uses y guárdalo."] },
    aviso: "Con una silla detrás del conductor, desactiva la Entrada fácil: echa el asiento hacia atrás y puede golpear la silla.",
    secciones: [{ titulo: "¿Caben tres sillas detrás?", parrafos: ["Depende del ancho de las sillas, y en el centro solo puede ir una de cinturón. Si necesitas tres, busca modelos estrechos y pruébalos en el coche antes de pagar. El Model Y es más ancho y te lo pone algo más fácil."] }],
    preguntas: [
      { pregunta: "¿Dónde están los anclajes ISOFIX en un Tesla?", respuesta: "Entre el respaldo y la banqueta de las dos plazas laterales de atrás. Hay que meter la mano o la guía de la silla para encontrarlos." },
      { pregunta: "¿Las sillas marcan los asientos?", respuesta: "Pueden dejar huella con el tiempo, sobre todo en el tapizado blanco. Un protector bajo la silla lo evita, pero comprueba que el fabricante de la silla lo permite." },
      { pregunta: "¿Vale una silla i-Size?", respuesta: "Sí, en las dos plazas laterales de atrás." },
    ],
    fuentes: [F.ninosY, F.ninos3],
    relacionados: ["tesla-model-3-o-model-y", "maletero-tesla-model-y", "maletero-tesla-model-3", "abrir-guantera-tesla"],
    enlaces: [{ ruta: "/guias/regalos-tesla-para-familias-con-ninos", texto: "Accesorios para familias con niños" }, { ruta: "/guias/limpiar-asientos-blancos-tesla", texto: "Cómo limpiar los asientos blancos" }],
    bloque: { titulo: "Para viajar con niños", buscar: "protector.*asiento|antipatadas|respaldo|fundas? de asiento trasero" },
  },
];
