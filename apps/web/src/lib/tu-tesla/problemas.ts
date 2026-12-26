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
];
