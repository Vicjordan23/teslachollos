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
  {
    aviso: "Un adaptador que solo cambia la forma del enchufe, sin limitar la corriente, puede sobrecargar una toma doméstica. Si no es del fabricante de tu cargador, no lo uses.",
    descripcion: "En Europa tu Model 3 o Model Y ya trae Tipo 2 y CCS Combo 2. Qué adaptadores del Conector móvil sí sirven y cuáles no debes comprar.",
    enlaces: [
      {
        ruta: "/guias/cargar-tesla-en-enchufe-normal",
        texto: "Cargar un Tesla en un enchufe normal"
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
        texto: "Manual europeo del Conector móvil de 3.ª generación",
        url: "https://digitalassets.tesla.com/tesla-contents/image/upload/mobile-connector-gen-3-owners-manual-es-es.pdf"
      },
      {
        texto: "Manual del adaptador CCS Combo 2 de Tesla",
        url: "https://digitalassets.tesla.com/tesla-contents/image/upload/ccs-combo-2-adapter-owners-manual-es.pdf"
      },
      {
        texto: "Adaptador azul de 16 A y 32 A, tienda de Tesla",
        url: "https://shop.tesla.com/es_es/product/adaptador-azul---16_a_32_a?sku=1104948-10-B"
      },
      {
        texto: "Tipos de conectores en España",
        url: "https://electriconsejos.com/es-es/guia/tipos-de-conectores-coche-electrico/"
      }
    ],
    grupo: "carga",
    h1: "Adaptadores de carga para tu Tesla: cuáles necesitas en Europa",
    icono: "🧩",
    nombre: "Adaptadores de carga",
    pasos: {
      lista: [
        "El Conector móvil con su adaptador Schuko, para una casa, un hotel o una urgencia.",
        "Un cable Tipo 2 a Tipo 2 si usas postes públicos de alterna sin manguera: no es un adaptador, es el cable que pones tú.",
        "El adaptador azul solo si sabes que donde vas hay toma industrial azul de 16 A o de 32 A, como un camping o un taller.",
        "Antes de cada uso, mira que adaptador, cable y toma no estén dañados, sueltos ni quemados. Si algo se calienta, para de cargar."
      ],
      titulo: "Qué llevar en el maletero"
    },
    preguntas: [
      {
        pregunta: "¿Necesito un adaptador CCS para cargar rápido?",
        respuesta: "No. Tu Model 3 o Model Y europeo ya trae CCS Combo 2 en la toma. El adaptador CCS de Tesla es para Model S y Model X."
      },
      {
        pregunta: "¿Qué cable llevo para postes públicos?",
        respuesta: "Un cable Tipo 2 a Tipo 2, porque muchos postes de alterna no traen manguera. En carga rápida CCS la manguera es del poste."
      },
      {
        pregunta: "¿Puedo usar un alargador con el Conector móvil?",
        respuesta: "No. Tesla lo prohíbe en el manual, igual que regletas y adaptadores de varias tomas. Enchufa directo a una toma en buen estado y con tierra."
      },
      {
        pregunta: "¿Sirve un adaptador CHAdeMO en mi Tesla?",
        respuesta: "No lo compres sin confirmación del fabricante para tu modelo. En Europa carga en postes CCS Combo 2, que es tu conector de carga rápida."
      }
    ],
    relacionados: [
      "cable-de-carga-atascado-tesla",
      "tesla-no-carga",
      "luz-puerto-de-carga-tesla"
    ],
    respuesta: [
      "En España y en Europa no necesitas ningún adaptador para cargar tu Model 3 o tu Model Y: la toma del coche ya es Tipo 2 para la carga normal y CCS Combo 2 para la rápida, como la del resto de coches.",
      "Los adaptadores que sí tienen sentido son los del Conector móvil de Tesla para enchufarlo a distintas tomas: Schuko para el enchufe de casa y azul industrial de 16 A o 32 A. Nada de alargadores ni adaptadores caseros."
    ],
    secciones: [
      {
        parrafos: [
          "La parte redonda de arriba de la toma es el Tipo 2: sirve para casa, trabajo y postes de alterna, hasta 7,4 kW en monofásica y 11 kW en trifásica en tu coche. El conjunto entero, con los dos contactos gruesos de abajo, es el CCS Combo 2 de la carga rápida en continua, con la manguera fija del poste.",
          "Por eso un adaptador CCS de Tesla no es para tu coche: el manual de ese adaptador dice que está diseñado únicamente para Model S y Model X. En un Model 3 o un Model Y europeo no hace falta y no debes interponerlo."
        ],
        titulo: "Tipo 2 y CCS Combo 2, sin adaptador"
      },
      {
        parrafos: [
          "El Conector móvil cambia de adaptador según la toma: Schuko para el enchufe doméstico y azul IEC 60309 para tomas industriales monofásicas. Cada adaptador marca su corriente máxima, de 3 kW en Schuko a 7,4 kW en el azul de 32 A, siempre que la instalación lo aguante.",
          "Usa solo adaptadores del propio Conector móvil y en tomas para las que están diseñados. Tesla advierte de que no se usen alargadores, regletas, adaptadores de varias tomas ni enchufes adaptadores para conectar el Conector móvil."
        ],
        titulo: "Los adaptadores que sí sirven"
      },
      {
        parrafos: [
          "CHAdeMO es el conector de carga rápida de algunos coches japoneses y Tipo 1 el de alterna de coches antiguos o de otros mercados. Tu Tesla europeo no los necesita: en un viaje busca postes CCS Combo 2 y Tipo 2, que son el estándar aquí.",
          "Existen adaptadores entre sistemas, pero en carga rápida no basta con que la forma encaje: tiene que funcionar la comunicación con tu coche y con el poste. No compres uno sin confirmación del fabricante para tu modelo exacto. Lo mismo vale para adaptadores NACS, el conector de Tesla en Norteamérica."
        ],
        titulo: "CHAdeMO, Tipo 1 y NACS: no compres a ciegas"
      },
      {
        parrafos: [
          "Antes de culpar a un adaptador, prueba en otro poste y mira el mensaje de la pantalla y el color de la luz del puerto. Muchos fallos vienen del poste, de la autorización o de un conector mal metido.",
          "Si el cable se queda bloqueado, desbloquea el coche y usa el desbloqueo del puerto en la pantalla. No tires del cable ni del adaptador a la fuerza."
        ],
        titulo: "Si el poste no carga"
      }
    ],
    slug: "adaptadores-carga-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Carga normal",
          "Carga rápida"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Tipo 2, sin adaptador",
            "CCS Combo 2, sin adaptador"
          ],
          [
            "Model 3 Highland",
            "Tipo 2, sin adaptador",
            "CCS Combo 2, sin adaptador"
          ],
          [
            "Model Y hasta 2024",
            "Tipo 2, sin adaptador",
            "CCS Combo 2, sin adaptador"
          ],
          [
            "Model Y Juniper",
            "Tipo 2, sin adaptador",
            "CCS Combo 2, sin adaptador"
          ],
          [
            "Model Y Standard",
            "Tipo 2, sin adaptador",
            "CCS Combo 2, sin adaptador"
          ]
        ],
        nota: "Si tu coche viene de fuera de Europa, mira la forma de la toma antes de comprar nada y pregunta a Tesla: el conector de Norteamérica es otro.",
        titulo: "Por versión: adaptador para cargar en Europa"
      },
      {
        cabeceras: [
          "Adaptador",
          "Corriente",
          "Potencia a 230 V"
        ],
        filas: [
          [
            "Schuko, el enchufe de casa",
            "13 A",
            "3 kW"
          ],
          [
            "Azul industrial de 16 A",
            "16 A",
            "3,7 kW"
          ],
          [
            "Azul industrial de 32 A",
            "32 A",
            "7,4 kW"
          ]
        ],
        nota: "Cifras del manual europeo del Conector móvil. El adaptador fija la corriente: el conector lo detecta y ajusta la intensidad.",
        titulo: "Adaptadores del Conector móvil"
      }
    ],
    titulo: "Adaptadores de carga para tu Tesla en Europa"
  },
  {
    aviso: "Arrancar con pinzas revive el coche para moverlo o cargarlo, no arregla una batería agotada. Si el aviso de sustitución sigue ahí, la batería hay que cambiarla.",
    descripcion: "Plomo de 12 V en los Model 3 y Model Y antiguos y litio de 15,5 V en los nuevos: cómo saber cuál lleva el tuyo y qué hacer si salta el aviso.",
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Manual del Model 3 2017-2023, arranque con pinzas plomo y litio",
        url: "https://www.tesla.com/ownersmanual/2017_2023_model3/es_es/GUID-3567D5F4-A5F4-4323-8BE0-023D5438FFC6.html"
      },
      {
        texto: "Manual del Model Y, intervalos y batería de baja tensión",
        url: "https://service.tesla.com/docs/Public/diy/modely/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Batería de baja tensión por modelo y avisos en pantalla",
        url: "https://sentrypro.app/es/guides/bateria-12v-tesla/"
      }
    ],
    grupo: "bateria",
    h1: "La batería de 12 V de tu Tesla: si es de plomo o de litio y cuándo cambiarla",
    icono: "🔋",
    nombre: "Batería de 12 V",
    pasos: {
      lista: [
        "Lee el aviso entero y apunta el código si lo muestra. El de sustitución dice que programes servicio para cambiar la batería de baja tensión y que el software se actualizará tras el cambio.",
        "Pide la cita cuanto antes en la aplicación de Tesla o en un taller que cambie baterías de baja tensión de tu tipo, plomo o litio. Mientras no se cambie, las actualizaciones de software no se completan.",
        "No esperes a que el coche se quede sin corriente: con la batería de baja tensión descargada no se desbloquea, no se abre ni carga, ni siquiera enchufado a un cargador.",
        "Si el aviso habla de potencia reducida o de que el vehículo se está apagando, detente en un lugar seguro y contacta con la asistencia en carretera desde la aplicación.",
        "Tras el cambio, comprueba que el aviso ha desaparecido y deja que el coche instale las actualizaciones pendientes."
      ],
      titulo: "Si salta el aviso de cambiar la batería"
    },
    preguntas: [
      {
        pregunta: "¿Cómo sé si mi batería es de plomo o de litio?",
        respuesta: "En Controles, Software, Información adicional del vehículo. No te fíes solo del año: el corte de finales de 2021 es aproximado y el manual lo da para las fábricas de Shanghái y Fremont."
      },
      {
        pregunta: "¿Cada cuánto hay que cambiar la batería de 12 V?",
        respuesta: "Tesla no da un plazo fijo para ninguno de los dos tipos. La señal es el aviso en pantalla de programar servicio para cambiar la batería de baja tensión; pide la cita cuanto antes."
      },
      {
        pregunta: "¿Puedo montar una batería de 12 V normal en un Highland o un Juniper?",
        respuesta: "No. Esos coches llevan una de iones de litio de 15,5 V y esperan esa batería. Una de plomo de 12 V no es el recambio, aunque la gente siga llamándola la batería de 12 V."
      },
      {
        pregunta: "¿Puedo arrancar otro coche con mi Tesla?",
        respuesta: "No. El manual dice que el Model 3 y el Model Y no pueden utilizarse para arrancar otro vehículo y que hacerlo puede causar daños. Al revés sí: el tuyo se puede arrancar con una fuente externa en los puntos indicados."
      }
    ],
    relacionados: [
      "bateria-tesla-model-y",
      "bateria-tesla-model-3",
      "abrir-frunk-tesla-sin-bateria",
      "codigos-de-error-tesla"
    ],
    respuesta: [
      "Todos los Model 3 y Model Y llevan una batería pequeña de baja tensión además de la grande que mueve el coche, pero no todas son de 12 V. Los antiguos llevan una de plomo-ácido de 12 V y los nuevos, una de iones de litio de 15,5 V.",
      "El corte está hacia finales de 2021 en los Model 3 hasta 2023 y Model Y hasta 2024. Todos los Highland, Juniper y Standard llevan la de litio. No hay un plazo fijo de cambio: la señal es el aviso en pantalla de programar servicio para cambiar la batería de baja tensión."
    ],
    secciones: [
      {
        parrafos: [
          "La batería de baja tensión alimenta los ordenadores, los cierres de las puertas, la pantalla y el pestillo del maletero delantero. La batería principal la mantiene cargada también con el coche aparcado y desenchufado, mientras la carga mostrada no baje a alrededor del 0 %.",
          "Por eso dejar el coche llegar al 0 % es tan mala idea: puede dañar componentes como esta batería, y Tesla avisa de que esos gastos corren por tu cuenta. Si vas a dejar el coche parado semanas, déjalo enchufado y con carga de sobra."
        ],
        titulo: "Para qué sirve si ya hay una batería grande"
      },
      {
        parrafos: [
          "Si tu coche lleva plomo-ácido, el recambio tiene que ser del mismo tipo. Tesla lo dice claro para la de plomo: montar otro tipo puede causar daños que la garantía no cubre. En los coches norteamericanos el manual cita una AtlasBX o Hankook 85B24LS de 12 V y 45 Ah; esa referencia es para esos coches, no la uses como compra directa para un coche europeo sin confirmarla con tu bastidor.",
          "Para la de litio no hay procedimiento de cambio para el propietario en el manual. No es una batería de 12 V de tienda de recambios ni se sustituye por una de plomo aunque encaje en el hueco: su tensión es de 15,5 V y el coche espera esa batería."
        ],
        titulo: "Plomo y litio no se intercambian"
      },
      {
        lista: [
          "Con la batería de baja tensión descargada, primero hay que abrir el maletero delantero dando corriente a los cables que hay tras la tapa de la anilla de remolque delantera, rojo con rojo y negro con negro, 30 segundos como máximo y desconectando primero el negro.",
          "Esos cables solo sueltan el pestillo: no cargan la batería ni abren un coche bloqueado que todavía tiene corriente.",
          "Después se arranca con pinzas en los puntos que indica el manual de tu coche, que cambian según sea de plomo o de litio. La pantalla puede tardar varios minutos en encenderse.",
          "Nunca uses tu Tesla para arrancar otro coche, y nunca arranques el tuyo a través de la toma de corriente del habitáculo: el manual lo desaconseja y puede causar daños.",
          "En cuanto la pantalla responda, enchufa el coche a cargar y pide cita para revisar o cambiar la batería de baja tensión."
        ],
        titulo: "Si el coche ya no responde"
      }
    ],
    slug: "bateria-12v-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Batería de baja tensión",
          "Quién la cambia"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Plomo-ácido de 12 V si se fabricó antes de octubre de 2021 en Shanghái o de diciembre de 2021 en Fremont; litio después",
            "La de plomo tiene procedimiento para el propietario en coches norteamericanos; en Europa, pide cita o taller"
          ],
          [
            "Model 3 Highland",
            "Iones de litio de 15,5 V",
            "Servicio Tesla o taller que trabaje baterías de baja tensión de litio"
          ],
          [
            "Model Y hasta 2024",
            "Plomo-ácido de 12 V en los primeros; litio desde el mismo corte de finales de 2021",
            "Igual que el Model 3 de esos años: comprueba antes cuál llevas"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Iones de litio de 15,5 V",
            "Servicio Tesla o taller especializado"
          ],
          [
            "Standard (Model 3 y Model Y)",
            "Iones de litio de 15,5 V",
            "Servicio Tesla o taller especializado"
          ]
        ],
        nota: "Las fechas de corte son aproximadas y el manual las da para Shanghái y Fremont. Para saber qué lleva tu coche, mira en Controles, Software, Información adicional del vehículo.",
        titulo: "Qué batería de baja tensión lleva cada versión"
      }
    ],
    titulo: "Batería de 12 V de tu Tesla: cuál lleva y qué hacer"
  },
  {
    descripcion: "Colchón oficial Tesla de 191 x 130 cm en el Model Y y 210 x 131 cm en el Model 3 desde 2024, qué cabe en los anteriores y cómo medir tu coche.",
    enlaces: [
      {
        ruta: "/modelo/model-y",
        texto: "Accesorios para el Model Y"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Colchón hinchable para el Model Y, tienda Tesla España",
        url: "https://shop.tesla.com/es_es/product/colchon-hinchable-para-el-model_y"
      },
      {
        texto: "Colchón hinchable para el Model 3, tienda Tesla España",
        url: "https://shop.tesla.com/es_es/product/model-3-air-mattress"
      },
      {
        texto: "Colchón de espuma a medida 192 x 105 cm y compatibilidades",
        url: "https://www.greendrive-accessories.com/es/content/85-colchon-tesla-dormir-coche-modo-camping"
      },
      {
        texto: "Modo acampada, manual del Model 3",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-4F3599A1-20D9-4A49-B4A0-5261F957C096.html"
      }
    ],
    grupo: "medidas",
    h1: "Qué medida de colchón cabe en tu Model 3 o Model Y para dormir",
    icono: "🛏️",
    nombre: "Colchón: medidas",
    pasos: {
      lista: [
        "Abate del todo los asientos traseros y echa los delanteros hacia delante hasta donde puedas dormir sin que te molesten al conducir al día siguiente.",
        "Mide el largo útil desde el borde interior del maletero hasta el respaldo de los asientos delanteros, en la posición en la que vas a dormir.",
        "Mide el ancho entre los pasos de rueda traseros: es el punto más estrecho y manda sobre cualquier colchón rectangular.",
        "Mide la altura libre sobre la zona de las piernas. En el Model 3 queda la bandeja fija bajo la luneta trasera; en el Model Y hay bastante más aire sobre la cabeza.",
        "Compara esas tres medidas con la ficha del colchón y confirma que la ficha cita tu modelo y tu año, no solo la marca."
      ],
      titulo: "Cómo medir tu coche antes de comprar"
    },
    preguntas: [
      {
        pregunta: "¿Qué medida de colchón compro para un Model Y?",
        respuesta: "La referencia es 191 x 130 x 8 cm, la del colchón oficial, válido para todos los Model Y. Si prefieres espuma sin inflar, los a medida de 192 x 105 cm encajan entre los pasos de rueda."
      },
      {
        pregunta: "¿El colchón oficial del Model 3 vale para uno de 2022?",
        respuesta: "No. Tesla lo indica solo para Model 3 fabricados a partir de 2024. Para un Model 3 anterior, busca uno a medida de unos 192 x 105 cm que cite tu año."
      },
      {
        pregunta: "¿Por qué unos colchones miden 130 cm de ancho y otros 105 cm?",
        respuesta: "Porque son productos distintos: el oficial de Tesla declara 130 cm de ancho total y el de espuma a medida, 105 cm. Antes de comprar, mide tu coche y confirma que la ficha cita tu modelo y año."
      },
      {
        pregunta: "¿Se puede dormir en el coche con la climatización puesta?",
        respuesta: "Sí, con el modo acampada, que mantiene la temperatura y la pantalla con el coche en estacionamiento. Ten en cuenta que desactiva el Modo centinela y la alarma, y deja batería de sobra para el día siguiente."
      }
    ],
    relacionados: [
      "maletero-tesla-model-y",
      "maletero-tesla-model-3",
      "medidas-tesla-model-y"
    ],
    respuesta: [
      "Para el Model Y, la medida de referencia es 191 x 130 x 8 cm: es el colchón hinchable oficial de Tesla y la marca dice que vale para todos los Model Y. Para el Model 3 Highland, el oficial mide 210 x 131 x 10 cm y Tesla lo limita a los Model 3 fabricados a partir de 2024.",
      "Si tu Model 3 es anterior a 2024, busca un colchón a medida de unos 192 x 105 cm. Es más estrecho porque va cortado entre los pasos de rueda, y en un Model 3 se duerme más justo de altura que en un Model Y."
    ],
    secciones: [
      {
        parrafos: [
          "El colchón de espuma a medida típico mide 192 x 105 x 6,6 cm, va en tres piezas encajables y se guarda comprimido en una bolsa con correas en el hueco bajo el piso del maletero. No hay que inflar nada: se despliega, se coloca y a dormir. Su punto débil es el ancho: 105 cm para dos personas es justo, sobre todo si uno de los dos se mueve mucho.",
          "El hinchable oficial de Tesla es más ancho sobre el papel, 130 cm en el Model Y y 131 cm en el Model 3. Lleva bomba de aire y se desinfla para guardarlo en el hueco trasero. A cambio, dependes de la bomba y de que no se pinche; por eso incluye kit o parches de reparación."
        ],
        titulo: "Espuma a medida o hinchable"
      },
      {
        parrafos: [
          "En el Model Y el portón y el techo alto dejan sentarse en la cama y cambiarse dentro. En el Model 3, berlina con tapa de maletero y bandeja fija, el colchón entra doblado o enrollado por una boca más pequeña y la altura sobre las piernas es la que es: un colchón muy grueso te deja sin sitio para girarte. Por eso en el Model 3 manda un colchón fino o el oficial, y conviene probar antes de una ruta larga.",
          "Para dos personas y varias noches, el Model Y es el coche. Para una noche de paso, el Model 3 cumple si aceptas dormir encajado."
        ],
        titulo: "Dormir en el Model 3 no es dormir en el Model Y"
      },
      {
        lista: [
          "El modo acampada mantiene la climatización y la pantalla encendidas con el coche en estacionamiento, y alimenta los puertos USB y la toma de baja tensión.",
          "Con el modo acampada activo se desactivan el Modo centinela y la alarma, y el cierre por alejamiento no funciona: cierra tú las puertas.",
          "No duermas con la batería principal baja: si llega a niveles muy bajos, la climatización se apaga. Deja margen para llegar a un cargador al despertar.",
          "El colchón es solo con el coche parado. Recógelo y vuelve a poner los asientos antes de circular, como avisa la propia Tesla en sus colchones."
        ],
        titulo: "Modo acampada y seguridad"
      }
    ],
    slug: "colchon-tesla-medidas",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Colchón que encaja",
          "Ojo con esto"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "A medida de unos 192 x 105 x 6,6 cm, en tres piezas",
            "El oficial de Tesla no es para tu coche: es solo para Model 3 desde 2024"
          ],
          [
            "Model 3 Highland",
            "Oficial Tesla de 210 x 131 x 10 cm, o a medida de 192 x 105 cm",
            "La bandeja fija bajo la luneta deja poca altura sobre las piernas"
          ],
          [
            "Model Y hasta 2024",
            "Oficial Tesla de 191 x 130 x 8 cm, o a medida de 192 x 105 cm",
            "El de espuma a medida se cita para Model Y 2021-2024"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Oficial Tesla de 191 x 130 x 8 cm",
            "En colchones de espuma de terceros, confirma que citan el Juniper 2025 en adelante"
          ],
          [
            "Standard (Model 3 y Model Y)",
            "El oficial de cada modelo: 210 x 131 cm en el 3 y 191 x 130 cm en el Y",
            "Tesla dice que el del Model Y vale para todos los Model Y y el del Model 3, para los fabricados desde 2024"
          ]
        ],
        nota: "Las medidas son del colchón desplegado, con los asientos traseros totalmente abatidos. Confirma siempre modelo y año en la ficha del colchón.",
        titulo: "Medida que cabe según tu versión"
      }
    ],
    titulo: "Colchón para dormir en tu Tesla: medidas por modelo"
  },
  {
    aviso: "Si cambias los filtros y el olor sigue, pide cita en vez de seguir cambiando filtros.",
    descripcion: "Dos filtros de cabina cada 2 años en Model 3 y Model Y, HEPA cada 3 solo en el Model Y que lo lleva, referencias equivalentes y cómo cambiarlos.",
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Manual del Model 3 2017-2023, intervalos de servicio",
        url: "https://www.tesla.com/ownersmanual/2017_2023_model3/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Manual del Model Y, intervalos de servicio y HEPA",
        url: "https://service.tesla.com/docs/Public/diy/modely/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Filtro de aire del Model 3/Y en la tienda Tesla España",
        url: "https://shop.tesla.com/es_es/product/filtro-de-aire-del-model_3_y"
      },
      {
        texto: "Purflux AHH736-2, equivalencias Bosch, Mann y Tesla",
        url: "https://www.purfluxgroupcatalog.com/BI/fichiers/PDF/PFX_1512_AHH736-2_SP.pdf"
      },
      {
        texto: "Model Y Standard frente a Premium, sin filtro HEPA",
        url: "https://testcoches.es/modelos/tesla-model-y-2025/"
      },
      {
        texto: "Tesla, guía para el propietario del Model 3: filtros de cabina, tornillo T20 o pestañas y cables naranjas",
        url: "https://service.tesla.com/docs/Public/diy/model3/es_es/GUID-ECA7C07B-7944-496B-8FC5-12762BF061F1.html"
      },
      {
        texto: "Manual del Model Y: filtros de cabina, tornillo de 6 mm o pestañas y HEPA si está instalado",
        url: "https://www.tesla.com/ownersmanual/2020_2024_modely/es_mx/GUID-ECA7C07B-7944-496B-8FC5-12762BF061F1.html"
      },
      {
        texto: "Valeo, filtros de habitáculo: partículas y carbón activado contra olores y gases",
        url: "https://www.valeo.com/en/cabin-filters/"
      }
    ],
    grupo: "uso",
    h1: "Filtro de habitáculo de tu Tesla: cada cuánto cambiarlo y cuál comprar",
    icono: "🌬️",
    nombre: "Filtro del habitáculo",
    pasos: {
      lista: [
        "Apaga la climatización, echa el asiento del acompañante hacia atrás del todo y retira la alfombrilla.",
        "Retira el panel de los pies del acompañante y el lateral derecho de la consola central, soltando los clips con cuidado y sin tirar de los cables de la luz ni del altavoz.",
        "Suelta la tapa del módulo de climatización según tu modelo: en el Model 3 puede ir con un tornillo T20, un híbrido T20/6 mm o pestañas de bloqueo; en el Model Y, con un tornillo de 6 mm o con pestañas. En el Model 3, si hay cables naranjas de alta tensión unidos a la tapa, no los estires, dobles ni dañes; si están dañados, para y pide cita.",
        "Dobla las pestañas de los filtros, saca primero el superior y después levanta el inferior para sacarlo de su alojamiento.",
        "Mete primero el filtro nuevo inferior y luego el superior, con las flechas de los dos apuntando hacia la parte trasera del coche, y dobla las pestañas hacia dentro.",
        "Vuelve a montar tapa y paneles, enciende la climatización para comprobar que sale aire y restablece el intervalo del filtro en el resumen de mantenimiento de la pantalla."
      ],
      titulo: "Cómo cambiar los dos filtros de cabina"
    },
    preguntas: [
      {
        pregunta: "¿Cuántos filtros de habitáculo lleva mi Tesla?",
        respuesta: "Dos de cabina, uno encima del otro, en todos los Model 3 y Model Y. Si tu Model Y lleva HEPA, suma dos filtros HEPA y dos de carbón bajo el maletero delantero."
      },
      {
        pregunta: "¿El filtro del Highland o del Juniper es distinto?",
        respuesta: "No. Tesla indica el mismo filtro de cabina para todos los Model 3 y Model Y, y se requieren dos unidades. Lo que cambia es cómo va sujeta la tapa según el modelo y la fecha de fabricación: tornillo T20 o híbrido en el Model 3, tornillo de 6 mm en el Model Y, o pestañas en algunos coches."
      },
      {
        pregunta: "¿Cada cuánto se cambia el HEPA?",
        respuesta: "Cada 3 años, junto con los dos filtros de carbón, y solo en el Model Y que lo lleva equipado. El Model Y Standard no lo lleva y en el manual del Model 3 no figura un plazo de HEPA."
      },
      {
        pregunta: "¿Puedo cambiarlo yo en casa?",
        respuesta: "Sí, Tesla publica el procedimiento para el propietario. Apaga la climatización, pon las flechas hacia la parte trasera del coche y restablece el intervalo en el resumen de mantenimiento al terminar."
      }
    ],
    relacionados: [
      "escobillas-tesla-medida-y-cambio",
      "model-y-juniper-diferencias",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "En el Model 3 y en el Model Y los filtros de la cabina se cambian cada 2 años y son dos unidades, una encima de la otra tras el guarnecido de los pies del acompañante. El mismo filtro sirve para todos los Model 3 y Model Y, también Highland, Juniper y Standard.",
      "Aparte va el conjunto HEPA con filtros de carbón del Model Y que lo lleva equipado: ese toca cada 3 años. El Model Y Standard no lo lleva, y en el manual del Model 3 no figura un plazo de HEPA."
    ],
    secciones: [
      {
        parrafos: [
          "La referencia original de Tesla es 1107681-00-A, también citada como 110768100A y 110768100B. En catálogos de fabricantes de filtros, esa misma pieza aparece como Purflux AHH736-2, Bosch A8583 (0 986 628 583) y Mann FP 25 015, en formato de dos filtros por coche. Purflux da para el suyo 243 mm de largo, 143 mm de ancho y 30 mm de alto.",
          "Antes de pedir, cruza la referencia con tu modelo y año en el buscador del fabricante. Hay filtros combinados con carbón activado, que además de atrapar polvo y partículas capturan olores y ciertos gases, y filtros de partículas para polvo y polen."
        ],
        titulo: "Referencias que encajan"
      },
      {
        parrafos: [
          "En el Model Y que lo lleva equipado, el conjunto HEPA trabaja junto a dos filtros de carbón y su plazo es cada 3 años. No sustituye a los dos filtros de cabina: cada sistema tiene su fecha.",
          "Si tu Model Y es Standard, no busques ese conjunto: esa versión viene sin filtro HEPA. En el manual del Model 3 no figura un plazo de HEPA."
        ],
        titulo: "El HEPA del Model Y es otra cosa"
      },
      {
        lista: [
          "Sale menos aire por los difusores con el ventilador al mismo nivel que antes: al acumularse polvo, hollín y polen, el filtro se atasca y el aire pasa peor.",
          "Circulas mucho por ciudad o por zonas con polvo o polen: adelanta el cambio si notas esa pérdida de caudal."
        ],
        titulo: "Señales de que toca antes de los 2 años"
      }
    ],
    slug: "filtro-habitaculo-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Filtro de cabina",
          "HEPA y carbón"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Dos unidades, cada 2 años",
            "Sin plazo HEPA en su manual"
          ],
          [
            "Model 3 Highland",
            "Dos unidades, cada 2 años",
            "Sin plazo HEPA en su manual"
          ],
          [
            "Model Y hasta 2024",
            "Dos unidades, cada 2 años",
            "Dos HEPA y dos de carbón cada 3 años, si lo lleva equipado"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Dos unidades, cada 2 años",
            "Dos HEPA y dos de carbón cada 3 años"
          ],
          [
            "Standard (Model 3 y Model Y)",
            "Dos unidades, cada 2 años",
            "Model Y Standard sin HEPA"
          ]
        ],
        nota: "Tesla vende el filtro de cabina por separado y avisa de que se requieren dos unidades. No compres solo uno.",
        titulo: "Qué filtro lleva cada versión"
      }
    ],
    titulo: "Filtro de habitáculo Tesla: cuál lleva y cada cuánto"
  },
  {
    aviso: "Si tu coche deslumbra a menudo o un faro alumbra distinto del otro, no lo dejes en manos del automatismo: quita las largas y pide revisión del reglaje.",
    descripcion: "Faros matriciales y adaptativos en Model 3 y Model Y en Europa: qué lleva cada versión, cómo comprobarlo en pantalla y cómo usar las largas sin deslumbrar.",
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
        texto: "Manual Tesla Model 3, luces y faros adaptativos",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-1C209641-AA23-47AC-B0D1-3FE3779CF222.html"
      },
      {
        texto: "Manual Tesla Model Y hasta 2024, luces",
        url: "https://www.tesla.com/ownersmanual/2020_2024_modely/es_es/GUID-371B94E9-E74F-4BBB-9A55-5F4182894B99.html"
      },
      {
        texto: "Activación europea con software 2024.8",
        url: "https://www.notebookcheck.org/Los-Teslas-heredados-reciben-una-actualizacion-de-las-luces-de-carretera-adaptativas-asi-como-mas-paises-y-funciones-de-faros-matriciales.812932.0.html"
      },
      {
        texto: "Model Y Standard en España, sin faros adaptativos",
        url: "https://forococheselectricos.com/noticias/tesla-model-y-standard-precio-espana-20251010-38561.html"
      },
      {
        texto: "Model 3 Standard europeo con faros adaptativos",
        url: "https://www.coches.net/noticias/nuevo-tesla-model-3-standard"
      },
      {
        texto: "Reglamento General de Circulación, artículo 102",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514&p=20250617&tn=1#a102"
      }
    ],
    grupo: "uso",
    h1: "Luces del Model 3 y del Model Y: qué faros lleva cada versión",
    icono: "💡",
    nombre: "Luces del Tesla",
    pasos: {
      lista: [
        "En Controles, entra en Luces y deja las exteriores en Automático.",
        "Busca Faros adaptativos y déjalo activado si tu coche lo ofrece.",
        "En carretera oscura, pon las largas como indique tu coche. Si tiene faros adaptativos, atenuará los píxeles que apuntan a otros vehículos.",
        "Si ves que deslumbras, quita las largas tú. El sistema ayuda, pero no sustituye tu criterio.",
        "Con poca visibilidad, comprueba que van encendidas las de cruce y las traseras."
      ],
      titulo: "Cómo comprobar y usar tus faros"
    },
    preguntas: [
      {
        pregunta: "¿Mi Model 3 de 2020 tiene faros matriciales?",
        respuesta: "Depende del equipamiento. Mira si en Controles y Luces aparece Faros adaptativos; si no aparece, no des por hecho que los tiene."
      },
      {
        pregunta: "¿El Model Y Standard tiene largas adaptativas?",
        respuesta: "No. El Model Y Standard pierde los faros adaptativos frente a otros acabados."
      },
      {
        pregunta: "¿Puedo dejar las largas siempre puestas de noche?",
        respuesta: "No sin mirar. Con faros adaptativos puedes llevarlas más tiempo en carretera oscura, pero si el sistema no recorta bien o hay niebla, lluvia o peatones, pasa a cruce."
      },
      {
        pregunta: "¿Una actualización puede darme faros adaptativos?",
        respuesta: "Solo si el coche ya tiene el equipamiento adecuado. En Europa la función se activó por software en 2024 en coches heredados; comprueba el ajuste en tu pantalla."
      }
    ],
    relacionados: [
      "model-y-juniper-diferencias",
      "model-3-highland-diferencias",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "Algunos Model 3 y Model Y en Europa tienen faros adaptativos: mantienen las largas y atenúan solo los píxeles que deslumbrarían a quien viene de frente o va delante. El Model Y Standard no los lleva.",
      "No te fíes solo del año. En la pantalla, en Controles y Luces, busca Faros adaptativos: si aparece el ajuste, tu coche lo tiene. Si no aparece, no des por hecho que una actualización lo va a añadir."
    ],
    secciones: [
      {
        parrafos: [
          "Con largas automáticas clásicas, el coche elige entre cruce y carretera: si detecta luz delante, quita las largas enteras. Con faros matriciales adaptativos, las largas siguen puestas y se oscurece solo la zona del otro coche. Por eso ves un hueco oscuro alrededor del vehículo de delante y el resto de la carretera sigue iluminado a lo lejos.",
          "El manual avisa de que la función depende del equipamiento y del software. Por eso manda lo que enseñe tu pantalla, no solo el año del coche."
        ],
        titulo: "Matriz no es lo mismo que largas automáticas"
      },
      {
        parrafos: [
          "La prueba buena es la pantalla: busca Faros adaptativos en Controles y Luces.",
          "Si el ajuste no aparece con el coche actualizado, pide a Tesla que confirme el equipamiento por bastidor antes de comprar un faro de recambio."
        ],
        titulo: "Cómo comprobarlo en tu coche"
      },
      {
        parrafos: [
          "Que el coche gestione las largas no te quita la obligación de no deslumbrar. El Reglamento General de Circulación dedica su artículo 102 al deslumbramiento y exige pasar a cruce cuando la larga puede molestar a otro usuario. Tesla dice lo mismo en el manual: Faros adaptativos es una ayuda con limitaciones y el conductor debe llevar los faros bien ajustados según el tiempo y la carretera.",
          "Si un faro alumbra alto, bajo o torcido tras un golpe o un cambio de faro, pide reglaje en taller."
        ],
        titulo: "Normativa y responsabilidad en España"
      },
      {
        lista: [
          "Si ves agua acumulada dentro de un faro o la luz se ve tapada, pide cita en Tesla.",
          "Comprueba en tu coche qué iluminación lleva: el equipamiento cambia según versión y acabado.",
          "Con poca luz, revisa que las luces exteriores y traseras van encendidas."
        ],
        titulo: "Condensación, ambiente y otros detalles"
      }
    ],
    slug: "luces-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Faros",
          "Largas adaptativas por píxeles"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Depende del equipamiento",
            "Solo si aparece el ajuste; la activación europea llegó con el software 2024.8"
          ],
          [
            "Model 3 Highland",
            "Comprueba el ajuste en pantalla",
            "Si aparece Faros adaptativos, sí"
          ],
          [
            "Model Y hasta 2024",
            "Depende del equipamiento",
            "Solo si aparece el ajuste; la activación europea llegó con el software 2024.8"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Comprueba el ajuste en pantalla",
            "Si aparece Faros adaptativos, sí"
          ],
          [
            "Model Y Standard",
            "Sin faros adaptativos",
            "No"
          ]
        ],
        nota: "Tesla avisa en el manual de que la función depende de la región, la configuración, las opciones compradas y el software. En un coche importado de fuera de Europa, manda lo que enseñe su pantalla.",
        titulo: "Qué faros lleva cada versión en Europa"
      }
    ],
    titulo: "Luces de Tesla Model 3 y Model Y: matriz y adaptativas"
  },
  {
    aviso: "Si cambias de diámetro de llanta, comprueba antes que la combinación está en tu ficha técnica o es equivalente legal, y que la llanta deja hueco a la pinza de freno, sobre todo en Performance.",
    descripcion: "Medidas de fábrica del Model 3 y el Model Y por generación, índices mínimos, marca T, espuma acústica y cómo elegir sin perder autonomía.",
    enlaces: [
      {
        ruta: "/guias/cadenas-de-nieve-tesla-model-3-model-y",
        texto: "Cadenas de nieve para Model 3 y Model Y"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Manual del Model 3 Highland, Europa: ruedas y neumáticos",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/Owners_Manual.pdf"
      },
      {
        texto: "Manual del Model Y: ruedas, neumáticos e índices mínimos",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-FDDB10EF-FFA9-46EB-B8CC-03614AE92B6B.html"
      },
      {
        texto: "Michelin España: Pilot Sport EV para eléctricos",
        url: "https://espacioprensa.michelin.es/notas/nuevo-michelin-pilot-sport-ev/"
      },
      {
        texto: "Continental España: neumáticos para vehículos eléctricos",
        url: "https://www.continental-neumaticos.es/about-us/stories/the-right-tire-for--almost--every-e-vehicle/"
      },
      {
        texto: "Manual Model Y hasta 2024: marca T en el flanco",
        url: "https://www.tesla.com/ownersmanual/2020_2024_modely/es_mx/GUID-FDDB10EF-FFA9-46EB-B8CC-03614AE92B6B.html"
      }
    ],
    grupo: "medidas",
    h1: "Qué neumáticos poner a tu Tesla: medida por versión",
    icono: "🔧",
    nombre: "Qué neumáticos poner",
    pasos: {
      lista: [
        "Lee la medida y la presión en la etiqueta del montante de la puerta, no de memoria ni de un configurador.",
        "Copia también el índice de carga, la letra de velocidad y si lleva XL: el nuevo debe igualar o superar los tres.",
        "Decide el tipo según tu uso: verano, todo tiempo con símbolo de nieve o invierno si subes a la nieve a menudo.",
        "Compara la etiqueta europea: agarre en mojado, resistencia a la rodadura y ruido. En un eléctrico, la rodadura se nota en autonomía."
      ],
      titulo: "Antes de pedirlos"
    },
    preguntas: [
      {
        pregunta: "¿Tienen que ser los cuatro iguales?",
        respuesta: "Lo ideal es el mismo modelo en los cuatro, y como mínimo el mismo en cada eje. En los Performance con traseros más anchos, respeta la pareja de medidas de fábrica."
      },
      {
        pregunta: "¿Vale un neumático todo tiempo todo el año?",
        respuesta: "En buena parte de España sí, si lleva el símbolo de nieve de tres picos y cumple medida e índices. Si subes a la nieve a menudo, un invierno de verdad agarra mejor en frío."
      },
      {
        pregunta: "¿Pierdo autonomía si cambio de marca?",
        respuesta: "Puedes perder o ganar algo según la resistencia a la rodadura. Mira esa nota en la etiqueta europea y compárala con la de tu neumático actual antes de decidir."
      },
      {
        pregunta: "¿Cada cuánto hay que cambiarlos?",
        respuesta: "Cuando la banda de rodadura se acerca a los testigos o el neumático envejece, aunque le quede dibujo. Revisa cortes, bultos y desgaste irregular en cada rotación."
      }
    ],
    relacionados: [
      "ruedas-y-presion-tesla-model-y",
      "ruedas-y-presion-tesla-model-3",
      "calibrar-presion-neumaticos-tesla",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "Pon la medida que marca la etiqueta del montante de la puerta del conductor y tu ficha técnica, con índice de carga y velocidad iguales o superiores. Esa etiqueta manda sobre cualquier tabla, incluida esta.",
      "Como referencia, el manual actual del Model Y marca 235/55R18 en 18 pulgadas, 255/45R19 en 19 y 255/40R20 en 20, con traseros más anchos en el Performance. En el Model 3, manda la etiqueta y la ficha de tu coche."
    ],
    secciones: [
      {
        parrafos: [
          "Los neumáticos desarrollados con Tesla se identifican por una marca T en el flanco, como T0, T1 o T2. Tesla dice que están desarrollados para funcionar con el vehículo y optimizar rendimiento, seguridad, fiabilidad y durabilidad.",
          "No es obligatorio montar marca T: puedes poner otro neumático de la medida e índices correctos. Si el tuyo lleva espuma interior y montas uno sin ella, avisa al taller antes de reparar un pinchazo, porque el procedimiento puede cambiar."
        ],
        titulo: "Marca T y espuma acústica"
      },
      {
        parrafos: [
          "Michelin y Continental coinciden en lo mismo: el peso de la batería y el par instantáneo castigan la banda de rodadura, y el ruido de rodadura se oye más. Por eso los neumáticos pensados para eléctricos refuerzan la estructura, cuidan la resistencia a la rodadura para no perder autonomía y trabajan el ruido con espumas y dibujos específicos.",
          "Eso no significa que necesites un neumático con la palabra eléctrico en el nombre. Significa que conviene mirar carga, rodadura y ruido con más cuidado que en un coche ligero, y rotar y alinear cuando toca para que el desgaste sea parejo."
        ],
        titulo: "Por qué un eléctrico gasta más neumático"
      },
      {
        lista: [
          "Bajar el índice de carga o quitar el XL porque esa medida sale más barata.",
          "Montar una medida distinta sin comprobar equivalencia y ficha técnica.",
          "Mezclar modelos muy distintos entre ejes o dejar un neumático muy gastado junto a uno nuevo en el mismo eje.",
          "Olvidar actualizar la configuración de ruedas y neumáticos en la pantalla tras cambiar de medida o rotar.",
          "Inflar a la presión máxima que pone el flanco: la buena es la de la etiqueta de la puerta, en frío."
        ],
        titulo: "Errores que salen caros"
      }
    ],
    slug: "neumaticos-tesla-cuales-poner",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Llanta",
          "Neumático"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "La de tu coche",
            "La medida de la etiqueta de la puerta y de tu ficha técnica"
          ],
          [
            "Model 3 Highland",
            "La de tu coche",
            "La de la etiqueta y la ficha; en el Performance, el manual marca 275/30R20 detrás"
          ],
          [
            "Model Y hasta 2024",
            "19 / 20 / 21 pulgadas",
            "255/45R19 · 255/40R20 · Performance: 255/35R21 delante y 275/35R21 detrás"
          ],
          [
            "Model Y Juniper",
            "18 / 19 / 20 / 21 pulgadas",
            "235/55R18 · 255/45R19 · 255/40R20 · Performance: 255/35R21 delante y 275/35R21 detrás"
          ],
          [
            "Model Y Standard",
            "18 pulgadas",
            "235/55R18, índice 104 XL y velocidad H como mínimo"
          ]
        ],
        nota: "En el Model Y, Tesla marca mínimos XL: 104 en 18 y 19 pulgadas, 101 o 104 en 20, y 98 delante y 103 detrás en el 21 del Performance. No bajes de ahí.",
        titulo: "Medidas de fábrica por versión"
      }
    ],
    titulo: "Qué neumáticos poner a tu Tesla Model 3 o Y"
  },
  {
    descripcion: "Pantalla trasera de 8 pulgadas en el Model 3 Highland y el Model Y Juniper, menos en los Standard. Los modelos anteriores no la llevan.",
    enlaces: [
      {
        ruta: "/modelo/model-y",
        texto: "Accesorios para el Model Y"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Manual del Model 3, pantalla táctil trasera",
        url: "https://www.tesla.com/ownersmanual/model3/es_pr/GUID-518C51C1-E9AC-4A68-AE12-07F4FF8C881E.html"
      },
      {
        texto: "Manual del Model Y, difusores y coches sin pantalla trasera",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-CED714A6-5EED-4CDC-86B9-39131F5D2FA6.html"
      },
      {
        texto: "Qué Tesla tienen pantalla trasera y de qué tamaño",
        url: "https://tescast.app/es/pantalla-trasera-tesla-explicada"
      },
      {
        texto: "Model 3 Standard en España, sin pantalla de segunda fila",
        url: "https://forococheselectricos.com/noticias/tesla-model-3-standard-espana-precio-35000-euros-20251205-39151.html"
      },
      {
        texto: "Model Y Standard frente a Premium en España",
        url: "https://testcoches.es/modelos/tesla-model-y-2025/"
      }
    ],
    grupo: "uso",
    h1: "Pantalla trasera de Tesla: qué Model 3 y Model Y la llevan y para qué sirve",
    icono: "📺",
    nombre: "Pantalla trasera",
    preguntas: [
      {
        pregunta: "¿Mi Model Y de 2023 tiene pantalla trasera?",
        respuesta: "No. La pantalla trasera llegó con el Model Y Juniper de 2025 y el Standard no la trae. Los Model Y hasta 2024 no la llevan."
      },
      {
        pregunta: "¿El Model 3 Standard lleva pantalla trasera?",
        respuesta: "No. Aunque es un Highland, la versión Standard pierde la pantalla de la segunda fila y las salidas de aire traseras pasan a ser manuales. Lo mismo pasa en el Model Y Standard."
      },
      {
        pregunta: "¿Se puede ver vídeo en la pantalla trasera en marcha?",
        respuesta: "Sí, el vídeo de atrás sigue con imagen y sonido mientras conduces; la que se pausa es la pantalla delantera. Necesitas datos y la suscripción de cada servicio."
      },
      {
        pregunta: "¿Cuántos auriculares se pueden conectar?",
        respuesta: "Hasta dos juegos de auriculares Bluetooth, emparejados desde los ajustes de la pantalla trasera o desde la aplicación de control de la pantalla delantera."
      }
    ],
    relacionados: [
      "model-3-highland-diferencias",
      "model-y-juniper-diferencias",
      "tesla-standard-o-premium"
    ],
    respuesta: [
      "La pantalla trasera de 8 pulgadas viene en todos los Model 3 Highland y Model Y Juniper menos los Standard. Los anteriores al Highland y los Model Y hasta 2024 no la tienen, y las versiones Standard de los dos modelos tampoco, aunque sean coches nuevos.",
      "Sirve para que los pasajeros de atrás controlen su climatización y la calefacción de sus asientos, muevan el asiento del acompañante, escuchen música, vean vídeo de las aplicaciones de Tesla y jueguen, con hasta dos auriculares Bluetooth emparejados."
    ],
    secciones: [
      {
        parrafos: [
          "El manual enumera para la pantalla trasera el encendido del climatizador trasero, la velocidad del ventilador y la dirección del aire, el control de la calefacción de los asientos traseros y el movimiento del asiento del acompañante hacia delante o hacia atrás. En el Model Y también se reclinan y abaten los asientos traseros desde esa pantalla.",
          "En entretenimiento hay control de la música, acceso a los servicios de vídeo de Tesla y juegos. También se puede ver la ruta en tiempo real y los alrededores del coche. Para el sonido se emparejan hasta dos juegos de auriculares Bluetooth desde los ajustes de la propia pantalla o desde la pantalla delantera."
        ],
        titulo: "Qué se puede hacer desde atrás"
      },
      {
        parrafos: [
          "El vídeo de atrás sigue funcionando mientras conduces: es la pantalla delantera la que pausa el vídeo al salir de estacionamiento. Eso sí, hacen falta datos, por wifi, por el punto de acceso del móvil o con conectividad premium, y cada servicio de vídeo pide su propia suscripción.",
          "Lo que no hay es un navegador normal con barra de direcciones. Solo funcionan las aplicaciones de vídeo de Tesla; una web de streaming abierta en el navegador delantero no aparece en la pantalla trasera. Si tu plan era que los niños vieran cualquier página, cuenta con una tableta."
        ],
        titulo: "Vídeo en marcha, navegador no"
      },
      {
        parrafos: [
          "Desde los asientos delanteros se manda sobre la pantalla trasera con su aplicación en la barra inferior de la pantalla principal: audio, vídeo y climatización. También se puede bloquear el acceso a la pantalla trasera, útil con niños pequeños que tocan todo, y emparejar los auriculares sin bajar del coche.",
          "Ojo con el volumen y la música: los controles multimedia de atrás también modifican los ajustes de la parte delantera. Si de repente cambia la canción o sube el volumen, mira primero atrás antes de pensar en un fallo."
        ],
        titulo: "Control y bloqueo desde delante"
      },
      {
        parrafos: [
          "En los Model 3 y Model Y sin pantalla trasera, el aire de atrás se dirige ajustando a mano los difusores de la parte trasera de la consola central, como indica el manual del Model Y para los coches sin pantalla. La temperatura y el ventilador se siguen mandando desde delante.",
          "Consejo: si la pantalla te importa, elige un Premium o un Performance que ya la traiga de fábrica. En un Standard nuevo o en un modelo anterior, la alternativa práctica es una tableta con soporte, sabiendo que no controlará la climatización del coche."
        ],
        titulo: "Si tu coche no la lleva"
      }
    ],
    slug: "pantalla-trasera-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Pantalla trasera",
          "Qué hay en su lugar"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "No",
            "Difusores traseros en la consola central, sin pantalla"
          ],
          [
            "Model 3 Highland, menos el Standard",
            "Sí, de 8 pulgadas",
            "Climatización, asientos, vídeo, juegos y navegación desde atrás"
          ],
          [
            "Model Y hasta 2024",
            "No",
            "Difusores traseros en la consola central, sin pantalla"
          ],
          [
            "Model Y Juniper Premium y Performance",
            "Sí, de 8 pulgadas",
            "Climatización, asientos, vídeo, juegos y navegación desde atrás"
          ],
          [
            "Standard (Model 3 y Model Y)",
            "No",
            "Salidas de aire traseras manuales, sin control digital desde atrás"
          ]
        ],
        nota: "Que un coche sea Highland o Juniper no basta: manda el acabado. Si compras de segunda mano y la pantalla te importa, mírala en el coche o pide una foto de la parte trasera de la consola.",
        titulo: "Pantalla trasera según la versión"
      }
    ],
    titulo: "Pantalla trasera Tesla: qué versiones la llevan"
  },
  {
    aviso: "Cambiar una rueda en el arcén es peligroso. Si hay tráfico cerca o poca visibilidad, aléjate del coche y pide asistencia aunque lleves repuesto.",
    descripcion: "El Model 3 y el Model Y no traen rueda de repuesto. Qué kit llevar, qué gato y adaptador necesitas y dónde apoyar sin dañar la batería.",
    enlaces: [
      {
        ruta: "/guias/pinchazo-tesla-sin-rueda-de-repuesto",
        texto: "Pinchazo en un Tesla sin rueda de repuesto: paso a paso"
      }
    ],
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Manual del Model 3 Highland, Europa: elevación y kit temporal",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/Owners_Manual.pdf"
      },
      {
        texto: "Tienda Tesla España: kit de reparación y compresor",
        url: "https://shop.tesla.com/es_es/product/kit-de-reparacion-de-neumaticos-_-compresor-de-aire"
      },
      {
        texto: "Soporte Tesla España: reparación de neumáticos",
        url: "https://www.tesla.com/es_es/support/tire-repair-and-maintenance"
      },
      {
        texto: "Manual del Model Y: kit de reparación temporal, máximo 20 minutos",
        url: "https://www.tesla.com/ownersmanual/modely/es_es/GUID-3A420F3F-D897-4A26-BFEE-B13742D06865.html"
      }
    ],
    grupo: "uso",
    h1: "Rueda de repuesto y gato: qué llevar en un Model 3 o Y",
    icono: "🛞",
    nombre: "Rueda de repuesto y gato",
    pasos: {
      lista: [
        "Para en un sitio seguro y plano, señaliza y mira en la pantalla qué rueda pierde presión y a qué ritmo.",
        "Si es un pinchazo pequeño en la banda de rodadura, el kit temporal puede sellarlo para llegar al taller más cercano, despacio y sin pasar de 100 km.",
        "Si el corte está en el flanco, el agujero pasa de 6 mm o la rueda no retiene el aire, no uses el sellador: pide asistencia.",
        "No saques el tornillo o clavo que veas clavado: ayuda a que el neumático aguante hasta el taller."
      ],
      titulo: "Si pinchas"
    },
    preguntas: [
      {
        pregunta: "¿Cabe una rueda de repuesto en el maletero?",
        respuesta: "Una compacta suele caber en el hueco bajo el piso del Model Y y ocupa parte del maletero en el Model 3. Mide el hueco de tu coche y el diámetro de la compacta antes de comprarla."
      },
      {
        pregunta: "¿Vale cualquier gato de coche?",
        respuesta: "No. Necesitas capacidad suficiente para el peso por esquina y el adaptador que encaja en el punto de elevación de Tesla. Un gato pequeño o mal apoyado puede deslizarse o dañar la batería."
      },
      {
        pregunta: "¿Puedo seguir conduciendo con el sellador puesto?",
        respuesta: "Solo para llegar al taller más cercano, despacio y sin pasar de 100 km. El neumático hay que repararlo o cambiarlo cuanto antes, y el sensor de presión puede necesitar sustitución."
      },
      {
        pregunta: "¿La grúa puede remolcar mi Tesla con dos ruedas en el suelo?",
        respuesta: "No. Tesla pide transportarlo con las cuatro ruedas separadas del suelo, en plataforma o con carros de ruedas, activando el modo de remolque para subirlo."
      }
    ],
    relacionados: [
      "ruedas-y-presion-tesla-model-y",
      "ruedas-y-presion-tesla-model-3",
      "calibrar-presion-neumaticos-tesla",
      "maletero-tesla-model-y"
    ],
    respuesta: [
      "Ni el Model 3 ni el Model Y traen rueda de repuesto de serie, en ninguna generación. De fábrica la salida es el kit temporal de sellador y compresor, si lo llevas, o la asistencia en carretera.",
      "Si quieres poder cambiar una rueda tú mismo, necesitas tres cosas que casen con tu coche: una rueda compacta compatible, un gato con capacidad suficiente y el adaptador que encaja en el punto de elevación. Apoyar el gato bajo la batería puede dañarla."
    ],
    secciones: [
      {
        parrafos: [
          "El kit de Tesla combina compresor y botella de sellador. Sirve para agujeros de hasta 6 mm en la banda de rodadura y es una solución de emergencia: hay que ir a un especialista lo antes posible y no conducir más de 100 km con el neumático así reparado. En el flanco no repara nada.",
          "Ojo, porque Tesla no dice lo mismo en todas partes: la ficha de la tienda marca 30 minutos como máximo para el compresor y luego 60 de reposo, pero el manual del coche dice que no lo dejes encendido más de 20 minutos seguidos. Quédate con el límite más prudente, 20 minutos, y revisa también la caducidad del sellador."
        ],
        titulo: "El kit temporal: hasta dónde llega"
      },
      {
        parrafos: [
          "Las ruedas compactas de terceros existen para Model 3 y Model Y, pero tienen que casar con tu versión: diámetro total parecido al de tu rueda, índice de carga suficiente y hueco libre respecto a la pinza de freno, que en los Performance es más grande y no siempre deja sitio. Comprueba también la velocidad máxima que marca el fabricante de la compacta y respétala.",
          "El gato debe tener capacidad de sobra para levantar una esquina de un coche pesado como estos, y necesitas el adaptador o taco que encaja en el orificio del punto de elevación para que no se deslice. Suma calzos, llave de vaso de 21 mm y una llave dinamométrica si quieres dejar el apriete a 175 Nm. Todo eso ocupa maletero: mídelo antes de comprarlo."
        ],
        titulo: "Si llevas rueda compacta y gato"
      },
      {
        lista: [
          "Solo en los puntos de elevación de la carrocería que marca el manual, con el adaptador bien asentado.",
          "Nunca bajo la batería ni bajo los raíles laterales: Tesla lo prohíbe expresamente y el daño puede ser caro.",
          "Suelo plano y firme, rueda en diagonal calzada y nadie dentro del coche mientras levantas.",
          "Afloja las tuercas un poco antes de levantar, y apriétalas en cruz a 175 Nm ya con la rueda en el suelo.",
          "Si el sitio no es seguro o el gato no asienta bien, no fuerces: asistencia y plataforma."
        ],
        titulo: "Dónde apoyar, y dónde no"
      }
    ],
    slug: "rueda-de-repuesto-y-gato-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Rueda de repuesto",
          "Apriete de tuercas"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "No de serie; kit temporal si lo llevas",
            "175 Nm, vaso de 21 mm"
          ],
          [
            "Model 3 Highland",
            "No de serie; kit temporal si lo llevas",
            "175 Nm, vaso de 21 mm"
          ],
          [
            "Model Y hasta 2024",
            "No de serie; kit temporal si lo llevas",
            "175 Nm, vaso de 21 mm"
          ],
          [
            "Model Y Juniper",
            "No de serie; kit temporal si lo llevas",
            "175 Nm, vaso de 21 mm"
          ],
          [
            "Model Y Standard",
            "No de serie; revisa si llevas kit",
            "175 Nm, vaso de 21 mm"
          ]
        ],
        nota: "Revisa tu maletero antes de un viaje: no des por hecho que el kit o el compresor van dentro, porque el equipamiento varía.",
        titulo: "Por versión"
      }
    ],
    titulo: "Rueda de repuesto y gato en tu Tesla"
  },
  {
    aviso: "Si el ruido viene con peor frenada, dirección floja, desvío claro o un testigo rojo, para en un sitio seguro y contacta con Tesla. No lo dejes para la próxima revisión.",
    descripcion: "Chasquidos, chirridos de frenos, golpeteos y vibraciones en Model 3 y Model Y: qué explica Tesla, qué cuentan los dueños y qué grabar.",
    fecha: [
      "27/12/2026",
      "2026-12-27"
    ],
    fuentes: [
      {
        texto: "Sonidos normales, manual del Model 3 europeo",
        url: "https://www.tesla.com/ownersmanual/model3/en_gb/GUID-AA58ED67-9C93-4EE6-8B19-9FDABE018787.html"
      },
      {
        texto: "Mantenimiento y frenos, manual del Model 3",
        url: "https://www.tesla.com/ownersmanual/model3/es_es/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html"
      },
      {
        texto: "Golpeteo delantero, foro TFF",
        url: "https://tff-forum.de/t/model-y-standard-rwd-2026-fahrwerk-poltert-vorne/433139?page=4"
      },
      {
        texto: "Chirridos de frenos, foro TFF",
        url: "https://tff-forum.de/t/bremsen-quietschen/261399?page=14"
      },
      {
        texto: "Vibraciones del Highland, foro TFF",
        url: "https://tff-forum.de/t/lenkrad-ruckeln-vibrieren-highland/319482?page=38"
      }
    ],
    grupo: "problemas",
    h1: "Ruidos en tu Tesla: cuáles son normales y cuándo pedir cita",
    icono: "🔊",
    nombre: "Ruidos en tu Tesla",
    pasos: {
      lista: [
        "Saca objetos sueltos del habitáculo, la guantera y los maleteros. Muchas vibraciones vienen de algo que se mueve.",
        "Repite el recorrido sin música y graba con el móvil, sin manipularlo conduciendo: que grabe un acompañante o déjalo fijo.",
        "Apunta velocidad, firme, lado, temperatura, si el coche estaba frío y qué hacías: girar, frenar, acelerar o pasar un badén.",
        "Busca daños visibles en neumáticos y llantas.",
        "Si pides cita, sube el vídeo y esos datos. Tesla pide fotos, grabaciones, fecha, velocidad y condiciones para estudiar un problema."
      ],
      titulo: "Antes de pedir cita"
    },
    preguntas: [
      {
        pregunta: "¿Es normal que cruja al salir tras estar parado?",
        respuesta: "Puede serlo, sobre todo con frío o tras lluvia: los frenos sujetan las ruedas en parado y crujen al soltarse. Si se repite en marcha o al girar, grábalo y pide cita."
      },
      {
        pregunta: "¿Un chirrido de frenos es una avería?",
        respuesta: "No siempre. En frío y con humedad puede ser solo ruido. Si frena peor, el pedal va raro, sale un testigo o el desgaste es irregular, pide cita sin esperar."
      },
      {
        pregunta: "¿Por qué zumba aparcado o cargando?",
        respuesta: "Suele ser la climatización cuidando la temperatura de la batería, también sin cargar. Al supercargar se suman ventiladores y golpecitos por dilatación."
      },
      {
        pregunta: "¿Qué grabo para que me hagan caso en el taller?",
        respuesta: "Vídeo donde se oiga claro, con velocidad, firme, lado, temperatura y maniobra. Repite el mismo recorrido y apunta si pasa en frío o siempre."
      }
    ],
    relacionados: [
      "problemas-conocidos-model-y-juniper",
      "problemas-conocidos-model-3-highland",
      "codigos-de-error-tesla"
    ],
    respuesta: [
      "Un Tesla no es silencioso del todo. Chasquidos al aparcar, zumbidos de climatización, golpecitos de la batería al supercargar entran en lo que Tesla describe como funcionamiento normal.",
      "Pide cita si el ruido es nuevo y se repite al girar, pasar badenes o frenar, si vibra el volante en autopista o si viene con holgura, desvío, peor frenada o un testigo. Graba vídeo y apunta velocidad, firme, lado y temperatura."
    ],
    secciones: [
      {
        parrafos: [
          "Al aparcar y al salir se oyen el freno de estacionamiento, un tac de las pastillas y chasquidos o golpecitos bajo el suelo cuando los contactores de la batería se abren o se cierran. Tras estar parado mucho tiempo, sobre todo con frío o lluvia, los frenos pueden crujir al soltar los discos.",
          "En marcha entran el zumbido de la bomba de refrigerante o del compresor, el aviso a peatones a baja velocidad y un repiqueteo trasero si pisas y sueltas el acelerador de golpe. Camino de un Supercargador o supercargando, ventiladores, zumbidos y golpecitos del suelo por dilatación también pueden ser normales."
        ],
        titulo: "Ruidos que Tesla da por normales"
      },
      {
        parrafos: [
          "Hay dueños de Juniper y Standard que cuentan un traqueteo delante, a menudo a un lado, sobre juntas, badenes o firme irregular a baja velocidad. En versiones anteriores también hay dueños que cuentan crujidos al girar despacio o al subir un bordillo rebajado. Las causas que se cuentan varían, así que el sonido solo no dice qué pieza es.",
          "No esperes si notas holgura en la dirección, el coche se desvía, el volante queda torcido o el ruido empeora rápido. En ese caso pide cita sin seguir probando en autopista."
        ],
        titulo: "Golpeteo o crujido de suspensión"
      },
      {
        parrafos: [
          "Tesla explica que los frenos pueden chirriar al pisar el pedal, sobre todo con lluvia, frío, humedad o corrosión superficial. Como la frenada regenerativa usa poco los discos, recomienda pisar el pedal con frecuencia para secar pastillas y discos y evitar óxido.",
          "Hay dueños del Juniper que cuentan un chirrido fuerte justo antes de parar, peor con frío y humedad, que mejora un tiempo tras varias frenadas fuertes y vuelve. Si solo es ruido, pide cita con vídeo para que quede registrado. Si frena peor, el pedal va raro, sale un testigo o ves desgaste desigual, pide cita sin esperar."
        ],
        titulo: "Chirridos de frenos"
      },
      {
        parrafos: [
          "En el Highland hay quejas de vibración en el volante hacia 110 km/h o más, a veces desde la entrega y tras equilibrar las ruedas. No hay una sola causa demostrada para todos los casos: antes de concluir nada toca descartar llantas y neumáticos.",
          "Si entra agua por una ventanilla o una queda desalineada, pide cita con fotos."
        ],
        titulo: "Vibraciones y ruido de viento"
      }
    ],
    slug: "ruidos-tesla",
    tablas: [
      {
        cabeceras: [
          "Versión",
          "Quejas que se repiten",
          "Qué comprobar primero"
        ],
        filas: [
          [
            "Model 3 hasta 2023",
            "Lo que cuentan dueños, sin frecuencia por versión",
            "Si suena al girar despacio, al pasar badenes o solo al frenar en frío"
          ],
          [
            "Model 3 Highland",
            "Vibración en el volante a partir de unos 110 km/h en algunas unidades contadas por dueños",
            "Daños en llanta o neumático y si vibra siempre a la misma velocidad"
          ],
          [
            "Model Y hasta 2024",
            "Lo que cuentan dueños, sin frecuencia por versión",
            "Si el silbido cambia con la velocidad y si una ventanilla queda mal cerrada"
          ],
          [
            "Model Y Juniper",
            "Lo que cuentan dueños, sin frecuencia por versión",
            "Si suena entre 10 y 40 km/h sobre juntas y badenes, y de qué lado viene"
          ],
          [
            "Model Y Standard",
            "Lo que cuentan dueños, sin frecuencia por versión",
            "Objetos sueltos fuera, grabación en firme irregular y cita si se repite"
          ]
        ],
        nota: "Lo de esta tabla son quejas repetidas de dueños, no defectos probados ni una medida de cuántos coches lo tienen.",
        titulo: "Por versión: qué mirar primero"
      }
    ],
    titulo: "Ruidos en un Tesla: normales y de taller"
  },
];
