import { F } from "./fuentes";
import type { Tema } from "./tipos";

/** Problemas al cargar que no son un código concreto. */
export const TEMAS_CARGA: Tema[] = [
  {
    slug: "tesla-no-carga",
    grupo: "carga",
    icono: "⚡",
    nombre: "Mi Tesla no carga",
    titulo: "Mi Tesla no carga: causas y qué probar primero",
    h1: "Mi Tesla no carga: qué probar, por orden",
    descripcion: "Qué mirar si un Tesla no carga en casa, en un poste o en el Supercargador: luz del puerto, límite, programación, enchufe y cable.",
    respuesta: [
      "Mira primero la luz del puerto y el mensaje de la pantalla. Muchas veces es algo tonto: una carga programada, el límite ya alcanzado o el cable mal metido.",
      "La prueba que más aclara es cargar en otro sitio. Si allí carga, el problema está en tu enchufe o tu cargador, no en el coche.",
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Saca el conector y vuelve a meterlo hasta el fondo.", "En Controles > Carga, mira el límite: si pone 80 % y ya está al 80 %, no cargará.", "Comprueba que no haya una carga programada para más tarde.", "Mira si hay agua, hielo o suciedad en el puerto o en el conector.", "En casa: revisa el diferencial, prueba otro enchufe y quita alargadores.", "En un poste: puede pedir app, tarjeta o pago antes de dar corriente.", "Reinicia la pantalla y prueba otra vez.", "Prueba en otro cargador, si puedes en un Supercargador."] },
    aviso: "Si huele a quemado, el enchufe está muy caliente o ves el cable dañado, para, corta la luz de esa línea y llama a un electricista.",
    secciones: [
      { titulo: "Carga, pero muy lento", lista: ["Batería fría: los primeros minutos van despacio. Pon el Supercargador como destino para que llegue templada.", "Batería muy llena: a partir del 80 % baja mucho la potencia.", "Supercargador compartido: en los más antiguos, dos coches en postes con el mismo número se reparten la potencia.", "En casa, el coche recuerda la corriente que pusiste en esa ubicación. Mira que no la bajaras un día."] },
      { titulo: "Si en la pantalla sale un código", parrafos: ["Los que empiezan por CP, CC, UMC o PCS son de carga, y muchos apuntan al cargador y no al coche. Los tienes explicados en la lista de códigos de error."] },
    ],
    preguntas: [
      { pregunta: "¿Por qué carga en el Supercargador y no en casa?", respuesta: "Porque son dos caminos distintos: el Supercargador va directo a la batería, y en casa trabaja el cargador interno del coche. Prueba en otro punto de alterna: si tampoco carga, pide cita en la app." },
      { pregunta: "¿Por qué salta el diferencial al enchufarlo?", respuesta: "Puede ser humedad, el cable o la propia instalación. No lo rearmes una y otra vez: que lo mire un electricista." },
      { pregunta: "¿Puede dejar de cargar por el frío?", respuesta: "Sí, al principio usa la corriente para calentar la batería, sobre todo en un enchufe normal. Dale un rato." },
    ],
    fuentes: [F.carga, F.alertasY],
    relacionados: ["luz-puerto-de-carga-tesla", "cable-de-carga-atascado-tesla", "codigos-de-error-tesla", "aviso-pcs-a019-tesla"],
    enlaces: [{ ruta: "/guias/cargar-tesla-en-enchufe-normal", texto: "Cargar en un enchufe normal: potencia y precauciones" }, { ruta: "/para/cargar-tesla-en-casa", texto: "Todo para cargar en casa" }],
    bloque: { titulo: "Cables y cargadores", categoria: "carga", buscar: "^(?!.*(hub|usb|inal[aá]mbric|alfombrilla|retr[aá]ctil)).*(cable de carga|cargador|wallbox|wall connector)" },
  },
  {
    slug: "luz-puerto-de-carga-tesla",
    grupo: "carga",
    icono: "🚦",
    nombre: "Luz del puerto de carga",
    titulo: "Luz del puerto de carga de un Tesla: cada color",
    h1: "Qué significa cada color de la luz de carga de un Tesla",
    descripcion: "Verde, azul, ámbar, blanco o rojo: qué te dice la luz del puerto de carga del Model 3 y del Model Y y qué hacer con cada una.",
    respuesta: [
      "Verde parpadeando, está cargando. Verde fijo, ha terminado. Azul, está enchufado pero aún no carga.",
      "Ámbar es que algo no encaja bien y rojo es un fallo: mira el mensaje de la pantalla.",
    ],
    tablas: [
      { titulo: "Los colores, uno a uno", nota: "Del manual de Tesla.", cabeceras: ["Luz", "Qué pasa", "Qué hacer"], filas: [["Blanca o azul claro", "La tapa está abierta y el puerto, listo", "Enchufa"], ["Azul fijo", "Conectado, pero no carga", "Mira si hay carga programada"], ["Azul parpadeando", "El coche y el cargador se están entendiendo", "Espera unos segundos"], ["Verde parpadeando", "Está cargando", "Nada. Cuanto más lento parpadea, más cerca está del límite"], ["Verde fijo", "Carga terminada", "Desenchufa cuando quieras"], ["Ámbar fijo", "El conector no está bien metido", "Sácalo y mételo hasta el fondo"], ["Ámbar parpadeando", "Carga en alterna con la corriente reducida", "Vuelve a enchufar y limpia el puerto"], ["Rojo", "Fallo: ha dejado de cargar", "Lee la alerta de la pantalla"]] },
    ],
    secciones: [{ titulo: "¿No se enciende ninguna luz?", parrafos: ["Con el coche cerrado y dormido es normal. Ábrelo y mira otra vez. Si está abierto, con el cable puesto y sigue apagada, revisa que el cargador tenga corriente."] }],
    preguntas: [
      { pregunta: "¿Por qué se queda en azul y no carga?", respuesta: "Casi siempre por una carga programada o porque el poste está esperando a que te identifiques." },
      { pregunta: "¿Dónde está el puerto de carga?", respuesta: "En la parte trasera izquierda, junto al piloto." },
      { pregunta: "¿Puedo dejarlo enchufado en verde fijo?", respuesta: "En casa, sí. En un Supercargador muévelo: Tesla cobra por ocupar la plaza cuando está muy llena." },
    ],
    fuentes: [F.carga],
    relacionados: ["tesla-no-carga", "cable-de-carga-atascado-tesla", "aviso-cp-a054-tesla", "aviso-cp-a066-tesla"],
    enlaces: [{ ruta: "/guias/cargadores-y-cables-para-tesla", texto: "Cargadores y cables para Tesla" }, { ruta: "/calculadora-coste-carga-tesla", texto: "Calculadora del coste de carga" }],
    bloque: { titulo: "Cables y cargadores", categoria: "carga", buscar: "^(?!.*(hub|usb|inal[aá]mbric|alfombrilla|retr[aá]ctil)).*(cable de carga|cargador|wallbox|wall connector)" },
  },
  {
    slug: "cable-de-carga-atascado-tesla",
    grupo: "carga",
    icono: "🪢",
    nombre: "Cable de carga atascado",
    titulo: "Cable de carga atascado en un Tesla: cómo sacarlo",
    h1: "Cómo sacar un cable de carga atascado en un Tesla",
    descripcion: "Qué hacer si el cable no sale del puerto de carga: pararla, abrir el coche, descongelar y usar el tirador manual del maletero.",
    respuesta: [
      "Para la carga en la pantalla o en la app, abre el coche y toca Desbloquear puerto de carga. Tira del conector recto, sin hacer palanca.",
      "Si no sale, hay un tirador manual dentro del maletero, en el lado izquierdo.",
    ],
    pasos: { titulo: "Con el tirador manual", lista: ["Comprueba en la pantalla que no está cargando.", "Abre el maletero trasero y busca el cable de liberación en la moldura del lado izquierdo, a la altura del puerto.", "Tira de él hacia abajo.", "Solo después, saca el conector del puerto. Nunca las dos cosas a la vez."] },
    aviso: "No uses el tirador mientras el coche carga ni si ves cables naranjas al aire: hay riesgo de descarga.",
    secciones: [
      { titulo: "Si está helado", parrafos: ["Pulsa Descongelar en la app y dale entre 30 y 45 minutos. No eches agua caliente: se vuelve a helar y empeora."] },
      { titulo: "Antes de forzar nada", lista: ["Acerca el móvil o pasa la tarjeta: con el coche cerrado, el cable se queda bloqueado para que no te lo quiten.", "Empuja un poco hacia dentro y vuelve a tirar.", "En un poste público, termina la sesión en su app: algunos sujetan su lado del cable."] },
    ],
    preguntas: [
      { pregunta: "¿Me pueden robar el cable mientras carga?", respuesta: "Con el coche cerrado el conector queda sujeto. Otra cosa es el lado del poste, que depende de cada operador." },
      { pregunta: "¿Puedo usar siempre el tirador?", respuesta: "No. Es para emergencias: Tesla avisa de que usarlo a menudo puede romperlo." },
      { pregunta: "¿Qué códigos salen con el cable bloqueado?", respuesta: "CP_a078 si parece helado y CP_a164 si el coche sigue notando el conector después de pedir que lo suelte." },
    ],
    fuentes: [F.carga, F.frio],
    relacionados: ["luz-puerto-de-carga-tesla", "tesla-no-carga", "aviso-cp-a054-tesla", "codigos-de-error-tesla"],
    enlaces: [{ ruta: "/guias/accesorios-tesla-para-invierno-frio-y-hielo", texto: "Accesorios para el frío y el hielo" }, { ruta: "/guias/cargador-y-cable-tipo-2-para-tesla-en-espana", texto: "Cable Tipo 2 para Tesla en España" }],
    bloque: { titulo: "Cables y soportes", categoria: "carga", buscar: "^(?!.*(hub|usb|inal[aá]mbric)).*(cable de carga|cable tipo 2|port[aá]til tipo 2)" },
  },
];
