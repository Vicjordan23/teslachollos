import type { Tema } from "./tipos";

/** Llamadas a revisión y quejas repetidas de cada modelo. Al salir una llamada nueva, cambiar el texto y la fecha. */
export const TEMAS_PROBLEMAS: Tema[] = [
  {
    slug: "problemas-conocidos-model-y-juniper",
    grupo: "problemas",
    icono: "🔎",
    nombre: "Problemas del Model Y Juniper",
    titulo: "Problemas conocidos del Model Y Juniper",
    h1: "Problemas conocidos del Model Y Juniper: qué mirar y cuándo pedir cita",
    descripcion: "Llamadas a revisión del Model Y Juniper en Europa, quejas que repiten los dueños y qué revisar en casa o al comprar uno de segunda mano.",
    fecha: ["26/12/2026", "2026-12-26"],
    respuesta: [
      "No hay motivo de alarma con el Juniper, el Model Y renovado de 2025. Hay una llamada a revisión europea que depende del bastidor, otra en Reino Unido que se arregla con una actualización y cuatro quejas que se repiten: golpeteo delantero, chirridos de frenos, vibraciones en autopista y pintura.",
      "Lo primero: mira tu bastidor (VIN) en el buscador oficial de Tesla e instala las actualizaciones pendientes.",
    ],
    tablas: [
      {
        titulo: "Llamadas a revisión",
        cabeceras: ["Campaña", "Coches", "Qué pasa", "Solución"],
        filas: [
          ["Luz de marcha atrás (SB-25-17-011)", "Algunos Model Y de 2026, también en Europa", "Una o las dos luces pueden no encenderse al meter la marcha atrás", "Cambiar el cableado trasero y los dos pilotos"],
          ["Antipinzamiento de la ventanilla delantera derecha (SB-25-00-007)", "Fabricados del 03/03/2025 al 17/07/2025; 5.777 coches en Reino Unido", "La función antipinzamiento no estaba activada como debía", "Actualización de software"],
        ],
        nota: "En Estados Unidos hubo otra campaña por los contactores de la batería, en 7.925 Model Y de 2026. Es de allí: para tu coche manda lo que diga el buscador de Tesla con tu VIN.",
      },
    ],
    pasos: {
      titulo: "Qué comprobar en casa",
      lista: [
        "Busca tu VIN en la página de llamadas a revisión de Tesla (enlace en las fuentes, al final).",
        "Pon el coche de espaldas a una pared, mete la marcha atrás y mira que se enciendan las dos luces. Si una falla, pide cita y cita la campaña SB-25-17-011.",
        "Instala las actualizaciones pendientes. No pruebes el antipinzamiento con la mano.",
      ],
    },
    secciones: [
      {
        titulo: "Golpeteo delante a baja velocidad",
        parrafos: [
          "Varios dueños cuentan en foros un traqueteo delante, a menudo a un lado, entre 10 y 40 km/h sobre juntas, badenes o firme irregular, a veces desde la entrega. Las causas que se cuentan varían: el tirante de la torreta del amortiguador, los soportes del brazo superior o el brazo inferior.",
          "Antes de pedir cita, saca los objetos sueltos del habitáculo y del maletero delantero, graba el ruido y apunta velocidad, firme, lado y temperatura. Si hay holgura, el coche se desvía o el ruido empeora rápido, no esperes.",
        ],
      },
      {
        titulo: "Chirridos de frenos en frío o con humedad",
        parrafos: [
          "Hay casos de chirrido fuerte al frenar hasta parar, sobre todo en frío y con humedad. Mejora un tiempo tras varias frenadas fuertes y vuelve. El manual recomienda usar el pedal con frecuencia para secar pastillas y discos.",
          "Mira los discos a través de la llanta por si hay surcos o desgaste desigual. Si solo es ruido, pide cita con un vídeo para que quede registrado. Si el coche frena peor, el pedal va raro o sale un testigo, pide cita sin esperar.",
        ],
      },
      {
        titulo: "Vibraciones en autopista",
        parrafos: [
          "Hay quejas de vibración en el volante hacia 120-130 km/h. No hay una sola causa: se habla de equilibrado, de llantas deformadas y de neumáticos con zonas planas, cambiados en algunos casos.",
          "Comprueba las presiones en frío con la etiqueta de la puerta y busca daños en llantas y neumáticos. Si vibra mucho o ves un daño, pide cita antes de volver a la autopista.",
        ],
      },
      {
        titulo: "Pintura",
        parrafos: [
          "Algunos dueños cuentan pintura desprendida junto a los faros, roce junto a la ventanilla triangular trasera y defectos vistos en la entrega.",
          "Haz fotos con luz rasante de faros, paragolpes, capó, tiradores y ventanilla trasera. Si se desprende o el roce avanza, pide cita con las fotos para que conste la fecha.",
        ],
      },
      {
        titulo: "Si vas a comprar uno de segunda mano",
        lista: [
          "Confirma por fecha de fabricación y bastidor que es un Juniper, no solo por la matrícula.",
          "Pide el VIN, mira las llamadas abiertas y pregunta por visitas repetidas al taller por ruidos.",
          "Pruébalo en frío y sin música, a 20-40 km/h sobre juntas y badenes, y frena hasta parar.",
          "En autopista, mira si vibra hacia 110-120 km/h y si va recto con el volante centrado.",
          "De día, revisa la pintura junto a los faros y la ventanilla trasera, y busca señales de repintado.",
          "Si el vendedor no te deja probarlo ni te da el VIN, desconfía.",
        ],
      },
    ],
    aviso: "Lo de golpeteo, frenos, vibraciones y pintura son quejas de foros. No son defectos probados ni dicen cuántos coches lo tienen.",
    preguntas: [
      { pregunta: "¿Tengo que preocuparme si mi Juniper va bien?", respuesta: "No. Comprueba el VIN en el buscador de Tesla, mantén el software al día y mira que se enciendan las dos luces de marcha atrás." },
      { pregunta: "¿La campaña de los contactores afecta a mi coche en España?", respuesta: "Es una campaña de Estados Unidos. Para un coche europeo manda lo que diga el buscador oficial de Tesla con tu VIN." },
      { pregunta: "¿Un chirrido de frenos es una avería?", respuesta: "No siempre. En frío y con humedad puede ser solo ruido. Si el coche frena peor, el pedal va raro, sale un testigo o el desgaste es irregular, pide cita sin esperar." },
    ],
    fuentes: [
      { texto: "Boletín de Tesla SB-25-17-011", url: "https://static.nhtsa.gov/odi/rcl/2025/RCRIT-25V658-6790.pdf" },
      { texto: "Antipinzamiento, copia del registro británico", url: "https://carsmultiverse.com/uk-recall/r-2025-350/" },
      { texto: "Contactores, NHTSA 25V690", url: "https://static.nhtsa.gov/odi/rcl/2025/RCLRPT-25V690-9693.pdf" },
      { texto: "Buscador de llamadas a revisión de Tesla", url: "https://service.tesla.com/es-ES/vin-recall-search" },
      { texto: "Golpeteo, foro TFF", url: "https://tff-forum.de/t/model-y-standard-rwd-2026-fahrwerk-poltert-vorne/433139?page=4" },
      { texto: "Frenos, foro TFF", url: "https://tff-forum.de/t/bremsen-quietschen/261399?page=14" },
      { texto: "Vibraciones, foro TFF", url: "https://tff-forum.de/t/reifen-und-raeder-des-model-y-2025/398676?page=5" },
      { texto: "Pintura, foro TFF", url: "https://tff-forum.de/t/lack-loest-sich-ab/429144" },
    ],
    relacionados: ["model-y-juniper-diferencias", "codigos-de-error-tesla", "reiniciar-tesla"],
    enlaces: [{ ruta: "/modelo/model-y", texto: "Accesorios para el Model Y" }],
  },
];
