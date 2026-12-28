import type { PaginaTipo } from "./tipos";

/** Model Y Standard y Model 3 Standard (vendidos desde finales de 2025). */
export const STANDARD: PaginaTipo[] = [
  {
    version: "model-y-standard",
    slug: "alfombrillas",
    icono: "🧽",
    nombre: "Alfombrillas",
    titulo: "Alfombrillas para Tesla Model Y Standard: cuáles valen",
    h1: "Alfombrillas para el Tesla Model Y Standard",
    descripcion: "No todas las alfombrillas del Juniper le valen al Model Y Standard. Las que lo nombran en su ficha, juegos con o sin maletero y precio de hoy.",
    respuesta: [
      "Compra unas que digan Standard en la ficha. El suelo es casi el mismo que en el Juniper, pero algunas marcas venden juegos distintos para cada uno, y 3W avisa en varios de los suyos de que no valen para el Standard.",
      "Si solo quieres proteger las plazas, basta un juego de tres piezas. El de nueve añade maletero, frunk y respaldos, y sale mejor que comprarlo todo suelto.",
    ],
    elegidos: [
      ["B0DZ5JB22G", "Para cubrir solo el suelo. La ficha nombra Standard y Premium, con borde de 6 a 10 cm."],
      ["B0GQ3CDHF2", "Si buscas un dibujo distinto al de goma lisa. Vale para el Juniper y el Standard."],
      ["B0GT2S77NF", "Juego de nueve piezas hecho solo para el Standard, con maletero incluido."],
    ],
    tabla: {
      titulo: "Qué trae cada tipo de juego",
      cabeceras: ["Piezas", "Qué suele cubrir", "Para quién"],
      filas: [
        ["3", "Dos delanteras y la trasera de una pieza", "Quien ya tiene el maletero protegido"],
        ["6", "Lo anterior, más maletero, hueco inferior y frunk", "El uso diario de una familia"],
        ["7 a 9", "Lo anterior, más los respaldos traseros", "Quien carga bicis, perros o muebles"],
      ],
      nota: "El reparto exacto cambia con cada marca. Míralo en las fotos antes de pagar.",
    },
    noVale: [
      "Los juegos con las palabras «no para Standard» o «no para New Standard». Son del Juniper Premium.",
      "Las del Model Y de 2020 a 2024, aunque la foto parezca igual.",
      "Las del Model Y L, que tiene seis plazas y es más largo.",
    ],
    tipos: ["alfombrillas", "alfombrillas-maletero"],
    buscar: "alfombr|felpud|juego|set ",
    fuera: ["B0HPFRMWFX", "B0CN3D1TJ6", "B0FVRTFD9Q", "B0FLQ76FVW", "B0D8HXR71G", "B0GT8CVVY7", "B0DXTZNWFF", "B0GT2Q6NN6"],
    preguntas: [
      { pregunta: "¿El Model Y Standard trae alfombrillas de serie?", respuesta: "Lo que venga con el coche depende del pedido y del momento. Míralo en tu contrato de compra. Aunque traiga unas de moqueta, las de goma son las que aguantan barro y agua." },
      { pregunta: "¿Hay que quitar las de moqueta antes?", respuesta: "Sí. Nunca pongas una encima de otra en el lado del conductor: puede moverse y trabar un pedal." },
      { pregunta: "¿Huelen las de TPE?", respuesta: "Pueden oler los primeros días. Sácalas de la caja, lávalas con agua y déjalas al aire antes de montarlas." },
    ],
    enlaces: [
      { ruta: "/modelo/model-y-standard/alfombrilla-maletero", texto: "Solo el maletero: alfombrillas para el Model Y Standard" },
      { ruta: "/tu-tesla/tesla-standard-o-premium", texto: "En qué se diferencian el Standard y el Premium" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "alfombrilla-maletero",
    icono: "🧳",
    nombre: "Alfombrilla de maletero",
    titulo: "Alfombrilla de maletero para Tesla Model Y Standard",
    h1: "Alfombrilla de maletero para el Tesla Model Y Standard",
    descripcion: "El maletero del Standard no es calcado al del Juniper Premium. Qué bandejas lo nombran, cuáles cubren el frunk y a qué precio están hoy.",
    respuesta: [
      "Busca una bandeja que nombre el Standard. Tesla da 835 litros para el maletero del Standard y 822 para el del Premium: los huecos no son idénticos y una pieza rígida lo nota.",
      "Decide primero si quieres solo la bandeja de arriba o también el hueco de debajo y el maletero delantero. Es lo que más cambia el precio.",
    ],
    elegidos: [
      ["B0GT8CVVY7", "Una sola pieza de TPE, hecha para el Standard, con borde de 3 a 5 cm."],
      ["B0GT2Q6NN6", "Tres piezas: maletero, hueco inferior y maletero delantero."],
      ["B0DXTZNWFF", "Si en casa hay un Standard y un Premium: la ficha dice que sirve para los dos."],
    ],
    noVale: [
      "Las de 3W marcadas como «No para New Standard 2026».",
      "Las del Model Y de 2020 a 2024, salvo que la ficha nombre también el Standard.",
      "Las fundas de asiento o los protectores de respaldo que salen mezclados al buscar «maletero».",
    ],
    consejos: {
      titulo: "Antes de pedirla",
      lista: [
        "Mide lo que sueles cargar. Un borde alto retiene el agua de unas botas, pero estorba al deslizar cajas.",
        "Mira si el hueco inferior queda accesible: algunas piezas cubren la trampilla y otras llevan un corte.",
        "Si viene enrollada, extiéndela al sol un rato. El TPE recupera la forma con el calor.",
      ],
    },
    tipos: ["alfombrillas-maletero"],
    buscar: "maletero",
    fuera: ["B0FVRTFD9Q"],
    preguntas: [
      { pregunta: "¿Se puede usar con los asientos abatidos?", respuesta: "Sí, pero la bandeja acaba en los respaldos. Para cubrir la zona abatida hace falta un protector de respaldo aparte o un juego de nueve piezas." },
      { pregunta: "¿Cubre el hueco de debajo?", respuesta: "Solo si el juego trae esa pieza. Cuenta las del anuncio: una pieza es casi siempre la bandeja de arriba." },
      { pregunta: "¿Cómo se limpia?", respuesta: "Sácala doblándola hacia dentro para no volcar el agua y pásale una manguera. No hace falta jabón fuerte." },
    ],
    enlaces: [
      { ruta: "/modelo/model-y-standard/organizador-maletero", texto: "Cajas y organizadores para el maletero del Standard" },
      { ruta: "/tu-tesla/maletero-tesla-model-y", texto: "Medidas del maletero de cada Model Y" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "organizador-consola",
    icono: "🗄️",
    nombre: "Organizador de consola",
    titulo: "Organizador de consola para Tesla Model Y Standard",
    h1: "Organizador de consola para el Tesla Model Y Standard",
    descripcion: "La consola del Standard es abierta y distinta a la del Juniper. Bandejas y portavasos hechos para ella, qué hueco tapa cada una y precio de hoy.",
    respuesta: [
      "La consola del Standard es suya: abierta, con un hueco grande debajo y sin las tapas deslizantes del Premium. Los organizadores que ponen Juniper a secas no entran.",
      "Es también el accesorio que más se nota en este coche, porque de serie todo lo que dejas ahí se mueve y suena.",
    ],
    elegidos: [
      ["B0GKKMYKVF", "Bandeja inferior de Spigen con portavasos y silicona contra los ruidos."],
      ["B0HHK2P5SX", "Si quieres esconder cosas: lleva un compartimento con tapa y otro abierto."],
      ["B0HPFHJCCY", "Dos alturas para separar lo del día a día de lo que casi no usas."],
      ["B0H3TM16MQ", "Lote de cuatro piezas para dejarlo listo de una vez, con alfombrilla de carga."],
    ],
    tabla: {
      titulo: "Qué hueco quieres ordenar",
      cabeceras: ["Hueco", "Qué pieza buscar"],
      filas: [
        ["El de abajo, abierto", "Bandeja inferior o caja de dos zonas"],
        ["Los portavasos", "Inserto de silicona, para vasos estrechos"],
        ["La base de carga del móvil", "Alfombrilla fina antideslizante"],
        ["Dentro del reposabrazos", "Bandeja del reposabrazos, si la ficha dice Standard"],
      ],
    },
    noVale: [
      "Todo lo que diga «solo Premium y Performance».",
      "Las bandejas para consola con tapa deslizante del Model 3 y del Model Y de 2021 a 2024.",
    ],
    tipos: ["organizadores-consola", "otros", "interior", "alfombrillas"],
    buscar: "consola|bandeja central|reposabrazos",
    preguntas: [
      { pregunta: "¿Tapa la carga inalámbrica?", respuesta: "Las bandejas del hueco inferior, no. Si compras una alfombrilla para la base de carga, que sea fina y diga que es compatible." },
      { pregunta: "¿Se pegan o se apoyan?", respuesta: "La mayoría se encaja sin pegamento. Desconfía de las que piden adhesivo en una zona que vas a tocar a diario." },
      { pregunta: "¿Merece la pena el lote de varias piezas?", respuesta: "Solo si vas a usar todas. Una bandeja inferior resuelve la mayor parte del desorden." },
    ],
    enlaces: [
      { ruta: "/guias/mejores-organizadores-de-consola-para-tesla", texto: "Organizadores para otras versiones" },
      { ruta: "/modelo/model-y-standard", texto: "Todo lo que vale para el Model Y Standard" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "protector-de-pantalla",
    icono: "🖥️",
    nombre: "Protector de pantalla",
    titulo: "Protector de pantalla Tesla Model Y Standard: 15,4 o 16\"",
    h1: "Protector de pantalla para el Tesla Model Y Standard",
    descripcion: "Mide la pantalla antes de comprar: hay Model Y con 15,4 y con 16 pulgadas. Qué protector va con cada una y por qué no necesitas el trasero.",
    respuesta: [
      "Mide la diagonal de la parte que se ilumina. Si son unos 39 cm, es de 15,4 pulgadas; si son unos 40,6 cm, es de 16. Un protector de la otra medida deja una banda sin tapar o no asienta.",
      "No compres un pack con protector de 8 pulgadas: el Standard no tiene pantalla trasera.",
    ],
    elegidos: [
      ["B0GY6GB73J", "Para pantallas de 15,4 pulgadas. Mate, con marco para ponerlo recto."],
      ["B0H45CMGCG", "Para pantallas de 16 pulgadas, en mate. La ficha nombra el Standard."],
      ["B0GKNQPVCR", "Para pantallas de 16 pulgadas, transparente, si prefieres no perder nitidez."],
    ],
    noVale: [
      "Los de 15 pulgadas del Model Y de 2020 a 2024.",
      "Los packs de 15,4 + 8 o 16 + 8: pagas una pieza que no vas a usar.",
    ],
    consejos: {
      titulo: "Mate o transparente",
      lista: [
        "Mate: menos reflejos y huellas, y un poco menos de detalle. Encaja con quien aparca al sol.",
        "Transparente: la imagen se queda igual, pero las huellas se ven más.",
      ],
    },
    tipos: ["protectores-pantalla"],
    preguntas: [
      { pregunta: "¿Es obligatorio protegerla?", respuesta: "No. El cristal de serie aguanta bien el dedo. El protector ayuda contra arañazos de anillos, llaves o niños, y a quitar reflejos si es mate." },
      { pregunta: "¿Se nota al tocar?", respuesta: "Los de cristal templado finos responden igual. Si después de ponerlo falla el toque en una esquina, suele ser una burbuja o polvo." },
      { pregunta: "¿Cómo evito las burbujas?", respuesta: "Hazlo a la sombra, con el coche apagado y sin polvo. Los que traen marco de colocación perdonan mucho más." },
    ],
    enlaces: [
      { ruta: "/guias/protectores-de-pantalla-para-tesla", texto: "Protectores para todas las versiones" },
      { ruta: "/tu-tesla/pantalla-trasera-tesla", texto: "Qué Tesla tienen pantalla trasera" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "organizador-maletero",
    icono: "📦",
    nombre: "Organizador de maletero",
    titulo: "Organizador de maletero para Tesla Model Y Standard",
    h1: "Organizador de maletero para el Tesla Model Y Standard",
    descripcion: "Cajas laterales, bandejas bajo el asiento y contenedores que nombran el Model Y Standard, con lo que cabe en cada sitio y su precio de hoy.",
    respuesta: [
      "Lo más útil son las cajas que ocupan los huecos laterales: separan la compra o el cable de carga sin quitar suelo útil.",
      "GAFAT vende versiones distintas según la fábrica del coche. Los Standard que se entregan en España salen de Berlín, así que mira que la ficha lo diga.",
    ],
    elegidos: [
      ["B0HQ42N5L9", "Contenedor con tapa que hace de estante. La ficha indica fábrica de Berlín y Standard."],
      ["B0FVRTFD9Q", "Organizador de TPE para aprovechar la profundidad del maletero."],
      ["B0FZFDM4TJ", "Dos bandejas para debajo de los asientos delanteros: papeles, chaleco, gafas."],
    ],
    noVale: [
      "Las cajas del Model Y de 2020 a 2024: los laterales del maletero no son iguales.",
      "Los juegos marcados solo para el Juniper Premium.",
    ],
    consejos: {
      titulo: "Dónde guardar cada cosa",
      lista: [
        "Cable y adaptadores: en el hueco de debajo del suelo, a mano sin vaciar el maletero.",
        "Kit de pinchazo e inflador: en un lateral, porque el coche no trae rueda de repuesto.",
        "Lo que se derrama: en el maletero delantero, que es fácil de lavar.",
      ],
    },
    tipos: ["organizadores-maletero", "alfombrillas-maletero", "otros"],
    buscar: "organizador|debajo del|almacenamiento",
    fuera: ["B0DWSMKNTH", "B0FWQ6Z86B"],
    preguntas: [
      { pregunta: "¿Se mueven al conducir?", respuesta: "Las piezas a medida encajan en el hueco y no se deslizan. Las cajas genéricas necesitan base antideslizante o velcro." },
      { pregunta: "¿Quitan espacio?", respuesta: "Las laterales apenas, porque usan rincones. Las centrales sí: elige plegables si a veces necesitas todo el maletero." },
      { pregunta: "¿Caben debajo del asiento con la rejilla de aire?", respuesta: "Las bandejas a medida dejan libre la salida de aire de los pies traseros. No metas ropa ni bolsas sueltas ahí: la tapan." },
    ],
    enlaces: [
      { ruta: "/modelo/model-y-standard/alfombrilla-maletero", texto: "Alfombrilla de maletero para el Standard" },
      { ruta: "/tu-tesla/rueda-de-repuesto-y-gato-tesla", texto: "Por qué no lleva rueda de repuesto" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "protector-de-asientos",
    icono: "🪑",
    nombre: "Protector de asientos",
    titulo: "Protector de asientos para Tesla Model Y Standard",
    h1: "Cómo proteger los asientos del Tesla Model Y Standard",
    descripcion: "Sus asientos son de tela y se manchan antes que los de polipiel. Qué protectores le valen, cuáles evitar delante y precio de hoy en Amazon.",
    respuesta: [
      "El Standard lleva tapicería de tela, así que una mancha entra donde en un Premium se limpiaría con un paño. Protege primero la fila trasera y los respaldos, que son los que más sufren.",
      "Delante, ten cuidado: el airbag lateral va dentro del asiento y Tesla desaconseja las fundas.",
    ],
    elegidos: [
      ["B0HBBTVD37", "Protector de los respaldos traseros a medida del Standard de cinco plazas, para cuando los abates."],
      ["B0CJRY1PSF", "Funda para llevar perro detrás, con paso para los cinturones."],
      ["B0G2S7Y82V", "Neopreno para los delanteros. Antes de comprar, pregunta al vendedor cómo deja libre el airbag."],
    ],
    noVale: [
      "Las fundas a medida del Juniper Premium: sus asientos tienen otra forma y pueden llevar ventilación.",
      "Cualquier funda delantera cerrada por el costado que mira a la puerta.",
    ],
    consejos: {
      titulo: "Cuidar la tela sin funda",
      lista: [
        "Aspira antes de mojar. El polvo mojado se convierte en mancha.",
        "Seca los líquidos con un paño, sin frotar.",
        "Prueba cualquier limpiador en una zona que no se vea.",
      ],
    },
    tipos: ["fundas-asiento"],
    preguntas: [
      { pregunta: "¿Puedo poner fundas delanteras?", respuesta: "Tesla dice que no, por el airbag lateral y el sensor del asiento. Si aun así pones una, que tenga el costado abierto y lo diga en la ficha." },
      { pregunta: "¿Y una silla infantil?", respuesta: "Pon debajo un protector fino que no se mueva y que no tape los anclajes ISOFIX." },
      { pregunta: "¿Le afecta a la calefacción del asiento?", respuesta: "Tarda más en notarse. Por lo demás funciona igual." },
    ],
    enlaces: [
      { ruta: "/tu-tesla/fundas-asiento-tesla-airbag", texto: "Fundas y airbag: qué dice Tesla" },
      { ruta: "/tu-tesla/isofix-tesla", texto: "Dónde están los ISOFIX" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "protector-paragolpes",
    icono: "🛡️",
    nombre: "Protector de paragolpes",
    titulo: "Protector de paragolpes para Tesla Model Y Standard",
    h1: "Protector de paragolpes y umbrales para el Tesla Model Y Standard",
    descripcion: "Láminas para el borde del maletero y las puertas del Model Y Standard: qué zona protege cada una, cómo se pegan bien y cuánto cuestan hoy.",
    respuesta: [
      "Protege el borde del paragolpes si cargas maletas o carritos: es la zona que antes se raya. Las que hay para el Standard son láminas adhesivas con aspecto de carbono.",
      "Se venden por separado para el maletero y para las puertas. Mira la foto: los anuncios se parecen mucho entre sí.",
    ],
    elegidos: [
      ["B0HPRWMQRS", "Para el borde del paragolpes trasero."],
      ["B0HPRM631T", "Para los umbrales de las puertas, donde rozan los zapatos."],
      ["B0HQBQNDRQ", "Otra lámina para el borde del maletero, más gruesa según el vendedor."],
    ],
    noVale: [
      "Las piezas rígidas de plástico del Juniper Premium o del Model Y anterior: van con la forma exacta de su paragolpes.",
      "Las láminas para el paragolpes entero, si solo quieres evitar el roce al cargar.",
    ],
    consejos: {
      titulo: "Para que no se despegue",
      lista: [
        "Lava y desengrasa la zona con alcohol, y deja que seque.",
        "Trabaja con el coche a más de 15 grados. En frío el adhesivo agarra mal.",
        "Colócala sin quitar el papel, marca los extremos con cinta y pega desde el centro.",
        "No laves el coche en uno o dos días.",
      ],
    },
    buscar: "protector.*(parachoques|umbral|defensa)",
    preguntas: [
      { pregunta: "¿Daña la pintura al quitarlo?", respuesta: "Con calor de un secador suele salir limpio. Tira despacio y en paralelo a la chapa." },
      { pregunta: "¿Es fibra de carbono de verdad?", respuesta: "No. Es una lámina que la imita. Protege igual, pero no esperes la pieza rígida." },
      { pregunta: "¿Y si el borde ya está rayado?", respuesta: "La lámina tapa las marcas finas. Un golpe con hundimiento se seguirá viendo." },
    ],
    enlaces: [
      { ruta: "/tu-tesla/lamina-protectora-pintura-tesla", texto: "Lámina protectora en el resto del coche" },
      { ruta: "/guias/mejores-protectores-de-parachoques-para-tesla", texto: "Protectores para otras versiones" },
    ],
  },
  {
    version: "model-y-standard",
    slug: "parasol",
    icono: "☀️",
    nombre: "Parasoles",
    titulo: "Parasol para Tesla Model Y Standard: cuál necesitas",
    h1: "Parasol para el Tesla Model Y Standard: el del techo te sobra",
    descripcion: "El techo del Standard va cubierto por dentro, así que el parasol de techo no sirve de nada. Qué parasoles sí ayudan y su precio de hoy.",
    respuesta: [
      "No compres un parasol de techo. En el Standard el cristal está tapado por dentro con un forro y no entra el sol por ahí.",
      "El que sí se nota es el del parabrisas, porque es por donde más calor entra con el coche aparcado. Los de las ventanillas ayudan si llevas niños detrás.",
    ],
    elegidos: [
      ["B0CY1WQ2SM", "Parasol plegable para el parabrisas, con bolsa."],
      ["B0C7WNDRZ5", "Para las ventanillas delanteras. La ficha nombra el Standard."],
      ["B0HRJ5625D", "Cubierta exterior de parabrisas: en verano da sombra y en invierno evita rascar hielo."],
    ],
    noVale: [
      "Los de techo para Juniper, aunque digan «Model Y 2026».",
      "Los que se sujetan a la base del espejo del Model Y anterior sin indicar tu año.",
    ],
    tipos: ["parasoles", "otros"],
    buscar: "parasol|parabrisas",
    preguntas: [
      { pregunta: "¿Cómo sé si mi techo está cubierto?", respuesta: "Mira hacia arriba desde dentro. Si ves tela y no cielo, es el Standard." },
      { pregunta: "¿Es mejor el parasol o la protección contra el calor de la cabina?", respuesta: "Se complementan. La protección del coche gasta batería; el parasol, no." },
      { pregunta: "¿La cubierta exterior tapa las cámaras?", respuesta: "Puede tapar la del parabrisas. Quítala antes de arrancar y ten en cuenta que el modo Centinela verá menos." },
    ],
    enlaces: [
      { ruta: "/tu-tesla/sobrecalentamiento-cabina-tesla", texto: "Cómo funciona la protección contra el calor" },
      { ruta: "/guias/parasol-para-tesla-model-3-y-model-y", texto: "Parasoles para otras versiones" },
    ],
  },
  {
    version: "model-3-standard",
    slug: "alfombrillas",
    icono: "🧽",
    nombre: "Alfombrillas",
    titulo: "Alfombrillas para Tesla Model 3 Standard: cuáles valen",
    h1: "Alfombrillas para el Tesla Model 3 Standard",
    descripcion: "El Model 3 Standard comparte suelo con el Highland, pero pocas fichas lo confirman. Las que sí lo nombran, qué piezas traen y su precio de hoy.",
    respuesta: [
      "Las que ponen «Model 3 2024-2026, Standard y Premium» son las que buscas. El coche es un Highland con menos equipamiento y el hueco de los pies es el mismo según GAFAT, que lo dice en sus fichas.",
      "Si la ficha solo pone Highland, pregunta al vendedor. Casi siempre entrará, pero así puedes devolverla sin discutir.",
    ],
    elegidos: [
      ["B0CMTWNFD7", "Solo el suelo: delanteras y trasera en goma."],
      ["B0CSZ8LQCM", "Seis piezas: suelo, maletero, hueco inferior y maletero delantero."],
      ["B0G7X65K5X", "Ocho piezas, si además quieres cubrir los respaldos traseros."],
    ],
    noVale: [
      "Las del Model 3 de 2017 a 2023: cambia la forma junto a la consola.",
      "Las del Model Y, aunque sean de la misma marca y del mismo año.",
    ],
    consejos: {
      titulo: "Cómo saber que han quedado bien",
      lista: [
        "El fijador del conductor hace clic en los dos puntos.",
        "Pisa el acelerador a fondo con el coche apagado: la alfombrilla no debe tocarlo.",
        "Echa el asiento adelante y atrás para ver que no la arrastra.",
      ],
    },
    tipos: ["alfombrillas", "alfombrillas-maletero"],
    fuera: ["B0H7S5FGLC", "B0CMTQZ7QX", "B0CMTW6WS8"],
    preguntas: [
      { pregunta: "¿Es lo mismo Standard que Highland?", respuesta: "Highland es la carrocería que se vende desde finales de 2023. El Standard es su versión más barata, con menos equipo dentro." },
      { pregunta: "¿Goma o moqueta?", respuesta: "Goma si pisas barro, arena o nieve. La moqueta abriga más y hace menos ruido al apoyar los pies, pero hay que aspirarla." },
      { pregunta: "¿Compro el juego grande?", respuesta: "Sí, si vas a proteger también el maletero. Si no, las tres del suelo hacen el trabajo." },
    ],
    enlaces: [
      { ruta: "/modelo/model-3-standard/alfombrilla-maletero", texto: "Solo el maletero del Model 3 Standard" },
      { ruta: "/tu-tesla/tesla-standard-o-premium", texto: "Qué pierde el Standard frente al Premium" },
    ],
  },
  {
    version: "model-3-standard",
    slug: "alfombrilla-maletero",
    icono: "🧳",
    nombre: "Protección del maletero",
    titulo: "Alfombrilla de maletero para Tesla Model 3 Standard",
    h1: "Proteger el maletero del Tesla Model 3 Standard",
    descripcion: "Bandejas y protector de borde que nombran el Model 3 Standard. Por qué en un sedán importa el labio de carga y qué piezas necesitas de verdad.",
    respuesta: [
      "En el Model 3 las cosas entran por una boca estrecha y rozan el borde. Por eso conviene pensar en dos piezas: la bandeja del suelo y el protector del labio.",
      "Las tres primeras de abajo nombran el Standard en su ficha.",
    ],
    elegidos: [
      ["B0CMTQZ7QX", "Una pieza para el suelo del maletero trasero."],
      ["B0CMTW6WS8", "Tres piezas: trasero, hueco inferior y delantero."],
      ["B0H1PL6PTS", "Protector del borde. Se mete bajo la goma, sin pegamento."],
    ],
    noVale: [
      "Las del Model 3 anterior a 2024, con otra forma y menos litros.",
      "Las del Model Y: su maletero es de portón y no se parece.",
    ],
    tipos: ["alfombrillas-maletero", "umbrales"],
    preguntas: [
      { pregunta: "¿Cuánto cabe en el maletero?", respuesta: "Tesla da 594 litros para el Model 3 actual, contando el hueco inferior y el delantero. El problema no es el volumen, es la boca de carga." },
      { pregunta: "¿El protector de borde estorba a la goma de cierre?", respuesta: "Los que se meten debajo de la goma no, si quedan planos. Cierra y comprueba que no entra agua al lavar el coche." },
      { pregunta: "¿Hace falta la del maletero delantero?", respuesta: "Si guardas ahí el cable mojado, sí. Si solo llevas una bolsa, no." },
    ],
    enlaces: [
      { ruta: "/tu-tesla/maletero-tesla-model-3", texto: "Medidas del maletero del Model 3" },
      { ruta: "/modelo/model-3-standard/alfombrillas", texto: "Alfombrillas de suelo para el Standard" },
    ],
  },
  {
    version: "model-3-standard",
    slug: "consola",
    icono: "🗄️",
    nombre: "Accesorios de consola",
    titulo: "Accesorios de consola para Tesla Model 3 Standard",
    h1: "Consola y reposabrazos del Tesla Model 3 Standard: qué encaja",
    descripcion: "Bandeja, funda de reposabrazos y alfombrilla de carga que nombran el Model 3 Standard, y por qué no debes fiarte de lo que solo dice Highland.",
    respuesta: [
      "Pocas fichas confirman el Standard en la consola. Las de aquí lo hacen, así que empieza por ellas antes de mirar los lotes grandes del Highland.",
      "Lo que más se nota a diario es la bandeja del hueco delantero. La funda del reposabrazos es para quien apoya el codo con botones o cremalleras.",
    ],
    elegidos: [
      ["B0D19WTR58", "Bandeja deslizante de Spigen: puedes usar el hueco de debajo sin quitarla."],
      ["B0CY97NRYR", "Funda para el reposabrazos. La ficha dice Standard y Premium."],
      ["B0H7S5FGLC", "Alfombrilla para la base de carga: el móvil deja de resbalar en las curvas."],
    ],
    noVale: [
      "Los repetidores USB traseros con pantalla o los que sustituyen la salida de aire trasera: comprueba antes cómo es la tuya.",
      "Las bandejas del Model 3 de 2021 a 2023.",
    ],
    buscar: "consola|reposabrazos",
    preguntas: [
      { pregunta: "¿Funciona la carga inalámbrica con la alfombrilla?", respuesta: "Las finas de silicona están pensadas para eso. Si el móvil lleva funda gruesa, súmale las dos capas: puede cargar más lento." },
      { pregunta: "¿Suena la bandeja al frenar?", respuesta: "Las que llevan silicona en los apoyos, no. Si la tuya suena, pon un poco de fieltro en las esquinas." },
      { pregunta: "¿Valen los lotes de cinco piezas del Highland?", respuesta: "Pueden valer, pero pregunta al vendedor con el año y la versión. Es más seguro comprar la pieza que nombra el Standard." },
    ],
    enlaces: [
      { ruta: "/tu-tesla/cargador-inalambrico-tesla-no-carga", texto: "Si el móvil no carga en la base" },
      { ruta: "/modelo/model-3-standard", texto: "Todo lo que vale para el Model 3 Standard" },
    ],
  },
  {
    version: "model-3-standard",
    slug: "parasol",
    icono: "☀️",
    nombre: "Parasoles",
    titulo: "Parasol para Tesla Model 3 Standard: techo y parabrisas",
    h1: "Parasol para el Tesla Model 3 Standard: aquí sí hace falta el del techo",
    descripcion: "A diferencia del Model Y Standard, el Model 3 Standard deja el techo de cristal a la vista. Qué parasoles le van y cómo elegir entre ellos.",
    respuesta: [
      "Sí tiene sentido un parasol de techo. El Model 3 Standard lleva el cristal al descubierto, al contrario que el Model Y Standard, que lo lleva forrado.",
      "Si solo vas a comprar uno, empieza por el parabrisas para el coche aparcado, y por el techo si notas calor en la cabeza al conducir.",
    ],
    elegidos: [
      ["B0D5BQQS7B", "De techo. Es el que nombra Highland y Standard en la ficha."],
      ["B0CY1WQ2SM", "De parabrisas, plegable, para cuando aparcas en la calle."],
      ["B0C7WNDRZ5", "Para las ventanillas delanteras."],
    ],
    noVale: [
      "Los de techo del Model 3 de 2021 a 2023, si la ficha no incluye también 2024 en adelante.",
      "Los de Model Y: el cristal es más largo.",
    ],
    tipos: ["parasoles"],
    preguntas: [
      { pregunta: "¿Se puede conducir con el de techo puesto?", respuesta: "Sí, si queda bien sujeto y no cuelga. El del parabrisas hay que quitarlo siempre." },
      { pregunta: "¿Quita la luz por completo?", respuesta: "Depende del tejido. Los de malla dejan pasar algo de claridad y los de doble capa oscurecen del todo." },
      { pregunta: "¿Dónde se guarda?", respuesta: "Se pliega como un parasol de playa y cabe en el hueco inferior del maletero." },
    ],
    enlaces: [
      { ruta: "/guias/parasol-techo-tesla-merece-la-pena", texto: "¿Merece la pena el parasol de techo?" },
      { ruta: "/modelo/model-y-standard/parasol", texto: "En el Model Y Standard es distinto" },
    ],
  },
];
