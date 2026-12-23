import { F } from "./fuentes";
import type { Tema } from "./tipos";

/** Comparaciones entre versiones. Los precios cambian cada mes: no se dan, se enlaza a Tesla. */
export const TEMAS_COMPARAR: Tema[] = [
  {
    slug: "tesla-model-3-o-model-y",
    grupo: "comparar",
    icono: "⚖️",
    nombre: "Model 3 o Model Y",
    titulo: "Tesla Model 3 o Model Y: diferencias y cuál elegir",
    h1: "Tesla Model 3 o Model Y: en qué se diferencian y cuál te conviene",
    descripcion: "Maletero, tamaño, autonomía y remolque del Model 3 y del Model Y cara a cara, y para quién es mejor cada uno.",
    respuesta: [
      "Elige el Model Y si llevas niños, perro o mucho equipaje: tiene 228 litros más de maletero, un portón grande y se entra más cómodo.",
      "Elige el Model 3 si haces mucha autopista o aparcas justo: con la misma batería llega unos 80 km más lejos, gasta menos y es 7 cm más corto.",
    ],
    tablas: [
      {
        titulo: "Model 3 y Model Y, cara a cara",
        nota: "Versiones Premium AWD actuales. Medidas del manual de Tesla; autonomía real y consumo, de EV Database.",
        cabeceras: ["", "Model 3", "Model Y"],
        filas: [["Largo", "4,72 m", "4,79 m"], ["Alto", "1,44 m", "1,62 m"], ["Maletero", "594 L", "822 L"], ["Frunk", "88 L", "116 L"], ["Autonomía oficial", "660 km", "622 km"], ["Autonomía real media", "555 km", "475 km"], ["Consumo medio", "14,2 kWh/100 km", "16,6 kWh/100 km"], ["0 a 100 km/h", "4,0 s", "4,6 s"], ["Remolque con freno", "1.000 kg", "1.600 kg"]],
      },
    ],
    secciones: [
      { titulo: "Mejor el Model Y si…", lista: ["Pones o quitas una silla de niño a diario: te agachas menos.", "Vas a remolcar algo de más de 1.000 kg.", "Piensas dormir en él: abatido queda mucho más hueco.", "Necesitas 7 plazas en algún momento."] },
      { titulo: "Mejor el Model 3 si…", lista: ["Viajas solo o en pareja y haces muchos kilómetros de autopista.", "Prefieres conducir bajo y con menos balanceo.", "Aparcas en la calle y cada centímetro cuenta."] },
      { titulo: "¿Valen los mismos accesorios?", parrafos: ["Los que van a medida, no: alfombrillas, parasoles y protectores de umbral son distintos. Sí se comparten muchos de consola y pantalla entre el Highland y el Juniper, y todo lo universal, como cargadores o compresores."] },
    ],
    preguntas: [
      { pregunta: "¿Cuál es más barato de usar?", respuesta: "El Model 3, porque consume unos 2 o 3 kWh menos cada 100 km. A 0,15 €/kWh y 15.000 km al año son unos 50 euros de diferencia, así que no debería decidir la compra." },
      { pregunta: "¿Cuál tiene más maletero?", respuesta: "El Model Y: 822 litros frente a 594, y con el portón más grande." },
      { pregunta: "¿Cuál es más cómodo en ciudad?", respuesta: "El Model 3 es algo más corto y estrecho, pero en el Model Y se ve mejor porque vas más alto. Pruébalos los dos." },
    ],
    fuentes: [F.dimensiones3, F.dimensionesY, F.evdb],
    relacionados: ["maletero-tesla-model-y", "autonomia-real-tesla-model-3", "tesla-standard-o-premium", "model-y-juniper-diferencias"],
    enlaces: [{ ruta: "/modelo/model-y", texto: "Accesorios para el Model Y" }, { ruta: "/modelo/model-3", texto: "Accesorios para el Model 3" }, { ruta: "/guias/errores-al-comprar-accesorios-antes-de-tener-el-tesla", texto: "Errores al comprar accesorios antes de tener el coche" }],
    bloque: { titulo: "Lo que vale para los dos", categoria: "carga", buscar: "^(?!.*(hub|usb|inal[aá]mbric|alfombrilla|retr[aá]ctil)).*(cable de carga|cargador|wallbox|wall connector)" },
  },
  {
    slug: "model-y-juniper-diferencias",
    grupo: "comparar",
    icono: "🆕",
    nombre: "Juniper o Model Y anterior",
    titulo: "Model Y Juniper: diferencias con el anterior",
    h1: "Model Y Juniper y Model Y anterior: diferencias",
    descripcion: "Qué cambia entre el Model Y Juniper de 2025 y el de 2020 a 2024 por fuera, por dentro y en autonomía, y qué accesorios no valen.",
    respuesta: [
      "El Juniper es el Model Y renovado que llegó en 2025. Se reconoce por la barra de luz que cruza el frontal y la de atrás, y mide unos 4 cm más.",
      "Con la misma batería hace algo más de autonomía, y por dentro cambian la consola, los asientos y la pantalla trasera.",
    ],
    tablas: [
      {
        titulo: "Juniper frente al anterior",
        nota: "Medidas del Juniper según el manual de Tesla; las del anterior y la autonomía, de EV Database.",
        cabeceras: ["", "Anterior (2020-2024)", "Juniper (2025 en adelante)"],
        filas: [["Largo", "4.751 mm", "4.790 mm"], ["Alto", "1.624 mm", "1.624 mm"], ["Luces", "Faros separados", "Barra de luz delante y detrás"], ["Pantalla para las plazas traseras", "No", "Sí"], ["Autonomía real, RWD básico", "345 km", "375 km"], ["Autonomía real, AWD", "445 km", "475 km (Premium AWD)"], ["Consumo en autopista, AWD", "18,1 kWh/100 km", "17,8 kWh/100 km"]],
      },
    ],
    secciones: [
      { titulo: "Qué accesorios no te valen de uno a otro", lista: ["Alfombrillas y organizador de la consola: cambian las formas.", "Guardabarros, alerones y protectores de parachoques: la carrocería es otra.", "Parasoles: compra siempre los que digan tu versión."] },
      { titulo: "¿Merece la pena cambiar de coche?", parrafos: ["Por autonomía, no: son unos 30 km. Por comodidad puede compensar si ya pensabas cambiar. Si buscas uno de segunda mano, el anterior sigue siendo una compra sensata: el maletero y la batería son muy parecidos."] },
    ],
    preguntas: [
      { pregunta: "¿Cómo sé si un Model Y es Juniper?", respuesta: "Mira el frontal: si una línea de luz lo cruza de lado a lado, es Juniper. El Standard también es de 2025 en adelante, pero no lleva esa barra." },
      { pregunta: "¿El Juniper tiene palanca de intermitentes?", respuesta: "Sí, conserva la palanca. Lo que se quitó es la del cambio, que ahora está en la pantalla." },
      { pregunta: "¿Desde cuándo se vende el Juniper en España?", respuesta: "Las primeras entregas en Europa fueron en 2025." },
    ],
    fuentes: [F.dimensionesY, F.evdb],
    relacionados: ["tesla-standard-o-premium", "medidas-tesla-model-y", "autonomia-real-tesla-model-y", "model-3-highland-diferencias"],
    enlaces: [{ ruta: "/modelo/model-y-juniper", texto: "Accesorios para el Model Y Juniper" }, { ruta: "/guias/compatibilidad-accesorios-tesla-highland-juniper-legacy", texto: "Qué accesorios son compatibles" }, { ruta: "/que-tesla-tengo", texto: "¿Qué Tesla tengo?" }],
    bloque: { titulo: "Hechos para el Juniper", version: "model-y-juniper", buscar: "juniper" },
  },
  {
    slug: "model-3-highland-diferencias",
    grupo: "comparar",
    icono: "🆕",
    nombre: "Highland o Model 3 anterior",
    titulo: "Model 3 Highland: diferencias con el anterior",
    h1: "Model 3 Highland y Model 3 anterior: diferencias",
    descripcion: "Qué cambia entre el Model 3 Highland y el de 2019 a 2023: medidas, maletero, autonomía, mandos y accesorios que no valen.",
    respuesta: [
      "El Highland es el Model 3 renovado, a la venta en Europa desde finales de 2023. Tiene faros más finos, pantalla para las plazas de atrás y 33 litros más de maletero.",
      "También gasta menos en autopista: con la misma batería, el Gran Autonomía AWD hace unos 40 km reales más.",
    ],
    tablas: [
      {
        titulo: "Highland frente al anterior",
        nota: "Medidas y maletero del Highland según el manual de Tesla; el resto, de EV Database.",
        cabeceras: ["", "Anterior (2019-2023)", "Highland (desde finales de 2023)"],
        filas: [["Largo", "4.694 mm", "4.720 mm"], ["Maletero", "561 L (542 los primeros)", "594 L"], ["Pantalla para las plazas traseras", "No", "Sí"], ["Autonomía real, RWD", "400 km", "420 km"], ["Autonomía real, Gran Autonomía AWD", "485 km", "525 km"], ["Consumo en autopista, AWD", "16,3 kWh/100 km", "14,9 kWh/100 km"]],
      },
    ],
    secciones: [
      { titulo: "El cambio más polémico: los intermitentes", parrafos: ["El Highland salió sin palanca, con botones en el volante. Tesla la ha vuelto a montar en coches más recientes. Si el tuyo no la trae y no te acostumbras, hay kits para añadirla."] },
      { titulo: "Qué accesorios no te valen de uno a otro", lista: ["Protector de pantalla: revisa que ponga Highland.", "Alfombrillas y organizadores de consola.", "Alerones, tapacubos y guardabarros."] },
      { titulo: "Si buscas uno de segunda mano", parrafos: ["Los de 2021 en adelante son buena compra: llevan bomba de calor y portón eléctrico. En los de 2019 y 2020 comprueba la versión exacta, porque la batería y la calefacción cambian mucho."] },
    ],
    preguntas: [
      { pregunta: "¿Cómo distingo un Highland?", respuesta: "Por los faros, finos y sin la parte baja del antiguo, y porque detrás pone TESLA con letras en lugar del logo." },
      { pregunta: "¿Cuánto ha crecido el maletero?", respuesta: "33 litros: de 561 a 594. El delantero se queda en 88." },
      { pregunta: "¿Me valen las llantas del antiguo?", respuesta: "No lo des por hecho: comprueba con Tesla o con tu taller la medida, el buje y la homologación antes de cambiarlas." },
    ],
    fuentes: [F.dimensiones3, F.evdb],
    relacionados: ["maletero-tesla-model-3", "autonomia-real-tesla-model-3", "bomba-de-calor-tesla", "model-y-juniper-diferencias"],
    enlaces: [{ ruta: "/modelo/model-3-highland", texto: "Accesorios para el Model 3 Highland" }, { ruta: "/guias/palanca-de-intermitentes-tesla-model-3-highland", texto: "Palanca de intermitentes para el Highland" }, { ruta: "/que-tesla-tengo", texto: "¿Qué Tesla tengo?" }],
    bloque: { titulo: "Hechos para el Highland", version: "model-3-highland", buscar: "highland" },
  },
  {
    slug: "tesla-standard-o-premium",
    grupo: "comparar",
    icono: "⚖️",
    nombre: "Standard o Premium",
    titulo: "Tesla Standard o Premium: qué pierdes y qué ganas",
    h1: "Tesla Standard o Premium: diferencias de verdad",
    descripcion: "Autonomía, potencia, carga y batería del Model 3 y Model Y Standard frente al Premium, y a quién le basta con el básico.",
    respuesta: [
      "El Standard lleva batería LFP más pequeña, menos equipamiento y menos autonomía. En el Model Y hace unos 380 km reales, frente a los 465 del Premium RWD.",
      "Si cargas en casa y viajas poco, te basta. Si haces autopista cada semana, el Premium te ahorra paradas.",
    ],
    tablas: [
      {
        titulo: "Standard y Premium, con tracción trasera",
        nota: "Autonomía real, según EV Database.",
        cabeceras: ["", "Model 3 Standard", "Model 3 Premium RWD", "Model Y Standard", "Model Y Premium RWD"],
        filas: [["Batería útil", "60 kWh (LFP)", "79 kWh (NMC)", "60 kWh (LFP)", "74 kWh (NMC)"], ["Autonomía oficial", "572 km", "750 km", "525 km", "603 km"], ["Autonomía real media", "460 km", "580 km", "380 km", "465 km"], ["Autopista con mucho frío", "330 km", "420 km", "270 km", "335 km"], ["0 a 100 km/h", "6,2 s", "5,2 s", "7,2 s", "5,6 s"], ["Pico en Supercargador", "175 kW", "250 kW", "175 kW", "250 kW"]],
      },
    ],
    secciones: [
      { titulo: "Para quién es el Standard", lista: ["Cargas en casa o en el trabajo.", "Haces menos de 200 km al día casi siempre.", "Viajas largo unas pocas veces al año y no te importa parar un rato más."] },
      { titulo: "Para quién compensa el Premium", lista: ["Haces viajes de más de 300 km a menudo.", "Vives en una zona muy fría.", "No tienes cargador en casa y dependes de los públicos."] },
      { titulo: "Ojo con los accesorios", parrafos: ["El Standard no lleva las mismas piezas por dentro ni por fuera, así que no todo lo que pone Juniper o Highland le sirve. Busca los que digan Standard."] },
    ],
    preguntas: [
      { pregunta: "¿Tiene menos maletero el Standard?", respuesta: "En el Model Y es casi igual: 835 litros detrás frente a 822. En el Model 3, los mismos 594." },
      { pregunta: "¿La batería LFP del Standard es peor?", respuesta: "Es distinta. Da menos kilómetros, pero aguanta mejor las cargas completas y dura muchos ciclos." },
      { pregunta: "¿Cuánto cuesta cada uno?", respuesta: "Tesla cambia los precios a menudo, así que mira el configurador de su web antes de decidir." },
    ],
    fuentes: [F.evdb, F.dimensionesY],
    relacionados: ["bateria-tesla-model-y", "autonomia-real-tesla-model-y", "tesla-model-3-o-model-y", "caballos-tesla-model-3-model-y"],
    enlaces: [{ ruta: "/guias/accesorios-tesla-model-y-y-model-3-standard", texto: "Accesorios que valen para el Standard" }, { ruta: "/que-tesla-tengo", texto: "¿Qué Tesla tengo?" }],
    bloque: { titulo: "Que valen para el Standard", version: "model-y-standard" },
  },
];
