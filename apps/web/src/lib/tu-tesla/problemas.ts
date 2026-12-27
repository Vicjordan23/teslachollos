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
  {
    descripcion: "Abre tu Tesla sin tarjeta con el teléfono-llave por Bluetooth, desde la app o con la llave inteligente, y qué revisar si el móvil no abre.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual Tesla Model Y, Llaves",
        url: "https://www.tesla.com/ownersmanual/2020_2024_modely/es_pr/GUID-E004FAB7-1C71-448F-9492-CACF301304D2.html"
      },
      {
        texto: "Manual Tesla Model 3, App móvil",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-F6E2CD5E-F226-4167-AC48-BD021D1FFDAB.html"
      },
      {
        texto: "SentryPro, teléfono-llave no funciona",
        url: "https://sentrypro.app/es/guides/telefono-llave-tesla-no-funciona/"
      }
    ],
    grupo: "uso",
    h1: "Cómo abrir un Tesla sin tarjeta: móvil, app y mando",
    icono: "🔑",
    nombre: "Abrir sin tarjeta",
    preguntas: [
      {
        pregunta: "¿Puedo abrir y conducir solo con el móvil, sin llevar nunca la tarjeta?",
        respuesta: "Puedes, y es lo habitual, pero no es lo recomendable. El teléfono-llave abre por Bluetooth aunque no haya cobertura; lo que necesita cobertura es el comando remoto de la app desde lejos. Si el móvil se queda sin batería, se pierde o te lo roban, la tarjeta en la cartera es el respaldo."
      },
      {
        pregunta: "¿El teléfono-llave necesita internet o cobertura?",
        respuesta: "No. Una vez configurado funciona por Bluetooth. La cobertura hace falta para los comandos remotos de la app cuando estás lejos del coche."
      },
      {
        pregunta: "¿Puedo abrir el coche de mi pareja desde mi app?",
        respuesta: "Sí, si el propietario te añade como conductor en su app y configuras tu propio teléfono-llave con tu cuenta. Cada móvil es una llave independiente y se puede borrar por separado."
      },
      {
        pregunta: "¿Y si solo se abre la puerta del conductor?",
        respuesta: "Lo más probable es que esté activado el modo de apertura de puerta del conductor. Se desactiva en Controles, Seguros."
      }
    ],
    relacionados: [
      "tarjeta-llave-tesla-no-funciona",
      "reiniciar-tesla",
      "codigos-de-error-tesla"
    ],
    respuesta: [
      "Sí, un Tesla se puede abrir sin la tarjeta llave. La forma normal es el móvil configurado como teléfono-llave: te acercas, el coche detecta su Bluetooth y las puertas se desbloquean al accionar el tirador.",
      "También puedes abrir desde la app de Tesla, con una llave inteligente si la tienes o con un Apple Watch configurado como llave. Lleva la tarjeta en la cartera como respaldo si el móvil se queda sin batería, se pierde o te lo roban."
    ],
    secciones: [
      {
        parrafos: [
          "Es la llave principal por defecto en un Model 3 o un Model Y. Una vez autenticado no necesita conexión a internet: se comunica con el coche por Bluetooth. Al alejarte, si el cierre de puertas por alejamiento está activado, el coche se bloquea solo.",
          "Ojo con dejar el móvil emparejado dentro del coche con el Bluetooth activado: es como dejarte las llaves dentro de un coche abierto, porque cualquiera que tire de un tirador exterior podrá abrir. Si tienes que dejarlo dentro, desactiva su Bluetooth antes."
        ],
        titulo: "El teléfono-llave, la llave de cada día"
      },
      {
        parrafos: [
          "Desde la pantalla de inicio de la app puedes abrir y cerrar el coche, abrir el maletero delantero y ver su ubicación. Cerca del coche, un móvil emparejado como llave puede enviar esos comandos por Bluetooth.",
          "Lejos, tanto tu móvil como el coche necesitan cobertura móvil o wifi: en un aparcamiento subterráneo sin cobertura, la app puede no llegar al coche. Por eso Tesla recomienda llevar siempre una llave física si aparcas en zonas con cobertura limitada o nula."
        ],
        titulo: "Abrir desde la app, estés donde estés"
      },
      {
        parrafos: [
          "Primero entra con la app o con la tarjeta y luego repasa el móvil: permiso de ubicación de la app en Permitir siempre, modo avión y ahorro de energía desactivados, última versión de la app, sesión iniciada como propietario o conductor y Bluetooth activado en el móvil y para la app. Deja la app abierta en segundo plano y lleva el móvil en la mano: algunas prendas y bolsos bloquean la señal.",
          "En el coche, comprueba en Controles, Seguridad, que Permitir el acceso desde el móvil está activado y en Controles, Seguros, que tu móvil sigue en la lista de llaves. El coche guarda hasta 19 llaves, pero solo se conecta a tres dispositivos a la vez entre teléfonos-llave, llaves inteligentes y relojes-llave.",
          "Si sigue sin funcionar: activa y desactiva el modo avión, reinicia la pantalla con los dos botones del volante en posición de estacionamiento y, por último, restablece el teléfono-llave en la app. Borrar el móvil de la lista y configurarlo de nuevo hazlo solo dentro del coche y con una tarjeta que funcione."
        ],
        titulo: "Si el móvil no abre el coche"
      },
      {
        parrafos: [
          "Si el móvil está sin batería, perdido o robado, la respuesta es la tarjeta llave. Si tampoco tienes tarjeta y el coche no responde a nada, puede que tenga descargada la batería de baja tensión, y eso ya es otro problema, con su propio procedimiento en el manual.",
          "Si pierdes el móvil, borra su llave cuanto antes en Controles, Seguros, confirmándolo con tu tarjeta, para que deje de tener acceso al coche."
        ],
        titulo: "Cuándo no hay atajo"
      }
    ],
    slug: "abrir-tesla-sin-tarjeta",
    tablas: [
      {
        cabeceras: [
          "Forma",
          "Qué necesitas",
          "Cobertura"
        ],
        filas: [
          [
            "Teléfono-llave",
            "Móvil emparejado como llave, Bluetooth activado",
            "No necesita internet una vez autenticado"
          ],
          [
            "App de Tesla",
            "Sesión iniciada en tu cuenta",
            "Cerca, por Bluetooth; lejos, móvil y coche con cobertura o wifi"
          ],
          [
            "Llave inteligente",
            "El mando, si lo compraste o venía con el coche",
            "No necesita cobertura"
          ],
          [
            "Apple Watch como llave",
            "Reloj configurado como llave",
            "Cierre por alejamiento si está activado"
          ]
        ],
        titulo: "Las formas de abrir sin tarjeta"
      }
    ],
    titulo: "Cómo abrir un Tesla sin tarjeta"
  },
  {
    descripcion: "Descarga la actualización de tu Tesla con el punto de acceso del móvil si la wifi no llega al garaje, y qué llega solo por conexión móvil.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual Tesla Model Y, Actualizaciones de software",
        url: "https://www.tesla.com/ownersmanual/modely/es_pr/GUID-A5A60CB3-7659-4B08-B2FD-AFD12C2D6EE1.html"
      },
      {
        texto: "SentryPro, actualización de software de Tesla",
        url: "https://sentrypro.app/es/guides/actualizacion-software-tesla/"
      }
    ],
    grupo: "uso",
    h1: "Cómo actualizar un Tesla sin wifi en casa: punto de acceso del móvil",
    icono: "🔄",
    nombre: "Actualizar sin wifi",
    preguntas: [
      {
        pregunta: "¿Puedo actualizar solo con los datos del coche, sin ninguna wifi?",
        respuesta: "Solo cuando Tesla decide enviar esa actualización por la conexión móvil, como hace con las de seguridad importantes. Para el resto, la descarga pide wifi, aunque sea la del punto de acceso de tu móvil."
      },
      {
        pregunta: "¿Sirve la wifi de un centro comercial o de un hotel?",
        respuesta: "Normalmente no: las redes que exigen aceptar condiciones o iniciar sesión en una página web no funcionan para el coche."
      },
      {
        pregunta: "¿Puedo conducir mientras se actualiza?",
        respuesta: "Mientras se descarga, sí, aunque perder la wifi puede interrumpirla. Mientras se instala, no: el coche debe permanecer aparcado y no debe usarse."
      },
      {
        pregunta: "¿Por qué a otros les ha llegado y a mí no?",
        respuesta: "El despliegue es escalonado y Tesla decide el orden. Revisa también que no tengas el icono amarillo de falta de wifi y, si quieres recibirlas antes, que tu preferencia en Controles, Software, sea Avanzada."
      }
    ],
    relacionados: [
      "reiniciar-tesla",
      "codigos-de-error-tesla",
      "tarjeta-llave-tesla-no-funciona"
    ],
    respuesta: [
      "Si la wifi de casa no llega al garaje o a la calle, no te quedas sin actualizaciones. En la mayoría de los casos la descarga necesita una red wifi, pero puede ser el punto de acceso de tu móvil.",
      "Lo que no vale es una wifi pública que obliga a aceptar unas condiciones en una página web: el coche no puede completar ese paso. Cuando Tesla lo considera necesario, algunas actualizaciones llegan por la conexión móvil del propio coche."
    ],
    secciones: [
      {
        parrafos: [
          "Aparca, activa el punto de acceso wifi del teléfono y conecta el coche desde Controles, Wi-Fi, eligiendo esa red e introduciendo la contraseña. Desde entonces el coche se reconectará solo cuando esa red esté a su alcance.",
          "Cuida la señal: la ayuda de Tesla pide wifi estable de al menos tres barras durante la descarga. Vigila tu tarifa de datos y deja el teléfono cerca del coche y con batería: si te vas con él, la descarga se interrumpe. Si la wifi de casa llega débil, un repetidor cerca de tu plaza es la otra opción."
        ],
        titulo: "La solución práctica: el punto de acceso del móvil"
      },
      {
        parrafos: [
          "Sin wifi, la mayoría de actualizaciones esperarán con el icono amarillo, pero no todas: Tesla envía algunas por la conexión móvil del coche cuando lo considera necesario, y las de seguridad importantes siguen disponibles por esa vía. No necesitas Premium Connectivity para recibir actualizaciones inalámbricas.",
          "No puedes forzar la llegada de una versión concreta. Tesla decide cómo, cuándo y dónde envía cada actualización, el despliegue es escalonado y no se envían a petición. En Controles, Software, la preferencia Avanzada hace que lleguen antes y con más frecuencia; Estándar, que recibas menos versiones y después de otros propietarios.",
          "No aplaces sin fin una ya descargada: la ventana seguirá apareciendo y Tesla advierte de que los daños por no instalarla no los cubre la garantía."
        ],
        titulo: "Qué pasa si no haces nada"
      },
      {
        parrafos: [
          "Algunas actualizaciones tardan unos 30 minutos y otras pueden llevar varias horas, así que elige un momento en el que no necesites el coche. Si programas una hora y a esa hora estás conduciendo, la instalación se cancela y habrá que volver a programarla.",
          "También existe la instalación automática a las 2:00 de la madrugada, si está activada esa opción, el coche está aparcado en la ubicación establecida como Casa y tiene más del 10 % de energía restante; la app avisa de la instalación programada.",
          "Antes de empezar, desactiva Mantener climatización encendida, Modo mascota y Modo acampada, porque con cualquiera activo no se instalan. Saca lo que puedas necesitar: durante la instalación algunas funciones, incluidos sistemas de seguridad y apertura de puertas, pueden estar desactivadas. Si está enchufado, deja de cargar hasta que termina y luego la carga se reanuda sola."
        ],
        titulo: "Instalar sin quedarte tirado"
      },
      {
        parrafos: [
          "Comprueba primero que el coche sigue conectado a la wifi. Si han pasado más de tres horas desde que empezó y la app no ha mostrado la notificación de actualización completada, reinicia la pantalla con los dos botones del volante en posición de estacionamiento; si aun así no avanza, pide una cita de servicio desde la app.",
          "Si la pantalla dice que la actualización no se completó correctamente, el manual indica esperar a la siguiente. Al terminar, lee las notas de versión en pantalla o en Controles, Software: pueden traer información de seguridad, y volver a la versión anterior no es posible."
        ],
        titulo: "Si se atasca"
      }
    ],
    slug: "actualizar-tesla-sin-wifi",
    tablas: [
      {
        cabeceras: [
          "Fase",
          "Icono",
          "Puedes conducir"
        ],
        filas: [
          [
            "Descarga en marcha",
            "Flecha verde",
            "Sí, aunque perder la wifi puede interrumpirla"
          ],
          [
            "Actualización disponible sin wifi",
            "Icono de descarga amarillo",
            "Sí, espera a tener wifi"
          ],
          [
            "Lista para instalar",
            "Reloj amarillo",
            "Instala ahora o programa la hora"
          ],
          [
            "Instalación",
            "En pantalla y en la app",
            "No, debe quedarse aparcado"
          ]
        ],
        titulo: "Descargar e instalar son dos fases"
      }
    ],
    titulo: "Cómo actualizar un Tesla sin wifi en casa"
  },
  {
    descripcion: "Pon el cargador como destino 30-45 minutos antes o usa el preacondicionamiento manual una hora antes para cargar rápido con la batería templada.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual Tesla Model Y, climas fríos",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-F907200E-A619-4A95-A0CF-94E0D03BEBEF.html"
      },
      {
        texto: "Manual Tesla Model Y, Mapas y navegación",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-01F1A582-99D1-4933-B5FB-B2F0203FFE6F.html"
      },
      {
        texto: "Movilidad Eléctrica, preacondicionamiento manual",
        url: "https://www.movilidadelectrica.es/articles/tesla-permite-controlar-manualmente-el-preacondicionamiento-de-la-bateria"
      },
      {
        texto: "Manual Tesla Model 3, App móvil",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-F6E2CD5E-F226-4167-AC48-BD021D1FFDAB.html"
      }
    ],
    grupo: "carga",
    h1: "Cómo precalentar la batería de un Tesla antes de cargar",
    icono: "🔋",
    nombre: "Precalentar la batería",
    preguntas: [
      {
        pregunta: "¿Hay un botón para precalentar la batería?",
        respuesta: "Con el software 2026.44.3.1, sí: preacondicionamiento manual en el coche y en la app. Sin esa versión, la vía es navegar hasta el cargador o calentar la cabina desde la app, que también calienta la batería si es necesario."
      },
      {
        pregunta: "¿Cuánto antes hay que empezar?",
        respuesta: "Navegando, Tesla recomienda 30-45 minutos de trayecto hasta el cargador. Con el botón manual, aproximadamente una hora antes de la carga rápida, y mantiene la temperatura 30 minutos más."
      },
      {
        pregunta: "¿Gasta mucha batería precalentar?",
        respuesta: "Gasta energía, y por eso no conviene hacerlo sin una carga rápida o una salida fría que lo justifique. Enchufado en casa, parte puede venir de la red."
      },
      {
        pregunta: "¿Sirve precalentar si el coche está enchufado en casa?",
        respuesta: "Sí, para preparar una carga rápida posterior o una salida fría. Enchufado en casa, parte de la energía de calentamiento puede venir de la red."
      }
    ],
    relacionados: [
      "reiniciar-tesla",
      "codigos-de-error-tesla",
      "tarjeta-llave-tesla-no-funciona"
    ],
    respuesta: [
      "En invierno, un Tesla que llega frío a un cargador rápido carga más despacio al principio: la batería limita la potencia hasta alcanzar una temperatura adecuada. Precalentarla, lo que Tesla llama preacondicionar, sirve para llegar listo y no perder tiempo enchufado.",
      "La forma más sencilla sigue siendo poner el cargador como destino en el navegador del coche. Con el software más reciente también se puede iniciar a mano desde el coche o la app."
    ],
    secciones: [
      {
        parrafos: [
          "Si usas el Planificador de ruta o pones un Supercargador como destino, el coche prepara la batería automáticamente durante el trayecto para que al llegar esté a temperatura óptima y la carga sea más rápida.",
          "También funciona con cargadores rápidos de terceros: búscalo en el navegador del coche y selecciónalo como destino, y el vehículo lo reconocerá como cargador rápido y preacondicionará en consecuencia, según el manual.",
          "El truco está en el tiempo. Con el Planificador de ruta hacia una ubicación de carga de Tesla, Tesla recomienda navegar durante al menos 30-45 minutos antes de llegar para garantizar temperatura y condiciones óptimas. Si el cargador está a diez minutos de casa, ese margen no existe y la batería puede seguir fría al enchufar.",
          "Es normal oír ruidos generando calor y que parte de la energía se dedique a calentar la batería: no es una avería."
        ],
        titulo: "La forma automática: navegar hasta el cargador"
      },
      {
        parrafos: [
          "La actualización 2026.44.3.1 añadió el preacondicionamiento manual de la batería en Model 3 y Model Y, disponible en todo el mundo según las notas de versión recogidas por la prensa especializada. Se inicia en el coche o desde la app de Tesla, en el apartado de carga, con la app 4.63.0 o posterior, incluso antes de subirte.",
          "Tesla recomienda activarlo aproximadamente una hora antes de la carga rápida; al alcanzar la temperatura óptima la mantiene 30 minutos más. El tiempo real depende del frío exterior y de la batería. Enchufado en casa, parte de la energía puede venir de la red.",
          "Como el despliegue es por fases, puede que tu coche aún no lo tenga: hace falta el software del vehículo, no solo la app."
        ],
        titulo: "La forma manual, con el software reciente"
      },
      {
        parrafos: [
          "Para el día a día, el manual recomienda calentar cabina y batería antes de iniciar la marcha en climas fríos, porque ayuda al rendimiento y a la autonomía.",
          "Con Programar, en la pantalla de carga o de climatización, el coche deja cabina y batería listas a la hora elegida. Si está enchufado, además usa la red en vez de la batería para mantener la temperatura.",
          "Al calentar la cabina desde la app, también se calienta la batería de alta tensión si es necesario. Las líneas rojas onduladas junto al icono de batería indican que se está calentando. Deshelar vehículo, desde la app, derrite nieve y hielo y también calienta la batería si hace falta.",
          "Tesla recomienda activar el climatizador 30-45 minutos antes de salir; la app avisa al alcanzar la temperatura. El copo de nieve azul indica energía no disponible por el frío y carga limitada: desaparece al calentar la batería."
        ],
        titulo: "Precalentar antes de salir de casa"
      },
      {
        parrafos: [
          "Precalentar consume energía: para trayectos cortos sin carga rápida después es acondicionamiento de más. Precalienta pensando en una carga rápida o en una salida fría, no por costumbre.",
          "Si llegas sin precalentar, cargará más lento al principio y acelerará al calentarse enchufada."
        ],
        titulo: "Cuándo no merece la pena"
      }
    ],
    slug: "precalentar-bateria-tesla",
    tablas: [
      {
        cabeceras: [
          "Situación",
          "Qué hacer",
          "Antelación"
        ],
        filas: [
          [
            "Viaje con parada en Supercargador",
            "Ponerlo como destino en el navegador",
            "30-45 min de trayecto"
          ],
          [
            "Cargador rápido de terceros",
            "Buscarlo y seleccionarlo como destino",
            "Seleccionarlo como destino"
          ],
          [
            "Cargador cerca de casa, batería fría",
            "Preacondicionamiento manual, software 2026.44.3.1",
            "Una hora antes, aproximadamente"
          ],
          [
            "Salida diaria en invierno",
            "Programar salida o climatización en la app",
            "30-45 min antes"
          ]
        ],
        titulo: "Qué hacer según la situación"
      }
    ],
    titulo: "Cómo precalentar la batería de un Tesla"
  },
  {
    slug: "problemas-conocidos-model-3-hasta-2023",
    grupo: "problemas",
    icono: "🔎",
    nombre: "Problemas del Model 3 hasta 2023",
    titulo: "Problemas conocidos del Model 3 hasta 2023",
    h1: "Problemas conocidos del Model 3 hasta 2023: qué mirar y cuándo pedir cita",
    descripcion: "Llamadas a revisión del Model 3 pre-Highland en Europa, quejas repetidas de propietarios y qué revisar en casa y al comprar uno de segunda mano.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    respuesta: [
      "El Model 3 anterior al Highland acumula muchas campañas, la mayoría de software resueltas por actualización. Comprueba tu VIN con Tesla e instala las actualizaciones pendientes. Las quejas repetidas son cinco: crujidos delanteros, condensación en pilotos, batería auxiliar, calefacción irregular y pintura en taloneras."
    ],
    tablas: [
      {
        titulo: "Llamadas a revisión",
        cabeceras: [
          "Campaña",
          "Coches",
          "Qué pasa",
          "Solución"
        ],
        filas: [
          [
            "Pinzas de freno, SB-21-33-002",
            "Fabricados del 16-12-2018 al 17-01-2021; 529 en Alemania (Model 3 y Y)",
            "Fijaciones de las pinzas a las manguetas posiblemente sin el par correcto",
            "Comprobar el par y apretar si hay fijaciones flojas o ausentes"
          ],
          [
            "Anclajes de cinturón, SB-21-20-001",
            "Fabricados del 06-07-2018 al 29-03-2021; 155 en Alemania (Model 3 y Y)",
            "Anclajes de cinturón posiblemente defectuosos",
            "Inspección y sustitución si procede"
          ],
          [
            "Brazo lateral delantero, SB-21-31-003",
            "Fabricados del 03-01-2019 al 04-06-2021; 77 en Alemania (Model 3 y Y)",
            "El elemento del brazo lateral al subchasis puede aflojarse o soltarse",
            "Comprobación por VIN con Tesla"
          ],
          [
            "Dirección dura con frío, SB-24-32-001",
            "Fabricados en 2022; 11.633 en Alemania (Model 3 y Y)",
            "Dirección dura o entrecortada con frío",
            "Actualización de software"
          ],
          [
            "Pérdida de asistencia de dirección, SB-25-00-004",
            "Fabricados del 28-02-2023 al 11-10-2023; 39.200 en Alemania (Model 3 y Y)",
            "Pérdida de asistencia tras una parada, con aviso previo",
            "Actualización de software"
          ],
          [
            "Cámara trasera, SB-24-00-002",
            "Fabricados del 03-04-2023 al 22-12-2023; 3.353 en Alemania",
            "Pérdida de la imagen de la cámara trasera",
            "Actualización 2023.44.30.7 o posterior"
          ],
          [
            "Cámara trasera por cortocircuito, SB-25-00-001",
            "Fabricados del 25-01-2023 al 16-12-2024 (Model 3, S, X e Y)",
            "La cámara trasera puede fallar por un cortocircuito al encender el coche",
            "Actualización de software"
          ]
        ],
        nota: "Estas son las campañas de taller o de seguridad más relevantes; las cifras son el total de la campaña en Alemania y en varias incluyen también el Model Y. Hubo además campañas europeas de software (eCall, procesadores, carril, peatones, cinturón, pilar B, neumáticos). Las de Estados Unidos (bomba de calor, Autosteer, capó) no se dan por aplicables a un coche europeo. Manda el VIN."
      }
    ],
    secciones: [
      {
        titulo: "Crujidos delanteros",
        parrafos: [
          "Hay casos de coches de 2018 a 2021 que crujen delante a baja velocidad en badenes, adoquines y giros; varios se resolvieron con brazos superiores y hay un silentblock del brazo inferior deteriorado a los 74.000 km. Graba vídeo girando despacio y en un badén, con y sin freno. Con holgura clara o cambio de trayectoria, pide cita sin esperar."
        ]
      },
      {
        titulo: "Condensación en pilotos traseros",
        parrafos: [
          "Gotitas por dentro tras lluvia o lavado, ya descritas en coches en 2020. Haz fotos fechadas tras el lavado y horas después: el vaho ligero que desaparece puede ser normal; agua acumulada o luz afectada es motivo de servicio."
        ]
      },
      {
        titulo: "Batería auxiliar de 12 V",
        parrafos: [
          "En los coches con batería de plomo, anteriores al cambio a litio hacia finales de 2021, hay avisos de sustitución, fallos sin aviso y avisos repetidos con baterías genéricas. No te fíes solo de la fecha: el tipo se ve en Controles > Software > Información adicional del vehículo. Si aparece el aviso de batería degradada, no lo dejes: el manual indica sustituirla lo antes posible, y mientras tanto el software no se actualiza."
        ]
      },
      {
        titulo: "Calefacción irregular",
        parrafos: [
          "En coches con bomba de calor, con casos de 2021 y 2022, hay propietarios que precalientan bien pero luego les entra aire frío en marcha. Anota temperatura, consigna, minutos hasta el frío y avisos, y prueba el desempañado; si no es eficaz, pide cita sin esperar."
        ]
      },
      {
        titulo: "Pintura en taloneras",
        parrafos: [
          "Descascarillado que deja ver la capa antigravilla, a veces al lavar a presión, con garantía variable según el caso: unos repintados en garantía y otros denegados. Revisa taloneras, pasos de rueda y borde trasero de puertas con luz rasante y fotografía pronto cualquier desprendimiento."
        ]
      },
      {
        titulo: "Al comprar un Model 3 hasta 2023 de segunda mano",
        parrafos: [
          "Pide el VIN y comprueba con Tesla campañas abiertas y completadas. Pide historial de brazos, batería auxiliar con tipo y fecha, pilotos, bomba de calor y repintados de taloneras.",
          "Prueba en frío y a baja velocidad: dirección, badenes y giros, frenada sin tirones, climatización y desempañado. Revisa taloneras, pilotos, maletero seco, neumáticos, frenos y carga. Pide justificantes de rotación (10.000 km), revisión del líquido de frenos (cada 4 años) y filtro de cabina (2 años)."
        ]
      }
    ],
    aviso: "Son quejas de foros, no defectos probados ni cifras de afectados.",
    preguntas: [
      {
        pregunta: "¿Tengo que preocuparme si mi Model 3 va bien?",
        respuesta: "No. Comprueba el VIN, mantén el software al día y atiende los avisos de batería auxiliar y de dirección si aparecen."
      },
      {
        pregunta: "¿Las campañas de Estados Unidos afectan a mi coche en España?",
        respuesta: "Son campañas estadounidenses. Para un coche europeo manda lo que Tesla confirme para tu VIN."
      },
      {
        pregunta: "¿La condensación en un piloto es una avería?",
        respuesta: "El vaho ligero que desaparece puede ser normal. Gotas persistentes, agua acumulada o luz afectada sí son motivo de servicio."
      }
    ],
    fuentes: [
      {
        texto: "EU Safety Gate A12/01056/21",
        url: "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10004135"
      },
      {
        texto: "EU Safety Gate A12/01054/21",
        url: "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10004136"
      },
      {
        texto: "EU Safety Gate A12/01806/21",
        url: "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10004983"
      },
      {
        texto: "EU Safety Gate A12/01807/21",
        url: "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10004982"
      },
      {
        texto: "Reproducción de datos Safety Gate",
        url: "https://motoro.ch/en/fiche-technique/tesla/model-3/1td801"
      },
      {
        texto: "Base de datos KBA reproducida (unidades alemanas)",
        url: "https://autokaufclever.de/rueckruf-check/tesla"
      },
      {
        texto: "NHTSA 22V-050",
        url: "https://static.nhtsa.gov/odi/rcl/2022/RCLRPT-22V050-5142.PDF"
      },
      {
        texto: "NHTSA 23V-838",
        url: "https://static.nhtsa.gov/odi/rcl/2023/RCAK-23V838-3395.pdf"
      },
      {
        texto: "NHTSA 24V-554",
        url: "https://static.nhtsa.gov/odi/rcl/2024/RCLRPT-24V554-6569.PDF"
      },
      {
        texto: "Manual Model 3 2017–2023, mantenimiento/servicio",
        url: "https://www.tesla.com/ownersmanual/2017_2023_model3/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Manual Model 3 2017–2023, alertas",
        url: "https://www.tesla.com/ownersmanual/2017_2023_model3/es_es/GUID-9A3F0F72-71F4-433D-B68B-0A472A9359DF.html"
      },
      {
        texto: "Manual Model 3 actual, criterio condensación luces (solo ese criterio)",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-1C209641-AA23-47AC-B0D1-3FE3779CF222.html"
      },
      {
        texto: "Guía batería baja tensión (tipo plomo/litio y dónde comprobarlo)",
        url: "https://sentrypro.app/es/guides/bateria-12v-tesla/"
      },
      {
        texto: "Búsqueda oficial Tesla de llamadas a revisión por VIN",
        url: "https://service.tesla.com/es-PR/vin-recall-search"
      },
      {
        texto: "Crujidos delanteros: brazos superiores y silentblocks",
        url: "https://foro.clubtesla.es/index.php?topic=6863.0"
      },
      {
        texto: "Crujidos delanteros: brazos superiores y silentblocks (2)",
        url: "https://tff-forum.de/t/querlenker-quietschen-knarzen/34168?page=32"
      },
      {
        texto: "Crujidos delanteros: brazos superiores y silentblocks (3)",
        url: "https://teslamotorsclub.com/tmc/threads/squeak-groan-from-front-of-m3.263950/"
      },
      {
        texto: "Condensación en pilotos traseros",
        url: "https://foro.clubtesla.es/index.php?msg=83775"
      },
      {
        texto: "Condensación en pilotos traseros (2)",
        url: "https://foro.clubtesla.es/index.php?topic=7080.0%3Bprev_next%3Dnext"
      },
      {
        texto: "Condensación en pilotos traseros (3)",
        url: "https://tff-forum.de/t/kondenswasser-in-rueckleuchten-garantie/86232"
      },
      {
        texto: "Batería auxiliar 12 V de plomo (2)",
        url: "https://foro.clubtesla.es/index.php?topic=8852.msg142826"
      },
      {
        texto: "Batería auxiliar 12 V de plomo (3)",
        url: "https://tff-forum.de/t/austausch-12-volt-batterie/319109?page=26"
      },
      {
        texto: "Calefacción irregular",
        url: "https://tff-forum.de/t/kalte-luft-nach-10-minuten/271650"
      },
      {
        texto: "Calefacción irregular (2)",
        url: "https://tff-forum.de/t/heizung-wird-bei-der-fahrt-kaelter/310238"
      },
      {
        texto: "Calefacción irregular (3)",
        url: "https://teslamotorsclub.com/tmc/threads/heating-system-unavailable-or-limited.253002/"
      },
      {
        texto: "Pintura que se levanta en taloneras (2)",
        url: "https://tff-forum.de/t/lack-an-schwellern-blaettert-ab/28959?page=26"
      },
      {
        texto: "Pintura que se levanta en taloneras (3)",
        url: "https://teslamotorsclub.com/tmc/threads/model-3-rocker-panel-paint-peeling-off.193744/"
      }
    ],
    relacionados: [
      "problemas-conocidos-model-y-juniper",
      "codigos-de-error-tesla",
      "reiniciar-tesla"
    ]
  },
  {
    slug: "problemas-conocidos-model-3-highland",
    grupo: "problemas",
    icono: "🔎",
    nombre: "Problemas del Model 3 Highland",
    titulo: "Problemas conocidos del Model 3 Highland",
    h1: "Problemas conocidos del Model 3 Highland: qué mirar y cuándo pedir cita",
    descripcion: "Llamadas a revisión del Model 3 Highland en Europa, quejas repetidas de propietarios y qué revisar en casa y al comprar uno de segunda mano.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    respuesta: [
      "No hay motivo de alarma general con el Highland, el Model 3 renovado de 2024 en adelante. Sí hay campañas europeas según fecha de fabricación y equipamiento, casi todas por software, y cuatro quejas repetidas: vibraciones y crujidos del volante, crujido del asiento y limpiaparabrisas irregular. Primero: comprueba tu VIN en Tesla e instala las actualizaciones pendientes."
    ],
    tablas: [
      {
        titulo: "Llamadas a revisión",
        cabeceras: [
          "Campaña",
          "Coches",
          "Qué pasa",
          "Solución"
        ],
        filas: [
          [
            "Airbag lateral, SB-26-00-006",
            "Model 3 Premium de origen China, del 30-06-2024 al 08-05-2026",
            "En un impacto lateral contra un poste, la fuerza sobre el hombro puede superar el límite reglamentario",
            "Actualización OTA de la estrategia de despliegue del airbag lateral"
          ],
          [
            "Cámara trasera, SB-25-00-001",
            "Model 3 de los años modelo 2024-2025 con ciertos ordenadores HW4, en Europa y otras regiones",
            "Al arrancar puede cortocircuitarse una placa del ordenador y perderse la imagen trasera",
            "Software 2024.44.25.3 o 2024.45.25.6 o posterior e inspección; sustitución del ordenador solo si no aparece la imagen trasera y constan las alertas VCFRONT_a233 o VCFRONT_a234"
          ],
          [
            "Testigo de presión TPMS, SB-24-00-018",
            "Model 3 e Y fabricados del 09-01-2018 al 21-11-2024",
            "El testigo de presión puede no permanecer encendido entre ciclos",
            "Actualización OTA"
          ],
          [
            "Cámara del pilar B, SB-24-00-015",
            "Model 3 del año modelo 2024 fabricados del 01-04-2023 al 07-08-2024",
            "Error de software en el sistema de cámaras del pilar B con desviación del reglamento UNECE R79 en cambios automáticos de carril",
            "Actualización OTA"
          ],
          [
            "Cierre del capó delantero, SB-24-00-012",
            "Model 3 de 2021-2024, también en Europa",
            "El cierre puede no detectar el capó abierto y no avisar al circular",
            "Software 2024.20.3 o posterior, o la versión de fábrica 2024.20.100"
          ],
          [
            "Cumplimiento GSR europeo, SB-24-00-014",
            "Model 3 de 2024 en Europa con hardware HW4",
            "El software puede no cumplir plenamente el reglamento europeo de seguridad general (GSR)",
            "Actualizar a 2024.20.9.1 o posterior, o la versión de fábrica 2024.20.100"
          ]
        ],
        nota: "Ser de 2024 en adelante no significa estar en todas: manda fabricación, equipamiento y VIN. Mantén el software al día; si la cámara trasera se queda en negro repetidamente tras actualizar y limpiar, pide cita citando su campaña. Las campañas estadounidenses de contactores y tornillos del respaldo no se dan por aplicables a un coche europeo."
      }
    ],
    secciones: [
      {
        titulo: "Vibraciones en el volante en autopista",
        parrafos: [
          "Vibración fina entre 90 y 125 km/h, variable con neumático, presión y temperatura del neumático. Mide presiones en frío según la etiqueta de la puerta y busca desgaste, bultos o cortes. Si persiste tras calentar el neumático, equilibrado; con desgaste desigual o desvío, alineado."
        ]
      },
      {
        titulo: "Crujidos del volante",
        parrafos: [
          "Crujidos plásticos al agarrar, empujar o girar, a veces según la temperatura; en algunos casos volvieron tras ajustes o cambio de volante. Graba el ruido con temperatura, velocidad y maniobra. Con holgura, no esperes."
        ]
      },
      {
        titulo: "Crujido del asiento del conductor",
        parrafos: [
          "Ruido tipo «cama vieja» en el respaldo al apoyarse, en glorietas o al mover el asiento. Prueba en parado y marcha lenta, con y sin entrada fácil, comparando ambos asientos, y graba el ruido anotando la posición. Con holgura, cita sin esperar."
        ]
      },
      {
        titulo: "Limpiaparabrisas automático irregular",
        parrafos: [
          "Respuestas tardías, barridos fantasma y paso a manual, delicado sin palanca tradicional. Practica en parado el botón y la rueda del volante, revisa escobillas, líquido y limpieza de cámaras. Si falla repetidamente con luna limpia y software al día, cita con vídeo de un acompañante."
        ]
      },
      {
        titulo: "Al comprar un Highland de segunda mano",
        parrafos: [
          "Confirma que es Highland por fabricación y bastidor, no solo matrícula. Pide el VIN, campañas, software e historial, sobre todo volante, ordenador, asiento, neumáticos y alineados, y pregunta si vibraciones o crujidos volvieron.",
          "Prueba entre 90 y 120 km/h con presiones correctas: hormigueo en volante, asiento y suelo; en glorietas, crujido del asiento. Prueba volante en parado, ambos asientos, cámara trasera varias veces, neumáticos sin desgaste interior, presiones y testigo, limpiaparabrisas, botones y carga. Garantía y transferencia de cuenta por escrito antes de pagar. Sin pruebas ni VIN, cautela."
        ]
      }
    ],
    aviso: "Son quejas de foros, no defectos probados ni cifras de afectados. En el asiento y el limpiaparabrisas los hilos mezclan propietarios Highland con otros de versiones anteriores, así que tómalos como pista de qué probar, no como patrón exclusivo del Highland.",
    preguntas: [
      {
        pregunta: "¿Tengo que preocuparme si mi Highland va bien?",
        respuesta: "No. Comprueba el VIN en el buscador de Tesla y mantén el software al día: con eso cubres las campañas conocidas, casi todas por OTA."
      },
      {
        pregunta: "¿Las campañas de contactores y respaldo afectan a mi coche en España?",
        respuesta: "Son campañas de Estados Unidos. Para un coche europeo manda lo que diga el buscador oficial de Tesla con tu VIN."
      },
      {
        pregunta: "¿Cuándo pido cita sin esperar?",
        respuesta: "Ante una alerta de seguridad persistente, cámara trasera en negro repetida, testigo TPMS parpadeando al arrancar, presión muy baja, holgura en volante o asiento, o síntomas de frenos, dirección, cinturones o airbags."
      }
    ],
    fuentes: [
      {
        texto: "Airbag lateral SB-26-00-006 / Safety Gate SR/02850/26 / KBA 16992R",
        url: "https://llamadarevision.es/alerta/tesla-sr-02850-26/"
      },
      {
        texto: "Airbag lateral SB-26-00-006 / Safety Gate SR/02850/26 / KBA 16992R (2)",
        url: "https://www.adac.de/news/auto-rueckruf-tesla-model-3-airbag"
      },
      {
        texto: "Airbag lateral SB-26-00-006 / Safety Gate SR/02850/26 / KBA 16992R (3)",
        url: "https://autokaufclever.de/rueckruf-check/tesla"
      },
      {
        texto: "Cámara trasera SB-25-00-001 / KBA 14809R",
        url: "https://service.tesla.com/docs/ServiceBulletins/External/SB/SB-25-00-001_Update_Vehicle_Software_Or_Replace_Car_Computer_To_Correct_Loss_Of_Rearview_Display_R2.pdf"
      },
      {
        texto: "TPMS SB-24-00-018 / KBA 14692R",
        url: "https://car-recalls.eu/tesla-model-y-model-3-tyre-pressure-monitoring-system-malfunction-kba/"
      },
      {
        texto: "Cámara pilar B SB-24-00-015 / KBA 14230R (2)",
        url: "https://static.nhtsa.gov/odi/frcl/2024/FRCL-24F195-0001.pdf"
      },
      {
        texto: "Capó SB-24-00-012",
        url: "https://service.tesla.com/docs/ServiceBulletins/External/SB/SB-24-00-012_Update_Vehicle_Software_To_Rectify_Frunk_Latch_Status_Functionality.pdf"
      },
      {
        texto: "GSR SB-24-00-014",
        url: "https://service.tesla.com/docs/ServiceBulletins/External/SB/SB-24-00-014_Update_Vehicle_Software_to_Ensure_GSR_Compliance.pdf"
      },
      {
        texto: "GSR SB-24-00-014 (2)",
        url: "https://static.nhtsa.gov/odi/frcl/2024/FRCL-24F191-0001.pdf"
      },
      {
        texto: "Solo EE. UU. contactores NHTSA 25V690",
        url: "https://static.nhtsa.gov/odi/rcl/2025/RCLRPT-25V690-9693.pdf"
      },
      {
        texto: "Solo EE. UU. respaldo SB-25-13-003",
        url: "https://service.tesla.com/docs/ServiceBulletins/External/SB/SB-25-13-003_Inspect_1st_Row_Seatback_Fastener_Torque.pdf"
      },
      {
        texto: "Buscador oficial Tesla de llamadas a revisión por VIN",
        url: "https://service.tesla.com/es-PR/vin-recall-search"
      },
      {
        texto: "Manual software",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-A5A60CB3-7659-4B08-B2FD-AFD12C2D6EE1.html"
      },
      {
        texto: "Manual mantenimiento/servicio",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Manual neumáticos/TPMS",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-94F63B13-EA2C-45D9-83AB-5DCA6295D587.html"
      },
      {
        texto: "Manual limpieza (incluye limpieza de cámaras exteriores)",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-65384C1F-86F2-44E8-A8BC-8A12E7E00A40.html"
      },
      {
        texto: "Vibraciones volante",
        url: "https://foro.clubtesla.es/index.php?msg=228450"
      },
      {
        texto: "Vibraciones volante (2)",
        url: "https://foro.clubtesla.es/index.php?msg=230899"
      },
      {
        texto: "Vibraciones volante (3)",
        url: "https://foro.clubtesla.es/index.php?topic=13811.0"
      },
      {
        texto: "Crujidos volante",
        url: "https://foro.clubtesla.es/index.php?msg=209439"
      },
      {
        texto: "Crujidos volante (2)",
        url: "https://foro.clubtesla.es/index.php?topic=12327.0"
      },
      {
        texto: "Crujidos volante (3)",
        url: "https://foro.clubtesla.es/index.php?topic=12327.msg307594"
      },
      {
        texto: "Crujidos volante (4)",
        url: "https://foro.clubtesla.es/index.php?topic=12327.msg311165"
      },
      {
        texto: "Crujido asiento",
        url: "https://foro.clubtesla.es/index.php?msg=193206"
      },
      {
        texto: "Crujido asiento (2)",
        url: "https://foro.clubtesla.es/index.php?topic=9477.msg189184"
      },
      {
        texto: "Crujido asiento (3)",
        url: "https://foro.clubtesla.es/index.php?topic=9566.15"
      },
      {
        texto: "Limpiaparabrisas (3)",
        url: "https://foro.clubtesla.es/index.php?topic=8901.msg150641"
      }
    ],
    relacionados: [
      "problemas-conocidos-model-3-hasta-2023",
      "codigos-de-error-tesla",
      "reiniciar-tesla"
    ]
  },
  {
    slug: "problemas-conocidos-model-y-hasta-2024",
    grupo: "problemas",
    icono: "🔎",
    nombre: "Problemas del Model Y hasta 2024",
    titulo: "Problemas conocidos del Model Y hasta 2024",
    h1: "Problemas conocidos del Model Y hasta 2024: qué mirar y cuándo pedir cita",
    descripcion: "Llamadas a revisión del Model Y anterior al Juniper en Europa, quejas repetidas de propietarios y qué revisar en casa y al comprar uno de segunda mano.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    respuesta: [
      "No hay motivo de alarma general con el Model Y anterior al Juniper, pero sí bastantes campañas: 17 europeas de la KBA alemana más una de conformidad europea. La mayoría se cierran por software; unas pocas exigen taller. Primero: comprueba tu VIN en el buscador oficial de Tesla e instala las actualizaciones pendientes."
    ],
    tablas: [
      {
        titulo: "Llamadas a revisión",
        cabeceras: [
          "Campaña",
          "Coches",
          "Qué pasa",
          "Solución"
        ],
        filas: [
          [
            "Frenos y cinturones, SB-21-33-002 y SB-21-20-001",
            "Primeros Model 3/Y",
            "Pinzas o fijaciones de cinturón mal apretadas o defectuosas",
            "Inspeccionar; reapretar o sustituir"
          ],
          [
            "Suspensión, SB-21-31-003",
            "Model 3/Y 2019-2021",
            "Componentes de suspensión mal atornillados",
            "Confirmar la actuación para tu VIN"
          ],
          [
            "Manguetas, SB-21-31-004",
            "Model Y 2020-2021",
            "Manguetas que pueden deformarse o romperse",
            "Inspección, con prueba de dureza, y sustitución si procede"
          ],
          [
            "Dirección dura con frío, SB-24-32-001",
            "Model 3/Y 2022-2023 europeos, incluida España",
            "Dirección dura o entrecortada con frío",
            "OTA, con software 2023.36 o posterior"
          ],
          [
            "Pérdida de asistencia, SB-25-00-004",
            "Model 3/Y 28-02-2023 a 11-10-2023",
            "Pérdida de asistencia tras parar, con aviso",
            "OTA; con software 2023.38.4 o posterior no hace falta cita"
          ],
          [
            "Piloto trasero, SB-23-17-010",
            "Model Y",
            "La tercera luz de freno puede apagar el piloto derecho",
            "Sustituir el piloto"
          ],
          [
            "Soldaduras del asiento, SB-24-13-003",
            "Model Y 22-06-2022 a 25-03-2024, 25 en el mundo",
            "Pueden faltar soldaduras del respaldo",
            "Inspeccionar; sustituir si procede"
          ],
          [
            "Cámara trasera, SB-25-00-001",
            "Model 3/S/X/Y 25-01-2023 a 16-12-2024",
            "Puede fallar por cortocircuito del ordenador al encender",
            "Software; si hay síntomas, sustituir el ordenador"
          ]
        ],
        nota: "Las principales a comprobar. Las cifras KBA mezclan modelos y países: para tu coche manda el VIN. El resto son de software: eCall, refrigeración de procesadores, limpiaparabrisas tras bloqueo, cambio automático de carril, aviso a peatones, aviso de cinturón, cámara del pilar B, presión de neumáticos y conformidad GSR de 2024. Las cubre el software al día. Las campañas de Estados Unidos, como la válvula de la bomba de calor o el tornillo del volante, no las des por aplicables en Europa."
      }
    ],
    secciones: [
      {
        titulo: "Crujidos delanteros",
        parrafos: [
          "Ruido de cama vieja o clics al girar y en badenes. Tesla cambió en garantía los brazos inferiores delanteros en varios casos, a veces dos veces, y a veces la holgura se vio solo en inspección. Graba el ruido; si hay holgura o desgaste irregular, pide cita sin esperar."
        ]
      },
      {
        titulo: "Frenadas fantasma",
        parrafos: [
          "Con TACC o Autopilot, frenadas bruscas sin obstáculo: adelantando vehículos grandes en curva, en rasantes o siempre en el mismo punto. Mejora con actualizaciones sin desaparecer. Anota lugar y condiciones para la cita; mantén distancia y manos en el volante."
        ]
      },
      {
        titulo: "Ruidos de frenos tras parar",
        parrafos: [
          "Sobre todo en el Performance: roce y golpes de pastillas al salir, peor con humedad, que desaparecen tras frenar varias veces. El manual recomienda usar el pedal para secar pastillas y discos. Si persiste o frena peor, cita."
        ]
      },
      {
        titulo: "Limpiaparabrisas errático",
        parrafos: [
          "Barridos en seco con sol, sobre todo con TACC o Autopilot, y lluvia sin barrido. El manual dice que el Auto está en beta. Limpia la zona de cámaras y revisa escobillas; si sigue, vídeo para la cita."
        ]
      },
      {
        titulo: "Al comprar uno de segunda mano",
        parrafos: [
          "Pide el VIN y comprueba campañas abiertas, sobre todo las de taller, versión de software e historial, en especial cambios repetidos de brazos.",
          "En elevador busca holgura en brazos, silentblocks y rótulas aunque no cruja. Prueba en frío giro completo, frenos al salir y frenada recta. Comprueba cámara trasera, avisos de eCall, presión y cinturón, y en autovía TACC y limpias en Auto. Busca humedad bajo las tapas del maletero, revisa juntas y pintura, prueba carga en alterna y continua y confirma la garantía restante. Sin VIN ni pruebas, cautela."
        ]
      }
    ],
    aviso: "Son quejas de foros, no defectos probados ni cifras de afectados.",
    preguntas: [
      {
        pregunta: "¿Tengo que preocuparme si mi Model Y va bien?",
        respuesta: "No. Comprueba el VIN en el buscador de Tesla y mantén el software al día. Con eso cubres las campañas conocidas; las de taller, si te tocan, saldrán ahí."
      },
      {
        pregunta: "¿Las campañas de Estados Unidos afectan a mi coche en España?",
        respuesta: "No las des por aplicables. Para un coche europeo manda lo que diga el buscador oficial de Tesla con tu VIN."
      },
      {
        pregunta: "¿Un crujido al girar es grave?",
        respuesta: "Puede ser holgura en los brazos delanteros, un fallo repetido en estos coches. Grábalo, y si viene con holgura o desgaste irregular, pide cita sin esperar."
      }
    ],
    fuentes: [
      {
        texto: "Base de datos KBA: buerger",
        url: "https://www.kba-online.de/rrdb/buerger/"
      },
      {
        texto: "Base de datos KBA: export",
        url: "https://www.kba-online.de/rrdb/buerger/api/rueckruf/export?format=csv&type=cars"
      },
      {
        texto: "Tesla: recall-vehicle-firmware-correct-loss-of-epas",
        url: "https://www.tesla.com/es_es/support/recall-vehicle-firmware-correct-loss-of-epas"
      },
      {
        texto: "Tesla: recall-enable-b-pillar-blindness-detection",
        url: "https://www.tesla.com/en_gb/support/recall-enable-b-pillar-blindness-detection"
      },
      {
        texto: "Tesla Service: SB-24-00-014_Update_Vehicle_Software_to_Ensure_GSR_Compliance.pdf",
        url: "https://service.tesla.com/docs/ServiceBulletins/External/SB/SB-24-00-014_Update_Vehicle_Software_to_Ensure_GSR_Compliance.pdf"
      },
      {
        texto: "NHTSA: FRCL-24F191-0001.pdf",
        url: "https://static.nhtsa.gov/odi/frcl/2024/FRCL-24F191-0001.pdf"
      },
      {
        texto: "NHTSA: FRCL-23F279-0002.pdf",
        url: "https://static.nhtsa.gov/odi/frcl/2023/FRCL-23F279-0002.pdf"
      },
      {
        texto: "NHTSA: RCRIT-25V002-2275.pdf",
        url: "https://static.nhtsa.gov/odi/rcl/2025/RCRIT-25V002-2275.pdf"
      },
      {
        texto: "EU Safety Gate: search",
        url: "https://ec.europa.eu/safety-gate-alerts/screen/search"
      },
      {
        texto: "Tesla Service: vin-recall-search",
        url: "https://service.tesla.com/vin-recall-search"
      },
      {
        texto: "NHTSA: RCLRPT-22V050-2023.PDF",
        url: "https://static.nhtsa.gov/odi/rcl/2022/RCLRPT-22V050-2023.PDF"
      },
      {
        texto: "NHTSA: RCAK-23V385-4216.pdf",
        url: "https://static.nhtsa.gov/odi/rcl/2023/RCAK-23V385-4216.pdf"
      },
      {
        texto: "NHTSA: RCAK-24V554-4901.pdf",
        url: "https://static.nhtsa.gov/odi/rcl/2024/RCAK-24V554-4901.pdf"
      },
      {
        texto: "NHTSA: RCLRPT-26V507-4585.pdf",
        url: "https://static.nhtsa.gov/odi/rcl/2026/RCLRPT-26V507-4585.pdf"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?msg=312225"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?topic=14291.0"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?msg=306352"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?topic=10651.0"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?topic=9627.msg167477"
      },
      {
        texto: "Foro TFF: 310542",
        url: "https://tff-forum.de/t/assistenzsysteme-tempomat-schildererkennung-ap-eap-fsd-usw-teil-4/310542?page=185"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?topic=12909.0"
      },
      {
        texto: "Foro ClubTesla",
        url: "https://foro.clubtesla.es/index.php?topic=12088.0"
      },
      {
        texto: "Tesla: GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Tesla: GUID-A5C33F3D-E41D-4671-ADE5-C2FB73203323.html",
        url: "https://www.tesla.com/ownersmanual/2020_2024_modely/es_pr/GUID-A5C33F3D-E41D-4671-ADE5-C2FB73203323.html"
      }
    ],
    relacionados: [
      "problemas-conocidos-model-y-juniper",
      "codigos-de-error-tesla",
      "reiniciar-tesla"
    ]
  },
  {
    aviso: "La potencia útil es la que tu instalación puede dar durante horas con seguridad, no la cifra grande de la caja del cargador.",
    descripcion: "Model 3 y Model Y cargan en casa a 7,4 kW en monofásica y 11 kW en trifásica. Qué equipo elegir según tu instalación y tus kilómetros.",
    enlaces: [
      {
        ruta: "/guias/cargar-tesla-en-enchufe-normal",
        texto: "Cargar un Tesla en un enchufe normal"
      },
      {
        ruta: "/guias/cargador-portatil-wallbox-o-wall-connector-comparativa",
        texto: "Cargador portátil, wallbox o Wall Connector"
      },
      {
        ruta: "/comparativas/carga",
        texto: "Comparativas de carga"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Wall Connector, soporte de Tesla España",
        url: "https://www.tesla.com/es_es/support/charging/wall-connector"
      },
      {
        texto: "Manual europeo del Conector móvil de 3.ª generación",
        url: "https://digitalassets.tesla.com/tesla-contents/image/upload/mobile-connector-gen-3-owners-manual-es-es.pdf"
      },
      {
        texto: "Gestión dinámica de potencia del Wall Connector, Tesla",
        url: "https://energylibrary.tesla.com/docs/Public/Charging/WallConnector/ApplicationNote/DynamicPowerManagement/EMEA/es-ES/smart_current_limits_es-ES.pdf"
      },
      {
        texto: "Adaptador azul de 16 A y 32 A, tienda de Tesla",
        url: "https://shop.tesla.com/es_es/product/adaptador-azul---16_a_32_a?sku=1104948-10-B"
      }
    ],
    grupo: "carga",
    h1: "Cargador de casa para tu Tesla: 7,4 kW o 11 kW, no 22 kW",
    icono: "🔌",
    nombre: "Potencia del cargador de casa",
    pasos: {
      lista: [
        "Mira si tu vivienda es monofásica o trifásica y qué potencia tienes contratada. Eso manda más que el catálogo del cargador.",
        "Cuenta tus kilómetros de un día normal y las horas que el coche duerme en casa. Con 3 kW entran unos 24 kWh brutos en 8 horas; con 7,4 kW, unos 59 kWh brutos, antes de pérdidas.",
        "Si la potencia contratada va justa, pregunta al instalador por gestión dinámica: el cargador baja cuando la casa consume y sube cuando hay margen.",
        "Deja la instalación a un electricista. Tesla dice que el Wall Connector debe instalarlo un instalador certificado de Tesla.",
        "Configura el límite y el horario en el coche o en la app, y comprueba la primera noche que carga a los amperios esperados."
      ],
      titulo: "Cómo elegir sin pasarte"
    },
    preguntas: [
      {
        pregunta: "¿Necesito un cargador de 22 kW para cargar rápido en casa?",
        respuesta: "No. Tu Model 3 o Model Y se queda en 7,4 kW en monofásica y 11 kW en trifásica, aunque el equipo pueda dar 22 kW."
      },
      {
        pregunta: "¿Vale un wallbox que no sea de Tesla?",
        respuesta: "Sí, si es Tipo 2 y lo instala un electricista. La velocidad la limita el coche igual que con el Wall Connector."
      },
      {
        pregunta: "¿Me basta el enchufe normal?",
        respuesta: "Con el adaptador Schuko cargas a 3 kW como máximo. Si haces pocos kilómetros y el coche duerme muchas horas, puede bastar con la toma revisada."
      },
      {
        pregunta: "¿Tengo que subir la potencia contratada?",
        respuesta: "No siempre. Programar de noche y usar gestión dinámica suele evitarlo. Que lo calcule el instalador con tu consumo real."
      }
    ],
    relacionados: [
      "tesla-no-carga",
      "hasta-cuanto-cargar-un-tesla",
      "luz-puerto-de-carga-tesla"
    ],
    respuesta: [
      "Para un Model 3 o un Model Y europeo basta un punto de carga de 7,4 kW si tu casa es monofásica, o de 11 kW si es trifásica. Es lo máximo que admite el coche en corriente alterna.",
      "Un Wall Connector o un wallbox de 22 kW no lo hará cargar más rápido: el límite lo pone el cargador integrado del coche. En un enchufe normal con el Conector móvil, el adaptador Schuko da hasta 3 kW."
    ],
    secciones: [
      {
        parrafos: [
          "El Wall Connector puede proporcionar hasta 22 kW y 32 amperios, pero en un Model 3 o un Model Y la tabla de Tesla se queda en 7,4 kW en monofásica de 230 V y 11 kW en trifásica de 400 V. Comprar más potencia solo compensa si otro coche de casa la aprovecha o si piensas cambiar de coche.",
          "Tampoco necesitas un cargador de la marca para llegar a esas cifras: en Europa tu Tesla usa conector Tipo 2 en alterna, como el resto de coches. Lo que decide la velocidad es el menor de estos tres: tu instalación, el equipo y el coche."
        ],
        titulo: "Por qué 22 kW no acelera tu Tesla"
      },
      {
        parrafos: [
          "Con el adaptador Schuko del Conector móvil cargas a 13 A y 3 kW como máximo. Para trayectos cortos y muchas horas aparcado puede bastar, y es el equipo que llevas de viaje.",
          "Eso sí, un enchufe doméstico no está pensado para dar potencia durante horas sin revisar. Si vas a cargar así casi a diario, que un electricista revise toma, línea y protecciones. Si el enchufe se calienta, huele o cambia de color, deja de cargar."
        ],
        titulo: "Cuándo basta el enchufe normal"
      },
      {
        parrafos: [
          "En una vivienda monofásica, un punto de 7,4 kW ya llena la batería en una noche normal para la mayoría de usos. Pasar a trifásica solo para cargar rara vez compensa el cambio de instalación y de contrato.",
          "Si ya tienes trifásica, un equipo trifásico configurado a 16 A te da los 11 kW completos. El instalador debe dejar el amperaje acorde con tu cuadro y tus protecciones, no con el máximo del folleto."
        ],
        titulo: "Monofásica o trifásica"
      },
      {
        parrafos: [
          "Nada de alargadores, regletas ni adaptadores caseros entre el enchufe y el Conector móvil: Tesla lo prohíbe en su manual. Usa solo el adaptador que corresponde a cada toma y revisa que no haya daños antes de cargar.",
          "Si el coche reduce la corriente, salta una protección o la toma se calienta, no insistas subiendo amperios. Baja la corriente en la pantalla y llama a un electricista."
        ],
        titulo: "Seguridad en casa"
      }
    ],
    slug: "cargador-tesla-en-casa-potencia",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Monofásica 230 V",
          "Trifásica 400 V"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "7,4 kW (32 A)",
            "11 kW (16 A)"
          ],
          [
            "Model 3 Highland",
            "7,4 kW (32 A)",
            "11 kW (16 A)"
          ],
          [
            "Model Y hasta 2024",
            "7,4 kW (32 A)",
            "11 kW (16 A)"
          ],
          [
            "Model Y Juniper",
            "7,4 kW (32 A)",
            "11 kW (16 A)"
          ],
          [
            "Model Y Standard",
            "7,4 kW (32 A)",
            "11 kW (16 A)"
          ]
        ],
        nota: "Tesla da estas cifras para Model 3 y Model Y con Wall Connector. Toca el icono del rayo en la pantalla para ver el amperaje máximo de tu coche.",
        titulo: "Lo máximo que admite cada versión en casa"
      },
      {
        cabeceras: [
          "Equipo",
          "Potencia máxima",
          "Para quién encaja"
        ],
        filas: [
          [
            "Conector móvil con adaptador Schuko",
            "3 kW (13 A)",
            "Pocos kilómetros al día o carga ocasional, con la toma revisada"
          ],
          [
            "Conector móvil con adaptador azul de 16 A",
            "3,7 kW (16 A)",
            "Toma industrial azul y carga tranquila de noche"
          ],
          [
            "Conector móvil con adaptador azul de 32 A",
            "7,4 kW (32 A)",
            "Toma industrial azul de 32 A instalada para cargar"
          ],
          [
            "Wall Connector o wallbox monofásico",
            "7,4 kW (32 A)",
            "La opción normal en una vivienda monofásica"
          ],
          [
            "Wall Connector o wallbox trifásico",
            "11 kW en tu Tesla, aunque el equipo dé 22 kW",
            "Si ya tienes trifásica o la necesitas por otros motivos"
          ]
        ],
        titulo: "Qué da cada equipo en casa"
      }
    ],
    titulo: "Qué potencia de cargador necesita tu Tesla"
  },
  {
    slug: "carplay-android-auto-tesla",
    grupo: "uso",
    icono: "📱",
    nombre: "CarPlay y Android Auto",
    titulo: "CarPlay y Android Auto en Tesla: qué hay",
    h1: "CarPlay y Android Auto en un Tesla: no vienen de serie",
    descripcion: "Ningún Model 3 o Model Y trae CarPlay ni Android Auto de serie. Qué sí hace por Bluetooth, qué alternativas hay y qué riesgos tienen.",
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    respuesta: [
      "No: ningún Tesla Model 3 ni Model Y, de ninguna generación, trae Apple CarPlay ni Android Auto de serie. No es un extra que se active pagando ni un ajuste escondido en la pantalla.",
      "Lo que sí tienes es el teléfono por Bluetooth para llamadas, contactos, mensajes y audio, además de la navegación y las aplicaciones multimedia propias de Tesla. Las soluciones de terceros van por el navegador del coche o con una pantalla aparte, y ninguna es oficial."
    ],
    tablas: [
      {
        titulo: "Por versión",
        cabeceras: [
          "Versión",
          "CarPlay / Android Auto",
          "Lo que sí lleva"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "No, de serie no",
            "Bluetooth, navegación Tesla y aplicaciones multimedia del coche"
          ],
          [
            "Model 3 Highland",
            "No, de serie no",
            "Bluetooth, navegación Tesla y aplicaciones multimedia del coche"
          ],
          [
            "Model Y hasta 2024",
            "No, de serie no",
            "Bluetooth, navegación Tesla y aplicaciones multimedia del coche"
          ],
          [
            "Model Y Juniper",
            "No, de serie no",
            "Bluetooth, navegación Tesla y aplicaciones multimedia del coche"
          ],
          [
            "Model Y Standard",
            "No, de serie no",
            "Bluetooth, navegación Tesla y aplicaciones multimedia del coche"
          ]
        ],
        nota: "Que una versión sea más nueva o más equipada no cambia esto: la pantalla sigue siendo el sistema de Tesla, no el de tu móvil."
      }
    ],
    pasos: {
      titulo: "Deja el móvil bien enlazado",
      lista: [
        "Empareja el teléfono por Bluetooth desde la pantalla del coche y confirma que el número que sale en ambos coincide.",
        "Da permiso para contactos y archivos multimedia si quieres ver la agenda y reproducir tu música.",
        "Si lleváis dos móviles, marca el tuyo como dispositivo prioritario para que el coche se conecte antes a ese.",
        "Prueba una llamada y una canción antes de salir: así ves qué controles te deja usar sin tocar el teléfono."
      ]
    },
    secciones: [
      {
        titulo: "Qué cubre el Bluetooth y qué no",
        parrafos: [
          "Con el teléfono emparejado puedes hacer y recibir llamadas en manos libres, ver contactos y llamadas recientes, leer y dictar mensajes y reproducir el audio de tu móvil por los altavoces del coche. Para la música también puedes usar las aplicaciones que ya trae Tesla, como Spotify o Apple Music si están disponibles en tu región y tienes conexión de datos.",
          "Lo que no vas a tener es la pantalla de tu móvil proyectada: ni Google Maps o Waze como aplicación del coche, ni WhatsApp con su interfaz, ni tus aplicaciones tal cual. La navegación es la de Tesla, que muestra el mapa en la pantalla y planifica la ruta con las paradas de carga."
        ]
      },
      {
        titulo: "Alternativas de terceros, con letra pequeña",
        parrafos: [
          "Hay aplicaciones y adaptadores que muestran Android Auto o una interfaz parecida a CarPlay dentro del navegador web del coche, usando el punto de acceso wifi del teléfono. Funcionan sin tocar el software de Tesla, pero dependen del navegador: pueden ir con retraso, fallar tras una actualización del coche o del móvil y gastar datos y batería del teléfono.",
          "La otra vía es una pantalla portátil aparte en el salpicadero, enlazada con tu móvil. Es independiente del Tesla y se puede quitar, pero añade un aparato más, cables y un posible estorbo a la vista. En ambos casos, el audio suele salir por Bluetooth y la integración con los mandos del coche es parcial."
        ]
      },
      {
        titulo: "Antes de comprar nada",
        lista: [
          "Comprueba que la solución sirve para tu móvil: no es lo mismo iPhone que Android, y algunas solo cubren uno de los dos.",
          "Mira si necesita punto de acceso wifi, datos móviles o una tarjeta SIM propia, y cuánto consume en un viaje largo.",
          "Evita soluciones que pidan tu contraseña de Tesla o instalar software en el coche: no hacen falta para proyectar el móvil.",
          "Si lo que echas de menos es solo la música o los pódcast, prueba primero el Bluetooth y las aplicaciones del coche: igual te basta."
        ]
      }
    ],
    aviso: "Se ha publicado que Tesla estudia CarPlay, pero a fecha de esta página no hay anuncio oficial ni fecha. Compra el coche por lo que hace hoy, no por una promesa.",
    preguntas: [
      {
        pregunta: "¿Se puede activar CarPlay con una actualización?",
        respuesta: "Hoy no hay ninguna actualización de Tesla que lo añada. Si algún día llega, será por software y Tesla lo anunciará; mientras tanto, ninguna versión lo trae."
      },
      {
        pregunta: "¿Puedo usar Waze o Google Maps en la pantalla?",
        respuesta: "Como aplicación del coche, no. Solo con soluciones de terceros que lo muestran en el navegador, con sus limitaciones, o llevando el móvil en un soporte y escuchando las indicaciones por Bluetooth."
      },
      {
        pregunta: "¿El Bluetooth sirve para llamadas y música a la vez?",
        respuesta: "Sí. Emparejado el teléfono, tienes llamadas en manos libres, contactos, mensajes y el audio de tu móvil por los altavoces del coche."
      },
      {
        pregunta: "¿Merece la pena un adaptador?",
        respuesta: "Solo si usas a diario aplicaciones del móvil que Tesla no cubre y aceptas retrasos y posibles fallos tras actualizaciones. Para llamadas, música y navegar, el sistema del coche suele bastar."
      }
    ],
    fuentes: [
      {
        texto: "Manual del Model Y: emparejamiento Bluetooth",
        url: "https://service.tesla.com/docs/Public/diy/modely/es_es/GUID-1E34B9B4-A9F2-4832-8BE9-307564974393.html"
      },
      {
        texto: "Manual del Model 3: mapas y navegación",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-01F1A582-99D1-4933-B5FB-B2F0203FFE6F.html"
      },
      {
        texto: "ADSLZone: pantallas Tesla sin CarPlay ni Android Auto nativos",
        url: "https://www.adslzone.net/e-movilidad/noticias-tecnologia/tesla-carplay-android-auto-coches-1125/"
      }
    ],
    relacionados: [
      "model-3-highland-diferencias",
      "model-y-juniper-diferencias",
      "tesla-standard-o-premium",
      "reiniciar-tesla"
    ]
  },
  {
    aviso: "Antes de pagar el módulo, confirma dos cosas: que tu coche no lo lleva ya y que tu puerta concreta es compatible. Son dos compatibilidades distintas.",
    descripcion: "HomeLink en Model 3 y Model Y en Europa: qué coches lo llevan, cómo programarlo, qué pasa con tu mando y qué alternativas tienes si no es compatible.",
    enlaces: [
      {
        ruta: "/guias/compatibilidad-accesorios-tesla-highland-juniper-legacy",
        texto: "Compatibilidad entre Highland, Juniper y versiones anteriores"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Tesla España, sistema de apertura de garaje Model 3/Y",
        url: "https://shop.tesla.com/es_es/product/model-3_y-automatic-garage-opener"
      },
      {
        texto: "Manual Tesla, garaje inteligente y HomeLink",
        url: "https://www.tesla.com/ownersmanual/modely/es_pr/GUID-48B8F8C3-E7E0-4F7F-ABB6-E04FE7527628.html"
      },
      {
        texto: "HomeLink en Europa: frecuencias y compatibilidad",
        url: "https://www.1control.eu/blog/es/homelink-programar-mando-coche-garaje"
      }
    ],
    grupo: "uso",
    h1: "Mando de garaje en tu Tesla: HomeLink, retrofit o mando de siempre",
    icono: "🔑",
    nombre: "Mando de garaje",
    pasos: {
      lista: [
        "Aparca con el parachoques delantero frente a la puerta, sin nadie ni nada en su recorrido. Durante la programación puede abrirse o cerrarse.",
        "Pon pila nueva al mando original. Una pila floja es causa típica de que el coche no aprenda bien la señal.",
        "En la pantalla, toca el icono de HomeLink en Controles, luego Crear HomeLink, pon un nombre y elige modo: Estándar si tienes mando, o Modo D o Modo UR si el receptor aprende directamente. En Europa el habitual de esos dos es el UR.",
        "Pulsa Iniciar y sigue la pantalla. En modo Estándar te pedirá apuntar el mando al parachoques delantero, cerca del emblema, hasta que los faros parpadeen.",
        "Si sale Preparar el receptor, tienes unos 30 segundos tras pulsar el botón de aprendizaje del motor para volver al coche y confirmar. Hazlo con ayuda si el motor está lejos.",
        "Guarda, prueba varias veces y solo después activa la apertura automática al llegar o el cierre al salir."
      ],
      titulo: "Cómo programar HomeLink"
    },
    preguntas: [
      {
        pregunta: "¿Todos los Tesla llevan HomeLink de serie?",
        respuesta: "No. Depende de la fecha de fabricación, el mercado y las opciones elegidas al comprar. Búscalo en Controles o pregunta a Tesla por tu bastidor."
      },
      {
        pregunta: "¿Se puede instalar HomeLink después?",
        respuesta: "Sí. Tesla España vende el sistema de apertura automática para Model 3 y Model Y con envío al centro de servicio e instalación incluida en la compra. Después hay que pedir cita desde la aplicación."
      },
      {
        pregunta: "¿Funcionará con mi garaje comunitario?",
        respuesta: "Depende del mando y de si puedes acceder al aprendizaje del receptor. Con código evolutivo suele hacer falta ese acceso. Habla antes con la comunidad o con el mantenedor de la puerta."
      },
      {
        pregunta: "¿HomeLink abre solo al llegar a casa?",
        respuesta: "Puede, si activas la apertura automática y ajustas la distancia. Recuerda que no sabe si la puerta ya estaba abierta, así que en garajes compartidos conviene hacerlo a mano."
      }
    ],
    relacionados: [
      "model-y-juniper-diferencias",
      "model-3-highland-diferencias",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "La forma integrada es HomeLink: el coche aprende tu puerta y la abre desde la pantalla, incluso solo al llegar si lo automatizas. No todos los Model 3 y Model Y lo traen de fábrica, pero Tesla España vende el módulo como accesorio con instalación y dice que vale para todos los Model 3 y Model Y.",
      "Que el coche pueda llevar HomeLink no garantiza que tu puerta funcione. Antes de pagarlo, comprueba tu mando concreto: marca, modelo, frecuencia y si es de código fijo o evolutivo. En un garaje comunitario, además, puede que necesites acceso al botón de aprendizaje del motor."
    ],
    secciones: [
      {
        parrafos: [
          "HomeLink puede manejar hasta tres dispositivos por radiofrecuencia: puerta de garaje, portón, luces o sistemas de seguridad. Aprende códigos fijos y también códigos evolutivos, los que cambian en cada pulsación, pero en ese caso el receptor tiene que aceptar el coche como un mando nuevo. Sin acceso al motor, como pasa en muchos garajes comunitarios, la programación puede quedarse a medias.",
          "La frecuencia también importa. Los módulos HomeLink 5 trabajan en 433 y 868 MHz; mandos muy antiguos de 27, 30 o 40 MHz quedan fuera. Y hay sistemas propietarios que necesitan un receptor adicional del fabricante de la puerta. Por eso la comprobación buena es con tu mando exacto en HomeLink o con el instalador de tu puerta, no con un «vale para casi todos»."
        ],
        titulo: "Compatibilidad: lo que de verdad manda"
      },
      {
        parrafos: [
          "Una vez programada, HomeLink recuerda la ubicación y el control aparece en pantalla al acercarte. Puedes ajustar a qué distancia abre al llegar y si cierra al salir marcha atrás. También puedes hacer que se plieguen los retrovisores al llegar, útil en garajes estrechos.",
          "Ojo con un detalle del manual: HomeLink no distingue si la puerta está abierta o cerrada. Si llegas y ya estaba abierta, la orden automática puede cerrarla. Tesla avisa de no fiarse solo de HomeLink para dar por hecho el cierre. En garajes compartidos, mejor abrir y cerrar tú desde la pantalla."
        ],
        titulo: "Apertura automática: cómoda, con cabeza"
      },
      {
        lista: [
          "Mando original en la consola: lo más simple y lo que seguro funciona. Déjalo a mano y con pila en buen estado.",
          "Mando clon o universal: solo si el fabricante confirma tu marca, modelo, frecuencia y tipo de código. Que copie otro mando parecido no prueba que copie el tuyo.",
          "Receptor universal en el motor: se conecta a la entrada de pulsador y permite que HomeLink u otro sistema lo accione. Es trabajo de instalador y, en comunidad, necesita permiso.",
          "Sistema propio del fabricante de la puerta con aplicación móvil, si tu motor lo admite. Comprueba cobertura en el garaje antes de decidir.",
          "No compres un emisor pensado para salir en la pantalla de otro coche sin comprobarlo: en un Tesla, un accesorio de terceros no aparece en su pantalla por sí solo."
        ],
        titulo: "Si no tienes HomeLink o tu puerta no entra"
      },
      {
        parrafos: [
          "No uses HomeLink con una puerta sin parada de emergencia y retroceso al encontrar un obstáculo. Es un aviso expreso del manual, y tiene sentido: la apertura automática mueve una puerta pesada sin que estés pulsando nada.",
          "Si vendes el coche, borra los dispositivos HomeLink guardados. Si compras un Tesla de segunda mano y ves puertas programadas del dueño anterior, bórralas antes de programar la tuya."
        ],
        titulo: "Seguridad y venta del coche"
      }
    ],
    slug: "mando-garaje-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "De fábrica",
          "Si no lo lleva"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Depende de fecha, mercado y opciones de compra",
            "Módulo HomeLink de Tesla con instalación en servicio técnico"
          ],
          [
            "Model 3 Highland",
            "Depende de fecha, mercado y opciones de compra",
            "Módulo HomeLink de Tesla con instalación en servicio técnico"
          ],
          [
            "Model Y hasta 2024",
            "Depende de fecha, mercado y opciones de compra",
            "Módulo HomeLink de Tesla con instalación en servicio técnico"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Depende de fecha, mercado y opciones de compra",
            "Módulo HomeLink de Tesla con instalación en servicio técnico"
          ],
          [
            "Model Y Standard",
            "Depende de fecha, mercado y opciones de compra",
            "Módulo HomeLink de Tesla con instalación en servicio técnico"
          ]
        ],
        nota: "Para saber si el tuyo lo lleva, busca el icono de HomeLink en Controles. Si no aparece, no des por hecho que está escondido en otro menú: pregunta a Tesla por tu bastidor.",
        titulo: "HomeLink según la versión"
      }
    ],
    titulo: "Mando de garaje en Tesla: HomeLink y alternativas"
  },
  {
    slug: "portabicicletas-tesla",
    grupo: "carga",
    icono: "🚲",
    nombre: "Portabicicletas",
    titulo: "Portabicicletas para Tesla: bola o techo",
    h1: "Portabicicletas en un Tesla: límites de bola y techo",
    descripcion: "Cuánto peso admite el enganche y el techo del Model 3 y el Model Y, cómo sumar bicis y soporte, y qué pide la DGT con la señal V-20.",
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    respuesta: [
      "Para bicicletas eléctricas o varias bicis, la bola es la vía cómoda si tu coche lleva paquete de remolque: el Model 3 admite 55 kg sobre el enganche y el Model Y 72 kg, contando el propio portabicicletas.",
      "En el techo, las barras de Tesla admiten 68 kg en el Model 3 y 75 kg en el Model Y, también contando barras, soporte y bicis. Manda siempre el límite más bajo: coche, enganche o portabicicletas."
    ],
    tablas: [
      {
        titulo: "Límites por versión",
        cabeceras: [
          "Versión",
          "Bola (portabicicletas)",
          "Techo (barras Tesla)"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "55 kg; con llanta de 20 y cinco ocupantes, 20 kg",
            "68 kg"
          ],
          [
            "Model 3 Highland",
            "55 kg con llanta de 18 o 19 pulgadas",
            "68 kg"
          ],
          [
            "Model Y hasta 2024",
            "72 kg",
            "75 kg"
          ],
          [
            "Model Y Juniper",
            "72 kg",
            "75 kg"
          ],
          [
            "Model Y Standard",
            "72 kg si lleva paquete de remolque",
            "75 kg"
          ]
        ],
        nota: "Los kilos de la bola son para accesorios como el portabicicletas, no la carga vertical de remolque, que es otra cifra. Incluye siempre el peso del soporte en la suma."
      }
    ],
    pasos: {
      titulo: "Haz la suma antes de comprar",
      lista: [
        "Pesa cada bici tal como viaja, con batería si es eléctrica, y suma el peso del portabicicletas.",
        "Compara ese total con el límite de tu coche y con la carga máxima y el peso por bici que marca el fabricante del soporte.",
        "Comprueba el conector de luces del enganche y que el soporte no tape matrícula ni pilotos, o lleva placa supletoria con luces.",
        "Si sobresale por detrás, coloca la señal V-20 en el extremo y mide que no pasa del 15 por ciento del largo del coche."
      ]
    },
    secciones: [
      {
        titulo: "Bola o techo",
        parrafos: [
          "El de bola carga a la altura de la cintura, no hay que levantar la bici sobre la cabeza y muchos modelos se inclinan para abrir el maletero. Es lo que Thule recomienda para bicicletas eléctricas y para llevar varias, y además deja el techo libre. A cambio necesitas enganche con su instalación eléctrica y el conjunto sobresale por detrás.",
          "El de techo deja libre la trasera y no necesita enganche, pero hay que subir cada bici hasta arriba, con el techo de cristal debajo: un golpe con un pedal o una rueda puede salir caro. Para una bici ligera y uso ocasional puede bastar; para eléctricas pesadas, la bola gana por comodidad y seguridad al cargar."
        ]
      },
      {
        titulo: "Ejemplo con números",
        parrafos: [
          "Tesla pone este ejemplo para el Model 3: si el portabicicletas pesa 18 kg, quedan 37 kg para las bicis, unas dos de 18 kg cada una. Dos eléctricas de 25 kg ya se pasarían en un Model 3 aunque el soporte las admita, porque manda el coche.",
          "En un Model Y, esos mismos 18 kg de soporte dejan 54 kg para bicis dentro de los 72 kg del enganche. Aun así hay que mirar el límite por plaza del fabricante: hay soportes que admiten 25 o 30 kg por bici y un total menor que la suma de plazas."
        ]
      },
      {
        titulo: "Lo que pide la DGT",
        lista: [
          "La carga no puede tapar matrícula ni pilotos: si los tapa, placa supletoria con matrícula y luces propias.",
          "Por los lados no puede sobresalir nada; si una bici sobresale, hay que desmontarla o recolocarla.",
          "Por detrás, hasta el 15 por ciento del largo del coche, con señal V-20 en el extremo de la carga.",
          "Si la carga ocupa todo el ancho trasero, van dos señales V-20 formando una V invertida.",
          "Bicis bien sujetas, sin que se muevan, arrastren o hagan ruido, y desmonta el soporte cuando no lo uses."
        ]
      }
    ],
    aviso: "No montes un portabicicletas de bola en un coche sin paquete de remolque ni apoyes soportes de portón sin comprobar compatibilidad: el portón y el techo son de cristal en estos coches y un mal apoyo puede dañarlos.",
    preguntas: [
      {
        pregunta: "¿Puedo llevar dos bicicletas eléctricas?",
        respuesta: "En un Model Y suele caber la suma si soporte y bicis no pasan de 72 kg y cada bici respeta el límite por plaza. En un Model 3, con 55 kg en total, dos eléctricas pesadas normalmente se pasan."
      },
      {
        pregunta: "¿Necesito la señal V-20 siempre?",
        respuesta: "Si el conjunto sobresale por detrás del coche, sí, también con el portabicicletas vacío si sobresale. Va en el extremo de la carga, perpendicular al coche."
      },
      {
        pregunta: "¿El portabicicletas afecta a las cámaras?",
        respuesta: "Puede tapar la cámara trasera y los sensores, y algunas ayudas a la conducción pueden no funcionar como siempre. Tenlo en cuenta al aparcar marcha atrás."
      },
      {
        pregunta: "¿Vale un soporte de techo de otra marca?",
        respuesta: "Si encaja en las barras y respeta el límite de carga del techo contando todo el conjunto, sí. Comprueba la fijación a la ranura en T o a la barra y el peso máximo por bici del fabricante."
      }
    ],
    fuentes: [
      {
        texto: "Manual del Model Y, España: accesorios de transporte, 72 kg",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-A6D6CF75-C9CA-4140-97FA-341E27E3B4D8.html"
      },
      {
        texto: "Manual del Model 3 hasta 2023, España: accesorios, 55 kg",
        url: "https://www.tesla.com/ownersmanual/2017_2023_model3/es_es/GUID-BD9A38D5-4410-45A3-8337-BDF7342750F3.html"
      },
      {
        texto: "Tienda Tesla España: soporte de techo Model 3, 68 kg",
        url: "https://shop.tesla.com/es_es/product/soporte-de-techo-del-model_3"
      },
      {
        texto: "Tienda Tesla España: soporte de techo Model Y, 75 kg",
        url: "https://shop.tesla.com/es_es/product/soporte-de-techo-del-model_y"
      },
      {
        texto: "Thule España: cómo elegir portabicicletas",
        url: "https://www.thule.com/es-es/articles/guides/how-to-pick-the-best-bike-rack-for-you"
      },
      {
        texto: "DGT: cómo transportar la bici en el coche",
        url: "https://www-pr.dgt.es/es/sabia-que/normas/2017/0707-Como-llevar-la-bici-correctamente-en-el-coche.shtml"
      }
    ],
    relacionados: [
      "bola-de-remolque-tesla",
      "maletero-tesla-model-y",
      "medidas-tesla-model-y",
      "tesla-standard-o-premium"
    ]
  },
  {
    aviso: "Fecha de fabricación y pantalla mandan. Un Juniper matriculado en 2026 pero fabricado antes puede quedarse fuera, y un coche compatible sin el adaptador oficial tampoco da corriente.",
    descripcion: "Powershare llega a Model 3 y Model Y europeos fabricados desde finales de 2026: potencia, adaptador, cómo comprobar tu coche y qué pasa con los anteriores.",
    enlaces: [
      {
        ruta: "/guias/cargar-tesla-en-enchufe-normal",
        texto: "Cargar un Tesla en un enchufe normal"
      },
      {
        ruta: "/guias/compatibilidad-accesorios-tesla-highland-juniper-legacy",
        texto: "Compatibilidad entre Highland, Juniper y versiones anteriores"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Tesla, adaptador de toma de corriente para Europa",
        url: "https://shop.tesla.com/de_de/product/tesla-outlet-adapter"
      },
      {
        texto: "Powershare en Europa desde software 2026.42.3",
        url: "https://www.electrive.com/es/2026/12/23/los-nuevos-modelos-y-y-3-de-tesla-ya-son-compatibles-con-la-tecnologia-v2l/"
      },
      {
        texto: "V2L solo en fabricados desde finales de 2026",
        url: "https://testcoches.es/noticias/tesla-activa-el-v2l-en-los-model-3-y-model-y-en-europa-pero-solo-en-los-fabricados-desde-finales-de-2026/"
      }
    ],
    grupo: "carga",
    h1: "V2L en tu Tesla: qué coches pueden dar corriente en Europa",
    icono: "🔌",
    nombre: "V2L en tu Tesla",
    pasos: {
      lista: [
        "En la pantalla del coche entra en Software y abre la información adicional del vehículo. Busca la línea de compatibilidad con Powershare activada.",
        "Actualiza el coche: la función se desbloquea en vehículos compatibles desde el software 2026.42.3.",
        "Con el adaptador oficial de Tesla, enchúfalo directamente al puerto de carga y conecta el aparato al enchufe Schuko del otro extremo.",
        "Suma las potencias de lo que conectes y no pases de 3,7 kW en total. Un calefactor grande ya se come buena parte de ese margen.",
        "Fija en la aplicación o en la pantalla un límite de descarga para no quedarte sin batería para volver. Revisa el tiempo restante que enseña el coche.",
        "Al terminar, desconecta el aparato y guarda el adaptador. No dejes consumos conectados sin vigilar."
      ],
      titulo: "Cómo comprobar y usar Powershare"
    },
    preguntas: [
      {
        pregunta: "¿Mi Model Y Juniper tiene V2L?",
        respuesta: "Solo si está fabricado desde finales de 2026 y en Software e información adicional aparece la compatibilidad con Powershare activada. Los Juniper anteriores no lo tienen."
      },
      {
        pregunta: "¿Cuánta potencia da en España?",
        respuesta: "Hasta 3,7 kW a 230 V y 16 A con el adaptador oficial y enchufe Schuko. Suma todo lo que conectes y no superes ese total."
      },
      {
        pregunta: "¿Puedo alimentar mi casa en un apagón?",
        respuesta: "Puedes enchufar aparatos sueltos al adaptador, como una nevera o luces. No es un sistema para alimentar la vivienda entera ni para conectar al cuadro eléctrico."
      },
      {
        pregunta: "¿Y si compro un adaptador de otra marca?",
        respuesta: "Tesla avisa de que su garantía no cubre daños causados por adaptadores bidireccionales de terceros. En un coche sin Powershare, no des por hecha la compatibilidad."
      }
    ],
    relacionados: [
      "bateria-tesla-model-y",
      "hasta-cuanto-cargar-un-tesla",
      "tesla-no-carga",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "Ahora sí hay V2L oficial en Europa, pero solo en Model 3 y Model Y fabricados desde finales de 2026. Tesla lo llama Powershare: con su adaptador en el puerto de carga, el coche da hasta 3,7 kW a 230 V y 16 A con enchufe Schuko, para luces, herramientas, una nevera o un calefactor.",
      "Si tu coche es anterior, aunque sea un Highland o un Juniper reciente, no tiene esa función y una actualización no se la va a dar: hace falta hardware de fábrica. La prueba no es el año de matriculación, es la pantalla: en Software e Información adicional del vehículo tiene que poner que la compatibilidad con Powershare está activada."
    ],
    secciones: [
      {
        parrafos: [
          "V2L significa que la batería del coche alimenta aparatos sueltos por un enchufe. Sirve en un camping, en una obra pequeña o en un apagón para mantener una nevera, luces o cargar bicicletas eléctricas. Tesla también contempla cargar otro eléctrico en una emergencia, avisando de que será lento y con potencia limitada.",
          "No es alimentar la casa entera ni devolver energía a la red. Eso sería V2H o V2G, y en Europa Tesla ha anunciado de momento solo el uso con aparatos enchufados al adaptador. No conectes el adaptador al cuadro eléctrico de casa ni hagas inventos con cables de enchufe a enchufe: es peligroso y no es el uso previsto."
        ],
        titulo: "Qué es V2L y qué no es"
      },
      {
        parrafos: [
          "En España y en la mayor parte de Europa continental son 3,7 kW a 16 A y 230 V. En Reino Unido e Irlanda baja a 3 kW a 13 A. Para hacerte una idea: un calefactor de 2 kW durante cinco horas gasta 10 kWh, sin contar pérdidas. En una batería grande es una parte seria, pero asumible si has fijado el límite de descarga.",
          "El uso de la función no tiene coste aparte según Tesla; lo que gastas es carga de tu batería. Piensa en autonomía de vuelta antes de encender consumos grandes, sobre todo si estás lejos de un cargador."
        ],
        titulo: "Potencia y consumo, con números claros"
      },
      {
        parrafos: [
          "Hay adaptadores de otras marcas que prometen sacar corriente por el puerto de carga de coches sin Powershare. Tesla avisa en la ficha de su adaptador de que la garantía del vehículo no cubre daños causados por adaptadores o cargadores bidireccionales de terceros.",
          "Traducción práctica: si tu coche no enseña Powershare activado, no des por hecho que un adaptador ajeno es equivalente ni seguro para tu batería y tu electrónica. Y si tu coche sí es compatible, el adaptador oficial es el camino claro."
        ],
        titulo: "Adaptadores de terceros: cuidado con la garantía"
      },
      {
        lista: [
          "No hay activación por software que te dé V2L: la compatibilidad depende del hardware montado en fábrica.",
          "Para aparatos pequeños tienes los puertos USB y la toma de baja tensión del habitáculo, pensados para accesorios de poco consumo, no para un calefactor.",
          "No uses la toma interior con inversores grandes como si fuera un V2L casero: no es su función y puedes sobrecargar el circuito.",
          "Si estás comprando coche nuevo y el V2L te importa, pide confirmación de compatibilidad de esa unidad concreta antes de firmar, no solo del modelo."
        ],
        titulo: "Si tu coche es anterior a finales de 2026"
      }
    ],
    slug: "v2l-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "V2L oficial en Europa",
          "Qué comprobar"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "No",
            "Nada que activar por software"
          ],
          [
            "Model 3 Highland",
            "Solo si está fabricado desde finales de 2026",
            "Software, información adicional y Powershare activado"
          ],
          [
            "Model Y hasta 2024",
            "No",
            "Nada que activar por software"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Solo si está fabricado desde finales de 2026",
            "Software, información adicional y Powershare activado"
          ],
          [
            "Model Y Standard",
            "Solo si está fabricado desde finales de 2026 y la pantalla lo confirma",
            "No te fíes del acabado: manda lo que ponga tu coche"
          ]
        ],
        nota: "Tesla anunció la función en Europa el 22 de diciembre de 2026 y el adaptador para enero de 2027. La ficha oficial pide coche fabricado desde finales de 2026, sin dar un mes exacto.",
        titulo: "V2L según la versión"
      }
    ],
    titulo: "V2L en Tesla Model 3 y Model Y en Europa: Powershare"
  },
];
