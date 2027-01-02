# HANDOFF

## 31/12/2026 - /central: cambio de los clics por web (pedido de Vic)

- Portada «Hoy»: columna «Cambio» también a la derecha de «Clics» (clics de hoy frente a ayer a la misma hora), todo en una línea en el móvil. En Ayer, 7 d y 30 d no hay comparación y las columnas de cambio no salen.
- Deshacer: revertir el PR.

## 30/12/2026 - /central: logo de cada red junto a su nombre (pedido de Vic)

- `LogoRed.tsx`: logo a la altura del texto en «Las 4 marcas», las tarjetas de redes, «Visitas que traen las redes» y las listas de origen. Los textos no cambian de tamaño.
- Deshacer: revertir el PR.

## 30/12/2026 - Pinterest (pedido de Vic)

- Canales `/pinterest/{trucos,carga,averias,comparar,accesorios}.xml` (`apps/web/pinterest.mjs`, lee la rama `pines` de tesla-telegram) y textos en `/pines.json` (`lib/pines.ts`). Solo consejos de la web, sin fotos de Amazon ni precios.
- Las láminas las dibuja `pines.py` en tesla-telegram (workflow «Pins de Pinterest», 3 al día).
- Deshacer: apagar ese workflow y quitar los canales en Pinterest.

## 29/12/2026 - /central: orden de la portada (pedido de Vic)

- Tras las cifras de hoy van «Las 4 marcas de un vistazo» y «Evolución y reparto», desplegadas de entrada (`DE_ENTRADA` en `TodasWebs.tsx`). «Visitas que traen los reels» y «Requiere atención» van al final. Si se cierra un apartado, se recuerda en ese navegador.
- Deshacer: revertir el PR.

## 29/12/2026 - /central: «6 reels sin salir» de Recetas era un falso aviso

- El TikTok de Recetas solo publica los reels `video-…` (decisión de Vic del 24/12, `SOLO` en `publicar_tiktok.py` de recetas-telegram). El panel contaba como atrasados los demás. Ahora `soloTikTok` en `lib/marcas.ts` los descarta. Si cambia `SOLO` allí, cambiarlo aquí.
- Deshacer: revertir el PR.

## 29/12/2026 - /central: que no falle y portada corta (elegido por Vic)

- Causa de que saliera a medias: `toLocaleString` con zona horaria por cada fila de `clics_ir`. Con 6.000 filas eran unos 700 ms de CPU y el plan gratis de Cloudflare da 10. Ahora la hora de Madrid se calcula a mano (`packages/core/src/hora-madrid.ts`, comprobada hora a hora de 2025 a 2030). No volver a usar `toLocale…` dentro de bucles en el servidor.
- Los días cerrados se guardan por tramos de 7 en la copia de Cloudflare (`lib/dias-web.ts`, `lib/copia.ts`): `/api/resumen` y la evolución solo leen ayer y hoy. Si cambia la forma de contar, subir el número de `dias:1:`.
- `/api/admin/evolucion` va en dos partes (`?parte=amazon` y `?parte=series`). La curva de Chollesla cuenta ya solo clics a Amazon, como el resumen.
- El navegador reintenta los fallos 5xx dos veces y, si no hay suerte, enseña la última cifra buena de hoy con su hora (`components/control/pedir.ts`). Al salir se borra.
- Portada: totales, 4 webs, comisión del mes frente a 400 € y avisos. El resto, plegado (`Plegable.tsx`); no pide datos hasta que se abre y recuerda lo abierto.
- Deshacer: revertir el PR.

## 29/12/2026 - Títulos y descripciones para Google (pedido de Vic)

- Fichas: el título es el nombre del producto entero, sin precio (`lib/titulo-ficha.ts`). El precio sigue en la descripción.
- `metaPagina` ya no deja títulos de más de 60 caracteres ni descripciones cortadas con «…». Títulos cortos a mano: `lib/titulos-seo.ts` (el H1 no cambia).
- `datos/rutas-con-datos.json`: páginas que Google ya enseñaba el 29/12. Conservan su título de antes.
- Cada ficha enlaza la página de su accesorio y modelo (`/modelo/<modelo>/<categoría>`).
- Descripción propia en las 12 categorías. Las dos guías de alerones del Model 3 Highland ya no comparten título.
- Medir hacia el 26/1/2027 en Search Console. Deshacer: revertir el PR.

## 29/12/2026 - Publicar las webs desde GitHub

- Cloudflare agotó el 28/12 sus 3.000 minutos gratis al mes y dejó de publicar las tres webs. «Publicar las webs» (`publicar-webs.yml`) las construye y publica desde GitHub, gratis por ser repositorios públicos, cada mañana después de «Importar catálogo oficial» o a mano.
- Un solo secreto, aquí: `CLOUDFLARE_API_TOKEN`. Sin él solo ensaya.
- Chollo Voltio y Chollobrico: en Cloudflare, «Build watch paths» es ahora `sitio/*` y `catalogo.json`, para no gastar minutos con cada reel.
- Deshacer: borrar el flujo y el secreto.

## 29/12/2026 - Todas las fichas abiertas a Google y /favicon.ico

- Decisión de vic: las fichas de producto dejan de llevar `noindex` y entran todas en el sitemap (`TODAS_ABIERTAS` en `datos/textos.ts`). La puerta de calidad de antes se llama ahora `fichaConTexto` y solo ordena las fotos de las guías.
- `/favicon.ico` daba 404: ahora está en `public/`.
- Medir hacia el 26/1: páginas indexadas y «Rastreada, actualmente sin indexar». Si bajan las guías, poner `TODAS_ABIERTAS` en `false`.

## 28/12/2026 - 58 páginas de accesorio por versión y 4 versiones nuevas

- Páginas de versión nuevas: `/modelo/model-y-standard`, `model-3-standard`, `model-y-legacy` (2020-2024) y `model-3-legacy` (2017-2023). Llevan `soloPropias: true` en `HUBS_VERSION`: no se les crean páginas automáticas por categoría, para no publicar páginas casi iguales.
- 58 páginas `/modelo/<version>/<accesorio>` con texto propio en `lib/version-tipo/` (un archivo por versión, `indice.ts` las junta). Para añadir una, copiar la forma de `tipos.ts`; `scripts/version-tipo.test.mjs` revisa títulos, enlaces y que no se repitan respuestas.
- `elegidos` son ASIN del catálogo con su motivo, sacado de la ficha del vendedor. Si un producto deja de venderse, su tarjeta desaparece sola y la página sigue abierta.
- Enlazadas desde la página de cada versión, las comparativas y el sitemap. El catálogo pasó de 482 a 704 productos (tesla-telegram PR 46, productos marcados `soloWeb`).
- Deshacer: revertir el PR.

## 28/12/2026 - 45 dudas nuevas en /tu-tesla con los manuales de Tesla

- Dos grupos nuevos: «Pantalla, móvil y ajustes» (`lib/tu-tesla/ajustes.ts`) y «Montar y cambiar cosas tú mismo» (`lib/tu-tesla/montaje.ts`). Total: 124 páginas.
- Fuente: manuales en español de Model 3 y Model Y y guías de montaje de `service.tesla.com/docs/Public` (esa web sí abre; `www.tesla.com` da 403). Direcciones en `M`, dentro de `fuentes.ts`.
- **`tesla-fsd-espana` caduca:** el 15/12/2026 la UE votó a favor y falta la decisión de la Comisión. Actualizarla cuando se publique o cuando se active en España.
- Los bloques de productos con menos de 3 coincidencias no se pintan; saldrán solos al ampliar el catálogo.
- Deshacer: revertir el PR.

## 27/12/2026 - Menos peticiones a Cloudflare

- Cada página vista hacía entre 50 y 75 peticiones: Next pedía por adelantado los datos de todos los enlaces visibles. Los enlaces usan ahora `components/Enlace.tsx`, que solo los pide al pulsar. No importar `next/link` directamente.
- El registro de Cloudflare guarda una de cada 20 visitas (`head_sampling_rate` en `wrangler.jsonc`): con todas se agotaba el cupo gratis del día. No afecta a las visitas ni a las estadísticas del panel.
- Deshacer: revertir el PR.

## 27/12/2026 - Copia de las páginas en Cloudflare para no agotar la CPU

- El plan gratis corta a los 10 ms de CPU y algunas visitas recibían el error 1102 (503), también en páginas fijas. `cache-paginas.mjs` guarda un día cada página ya generada en el centro de datos de Cloudflare, atada a la versión desplegada (`VERSION` en `wrangler.jsonc`): con cada despliegue se empieza de cero. No entran panel, api ni navegación interna. Una respuesta que sale de la copia lleva `x-copia: si`.
- Deshacer: revertir el PR.

## 27/12/2026 - Nueve dudas más de dueños (completa las 14)

- En `/tu-tesla`: `adaptadores-carga-tesla`, `bateria-12v-tesla`, `colchon-tesla-medidas`, `filtro-habitaculo-tesla`, `luces-tesla`, `neumaticos-tesla-cuales-poner`, `pantalla-trasera-tesla`, `rueda-de-repuesto-y-gato-tesla` y `ruidos-tesla`. Preparadas por los agentes de Muse de Vic y revisadas aquí.
- Contrastado: Model Y Standard sin HEPA, pantalla trasera ni faros adaptativos, corte de plomo a litio y colchón a medida. El manual y la tienda de Tesla no abren desde aquí: esas frases las comprobaron los agentes.
- Corregido: la pantalla trasera la llevan todos los Highland y Juniper menos los Standard, no solo Premium y Performance.
- Deshacer: revertir el PR.

## 27/12/2026 - Cinco dudas de dueños que acaban en compra

- En `/tu-tesla`: `carplay-android-auto-tesla`, `v2l-tesla`, `mando-garaje-tesla`, `portabicicletas-tesla` y `cargador-tesla-en-casa-potencia`. Preparadas por los agentes de Muse de Vic y revisadas aquí.
- Contrastado: V2L (testcoches, 24/12/2026), potencias del Conector móvil (manual de Tesla) y que CarPlay no ha salido. **Si Tesla lanza CarPlay, cambiar esa página el mismo día.**
- Deshacer: revertir el PR.

## 27/12/2026 - Problemas conocidos: Model 3 Highland, Model 3 hasta 2023 y Model Y hasta 2024

- Tres páginas nuevas en `/tu-tesla` (`lib/tu-tesla/problemas.ts`), preparadas por los agentes de Muse de Vic y revisadas aquí. Con la del Juniper queda completo el grupo.
- Contrastado: campañas y cifras alemanas en la copia del registro KBA, airbag del Model 3 (SR/02850/26) y boletín de Tesla de la cámara trasera. Los foros los revisó otro agente; desde aquí no abren.
- Deshacer: revertir el PR.

## 26/12/2026 - Abrir sin tarjeta, actualizar sin wifi y precalentar la batería

- Tres dudas nuevas en `/tu-tesla`: `abrir-tesla-sin-tarjeta`, `actualizar-tesla-sin-wifi` y `precalentar-bateria-tesla`. Las prepararon los agentes de Muse de Vic, con sus frases de fuente, y se revisaron aquí.
- El preacondicionamiento manual (software 2026.44.3.1) se ha contrastado en su fuente. El manual de Tesla no abre desde aquí: esas frases las comprobaron los agentes.
- Deshacer: revertir el PR.

## 26/12/2026 - Problemas conocidos del Model Y Juniper

- `/tu-tesla/problemas-conocidos-model-y-juniper`, primera página del grupo «Problemas conocidos» (`lib/tu-tesla/problemas.ts`). El texto lo preparan los agentes de Muse de Vic y se revisa aquí antes de publicar. Faltan Highland, Model Y hasta 2024 y Model 3 hasta 2023.
- Un tema puede llevar su propia fecha de consulta (`fecha`); si no, usa `FECHA_FUENTES`.
- Contrastado con el boletín de Tesla, la copia del registro británico y la NHTSA. Los foros los revisó otro agente; desde aquí no abren.
- Deshacer: revertir el PR.

## 25/12/2026 - El canal de Telegram pasa a ser t.me/chollesla (pedido de Vic)

- Vic cambió el enlace público de t.me/teslaaccesorios a t.me/chollesla. Cambiado en la web, el panel y el webhook (`CANAL_PRINCIPAL`). El enlace viejo ya no abre nada.
- No cambian: el bot @teslaaccesorios_bot ni las etiquetas de Amazon `teslaaccesorios-21`. En `telegram_altas`, las altas anteriores siguen con el nombre viejo.

## 23/12/2026 - Dudas de tu Tesla: 49 páginas para que Google traiga gente (pedido de Vic)

- Motivo: en 28 días Chollesla salió 344 veces en Google y Recetas, 344.000. La web enseñaba productos y no contestaba nada de lo que buscan los dueños de un Tesla.
- `/tu-tesla` y `/tu-tesla/<slug>`: medidas, batería, qué versión elegir, cómo se hace, problemas al cargar y códigos de error. Textos en `lib/tu-tesla/*.ts`; datos por versión en `datos/tesla-versiones.json` (EV Database).
- Fuentes: manual de Tesla y EV Database, 23/12/2026. Todo contado con nuestras palabras. Un código que no esté en el manual no se inventa. Al salir una versión nueva, revisar los datos y `FECHA_FUENTES`.
- Enlazadas desde portada, menú, páginas de modelo, guías, sitemap y llms.txt. Prueba: `scripts/tu-tesla.test.mjs`.
- Artículos automáticos de producto: de 5 a 1 al día (`MAXIMO` en `scripts/articulos-auto.mjs`), decisión de Vic.
- Deshacer: revertir el PR.

## 23/12/2026 - Central: comisiones por mes y día, y redes en tarjetas (pedido de Vic)

- `Comisiones.tsx` en «Todas las webs»: meses desplegables con una casilla por día. Guarda sola cada casilla (`/api/admin/comisiones`, PUT) y suma día, mes, año y total. Usa las mismas filas de `ingresos_afiliados` (tienda `amazon`, origen `manual`) que los gráficos y el formulario de /admin; no hay migración. Cada guardado toca solo esa columna.
- El bloque va debajo de «Reparto entre webs» y sale cerrado, con el total del mes a la vista (pedido de Vic).
- Las casillas van en el orden de Amazon Afiliados: clics, productos pedidos, facturación de productos e ingresos. Salen siempre las cuatro al anotar (24/12, pedido de Vic); Intro recorre las cuatro casillas y pasa al día siguiente.
- `GraficosComisiones.tsx` (24/12, pedido de Vic): evolución de clics, productos pedidos, facturación e ingresos, 30 o 90 días o por meses. Compara la media por día anotado, no el total.
- `FichaMarca.tsx`: una tarjeta por red (gente, vistas y reels publicados) en lugar de las listas «Comunidad» y «Reels publicados».
- Fuera «Comisión anotada este mes» de la ficha de Chollesla: sumaba también las importaciones antiguas (`amazon:tesla…`) y salía 296,11 € cuando lo anotado eran 119,11 €.
- Deshacer: revertir el PR. Lo anotado se queda en la base y se sigue viendo en /admin.

## 23/12/2026 - Kits en un clic (pedido de Vic)

- `/kits` y `/kits/<slug>`: todo lo necesario para un caso, marcado, y un botón que lo mete junto en la cesta de Amazon con nuestra etiqueta (`CestaKit.tsx`, formulario «Add to Cart» con `ASIN.1`, `ASIN.2`…). Salen en portada, menú, sitemap y llms.txt.
- Kit nuevo o cambio de piezas: `lib/kits-datos.ts` (ASIN elegido a mano y, si falta en el catálogo, búsqueda por título). La lógica, `lib/kits.ts`, es igual en Chollesla, Voltio y Chollobrico: un cambio va en las tres.
- Los clics se guardan como `kit-<slug>`.
- Deshacer: revertir el PR.

## 23/12/2026 - Canal de Telegram más visible (pedido de Vic, las 4 webs)

- `lib/telegram.ts`: frase y regalo del canal (un PDF en el mensaje fijado). `AvisoTelegram` y `BotonTelegram` salen en fichas, guías, categorías y portada; `pos` dice desde dónde se pulsa.
- `AvisoSalida.tsx` (igual en Chollesla, Voltio y Chollobrico): tarjeta pequeña al irse, una vez por visita. En ordenador, cuando el ratón sale por arriba; en móvil, al volver hacia arriba tras 25 s de lectura. No sale con el aviso de cookies abierto, viniendo de Telegram ni a quien ya entró.
- Los clics al canal se guardan como `/telegram/<sitio>` y salen en Tráfico, en campañas, como «Clics hacia Telegram». No cuentan como páginas vistas.
- Fuera los textos que prometían avisar de bajadas de un producto (Amazon Afiliados no permite alertas de precio).
- Deshacer: revertir el PR. Solo la tarjeta de salida: quitar `<AvisoSalida />` de `app/layout.tsx`.

## 23/12/2026 - Secciones en recuadros de color, páginas «Para…» y botón de la cesta (pedido de Vic, como en Recetas)

- `Seccion.tsx` y `app/secciones.css`: cada bloque de la portada va en un recuadro con título grande, icono y color. Iguales en Chollesla, Voltio y Chollobrico: un cambio va en las tres.
- `/para/<slug>`: 10 páginas por necesidad. Lógica en `lib/secciones.ts`; textos, filtros y menú en `lib/secciones-datos.ts`. Un bloque con menos de 3 productos no sale.
- Menú de la izquierda por grupos: Hoy, Tu Tesla, ¿Qué necesitas?, tipos de accesorio y Ayuda.
- «Añadir a la cesta» se salía de la tarjeta entre 1040 y 1160 px por la rejilla fija de 6 columnas. Ahora `.rejilla-compra` pone las que caben (mínimo 182 px).
- Deshacer: revertir el PR.

## 23/12/2026 - Hora junto a los precios y «¿Qué Tesla tengo?» (pedido de Vic: más mejoras)

- Amazon Afiliados pide un sello de fecha y hora junto al precio cuando se consulta menos de una vez por hora, y su declaración completa a mano (licencia, 2.i). `SelloPrecio.tsx` y `formatoRevision` lo pintan; la declaración está en el pie (`#aviso-precios`).
- La hora sale del último guardado de `precios.json` en tesla-telegram (`PRECIOS_GUARDADOS` en importar-catalogo.yml). Si no se sabe, solo sale la fecha.
- `/que-tesla-tengo` (`lib/identificar.ts`, con fuentes): dos o tres preguntas y sale la versión. Enlazada desde el filtro de la portada, el sitemap y llms.txt.
- Portada: `HerramientasPortada.tsx` enseña las tres herramientas gratis.

## 22/12/2026 - «Bajadas de precio» solo con datos de Amazon (decisión de Vic)

- Amazon Afiliados prohíbe el seguimiento de precios (requisitos de participación, 6 y). `/bajadas-de-precio`, las etiquetas, las comparativas, los chollos del día y el email de los viernes usan el precio anterior o recomendado que da la API (`ref` en `stock.json`), no el historial del agente.
- Fuera `bajadas.json` y el botón «Avísame cuando baje lo que busco». Con los datos de hoy la página pasa de 171 productos a 24.
- El agente de Telegram (tesla-telegram) sigue guardando `historial_precios.json` y lo usa en sus mensajes: no se ha tocado.

## 22/12/2026 - Retirado «Avísame si baja» en las tres webs (decisión de Vic)

- Motivo: las políticas de Amazon Afiliados, apartado (y), no permiten seguimiento ni alertas de precio sin acuerdo con Amazon (https://afiliados.amazon.es/help/operating/policies). Vic eligió quitarlo sin pedir permiso. No volver a ponerlo.
- Fuera: `AvisameSiBaja.tsx`, el alta y el envío (`/api/avisos-precio` y `/envio`), la acción «Avisos de precio» y sus scripts, y las menciones en las guías.
- Se queda, solo para borrar datos: `/api/avisos-precio/baja` (enlaces de los correos ya enviados), /alertas y /borrar en el bot, y el borrado por plazo (90 días o un año), que ahora se hace desde el webhook de Telegram.
- Las alertas de `/alertas` (novedades por palabra, con cuenta) y `/bajadas-de-precio` no cambian.

## 22/12/2026 - Temporadas: guías con fecha y destacado automático

- `lib/calendario.ts`: una guía con `publicar` no existe hasta ese día (igual que en Voltio y Chollobrico). `GUIAS` solo lleva las ya publicadas; `TODAS_LAS_GUIAS`, todas.
- `lib/guias-temporada.ts`: San Valentín (18/1), Semana Santa (22/2), verano (10/5), Prime Day (24/5) y Black Friday (18/10). Sin año en la dirección, para reutilizarlas.
- `lib/temporadas.ts`: qué guía se destaca en cada época (`DESTACADO_POR_DEFECTO`), por mes y día. Semana Santa se revisa cada año; Prime Day se añade cuando Amazon diga la fecha.

## 22/12/2026 - Alertas «Avísame si baja» en Chollesla, Voltio y Chollobrico

- En cada ficha de Amazon, `AvisameSiBaja.tsx`: alerta de ese producto por email o Telegram, sin cuenta, con precio máximo opcional. Sin él, avisa con una bajada de al menos un 3 % y 0,50 €. Un solo aviso y se cierra.
- Las tres webs guardan en la misma base: D1 `chollesla-avisos` (binding `AVISOS`, se crea sola). Rutas `/api/avisos-precio` (alta), `/baja` (borrar, con botón de confirmar) y `/envio` (solo para la acción de GitHub; su clave se deriva de `SUPABASE_SERVICE_ROLE_KEY`, no hay secreto nuevo).
- Acción «Avisos de precio» (`avisos-precio.yml`, cada hora de 6 a 21 UTC): `scripts/avisos-precio.mjs` compara con los tres catálogos y manda los correos por Resend. Los de Telegram los manda el Worker con @teslaaccesorios_bot. Entrada `prueba_email` para un correo de ejemplo.
- El webhook del bot pasa a recibir también mensajes privados (`asegurarWebhook` lo activa solo en la primera tirada): /alertas, /borrar.
- Las alertas de `/alertas` (novedades por palabra, con cuenta) no cambian.

## 22/12/2026 - Animaciones y dinamismo (pedido de Vic, las 4 webs)

- `app/movimiento.css` + `components/Escaparate.tsx` (iguales en Chollesla, Chollo Voltio y Chollobrico): cinta con los mayores descuentos de hoy en la portada (con botón de pausa; no sale con menos de 6 ofertas), tarjetas que entran con el scroll y se elevan al pasar el ratón, brillo en «Ver en Amazon» y carrito que salta.
- «Ahorras X €» y barra de lo que queda de día en los chollos del día (antes − ahora, dato real).
- Solo transform/opacity y animaciones ligadas al scroll por CSS, sin JavaScript nuevo. Con «reducir movimiento» no se anima nada.
- El brillo de `.btn-reclamo` movía `left`; ahora usa transform.
- Clases: `tarjeta-viva` (tarjeta), `brillo` (botón), `brillo-fijo` (brillo cada 5 s).

## 19/12/2026 - /central: dashboard de las 3 webs en una página aparte

- Vic quiere una página solo para el dashboard de las 3 webs; /admin queda para Chollesla (de momento no se le quita nada).
- Nueva ruta `/central` (`components/control/CentralApp.tsx`, mismo login y misma tabla `administradores`). Menú: Todas las webs, Tráfico Chollesla, Tráfico Recetas, Tráfico Chollovoltio.
- Tráfico Chollesla y Chollovoltio = el panel de tráfico de /admin (Tráfico, De dónde vienen, Contenido, Productos). Voltio se lee con `GET /api/admin/trafico?web=voltio`, que pasa la petición a chollovoltio.es con VOLTIO_ADMIN_CLAVE (misma respuesta, mismo código).
- Tráfico Recetas = lo que da el plugin RAF Chollo en público (`/wp-json/raf2/v1/resumen`: hoy, ayer, 7 y 30 días) + enlaces al panel completo y a Jetpack. El detalle solo está en el plugin (código fuera de GitHub).
- /central fuera de robots, sin cabecera de la web y sin contar como visita.
- Estado: PR abierta.

## 18/12/2026 - «Todas las webs»: paneles de cada web, Amazon y gráficos

- Vic quiere controlar todo desde «Todas las webs» sin cambiar de página: enlace al panel admin de cada web, a las ganancias de Amazon Afiliados y un dashboard más completo.
- Cada marca tiene botones «Web» y «Panel admin» (Recetas: recetasdeairfryer.com/panel/; Chollesla: pestaña Tráfico de este panel; Chollo Voltio: chollovoltio.es/admin).
- Nuevas tarjetas (`components/control/Tablero.tsx`): «Requiere atención» (webs caídas, reels sin salir, token de Meta, bajón de visitas frente a ayer a la misma hora, ganancias sin anotar >3 días, propuestas de «Qué crear ahora»), «Accesos directos» (Amazon Afiliados › Ganancias destacado + Search Console, Analytics, Jetpack, Meta, TikTok Studio, Buffer, WordPress, Cloudflare, Supabase, GitHub), «Ingresos de Amazon» (comisión del mes, proyección a fin de mes, pedidos, conversión, € por clic, objetivo 100 €/mes y barras de 6 meses con tabla), «Evolución 30 días» (líneas por web de visitas, clics o páginas, con tooltip y tabla) y «Reparto entre webs» (barras apiladas de visitas y clics). La tabla «de un vistazo» suma clics por visita y páginas por visita.
- Datos: nuevo `GET /api/admin/evolucion` (solo admin): serie diaria de Chollesla (Supabase), de Chollo Voltio (su /api/admin/trafico con VOLTIO_ADMIN_CLAVE) y comisiones de Amazon por mes (`ingresosPorMes` y `proyectarMes` en packages/core, con tests). Recetas no tiene serie diaria (el plugin solo da totales).
- Arreglo: en móvil la rejilla del panel se salía de ancho (`.ctl-grid > * { min-width: 0 }`).
- Estado: PR abierta.

## 17/12/2026 - Panel: vistas de reels sin permiso

- Primera ejecución de las métricas (17/12): seguidores OK en las 3 marcas; vistas de reels sin leer: Meta devuelve «read_insights permission missing» (FB) y «Application does not have permission» (IG). El token necesita read_insights e instagram_manage_insights. Cada repo guarda el motivo en `avisos` de `reels/metricas.json`; el panel muestra «falta permiso» en vez de 0.

## 17/12/2026 - Panel: seguidores y vistas de Facebook e Instagram

- Sin token nuevo: cada repo de reels (tesla-telegram, recetas-telegram, chollovoltio) tiene `metricas_meta.py` y el flujo «Métricas de Facebook e Instagram» (05:40 y 17:40 UTC y a mano), que con su propio `FB_PAGE_TOKEN` guarda en `reels/metricas.json` seguidores de la página y de Instagram y vistas de los reels de 7 días. Si Meta falla guarda el error (sin token).
- `lib/marcas.ts` lee ese archivo; la ficha y la tabla de «Todas las webs» muestran Facebook, Instagram y vistas de reels, o «token caído».
- Estado: PR abierta (y una PR en cada repo de reels).

## 17/12/2026 - «Todas las webs» como panel principal (todos los datos de las 3 marcas)

- Vic quiere que la pestaña «Todas las webs» de /admin sea el panel principal con todos los datos de Chollesla, Recetas Airfryer y Chollo Voltio, no solo visitas, páginas y clics.
- Nuevo `GET /api/admin/marcas?web=recetas|chollesla|voltio` (solo admin; una marca por petición para no pasar del límite de subpeticiones del Worker). Lógica en `lib/marcas.ts`; lectores puros en `packages/core/src/marcas.ts` (+ tests): `estadoReels`, `leerTikTok`, `contarSitemap`, `madridAMs`.
- Qué sale por marca, sin secretos nuevos: Telegram (suscriptores y vistas de los últimos mensajes, `datosCanal` en `telegram-datos.ts`), TikTok (seguidores, vídeos y me gusta del perfil público), reels por red (hoy, 7 d, último y «sin salir» = tocaba hace >90 min en las últimas 48 h, leído de `reels/cola.json`, `publicados.json` y `tiktok.json` de tesla-telegram, recetas-telegram y chollovoltio), contenido (Recetas: artículos totales, nuevos en 7 d y últimos 3 por la API de WordPress; Chollesla y Voltio: páginas del sitemap; propuestas de «Qué crear ahora»). Solo Chollesla: más clicados, páginas y origen en 7 d, suscriptores del correo semanal y comisión anotada este mes.
- Arriba, tabla «Las 3 marcas de un vistazo». Cada marca lista «Datos que aún no llegan» y qué acceso hace falta.
- Chollo Voltio: si se crea el secreto `VOLTIO_ADMIN_CLAVE` (la misma ADMIN_CLAVE de chollovoltio-web) en el Worker de Chollesla, salen también sus más clicados, páginas y origen.
- Falta (accesos de Vic): Meta (vistas/seguidores FB e IG), YouTube (clave API), Recetas detalle (endpoint con clave en RAF Chollo) y newsletter Jetpack; comisiones de Amazon siguen a mano (no hay API).
- Estado: PR #10 fusionada el 17/12; Vic creó VOLTIO_ADMIN_CLAVE en Runtime variables del Worker chollesla.

## 16/12/2026 - Panel: pestaña «Todas las webs»

- Vic quiere ver en una sola pantalla las 3 webs (Recetas Airfryer, Chollesla y Chollo Voltio). Nivel 1: nueva pestaña «Todas las webs» en /admin (`components/control/TodasWebs.tsx`) con selector Hoy/Ayer/7 d/30 d, total y una tarjeta por web (visitas, páginas, clics a Amazon) y % frente a ayer a la misma hora en «Hoy». Sale de `GET /api/admin/todas` (solo admin, `comprobarAdmin`), que lee en el servidor los resúmenes públicos de las 3 webs (solo cifras, sin secretos). Si una web no responde se avisa y el total no la incluye.
- Nivel 2 (páginas, productos, países de las otras webs) queda pendiente: exigiría un endpoint con clave secreta en cada web (en los secretos de Cloudflare o Hostinger, nunca en el chat ni el código).
- En Recetas el resumen es el mu-plugin `raf-resumen.php` (v2); la versión anterior quedó como `raf-resumen-old.txt` (inerte).
- Estado: PR abierta, sin probar en producción.

## 16/12/2026 - Widget: ayer y comparación a la misma hora

- Vic quiere elegir «Ayer» en el widget y ver si lo de hoy va mejor o peor que ayer a esta misma hora (visitas, páginas, clics). `/api/resumen` añade `ayer` (día completo) y `hoy_h` y `ayer_h` (ambos de las 00:00 hasta la última hora completa, `hasta_hora`, en tiempo de Madrid, para comparar igual con igual). Sigue siendo solo tres cifras, sin datos de personas.
- Estado: en producción (Chollesla, Chollo Voltio y Recetas), widget actualizado.

## 16/12/2026 - «Qué crear ahora»: 2 comparativas nuevas

- Vic veía «11» en el panel de Chollesla y «19» en el de Recetas y pensaba que eran artículos pendientes: son la suma de clics a Amazon (7 días) de las propuestas de «Qué crear ahora». Chollesla tenía 3 propuestas (alfombrilla 6 clics, consola 3, asiento 2). Nadie las escribe solas: `/api/cola` lo leía una tarea del PC que ya no existe.
- Nuevas en `guias-comparativas.ts`: `organizador-consola-tesla-flocado-abs-o-extension-spigen` (bandeja flocada LANTU, bandeja ABS LANTU, extensión Spigen) y `alfombrillas-model-3-highland-suelo-maletero-y-consola` (pack con suma: 3D todo clima, maletero LANTU, consola frani). Datos solo de las fichas (consultadas el 16/12), sin precios a mano.
- `cola-contenido.ts`: el tipo «asiento» juntaba rejillas de ventilación bajo el asiento con una funda; ahora solo agrupa fundas, cubiertas, cojines y protectores de asiento.

## 16/12/2026 - Resumen público para el widget del móvil

- Vic quiere ver visitas, páginas vistas y clics a Amazon de sus 3 webs en un widget del móvil. El panel /admin pide sesión, así que se añade `GET /api/resumen`: solo tres cifras (visitas, páginas vistas, clics a Amazon) para hoy, 7 y 30 días, con las mismas cuentas del panel (`totales` de `lib/trafico`). Sin páginas, productos, países ni datos de personas. Caché pública de 5 minutos.
- Estado: PR abierta, sin probar en producción.

## 14/12/2026 - Chollos del día: hasta 54 y 6 por fila

- Vic quiere en la portada tantos chollos como Recetas (54) y 6 por fila, como allí. `ChollosDelDia.tsx`: `CUANTOS = 54` (antes 8) y rejilla 2/3/4/6 columnas (móvil, sm, md, lg) con tarjetas más compactas (foto 300 px, textos y botones más pequeños). En tesla-telegram `ofertas_dia.py` pasa `MAXIMO` de 24 a 54 con los mismos umbrales (≥10 % y ≥2 €): el 14/12 salen 35.

## 14/12/2026 - Correo de alertas con el diseño del semanal

- Vic probó el correo de prueba: enlaces ya a chollesla.es, pero salía sin fotos y todo junto. `componerCorreo` usa ahora la plantilla del email semanal (cabecera CHOLLESLA, foto de 104 px, título, precio en verde y botón «Ver el producto», pie con aviso de Amazon). Sin precio anterior ni %, porque la alerta no lo comprueba.
- `enviar-alertas.mjs` pide también `foto` a `chollos_publicos`. Enlaces con `utm_campaign=alertas`. Test: 5/5.

## 14/12/2026 - Correo de alertas: fuera el fallback a workers.dev

- Problema: el correo de alertas del 14/12 enlazaba los 12 productos y `/alertas` a `chollesla.victor-martin-juanas.workers.dev` porque `enviar-alertas.yml` caía a ese dominio si faltaba la variable `SITIO`.
- `enviar-alertas.yml`: `SITIO: ${{ vars.SITIO }}` sin fallback; primer paso «Comprobar SITIO» falla si no es `https://chollesla.es`; paso «Test de enlaces del correo» antes de enviar. Nueva entrada manual `prueba_email`: manda un solo correo `[PRUEBA]` con los 12 últimos chollos y no toca alertas ni caduca nada.
- `scripts/lib/correo-alertas.mjs` (`validarSitio`, `componerCorreo`): misma composición y textos que antes, sacada para poder probarla. `scripts/correo-alertas.test.mjs` (`npm run test:scripts`): ningún enlace con `workers.dev` y todos empiezan por `https://chollesla.es/`.
- Texto (decisión de Vic, 14/12): asunto y cuerpo pasan de «N chollos nuevos» a «N novedades que encajan con tus alertas», porque la alerta no comprueba descuento real.
- Pendiente (Vic): crear la variable de Actions `SITIO` = `https://chollesla.es` y lanzar una prueba con `prueba_email`.
- Quedan menciones a workers.dev solo en README (estado antiguo), HANDOFF (historia) y `docs/ALTAS_AFILIADOS.md` (texto de antes del dominio); ninguna en código ni plantillas de correo o Telegram.

## 23/11/2026 (39) - Guías de compra (SEO + tráfico)

- Nuevas páginas editoriales: `/guias` (índice) y `/guias/<slug>` (7 guías) definidas en `apps/web/src/lib/guias.ts`; la plantilla es `app/guias/[slug]/page.tsx`. Guías: accesorios imprescindibles Model Y Juniper y Model 3 Highland, accesorios baratos (< 20 €), cargadores y cables, alfombrillas, organizadores y protectores de pantalla.
- Contenido: texto de compra general (sin datos inventados ni rankings de «mejores»), lista «Qué mirar antes de comprar», bloques de productos calculados del catálogo real (prefieren fichas indexables; mínimo 3 por bloque, 6 como máximo), enlaces a los hubs `/modelo/...` y `/categoria/...`, FAQ con JSON-LD, Article + ItemList JSON-LD y migas.
- Enlazadas desde el menú («Guías») y el pie; añadidas al `sitemap.ts` (8 URL nuevas).
- Verificado en local: `next build` compila y pasa TypeScript (hay timeouts de 60 s de generación estática si el equipo está ocupado; no es del código).
- Pendiente (Vic): reenviar `sitemap.xml` en Search Console y pedir indexación de `/guias` y de 2-3 guías. Ideas siguientes: guía por tienda, guía «cómo funcionan los códigos», más texto propio en cada guía cuando haya datos de clics.

## 23/11/2026 (38) - Texto propio por ficha y oleada de indexación

- `packages/core/src/texto-ficha.ts` (+ 18 tests): `generarTextoFicha()`, `crearContexto()`, `validarTextoFicha()`, `datosDelTitulo()`, `shingles()`/`jaccard()`. Genera en el build 200-250 palabras + 3 FAQ por ficha solo con datos reales (título, compatibilidad declarada, categoría, tienda, precio final y código, estadísticas del catálogo, opiniones reales de Amazon). No se toca `oficiales.json`: el importador diario sigue intacto.
- `apps/web/src/datos/textos.ts`: `textoDe()`, `fichaIndexable()` (puerta de calidad: texto válido, no casi duplicado, no «Otros» sin descripción, y `OLEADA_INDEXACION`), `datos/opiniones.json` (37 resúmenes reales copiados del agente de Telegram). `fichaIndexable` ya no está en `datos/chollos.ts`. La ficha pinta el texto («Qué debes saber antes de comprarlo») y una FAQ visible con JSON-LD; `Product.description` = primer párrafo.
- Resultado: indexables 322 -> **1.262** (oleada 1: fichas con algún dato propio además del precio); 1.803 con la oleada 2 (`OLEADA_INDEXACION = 2`). Unicidad medida con `node scripts/informe-unicidad.mjs`: media Jaccard 0,33 entre fichas de la misma categoría y tienda, 96 % de los pares por debajo de 0,5, 0 pares >= 0,8 entre las indexables. Detalle y 10 fichas revisadas a mano en `docs/SEO_CHOLLESLA.md` sección 9.
- Pendiente: (1) Vic: reenviar `sitemap.xml` y pedir indexación de unas fichas en Search Console; con 3-4 semanas de datos decidir la oleada 2. (2) Conectar el historial de precios: `importar-catalogo.mjs` debería traer `historial_precios.json` de tesla-telegram a un archivo aparte (p. ej. `datos/historial.json`, añadido al `git add` del workflow) y `textoDe` pasar `historial` al generador; el generador ya lo soporta. (3) Pedidos de AliExpress: el catálogo web no los guarda; si el importador los trajera, añadir un bloque. (4) Muchos títulos de Hansshow/Tesery siguen en inglés (importador de traducción), el texto los cita tal cual. (5) `npm run lint` sigue fallando por 5 errores previos de react-hooks.

## 23/11/2026 (37) - SEO (agente 4)

- Auditoria, checklist y plantillas en `docs/SEO_CHOLLESLA.md`. Paginas nuevas: `/modelo/model-y-juniper`, `/modelo/model-3-highland`, `/modelo/<version>/<categoria>` (24 paginas, minimo 8 productos), `/chollos-tesla-esta-semana`, `/codigos-descuento` y `/codigos-descuento/<tienda>`. Quitados Model S, Model X y Cybertruck.
- Puerta de calidad: solo las fichas con descripcion real (>= 60 caracteres, `MIN_DESCRIPCION`) son indexables y entran en el sitemap (322 de 1.896); el resto `noindex, follow`.
- `metaPagina()` (canonical, hreflang es-ES, OG con imagen), `public/og-chollesla.png` (logo, sin IA), JSON-LD de listados (CollectionPage + ItemList), FAQ y migas, `llms.txt`.
- Tests: 60 + 15 en verde; typecheck y build en verde. `npm run lint` ya fallaba antes por 5 errores de react-hooks en componentes que no se han tocado.
- Pendiente de Vic: ver seccion 8 de `docs/SEO_CHOLLESLA.md` (reenviar sitemap, Always Use HTTPS y redireccion de www en Cloudflare).

## 22/11/2026 (36) — Precios al día y tema claro por defecto

- Fuera el cartel «Precio de esta semana». Ahora la tarjeta solo avisa («Precio sin revisar desde hace N días») si el precio pasa de 7 días (`AvisoPrecio`); la ficha pone «Precio revisado el dd/mm/aaaa». Pie con «Última revisión» (fecha más reciente del catálogo).
- Caducidad en la web (`datos/chollos.ts`): un producto con más de 10 días sin precio nuevo no se muestra; se mide contra la revisión más reciente del catálogo para que, si la actualización se parase, la web no se vacíe. La regla de Telegram (quitar el precio a los 10 días) hace que el importador ya no los traiga.
- Revisión diaria, sin tandas (la carga es pequeña: 1.392 productos son de tiendas Shopify sin API key y solo 202 de Amazon): `tesla-telegram` `actualizar_precios.yml` corre cada día 07:30 UTC; la web `importar-catalogo.yml` (nuevo) importa a las 08:30 UTC, traduce, comprueba, sube `oficiales.json` y sincroniza Supabase; `importar-aliexpress.yml` pasa de semanal a diario.
- **Pendiente de Vic:** crear en el repo teslachollos el secreto `TG_LECTURA` (token fine-grained de solo lectura, Contents: Read, sobre `Vicjordan23/tesla-telegram`, que es privado). Sin él la acción avisa y no importa. Hasta entonces el catálogo oficial de la web solo se actualiza a mano con `node scripts/importar-catalogo.mjs <carpeta tg>` (hoy se hizo: precios del 19/11, 249 cambios, 2 productos nuevos).
- Tema claro por defecto (`data-tema="claro"` en `<html>`; quien eligió oscuro lo conserva).

## 22/11/2026 (35) — SEO y retoques

- Quitadas las siluetas de Tesla del menú y del selector (Vic quiere fotos frontales reales; si no se pueden, nada). Menús y filtros solo Model 3 y Model Y; Model Y L, S y X ya no se ofrecen (las etiquetas de chollos siguen).
- Indicador de precio: «hoy», «ayer» o «esta semana» (hasta 7 días); no se inventan fechas. Pendiente: refresco diario por tandas (~280 productos/día) en tesla-telegram `actualizar_precios.yml`, hoy solo lunes.
- SEO (skill ecc:seo): título y descripción propios por ficha (recortados, con precio y descuento), título de la home, categorías, modelos y tiendas con recuento, Open Graph y Twitter, JSON-LD Organization, WebSite (buscador), Product con estado nuevo, BreadcrumbList, bloque «Más <categoría> para tu Tesla» como enlazado interno, robots (api, admin, cuenta…) y sitemap con tiendas y comunidad.

## 22/11/2026 (34) — Mejoras de la web (lista de ChatGPT)

- Tema claro/oscuro: botón sol/luna en la cabecera (`SelectorTema`, clave `chollesla-tema`); por defecto sigue oscuro. Variables en `globals.css` bajo `:root[data-tema="claro"]`, script en `<head>` para evitar parpadeo.
- Filtros rápidos (`Filtros.tsx`): menos de 10/20/50 €, más de 30 % de descuento, Amazon, AliExpress y tiendas oficiales. Parámetros `max`, `dto`, `tienda` en `/buscar` (`lib/explorar.ts`, `filtrarExtra` en `datos/chollos.ts`). Se combinan entre sí y con modelo/versión/categoría.
- «¿Qué Tesla tienes?» (`MiTesla.tsx`) en la home: solo Model 3 y Model Y, con su versión (Legacy, Highland, Juniper, Standard, Model Y L). Se guarda en localStorage (`chollesla-mi-tesla`) y lleva a los accesorios compatibles con `urlFiltro`.
- «Hace X tiempo» (`HaceTiempo.tsx`) en tarjetas y ficha: se calcula en el navegador desde la fecha del precio (no hay fecha de publicación); no marca ofertas como caducadas.
- «Últimos chollos» (`UltimosChollos.tsx`): 6 con la fecha de precio más reciente, encima del catálogo en la home.
- Botón «Compartir chollo» en la ficha (`CompartirFicha`): menú nativo del móvil o WhatsApp, Telegram y copiar enlace.
- Pendiente: Vic debe revisar el aspecto del tema claro; marcar `ir_al_chollo` como evento clave en GA4 cuando aparezca; colección «Chollesla» en GA4.

## 22/11/2026 (33) — Clics en «Ir al chollo» y panel de afiliados

- Tablas `clics_ir`, `ingresos_afiliados`, `administradores` (migración 20261123000000, ya ejecutada). Cada clic anota chollo y tienda, sin IP ni identificador; se ignoran robots. `/ir/<slug>` (no Amazon) lo anota en el servidor; Amazon va directo y avisa con `ping` a `/api/clic/<slug>` (Firefox no lo envía). Probado en producción: 302 y 204 con fila en `clics_ir`.
- Evento `ir_al_chollo` al `dataLayer` (solo con cookies aceptadas) con chollo_slug, chollo_titulo y tienda. GTM: el contenedor anterior (GTM-5J53DMFM) no existía en ninguna cuenta de Vic; se creó la cuenta «Chollesla» y el contenedor **GTM-T78HDVK3** (versión 2 publicada, con etiqueta de Google G-7XKYJT4BPQ en todas las páginas y etiqueta de evento ir_al_chollo con chollo_slug, chollo_titulo y tienda) y el código ya lo usa. Dimensiones personalizadas de evento ya creadas en GA4 (Chollo slug, Chollo titulo, Tienda del chollo). **Pendiente:** marcar ir_al_chollo como evento clave en GA4 (solo se puede cuando haya llegado un primer evento: aceptar cookies en chollesla.es y pulsar un «Ir al chollo»); colección «Chollesla» en la biblioteca (el arrastre de informes lo hace Vic a mano).
- Panel `/admin/afiliados` (solo `administradores`): clics por chollo, tienda y día + alta manual de pedidos, ventas y comisión por programa. Importación automática por API: pendiente de claves de cada red.
- Menús de la cabecera: ahora se cierran al elegir una opción (también si solo cambian los filtros) y al pulsar fuera.
- Instagram: bloqueo de Meta 2207051 persiste. Afiliados: Shop4Tesla, Yeslak, TeslaGX en revisión; TESMAG enviado; EVBASE activo, a la espera de su respuesta (IVA/aduanas, euros) antes de importar.

## 21/11/2026 (32) — Filtro por versión del Model 3 y del Model Y
- `@chollesla/core` `modelos.ts`: `VERSIONES`, `versionesDe(texto)`, `versionesDeModelo`, `nombreVersion`. Model 3: Legacy (2017-2023), Highland (2024+), Standard. Model Y: Legacy (2020-2024), Juniper (2025+), Standard, Model Y L. Solo estos dos modelos tienen versiones.
- Reglas (con tests): Highland/Juniper o los años 2024+/2025+ = generación nueva; **Standard es una versión aparte y solo cuenta si el texto la nombra** (corregido por Vic); años anteriores = Legacy; modelo sin versión ni años = todas (Model Y L solo si se nombra); universal = todas. Se deduce del texto `modelos` de cada chollo; no hay campo nuevo en la base de datos.
- Web: filtro «Versión» en el panel Filtrar al elegir Model 3 o Model Y (`/buscar?modelo=…&version=…`, no indexada); la ficha del chollo muestra sus versiones compatibles como enlaces. Pendiente: probar en producción y revisar casos dudosos del catálogo (p. ej. «Model 3 y Model Y» sin años cuenta como todas las versiones).
- Cuadros de colores de compatibilidad (`components/EtiquetasModelo.tsx`, `etiquetasDe` en core): uno por modelo o versión en cada tarjeta y en la ficha (p. ej. «Model Y Juniper», «Model 3 Highland»; «Model Y» si vale para todas sus versiones; «Todos los Tesla» si es universal). El menú «Modelos» de la cabecera lista las versiones de Model 3 y Model Y bajo cada modelo.

## 21/11/2026 (31) — Search Console
- Propiedad de dominio `chollesla.es` verificada por DNS (TXT `google-site-verification=…` en la raíz de Cloudflare; no borrarlo). Sitemap `https://chollesla.es/sitemap.xml` enviado el 21/11/2026.
- Siguiente: en unos días revisar Páginas/Rendimiento en Search Console; añadir GA4 dentro de GTM.

## 21/11/2026 (30) — Resend probado y plantillas de email en español
- Probado por Vic: el login por email llega desde `no-reply@chollesla.es` a Recibidos (no spam); Resend lo marca «Delivered».
- Supabase → Auth → Emails → Templates: traducidas al español «Magic link or OTP» (la del login) y «Confirm sign up». Sin tocar (la web no las usa): Invite, Change email, Reset password, Reauthentication. Plantilla simple sin logo; mejora posible: diseño con logo.

## 21/11/2026 (29) — Resend (emails de login desde chollesla.es)
- Resend: dominio `chollesla.es` verificado (región eu-west-1). Registros en Cloudflare (DNS only): TXT `resend._domainkey`, CNAME `rsend` y `send`, TXT `_dmarc` (`v=DMARC1; p=none;`).
- Supabase → Auth → Emails → SMTP: activado, remitente `no-reply@chollesla.es` / «Chollesla», host `smtp.resend.com`, puerto 465, usuario `resend`; la clave de API la puso Vic (no está en ningún archivo).
- Pendiente: probar un login por email y ver el envío en Resend → Emails; traducir las plantillas de Supabase (siguen en inglés).

## 21/11/2026 (28) — Menús desplegables se cierran al elegir
- `components/CierraMenus.tsx` (cliente) cierra los `<details>` del menú principal (Categorías, Modelos…) al cambiar de ruta y al hacer clic fuera. Antes quedaban abiertos porque el layout no se remonta al navegar. Pendiente: probar en producción.

## 21/11/2026 (27) — Supabase con chollesla.es, indexación activada, Telegram sin enlace al canal
- Supabase: Site URL `https://chollesla.es` y redirección `https://chollesla.es/**` (se mantiene la de workers.dev). Login por email probado por Vic en el dominio nuevo: funciona.
- Build: añadida `NEXT_PUBLIC_INDEXAR=si` (este commit lanza el build). Pendiente después: Search Console + enviar `https://chollesla.es/sitemap.xml`.
- tesla-telegram: `marca.WEB` = `https://chollesla.es`; en Telegram ya no se enlaza el canal (ni botón ni pie: `PIE_TELEGRAM`); Facebook, Instagram y X siguen con web + canal. Commit 8a122ab.
- Pendiente: pegar y fijar el texto `AVISO` en el canal (`--aviso`), y revisar el fallo de Instagram (run #71).

## 21/11/2026 (26) — chollesla.es activo y conectado al Worker
- Cloudflare marcó chollesla.es «Active» (NS `johnathan`/`rita`). Añadidos como dominios personalizados del Worker `chollesla`: `chollesla.es` y `www.chollesla.es`.
- Variable de build `NEXT_PUBLIC_SITIO=https://chollesla.es` guardada; este commit lanza el build que la aplica.
- Pendiente (en este orden): comprobar que `https://chollesla.es` carga; Supabase → Authentication → URL Configuration (Site URL `https://chollesla.es` y redirección `https://chollesla.es/**`, dejando también la de workers.dev hasta probar); probar login, voto, guardado y alerta en el dominio nuevo; luego `NEXT_PUBLIC_INDEXAR=si`; cambiar `WEB` en `marca.py` de tesla-telegram a `https://chollesla.es`.

## 21/11/2026 (25) — Google Tag Manager con aviso de cookies; web + Telegram + logo en todas las publicaciones
- **GTM** (`GTM-T78HDVK3`, o `NEXT_PUBLIC_GTM_ID`): `components/Analitica.tsx`, montado en `layout.tsx`. No se carga nada de Google hasta que la persona pulsa «Aceptar» en el aviso inferior (decisión en localStorage `chollesla-analitica`); «Rechazar» no carga nada. Se usó el arranque estándar de GTM (`gtm.start` + `gtm.js`) en lugar del `gtag()` pegado por Vic. `/cookies` actualizada. Sin compilar en local: revisar el build de Cloudflare.
- **Telegram/Facebook/Instagram/X** (repo tesla-telegram, `marca.py`): todas las publicaciones llevan la web y el canal. Telegram además sube la foto con franja blanca con el logo «chollesla» (`marca/logo-letras.png`) y botones «Más chollos en la web» y «Canal de Telegram». La URL de la web sale de `marca.WEB` (o variable `WEB_URL`): **cuando chollesla.es esté activo, cambiar `WEB` a `https://chollesla.es`**. `AVISO` (texto para fijar) reescrito con la web. El workflow «Publicar en Telegram» instala Pillow. Probado con un envío real (#728).
- Incidente: un primer commit dejó roto `publicar_siguiente.py` (error de codificación al editar con Python y heredoc) unos minutos; corregido en 4961387. Editar siempre con la herramienta de edición, no con scripts por heredoc.
- Facebook e Instagram llevan web y canal en el texto pero la foto sin logo (Instagram exige una URL pública de la imagen; hay que alojar las imágenes con logo en algún sitio).

## 21/11/2026 (24) — Dominio chollesla.es (en curso)
- Vic compró chollesla.es en Hostinger. Añadido a Cloudflare (plan Free, sin registros DNS todavía) y en Hostinger los nameservers cambiados a `johnathan.ns.cloudflare.com` y `rita.ns.cloudflare.com`. Cloudflare está esperando la propagación (de minutos a 24 h).
- Falta cuando Cloudflare diga «Active»: Worker `chollesla` → Ajustes → Dominios y rutas → añadir `chollesla.es` (y `www`); variable de build `NEXT_PUBLIC_SITIO=https://chollesla.es` + «Retry build»; Supabase → Authentication → URL Configuration (Site URL y `https://chollesla.es/**`); luego `NEXT_PUBLIC_INDEXAR=si`. No cambiar la Site URL de Supabase antes de que el dominio funcione (rompería el login).

## 21/11/2026 (23) — Banner de Telegram y navegación en colores
- Franja azul Telegram arriba de todo (logo grande en `apps/web/public/telegram.webp`, «Únete al canal de Telegram», botón «Unirme gratis») enlazada a t.me/teslaaccesorios. Navegación principal con una pastilla de color por apartado.
- Fix: los desplegables Categorías/Modelos quedaban cortados por `overflow-x-auto` de la barra; ahora la barra usa `flex-wrap` y la cabecera `relative z-30`.
- Respuesta a Vic sobre el dominio: la web NO va en WordPress/Hostinger; es Next.js en Cloudflare Workers. Falta comprar chollesla.es (lo compra Vic), apuntarlo a Cloudflare, `NEXT_PUBLIC_SITIO`, `NEXT_PUBLIC_INDEXAR=si`, Auth URLs de Supabase.

## 20/11/2026 (22) — Títulos en español y panel lateral sin fijar
- `scripts/traducir-titulos.mjs` traduce al español títulos y descripciones de `aliexpress.json` y `oficiales.json` (traductor gratuito de Google, caché en `scripts/traducciones.json`; si falla deja el original). Se ejecuta en el workflow «Importar AliExpress» tras importar. Para el catálogo oficial hay que ejecutarlo a mano tras `importar-catalogo.mjs`. Tras traducir, lanzar «Sincronizar Supabase» para que la base tenga los títulos nuevos.
- Panel «Los mayores descuentos»: ya no es `sticky` (se quedaba fijo y cortado); se desplaza con la página.
- Telegram/Facebook/Instagram (repo tesla-telegram): siempre con foto y traducidos (`traducir.py`).

## 20/11/2026 (21) — Estilo propio «Garaje técnico»
- Decisión de Vic: público masculino, accesorios para coches Tesla, sin logos ni marca Tesla. Estilo: carbono casi negro con textura sutil, acento rojo-naranja `#ff3d1f`, descuentos en lima, tipografías Rajdhani (títulos/precios) + Barlow (texto), esquinas casi rectas, logo en mayúsculas espaciadas, textos directos.
- Variables en `globals.css`; estructura (cabecera, pestañas, panel lateral) igual que (20).

## 20/11/2026 (20) — Rediseño visual tipo Chollómetro (solo estructura, marca Chollesla)
- Tema oscuro (variables en `globals.css`), cabecera de dos filas a todo el ancho (logo, Menú, buscador, Crear alerta, Regístrate/Inicia sesión, Comparte; debajo Categorías, Modelos, Ofertas, Comunidad, Alertas, Telegram), pestañas de orden + botón «Filtrar» (`Filtros.tsx`), listado a todo el ancho con panel lateral «Los mayores descuentos» (`MasVotados.tsx`, dentro de `Rejilla.tsx`).
- No se usó la herramienta externa REA (repo desconocido; descargar/ejecutar código externo lo decide Vic). Sin logo ni nombre de Chollómetro. «Más votados» se llama «Mayores descuentos» porque los votos viven en Supabase, no en el HTML estático.
- Sin compilar en local (no hay node_modules): revisar el build de Cloudflare.

## 20/11/2026 (19) — Prueba en la web y arreglo de «Guardar»
- Prueba real con la cuenta de Vic: login, alias, voto y alerta funcionan; Vic es `rol='admin'` y `/admin` abre.
- Bug: «Guardar» no guardaba y `/guardados` se quedaba en «Cargando…». Causa: consultas lanzadas dentro de `onAuthStateChange` (interbloqueo del bloqueo de auth de supabase-js). Arreglo en `apps/web/src/lib/interacciones.ts` (se difieren con `setTimeout`), commit 0b487d5. Verificado en producción: POST `guardados` 201 y `/guardados` lista el chollo.
- Pendiente: Resend y login con Google (ver entrada anterior), rotar el App Secret de AliExpress (se pegó en el chat) y, si se quiere, la service_role de Supabase; migrar a las claves nuevas de Supabase antes de 2027.

## 20/11/2026 (18): configuración de paneles hecha desde el Chrome de Vic, y enlace de Telegram

- **Supabase (proyecto chollesla, ref `qcyqerhinjqwkkmwcbpo`):** aplicadas `20261121…` y `20261122…` en el editor SQL y verificado (`alertas.ultimo_aviso`, `perfiles.suspendido`, vista `perfiles_publicos`, tienda `aliexpress`). Auth → URL Configuration: Site URL `https://chollesla.victor-martin-juanas.workers.dev` y Redirect URL `…/**`.
- **Cloudflare (worker chollesla):** variables de build `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`; secreto de runtime `SUPABASE_SERVICE_ROLE_KEY`. Se usan las claves **legacy JWT**: `servicio()` envía la clave como `Bearer`, así que las `sb_secret_…` no sirven (y Supabase retirará las legacy en 2027: habrá que migrar el código antes). Build relanzado; estado final por comprobar.
- **GitHub:** secretos `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`. «Sincronizar Supabase» dejó `chollos` con 1.594 filas (todas publicadas, 0 de AliExpress).
- **Bug corregido:** los scripts (`sincronizar-supabase`, `enviar-alertas`, `caducar`) hacían `r.json()` sobre un 201 sin cuerpo (`return=minimal`) y fallaban con «Unexpected end of JSON input». Ahora leen el texto y parsean solo si hay cuerpo.
- **Telegram:** botón «Telegram» en la cabecera (pantallas ≥ md) y línea en el pie con `t.me/teslaaccesorios`.
- **AliExpress, hecho:** secretos `ALIEXPRESS_APP_KEY`, `ALIEXPRESS_APP_SECRET` y `ALIEXPRESS_TRACKING_ID` en el repo. Con SHA256 la API daba `IncompleteSignature`; el importador ahora recorta las claves y, si SHA256 falla, usa MD5 (protocolo TOP, como `aliexpress_api.py` del agente de Telegram). «Importar AliExpress» #4 en verde: 300 productos en `chollos` (total 1.894). El App Secret se pegó en un chat: conviene regenerarlo en el portal y actualizarlo aquí y en `tesla-telegram`.
- **Pendiente:** prueba en la web (entrar con email, alias, votar, guardar, alerta) y poner `rol = 'admin'` en `perfiles` para `/admin`.
- **Resend (emails):** cuenta gratis; SMTP en Supabase (Authentication → SMTP) y secretos `RESEND_API_KEY` y `ALERTAS_REMITENTE` en GitHub. Solo envía a cualquier destinatario con un **dominio verificado**: sin dominio propio no hay emails de alertas ni de acceso fiables.
- **Login con Google:** crear credenciales OAuth en Google Cloud, activar el proveedor en Supabase (Authentication → Sign In / Providers) con la callback de Supabase, y poner `NEXT_PUBLIC_LOGIN_GOOGLE=si` en Cloudflare (variable de build) y relanzar.

## 20/11/2026 (17): AliExpress, moderación, caducidad, perfiles, insignias, votos en directo y Google

- Vic pidió que Claude hiciera la configuración en Supabase y Cloudflare: esta sesión es en la nube y **no puede usar el navegador de su PC** (hace falta una sesión de Claude en su ordenador). Sigue pendiente de Vic la lista de la entrada 16, más lo de abajo.
- **AliExpress:** tienda `aliexpress` en core (ficha limpia `es.aliexpress.com/item/<id>.html`; los `s.click` ajenos se resuelven para quitar el afiliado). `scripts/importar-aliexpress.mjs` usa la API de afiliados (`aliexpress.affiliate.product.query`, firma HMAC-SHA256, EUR, envío a España, tracking ID de Vic), filtra productos para Tesla, guarda hasta 300 en `apps/web/src/datos/aliexpress.json` con su `enlaceAfiliado` (el botón sale por `/ir/`). No se muestra el «precio original» de AliExpress. Acción «Importar AliExpress» (lunes y a mano): importa, prueba, hace commit en main y sincroniza Supabase. Probado con una API simulada. **Las 2 ejecuciones reales fallaron: los secretos no están en este repo** (la acción acepta `ALIEXPRESS_APP_KEY`/`_APP_SECRET`/`_TRACKING_ID` y variantes). Vic debe añadirlos en `Vicjordan23/teslachollos` → Settings → Secrets → Actions.
- **Moderación:** `/admin` (pendientes y reportes; publicar, rechazar, caducar, retirar, suspender cuenta) + `POST /api/moderar` (comprueba rol admin; cada decisión queda en `moderacion` con su motivo). El autor ve el estado y el motivo en `/cuenta` → «Mis chollos» (DSA art. 17). Vic tiene que ponerse `rol = admin` en su fila de `perfiles` (Table Editor).
- **Caducidad:** `scripts/caducar.mjs` (en la acción diaria antes de las alertas): por fecha de fin, a los 30 días o con 3 reportes de «caducado» de personas distintas. Fecha de fin opcional al publicar.
- **Perfil público** `/u/<alias>`: nivel (Novato → Leyenda), puntos, estadísticas e insignias (`insigniasDe`/`nivelDe` en core, con tests). El alias del autor enlaza al perfil.
- **Votos en directo** (Supabase Realtime sobre `votos`). **Entrar con Google**: el botón aparece con `NEXT_PUBLIC_LOGIN_GOOGLE=si` cuando Vic configure el proveedor en Supabase.
- Migración nueva `20261122000000_aliexpress_moderacion_insignias.sql` (tienda AliExpress, suspensión, `perfiles_publicos`, Realtime). **Aplicar después de la de la entrada 16.**
- Nota: retirar o caducar un chollo oficial se deshace en la siguiente sincronización; los oficiales se corrigen en el catálogo de origen.
- Probado: 46 + 15 tests, typecheck, lint y en el navegador con Supabase simulado.
- Sin hacer: notificaciones push (necesita claves VAPID y un servicio de envío).

## 20/11/2026 (16): comunidad con Supabase (código listo; se activa con las claves de Vic)

Todo se activa solo cuando existen las variables; sin ellas la web sigue como antes («muy pronto»).

- **Cuentas:** entrar con enlace por email (sin contraseña, PKCE, sesión en localStorage). `/entrar`, `/auth/confirmar`, `/cuenta` (alias obligatorio antes de votar, cerrar sesión). Botón de la cabecera con `@alias`.
- **Temperatura y guardados** en cada ficha (`components/Interacciones.tsx`, estado en `lib/interacciones.ts`): las fichas siguen estáticas y piden temperatura, voto y guardado de todas a la vez a Supabase. `/guardados`.
- **Sincronización del catálogo:** `scripts/sincronizar-supabase.mjs` + acción «Sincronizar Supabase» (al cambiar `oficiales.json` o a mano). Upsert por `id_externo` = `tienda:id`; los que desaparecen pasan a `retirado`. Probado contra el esquema con PGlite: entran los 1.594.
- **Alertas:** `/alertas` (palabra, modelo, tipo, precio máximo; máx. 20), botón «Crear alerta con esta búsqueda» en `/buscar`. Envío diario por email con `scripts/enviar-alertas.mjs` + acción «Enviar alertas» (Resend). Los emails enlazan a nuestra ficha, nunca a Amazon (regla de Amazon).
- **Reportar** en la ficha (motivos: precio, caducado, no Tesla, spam, ilegal, otro) → tabla `reportes`.
- **Publicar** (`/publicar` + `POST /api/publicar`): valida con `prepararPublicacion()` de core (tiendas de Vic + Tesla y AliExpress limpios), pone el afiliado de Vic, resuelve acortadores, máx. 5 al día, evita duplicados; los 5 primeros de cada persona quedan `pendiente`. Fichas de la comunidad en `/c/<slug>` y listado `/comunidad` (Nuevos / Más calientes 7 días). `/ir/<slug>` también sirve los de la comunidad.
- **Moderación:** de momento en Supabase → Table Editor (`chollos.estado` de `pendiente` a `publicado`; tabla `reportes`). Panel propio, más adelante.
- **Legal:** `/condiciones` nuevas; privacidad y cookies ampliadas (email, alias, Supabase en Fráncfort, sesión en localStorage). Borradores.
- Migración nueva `supabase/migrations/20261121000000_alertas_y_comunidad.sql` (ventana de avisos, límite de alertas, categoría). **Hay que aplicarla en el editor SQL.**
- Fotos: se admiten también las del CDN de AliExpress.
- Probado: 40 + 12 tests, typecheck, lint, build de producción, y en el navegador con un Supabase simulado (votar, guardar, publicar, comunidad, `/ir`).

**Pendiente de Vic (en este orden):**
1. Supabase → SQL Editor: ejecutar `20261121000000_alertas_y_comunidad.sql`.
2. Supabase → Authentication → URL Configuration: Site URL `https://chollesla.victor-martin-juanas.workers.dev` y Redirect URL `https://chollesla.victor-martin-juanas.workers.dev/**`.
3. Cloudflare → Workers → chollesla → Settings: variables de build `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`; secreto de runtime `SUPABASE_SERVICE_ROLE_KEY`. Relanzar el build.
4. GitHub → repo → Settings → Secrets → Actions: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`; lanzar a mano «Sincronizar Supabase».
5. Resend (cuenta gratis): SMTP en Supabase (Authentication → SMTP) y secretos `RESEND_API_KEY` y `ALERTAS_REMITENTE` en GitHub. Resend solo envía a cualquiera con un **dominio verificado** → hace falta el dominio.
6. AliExpress: tracking ID de Portals y de dónde salen los productos.

## 20/11/2026 (15): filtro por modelo y orden (en main)

- Vic pide: «implementa todo lo que puedas de Chollometro», incluir AliExpress, y dice que ya tiene Supabase. Pedido a Vic: claves de Supabase en Cloudflare (URL y anon como variables; service_role como secreto), URL de Auth, cuenta de Resend para emails, y para AliExpress el tracking ID de Portals y la fuente de los productos.
- `modelosDe()` en core: lee el texto «modelos» (Model 3/Y, «3, Y, X y S», Cybertruck, MY/M3); si no nombra ninguno, es universal y sale en todos. 4 tests. En el catálogo: Model Y 1.328, Model 3 1.029, S 89, X 83, Cybertruck 77 (los 77 universales).
- Páginas estáticas `/modelo/<id>` y `/modelo/<id>/pagina/N` (en el sitemap). Menú: Model Y y Model 3 en lugar de Carga y Alfombrillas.
- Componente `Filtros` (modelo, tipo, orden) en portada, categorías y modelos. Orden: destacados, más descuento, más baratos, más caros, precio más reciente. Las combinaciones simples van a páginas estáticas y el resto a `/buscar?q&modelo&categoria&orden&p` (dinámica, `noindex`).
- No hay orden «Nuevos» ni «Más calientes» de verdad: el catálogo no tiene fecha de publicación y aún no hay votos. Llegan con Supabase.

## 20/11/2026 (14): sin cobros por ahora

- **Decisión de Vic:** no se cobra a nadie por ahora. Fuera del plan hasta nuevo aviso: Fase 6 (publicadores de pago, Stripe, cupos), destacados de pago y condiciones de contratación. Las funciones gratuitas de comunidad (cuentas, votos, guardados, alertas) siguen en el plan.

## 20/11/2026 (13): borradores de aviso legal, privacidad y cookies (en main)

- Páginas `/aviso-legal`, `/privacidad` y `/cookies`, enlazadas en el pie. Describen la web tal como es hoy: sin cuentas, sin cookies propias, Cloudflare como alojamiento, fotos cargadas desde Amazon y Shopify, registro de clics sin IP (Workers Logs guarda 3 días en el plan gratis). **Borrador: debe revisarlo un abogado antes de cobrar.** Hay que ampliar la privacidad antes de activar las cuentas.
- Los datos del titular (LSSI art. 10) **no van en el repo**: se leen de `NEXT_PUBLIC_TITULAR_NOMBRE`, `NEXT_PUBLIC_TITULAR_NIF`, `NEXT_PUBLIC_TITULAR_DIRECCION` y `NEXT_PUBLIC_TITULAR_EMAIL` (`apps/web/src/lib/titular.ts`). Mientras falten, se ve «pendiente».
- **Pendiente de Vic:** poner esas 4 variables de build en Cloudflare (Workers → chollesla → Settings → Build → Variables) y relanzar el build. Como particular se publican su nombre, NIF y dirección (ver `docs/LEGAL_Y_PAGOS.md` §0).
- Faltan las condiciones de uso: se redactan con las cuentas de usuario.

## 20/11/2026 (12): salida por /ir/<slug> (en main)

- Buscador (entrada 11) juntado con `main` a petición de Vic; Cloudflare lo despliega solo.
- Nueva ruta `/ir/<slug>`: pone el afiliado en el servidor y responde 302 (`no-store`, `X-Robots-Tag: noindex, nofollow`); si el chollo no existe, 404. Cada clic se escribe en los registros del Worker (`{"evento":"clic","slug","tienda"}`), visibles en Cloudflare → Workers → chollesla → Logs (observabilidad ya activa). Cuando haya Supabase, se guardarán en una tabla.
- **Amazon va directo** a `amazon.es/dp/…?tag=teslaaccesorios-21`, sin pasar por `/ir/`: su acuerdo de afiliados prohíbe ocultar o enmascarar los enlaces especiales. El resto de tiendas sale por `/ir/`. Lógica en `apps/web/src/lib/salida.ts`.
- `robots.txt` (cuando se active la indexación) bloquea `/ir/` y `/buscar`.
- Probado en local: 302 a Awin para EVDANCE, enlace directo de Amazon, 404 en un slug inexistente, typecheck y lint.

## 20/11/2026 (11): buscador

- `buscar()` en `@chollesla/core` (`buscar.ts`): sin acentos, todas las palabras por prefijo, plurales sencillos (alfombrillas, luces → luz), modelos normalizados («Model 3/Y», «MY», «M3» → `model3`/`modely`), quita palabras vacías («para», «tesla»…) y ordena por relevancia (título > modelos > descripción). 6 tests nuevos.
- Web: cuadro de búsqueda en la cabecera (segunda fila en móvil; formulario GET, funciona sin JavaScript) y página `/buscar?q=…&p=N` (24 por página, `noindex`, sin resultados muestra las categorías). Se renderiza en el Worker en cada petición.
- El menú de texto se ve desde `md` y «Publicar chollo» desde `lg`, para dejar sitio al buscador.
- Probado: typecheck, lint, 41 tests y vista a 375 px y 1280 px sin scroll horizontal. Ejemplos con el catálogo real: «alfombrillas model y» 63, «wallbox» 5, «luces ambiente» 11.

## 20/11/2026 (10): ficha oscura estilo Chollometro

- **Petición de Vic:** que las fichas tengan el mismo aspecto que la de Chollometro. Se le avisó de que chocaba con la regla anti plagio y eligió «copia visual fiel»; la excepción queda en `CLAUDE.md`.
- `TarjetaChollo.tsx` rehecha: panel blanco de foto a la izquierda (arriba en móvil); píldora de temperatura con ▾/▴ redondos azul y rojo; chip del precio con fecha (rojo oscuro, en el lugar de la cuenta atrás, porque el catálogo no tiene caducidad y no se inventa); título en negrita; precio naranja, tachado y `-N%` en verde; «Disponible en **Tienda**»; «Compartido por **Chollesla**» con el icono; descripción a 2 líneas (solo desde `sm`); pie con compartir y guardar (iconos), código con copiar y botón naranja «Ir al chollo» con icono.
- Colores nuevos `--ficha-*` en `globals.css`. `AccionesChollo.tsx` con estilo oscuro y `Compartir` solo icono.
- No hay comentarios (la cuenta gratuita no los tiene), así que no se pinta el icono de comentarios. Sin autor real ni caducidad hasta que haya publicadores.
- Probado: typecheck, lint, 35 tests y vista en 375 px y de escritorio. La página sigue con fondo claro; solo las fichas son oscuras.
- Nota: `@chollesla/core` hay que compilarlo (`npm run build -w packages/core`) antes del typecheck en un clon nuevo.

## 20/11/2026 (3): nombre, logo y comunidad

**Decidido:** nombre **Chollesla** · logo (boceto de Vic) · la comunidad publica gratis con el afiliado de Vic · buscar más programas de afiliados.

**Hecho:** logo redibujado en SVG (`marca/`).

**REA:** el primer intento (`npx rea-agents@6.10.1 inspect-web-page`) se cortó a los 5 minutos sin datos. Un aviso anterior a Vic decía por error que había terminado bien; corregido. Se instaló aparte en el scratchpad (`npm install rea-agents@6.10.1`, sin `setup` y sin scripts nativos), pero **se niega a ejecutarse**: exige Node ≥ 24.22.1 y el PC tiene 24.21.0. Falta el permiso de Vic para descargar un Node nuevo (portable o actualización).

**Pendiente de Vic:** comprar `chollesla.es` y `chollesla.com` (y buscar antes la marca en OEPM y EUIPO).

## 20/11/2026 (4): Fase 1, esqueleto (hecho y probado en local)

- Monorepo npm workspaces: `apps/web` (Next.js 16.4.6, React 19, Tailwind 4, App Router, `src/`) + `packages/core` (`@chollesla/core`).
- `packages/core`: tiendas de Vic con dominios y descuentos; `aplicarAfiliado()` pone el afiliado de Vic y quita los ajenos (Amazon `/dp/ASIN?tag=`, Hansshow `bg_ref`, Jowua `ghref`+`discount`, Tesery `/es-es/`+GoAffPro, EVDANCE envuelto en Awin); limpia afiliados y `utm` en otras tiendas; marca los acortadores para resolverlos en el servidor; rechaza URLs no web o con credenciales. También `avisoAfiliado()` (texto literal de Amazon), `precioFinal()` (misma regla que `publicar_siguiente.py`), `formatoEuros()` y `porcentajeAhorro()`. **15 tests en verde.**
- Web: portada provisional con la marca (icono SVG, Fredoka, rojo y negro, tema claro y oscuro) y una ficha de ejemplo real que usa `@chollesla/core`. Probada a 375 px sin scroll horizontal. Pie: «no es una web oficial de Tesla».
- CI: `.github/workflows/ci.yml` (Node 24: `npm ci`, test, build, lint).
- Comprobado en local: `npm test`, `npm run build`, `npm run lint`, `npm run typecheck`.

## 20/11/2026 (5): REA funcionando y foto en las tarjetas

- **REA:** con el OK de Vic se descargó Node portable 24.22.3 de nodejs.org (SHA-256 verificado) en el scratchpad; el Node del sistema no se tocó. Se ejecutó `inspect-web-page` (DOM y accesibilidad) sobre la portada pública de Chollometro en un Chrome aislado → `docs/FUNCIONES_OBSERVADAS.md`. Sin bundles, sin API y sin copiar contenidos. No se capturó ninguna ficha individual (REA filtra los enlaces).
- **Foto del producto en cada tarjeta** (petición de Vic): `urlFoto()` en core (solo `m.media-amazon.com` y `cdn.shopify.com`; desenvuelve el proxy `wsrv.nl` del catálogo antiguo) + `images.remotePatterns` en `next.config.ts` + componente `TarjetaChollo`, con foto, tienda, precio final, precio en tienda tachado, código y aviso. 18 tests en verde. Probado en el navegador: las fotos de Amazon y de Shopify cargan.
- Riesgo ya avisado: las fotos de Amazon son de terceros; lo correcto a medio plazo es la API de Amazon (PA-API).

## 20/11/2026 (6): catálogo importado, web con 1.594 chollos y esquema de Supabase

- **Importador** `scripts/importar-catalogo.mjs` (se ejecuta a mano con la ruta de la carpeta `proyecto` del agente): genera `apps/web/src/datos/oficiales.json`. **1.594 chollos** (Amazon 202, Jowua 160, Hansshow 465, Tesery 756, EVDANCE 11); descartados 22 pausados, 2 sin precio y 2 sin foto. Cada enlace se valida con `aplicarAfiliado()`. Para actualizar precios: volver a ejecutarlo (los precios los sigue actualizando el workflow semanal del agente).
- **Web estática (SEO):** portada y `/pagina/N` (24 por página, tiendas mezcladas en proporción, orden estable con semilla 2026), `/tienda/<id>` y `/tienda/<id>/pagina/N`, ficha `/chollo/<slug>` con datos estructurados de producto (sin valoraciones), `sitemap.xml` (1.600 URL) y `robots.txt`. **La indexación está bloqueada** hasta poner `NEXT_PUBLIC_INDEXAR=si` (y `NEXT_PUBLIC_SITIO` con el dominio). Pie con el aviso de afiliado y el de Amazon. Build: ~3,5 min.
- Rutas inexistentes: devuelven 200 con `noindex` y la página «Este chollo ya no está» (efecto del prerenderizado parcial de Next 16). Un 404 real se añadirá con `proxy.ts` si hace falta.
- **Supabase:** `supabase/migrations/20261120000000_inicial.sql`: perfiles (alias, rol), tiendas, chollos, votos, guardados, alertas, reportes, moderación (motivo, DSA art. 17) y la vista `chollos_publicos` con la temperatura. RLS en todo: los chollos solo los escribe el servidor (`service_role`), así nadie cuela su afiliado. **12 pruebas de RLS con PGlite** (`packages/db`), sin Docker.
- `@chollesla/core` usa imports con `.js` para poder ejecutarse en Node (importador).
- `npm test` ejecuta los tests de todos los paquetes (30 en total). El typecheck de la web hace `next typegen` antes.

## 20/11/2026 (7): Cloudflare y Supabase en marcha (a medias, esperando a Vic)

- Repo preparado para Cloudflare Workers con OpenNext (`apps/web/wrangler.jsonc`, `open-next.config.ts`, scripts `cf:build` y `cf:deploy`). Worker de 1,66 MB comprimido. Fotos pedidas ya reducidas a los CDN de Amazon y Shopify. Sin `cacheComponents` → 404 reales. Build de OpenNext probado en Windows (avisa de que no es plataforma recomendada; el despliegue real lo hará Cloudflare en Linux).
- Con el OK de Vic: se instala la app «Cloudflare Workers and Pages» en GitHub **solo para `Vicjordan23/teslachollos`**. GitHub pidió confirmar con GitHub Mobile: **pendiente de Vic**.
- Supabase: formulario «New project» relleno (nombre `chollesla`, Central EU Frankfurt). La contraseña de la base de datos la generó Supabase. **Vic** la guarda con «Copy» en su gestor y pulsa «Create new project». Después Claude aplica `supabase/migrations/20261120000000_inicial.sql` en el editor SQL.
- `docs/ALTAS_AFILIADOS.md`: enlaces y textos para las altas. Claude rellena lo público; Vic pone datos, contraseña y condiciones. Mejor cuando la web esté publicada.
- Siguiente: crear el Worker desde el repo con Cloudflare. Build command `npm run cf:build -w apps/web`; deploy command `cd apps/web && npx opennextjs-cloudflare deploy`; raíz del repo `/`. Variable `NEXT_PUBLIC_SITIO` = la dirección de workers.dev hasta tener dominio.

## 20/11/2026 (9): nuevo diseño (opción A de Vic)

- Vic eligió la **ficha horizontal A** y pidió color en el fondo de la ficha y en el botón. Paleta solo clara, **sin rojo**: fondo `#f1f4f8`, fichas azul suave `#f5f9ff`, precio verde `#15803d`, botón «Ir al chollo» verde `#16a34a`, temperatura ámbar. Letra Fredoka (le gusta).
- Ficha: foto a la izquierda; temperatura con ▾/▴ (0° hasta que haya cuentas), «Oficial», fecha del precio, título, precio final, precio tachado, % de ahorro, tienda, Guardar, Compartir (funciona), código con copiar y botón verde. **Sin aviso de afiliado por producto** (decisión de Vic): queda en el pie de todas las páginas, Amazon incluido.
- **Menú** arriba: Chollos, Carga, Alfombrillas, Alertas, «Publicar chollo» y «Entrar» (las tres últimas llevan a `/entrar`, «muy pronto»).
- **Filtro por tipo de producto** (no por tienda): `categoriaDe()` en core, por palabras del título (12 tipos; 90 de 1.594 en «Otros»). Rutas `/categoria/<id>` y `/categoria/<id>/pagina/N`. Las páginas `/tienda/...` siguen, pero ya no se enlazan desde la web.
- Pendiente de decidir con Vic: el icono del logo sigue rojo.

## 20/11/2026 (8): WEB PUBLICADA y Supabase con el esquema

- **Web en producción:** https://chollesla.victor-martin-juanas.workers.dev (Cloudflare Workers, plan gratis). Worker `chollesla` conectado a GitHub (app de Cloudflare instalada **solo en `teslachollos`**; Vic confirmó con GitHub Mobile). Cada push a `main` despliega solo. Build: `npm run cf:build -w apps/web`. Deploy: `cd apps/web && npx opennextjs-cloudflare deploy`. Raíz `/`. Variable `NODE_VERSION=24`. Vistas previas de rama desactivadas. Primer build: 2 min, OK.
- Comprobado en producción: portada, paginación, tiendas y fichas dan 200; las rutas inexistentes, 404; `robots.txt` bloquea y la web lleva `noindex`; enlaces de Amazon con `tag=teslaaccesorios-21`; fotos del CDN reducidas.
- **Supabase:** proyecto `chollesla` (id `qcyqerhinjqwkkmwcbpo`, Central EU Frankfurt, plan gratis); contraseña de la base de datos generada por Supabase y guardada por Vic. Migración `20261120000000_inicial.sql` aplicada en el editor SQL. Verificado: 8 tablas con RLS, 15 políticas, 5 tiendas. La web todavía no lo usa (es estática).
- Canonical y sitemap apuntan a `https://chollesla.es`. Cuando haya dominio: añadirlo en Cloudflare (Workers → chollesla → Domains), poner `NEXT_PUBLIC_SITIO` y, para lanzar, `NEXT_PUBLIC_INDEXAR=si` en las variables de build.

**Pendiente:** dominio chollesla.es/.com (Vic) · altas de afiliados con la web ya publicada (guía en `docs/ALTAS_AFILIADOS.md`) · fase de usuarios: login con Supabase, votos, guardados y alertas (claves de Supabase como variables o secretos de Cloudflare; Vic las copia, nunca en el chat) (cuando Vic cree la cuenta) · Fase 2 (Supabase: esquema, RLS y auth) · importar el catálogo · `docs/FUNCIONES_OBSERVADAS.md` (cuando REA funcione).

## 20/11/2026 (2): OK de Vic con cambios

**Decidido:** plataforma **gratuita** (sin cuotas ni destacados de pago por ahora) · ver chollos sin cuenta · importar su catálogo · arquitectura recomendada aprobada · usar REA **solo** sobre páginas públicas de Chollometro para sacar la lista de funciones.

**Hecho:** `docs/NOMBRES_Y_LOGO.md` (lista de nombres con .com comprobado y prompt del logo) · `PRODUCTO.md` §0 con el modelo gratuito y la propuesta de monetización (comunidad con el afiliado de Vic).

**Pendiente de Vic:** elegir nombre (recomendado: Chollesla) y comprar el dominio · generar el logo con el prompt · decir si la comunidad puede publicar gratis con su afiliado (PRODUCTO §0, punto 2).

**Siguiente (Claude):** observación con REA → `docs/FUNCIONES_OBSERVADAS.md` · Fase 1 del plan: esqueleto del monorepo.

## 20/11/2026: Fases 1 y 2 (preguntas y documentación)

**Hecho**
- Fase 1: preguntas a Vic por temas. Sus respuestas principales:
  - Lo lanza como particular y paga con Stripe. Hasta 30 €/mes de SaaS.
  - Cuota de 9,95 €/mes con planes de 3, 6 y 12 meses con descuento. Sin prueba gratuita.
  - Cuenta gratuita: ver, votar, guardar, alertas (email y push) y reportar. Sin comentarios.
  - Cupo mensual de chollos para publicadores. Destacar chollo de pago; la publicidad, más adelante.
  - Chollos oficiales más vistosos y con insignia. Insignias por publicaciones y votos.
  - Accesorios para cualquier Tesla. Enlaces de publicadores filtrados. El precio lo pone el publicador y la comunidad lo marca si es incorrecto.
  - Foto de la tienda enlazada. Alias. Solo español y España.
  - Telegram y Facebook actuales van aparte. Primero la web, luego las apps. No tiene cuentas de Apple ni de Google Play.
  - Pasó un logo (con el emblema y la palabra TESLA). El resto lo elijo yo.
- Revisada la skill REA (`docs/REA_REVISION.md`): no recomendada.
- Redactados `docs/PRODUCTO.md`, `docs/ARQUITECTURA.md`, `docs/LEGAL_Y_PAGOS.md`, `docs/PLAN.md`, `README.md` y `CLAUDE.md`.

**Estado:** pendiente del **OK de Vic** a la Fase 2. No hay código.

**Decisiones abiertas para Vic**
1. Ver chollos sin cuenta (recomendado, por SEO) o con cuenta obligatoria.
2. Nombre y logo: no usar el emblema ni la palabra TESLA como marca. Propuesta: `chollosev.es/.com`.
3. Arquitectura: monorepo Next.js + Expo (recomendada) o solo Expo.
4. Importar el catálogo actual (`productos*.json`) como chollos oficiales.
5. Cupo de 30 al mes, precios de los planes y del destacado. «6 años» interpretado como 6 meses.
6. Alta de autónomo antes de activar los cobros (como particular no se pueden cobrar cuotas).

**Siguiente:** con el OK, Fase 0 (Vic compra el dominio y crea cuentas) y Fase 1 (esqueleto del monorepo, CI y despliegue de prueba).

## 27/11/2026 — Yeslak como tienda
- Tienda `yeslak` (core, importador, textos, código VICTORMARTINJUA 15 %, ?ref=Chollesla); 502 chollos. typecheck, test y build OK.
- PENDIENTE: ejecutar `supabase/migrations/20261127000000_yeslak.sql` en el editor SQL (sesión caducada); hasta entonces la sincronización salta Yeslak.
- 27/11 10:50: banners con los 7 canales de Telegram por tienda (fila bajo la franja azul, fichas, tienda y codigo; `lib/telegram.ts`, `CanalesMarca.tsx`). Migracion de Yeslak ejecutada en Supabase.
- 27/11 11:46: canal de Amazon renombrado a t.me/CholleslaAmzn (enlace de la web actualizado). Comunidad Telegram «Chollesla» con los 8 canales.
- 27/11 12:00: banners con un solo enlace (comunidad = t.me/teslaaccesorios; las comunidades no tienen enlace propio). `CanalesMarca.tsx` y la lista de `lib/telegram.ts` quedan sin usar.
- 28/11: Chollesla Control F0 (`/control`): app privada instalable (manifest solo para /control, `public/control-sw.js` con pantalla sin red, iconos en `public/control/`), entrada con código de 6 dígitos por correo (verifyOtp), comprueba admin con `/api/admin/redes`, marca el navegador como no medir. `SoloSitio` oculta cabecera, pie y GTM en /control. Plan: agente Tesla Accesorios `PLAN_CHOLLESLA_CONTROL.md`.
- 28/11: Chollesla Control F1: webhook `/api/telegram/webhook` (chat_member, clave derivada del token), tabla `telegram_altas` (migración 20261128120000, solo canal/tipo/hora), aviso privado a Vic por cada alta del principal (chat = creador del canal vía getChatAdministrators). En /control: tarjeta «Avisos de Telegram» con Activar y Enviar prueba (`/api/control/telegram`). Necesita el secreto `TELEGRAM_BOT_TOKEN` en Cloudflare.
- 30/11: el webhook de Telegram avisa también de cada alta en t.me/recetasdeairfryer_es (`CANALES_CON_AVISO` en `lib/telegram-bot.ts`; resta 3 propios). Requiere @teslaaccesorios_bot como administrador de ese canal (lo añade Vic). Typecheck OK; sin probar con un alta real.

## 07/12/2026 — 6 analisis y comparativas
- `lib/guias-comparativas.ts` + `components/Comparativa.tsx`: 3 analisis (tira LED frunk, Spigen EZ Fit, inflador AstroAI), 2 comparativas (carga en casa, organizadores) y presupuesto Juniper. Precio desde el catalogo; datos de ficha, sin pruebas. typecheck, test y build OK.
- Pendiente: medir en Search Console y GA4 a las 3-4 semanas.

## 08/12/2026 — Mejoras para Amazon
- Buscador instantaneo (`components/BuscadorInstantaneo.tsx`, indice estatico `/indice-busqueda.json`, Amazon primero).
- «Vale para tu Tesla» en tarjetas y fichas (`MiTeslaCompatible.tsx`, lee la eleccion de la portada; nada en universales).
- Bajadas de precio: `datos/bajadas.json` desde historial_precios.json (importador + workflow), insignia en tarjetas y ficha, pagina `/bajadas-de-precio` (menu «Bajadas», sitemap).
- Cesta de Amazon (`lib/amazon.ts`): boton en fichas de Amazon y «Anadir los N a la cesta» en comparativas.
- Pendiente: el indice pesa ~210 KB comprimido (fotos de otras tiendas); medir clics de la cesta en GA4.
- 08/12 (2): precios cada 3 h (tesla-telegram) e importacion cada 3 h (cron de GitHub ademas de cron-job.org); `datos/stock.json` con pocas unidades y ofertas flash de la API de Amazon (`AvisoUrgencia`); franja de Telegram fija arriba; /admin sin Redes ni Moderacion; 2 packs con cesta de Amazon. Arreglado el salto de linea roto del importador de bajadas.

- 12/12/2026: panel sin robots (ASN de centros de datos, revisiones de Meta EE. UU./Suecia anteriores al filtro, clics en ráfaga) y detalle por país. Publicado (88caea6, 7eae81c).

## 12/12/2026 — Rebajas de enero, checklist de entrega y email semanal (hilo «Aumentar visitas y ventas», proyecto agente Tesla Accesorios)
- Guía nueva `/guias/rebajas-de-enero-accesorios-tesla` (en `lib/guias-navidad.ts`): bloques por descuento, se recalcula con el catálogo.
- Página `/checklist-entrega-tesla`: 37 puntos imprimibles (botón «Imprimir o guardar en PDF», `BotonImprimir`), en sitemap y `llms.txt`. Las guías de entrega y chuches enlazan a ella (`GUIAS_ENTREGA` en `app/guias/[slug]/page.tsx`).
- Email semanal: `SuscripcionEmail` (en guías y checklist), `/api/suscribir`, `/api/baja?t=<token>` (también List-Unsubscribe one-click), `scripts/enviar-semanal.mjs` + workflow «Email semanal» (viernes 18:00, sin enlaces de Amazon en el email; prueba con la entrada `prueba`). Privacidad actualizada.
- 13/12/2026: tabla `suscriptores_email` creada en Supabase (SQL editor, RLS activo sin políticas) y `EMAIL_ACTIVO = true`: el formulario ya se ve.
- typecheck y build OK.

## 13/12/2026 — Calculadora de coste de carga
- `/calculadora-coste-carga-tesla` (`components/CalculadoraCarga.tsx`, cliente): km al mes, consumo, precio del kWh y comparación con gasolina; valores de partida de ejemplo, avisados en pantalla. Tira de cables y cargadores de Amazon, FAQ, formulario de email. En sitemap y `llms.txt`; enlazada desde 5 guías de carga (`GUIAS_CARGA`).
- 13/12/2026 (2): el workflow «Email semanal» salió en verde sin enviar porque faltan en GitHub los secretos `RESEND_API_KEY` y `ALERTAS_REMITENTE` (los de Supabase SMTP no cuentan). Ahora el script falla con error claro si faltan. Hay que crearlos en Settings > Secrets > Actions (remitente: `Chollesla <alertas@chollesla.es>`, dominio verificado en Resend) y repetir la prueba.
- 13/12/2026 (3): email semanal rehecho a petición de Vic (era texto pegado): cabecera de marca, foto 104 px de cada producto (misma foto de Amazon que la web, redimensionada), precio, insignia de descuento, botón «Ver el chollo», 8 productos, modo claro forzado. Los enlaces siguen a chollesla.es (sin enlaces de Amazon en emails).
- 13/12/2026 (4): formulario de email también en portada, /bajadas-de-precio, /chollos-tesla-esta-semana y cada comparativa (origen = portada, bajadas, chollos-semana, comparativa-<tipo>); el origen se guarda en `suscriptores_email.origen` para ver qué página capta más. Primer envío automático: viernes 18/12 18:00 (hora de Madrid), workflow «Email semanal».
- 17/12/2026: artículo automático «Protector pantalla Tesla Model Y Juniper: CDEFG o CYBERBEANS» (/guias/protector-pantalla-tesla-model-y-juniper-cdefg-o-cyberbeans-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Alfombrilla maletero Tesla Model Y Juniper: GAFAT o ASZSK» (/guias/alfombrilla-maletero-tesla-model-y-juniper-gafat-o-aszsk-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Hub USB para Tesla: MPFO 65 W, cargador 65 W o 197 W» (/guias/hubs-usb-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Protector de pantalla Tesla Model 3 e Y: BSTW, ASZSK o Spigen» (/guias/protectores-pantalla-tesla-model-3-model-y-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Fundas de volante para Tesla: Carbono, Bling o Gran Agarre» (/guias/fundas-volante-tesla-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Fundas de reposabrazos para Tesla: frani, LANGBEAN y Spigen» (/guias/fundas-reposabrazos-tesla-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Rejillas de ventilación bajo asiento para Tesla: comparativa» (/guias/rejillas-ventilacion-asiento-tesla-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Soportes magnéticos de teléfono para Tesla: comparativa» (/guias/soportes-telefono-magnetico-tesla-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Fundas para tarjeta de llave en Tesla: comparativa» (/guias/fundas-tarjeta-llave-tesla-comparativa). Workflow «Artículos automáticos».
- 17/12/2026: artículo automático «Alfombrillas de carga para Tesla Model Y Juniper: comparativa» (/guias/alfombrillas-carga-inalambrica-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Organizadores de consola para Tesla Model Y Juniper: comparativa» (/guias/organizadores-consola-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Pedales de aluminio para Tesla Model 3 y Model Y: comparativa» (/guias/pedales-aluminio-tesla-model-3-model-y-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Guardabarros para Tesla Model 3 Highland: comparativa» (/guias/guardabarros-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Organizadores de maletero para Tesla Model Y Juniper: comparativa» (/guias/organizadores-maletero-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Alfombrillas para Tesla Model 3 Highland: comparativa» (/guias/alfombrillas-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: panel de afiliados (/admin/afiliados, «Resultados de los programas»): calendario de carga de Amazon por mes (verde = día cargado, rojo = falta; pulsar un día lo pone en el formulario) y objetivo mensual de comisiones subido de 100 € a 200 € (Tablero.tsx OBJETIVO_CENTS). API /api/admin/afiliados devuelve «cargados». Pedido de vic, hilo «Publicar reels pendientes».
- 18/12/2026: noviembre 2026 vaciado a petición de vic para meterlo a mano día a día: filas 2026-11-* quitadas de datos-ingresos/amazon.json y workflow «Borrar ingresos de afiliados (rango de fechas)» (scripts/borrar-ingresos-rango.mjs; por defecto 1-30/11, con «prueba» activada). Hay que lanzarlo a mano desde Actions tras fusionar.
- 18/12/2026: «Todas las webs» (TodasWebs.tsx) reordenada a petición de vic: arriba Las 3 marcas de un vistazo y el reparto entre webs, luego el total y el bloque de cada web, y abajo Requiere atención, Accesos directos, Ingresos de Amazon y Evolución.
- 18/12/2026: «Todas las webs» (2.ª pasada, pedido de vic): orden Todas las webs → 3 marcas de un vistazo → Evolución (selector Hoy/Ayer/7 d/30 d; hoy y ayer = barras con el total de cada web, 7 y 30 = curvas diarias) → Reparto → datos de cada web → Atención, Accesos, Ingresos de Amazon.
- 18/12/2026: artículo automático «Guardabarros para Tesla Model Y Juniper: comparativa» (/guias/guardabarros-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Organizadores de maletero para Tesla Model 3 Highland: comparativa» (/guias/organizadores-maletero-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Alerones para Tesla Model Y Juniper: comparativa» (/guias/alerones-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Alerones para Tesla Model 3 Highland: comparativa» (/guias/alerones-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 18/12/2026: artículo automático «Luces LED de frunk para Tesla Model 3: comparativa» (/guias/luces-led-frunk-tesla-model-3-comparativa). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Alfombrillas para Tesla Model 3 Highland: comparativa» (/guias/alfombrillas-interior-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Protectores de umbral para Tesla Model 3 Highland: comparativa» (/guias/protectores-umbral-puerta-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Análisis del S3XY Dash para Tesla Model 3 y Model Y» (/guias/review-s3xy-dash-pantalla-qled-tesla). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Análisis de las alfombrillas LANTU para Tesla Model Y» (/guias/review-lantu-alfombrillas-9-piezas-tesla-model-y). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Alerón TOPABYTE de fibra para Tesla Model 3 Highland» (/guias/review-topabyte-aleron-fibra-carbono-tesla-model-3-highland). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Alfombrillas GAFAT para Tesla Model Y Standard Juniper» (/guias/review-alfombrillas-tpe-gafat-tesla-model-y-standard-juniper). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Cerradura de succión eléctrica para Tesla Model 3 e Y» (/guias/review-cerradura-succion-electrica-capo-tesla-model-3-y). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Organizador enfriador de frunk para Tesla Model Y» (/guias/review-organizador-enfriador-frunk-tesla-model-y). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Cargador portátil de 7,4 kW para Tesla y EV» (/guias/review-cargador-portatil-de-7-4-kw-con-app-y-cable-de-6-m). Workflow «Artículos automáticos».
- 19/12/2026: artículo automático «Organizador enfriador frunk para Tesla Model 3» (/guias/review-organizador-enfriador-frunk-model-3). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Soportes de móvil para Tesla: comparativa y guía» (/guias/soportes-movil-tesla-comparativa). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Spoilers para Tesla Model Y Juniper: comparativa» (/guias/spoilers-tesla-model-y-juniper-comparativa). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Soportes de móvil Spigen para Tesla: comparativa» (/guias/soportes-movil-spigen-tesla-comparativa). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Alfombrillas Foronetry para Tesla Model Y Juniper: análisis» (/guias/review-alfombrillas-foronetry-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Análisis de alfombrillas 3W de 10 piezas para Tesla Model Y» (/guias/review-set-de-10-piezas-3w-alfombrillas-y-bandeja-de-maletero). Workflow «Artículos automáticos».

## 20/12/2026 · Chollobrico en el panel central
- Cuarta marca «brico» (chollobrico.es) en /central: pestaña «Tráfico Chollobrico», fila en «Todas las webs», serie de 30 días y acceso directo. Lee https://chollobrico.es/api/admin/trafico con el secreto BRICO_ADMIN_CLAVE del Worker de Chollesla (mismo valor que ADMIN_CLAVE del Worker chollobrico-web). Estado: código listo, falta el secreto.
- 20/12/2026: artículo automático «Barras transversales de techo para Tesla Model Y y 3» (/guias/review-barras-transversales-aluminio-tesla-model-y-model-3). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Protectores de umbral LUCKEASY para Tesla Model Y Juniper» (/guias/review-tiras-umbral-puerta-luckeasy-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Alfombrillas 3W Set de 7 para Tesla Model Y Juniper» (/guias/review-alfombrillas-3w-set-7-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Alfombrillas GAFAT 9 PZS para Tesla Model Y Standard» (/guias/review-gafat-alfombrillas-9-pzs-tesla-model-y-standard-juniper). Workflow «Artículos automáticos».
- 20/12/2026: artículo automático «Alfombrillas GAFAT 9 PZS para Tesla Model Y Standard» (/guias/review-gafat-alfombrillas-9-pzs-tesla-model-y-standard-2026-2027). Workflow «Artículos automáticos».

- 21/12/2026: «Todas las webs» (/central y /admin), pedido de vic: en «Las 4 marcas de un vistazo» las páginas vistas pasan a fila propia (ya no van en pequeño bajo Visitas) y se añade la fila «A la cesta de Amazon». Arriba, en el total, cuarta cifra «a la cesta de Amazon». /api/resumen de Chollesla devuelve ahora `cestas` (clics del botón «Añadir a la cesta», ya incluidos en clics). Recetas, Voltio y Brico aún no la dan (salen con —).
- 21/12/2026: artículo automático «Alfombrillas de consola para Tesla Model 3 Highland: comparativa» (/guias/alfombrillas-consola-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 21/12/2026: artículo automático «Fundas de asiento FREESOO para Tesla Model 3 (2024-2026)» (/guias/review-fundas-asiento-freesoo-tesla-model-3-2024-2026). Workflow «Artículos automáticos».
- 21/12/2026: artículo automático «Protectores de umbral KUNIST para Tesla Model Y Juniper» (/guias/review-protectores-umbral-kunist-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 22/12/2026: artículo automático «Comparativa de parasoles para Tesla Model Y Juniper y Model 3» (/guias/parasoles-gafat-vs-spigen-tesla-model-y-juniper-model-3-highland-comparativa). Workflow «Artículos automáticos».

- 22/12/2026: «Todas las webs» (/central y /admin): tarjeta «Visitas que traen los reels» (VisitasReels.tsx, visitasDeReels en lib/trafico.ts): visitas por red (Instagram, Facebook, TikTok, YouTube) y por tipo de enlace (reel de producto, reel del espacio, bio) de Chollesla, Voltio y Brico. Se apoya en utm_source/utm_campaign; el enlace de las bios es `?utm_source=<red>&utm_medium=social&utm_campaign=bio`. Recetas solo en su panel de WordPress.
- 22/12/2026: posicionamiento (pedido de vic, «hazlo todo»). Fichas: título propio cuando el nombre corto se repite, marca e imágenes en los datos estructurados, sección «Lo que anuncia el vendedor» y enlace a su comparativa. Categorías: enlaces «Cómo elegir» a las comparativas. Guías: foto y fecha en Article, enlace a su categoría y solo enlaces a páginas de modelo que existen (`lib/enlaces.ts`). 10 guías nuevas de uso en `lib/guias-uso.ts` (enchufe normal, V16 en Tesla, cadenas, Camping/Perro, Centinela, pinchazo, mantenimiento, asientos blancos, parasol de techo, ITV). Tres títulos repetidos de guías automáticas corregidos. El sitemap no se recorta.
- 22/12/2026: artículo automático «Fundas para tarjeta llave Tesla: Spigen, Qiulifan y Onkentet» (/guias/fundas-tarjeta-llave-spigen-vs-qiulifan-vs-onkentet-tesla-comparativa). Workflow «Artículos automáticos».
- 22/12/2026: artículo automático «Alfombrillas TPE CLARENEL para Tesla Model Y Juniper» (/guias/review-clarenel-in-motion-alfombrillas-tpe-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 22/12/2026: cuota de Gemini (hilo «Arreglar cuota de Gemini»). El máximo de 5 artículos automáticos es por día, no por ejecución (17-20/12 salieron 10). scripts/lib/gemini.mjs prueba 7 modelos gratuitos con las 3 claves (20 peticiones al día por clave y modelo) y repite si Google está saturado (503); scripts/articulos-reserva.json guarda hasta 3 artículos y sale uno el día que no se puede escribir ninguno.

- 23/12/2026: página `/calendario-mantenimiento-tesla` (lib/mantenimiento.ts, CalendarioMantenimiento.tsx, scripts/mantenimiento.test.mjs). Con la fecha de matriculación calcula ITV, filtros, escobillas, neumáticos y frenos, y descarga un .ics de 5 años con aviso una semana antes. Todo en el navegador, sin guardar nada. Plazos: manual de Tesla e ITV (RD 920/2017). Tras la descarga invita al canal de Telegram; el email semanal usa el origen `calendario-mantenimiento`. Enlazada desde el menú y las guías de mantenimiento, ITV y filtros.
- 23/12/2026: artículo automático «Alerones para Tesla Model 3 Highland: comparativa» (/guias/alerones-traseros-abs-tesla-model-3-highland-comparativa). Workflow «Artículos automáticos».
- 23/12/2026: artículo automático «Alfombrillas y forro 3W para Tesla Model 3 Highland: análisis» (/guias/review-alfombrillas-y-forro-3w-tesla-model-3-highland-2024-2026). Workflow «Artículos automáticos».
- 23/12/2026: artículo automático «Alerón Arcoche para Tesla Model Y Juniper 2025 2026: análisis» (/guias/review-arcoche-aleron-para-tesla-model-y-juniper-2025-2026). Workflow «Artículos automáticos».
- 23/12/2026: artículo automático «Cable Voldt Tipo 2 10m 11kW para Tesla: análisis» (/guias/review-voldt-cable-de-carga-tipo-2-10m-11kw). Workflow «Artículos automáticos».
- 23/12/2026: artículo automático «Carcasa protectora para cargador Tesla 50 × 40 × 18 cm: análisis» (/guias/review-carcasa-protectora-cargador-tesla-50-40-18-cm). Workflow «Artículos automáticos».

## 23/12/2026 - Aviso automático a Bing (IndexNow)
- `indexnow.py` (igual en Chollesla, Chollo Voltio y Chollobrico) y el flujo «Avisar a los buscadores»: una vez al día manda a IndexNow las páginas nuevas y retiradas del sitemap. La primera vez las manda todas. Google no usa IndexNow.
- La clave es pública: el archivo `.txt` con nombre de 32 letras y números en la carpeta `public`. No borrarlo.
- Deshacer: borrar el flujo.

## 24/12/2026 - Tesla frente a otras marcas
- 9 páginas en `/tu-tesla` (`lib/tu-tesla/rivales.ts`): Model Y con BYD Sealion 7, Xpeng G6, BYD Atto 3 Evo, Toyota C-HR+, Skoda Elroq y Kia EV3; Model 3 con BYD Seal, Leapmotor B05 y Kia EV3. Datos de EV Database, sin precios. Si cambia un dato, releer los textos de ese coche.
- Deshacer: revertir el PR.
- 24/12/2026: artículo automático «Cable de carga LAPP Mobility Tipo 2 22 kW para Tesla: análisis» (/guias/review-cable-de-carga-lapp-mobility-tipo-2-de-22-kw). Workflow «Artículos automáticos».

## 24/12/2026 - La web a todo el ancho en ordenador
- `app/ancho.css` (igual en Chollesla, Chollo Voltio y Chollobrico): desde 1500 px el contenido ocupa todo el ancho. `ancho-web` es el marco de cada página, `ancho-texto` los bloques de lectura (de dos en dos), `rejilla-ancha` las tarjetas. La checklist de entrega va en dos columnas. En el móvil no cambia nada; en portátil, comparativas y fichas llegan a 1250 px.
- Página nueva: usar `ancho-web` en el `main` en vez de `max-w-[1250px]`.
- Deshacer: revertir el PR.

## 24/12/2026 - Tope de 1900 px en monitores grandes (pedido de Vic)
- A todo el ancho se quedaba demasiado abierto en su pantalla de 2560 px. Desde 1950 px, menú y contenido se centran en 1900 px, los lados van en gris azulado y los párrafos no pasan de 56rem (`app/ancho.css`, igual en las tres webs). Por debajo de 1950 px no cambia nada.
- Deshacer: revertir el PR.
- 25/12/2026: artículo automático «Cubre pedales CYBERBEANS para Tesla Model 3 y Model Y» (/guias/review-cyberbeans-cubre-pedales-tesla-model-3-model-y). Workflow «Artículos automáticos».
- 26/12/2026: artículo automático «Amortiguador de puerta CYBERBEANS para Tesla Model 3 y Model Y» (/guias/review-cyberbeans-amortiguador-puerta-tpe-tesla-model-3-y). Workflow «Artículos automáticos».
- 27/12/2026: artículo automático «Protector mate ASZSK vs pack Spigen para pantalla Tesla» (/guias/protectores-pantalla-tesla-model-3-highland-y-juniper-comparativa). Workflow «Artículos automáticos».
- 28/12/2026: artículo automático «Análisis de la alfombrilla de maletero 3W para Tesla Model Y Juniper» (/guias/review-alfombrilla-maletero-3w-tesla-model-y-juniper). Workflow «Artículos automáticos».
- 29/12/2026: artículo automático «Análisis del soporte magnético para teléfono en Tesla» (/guias/review-soporte-magnetico-telefono-tesla-magsafe). Workflow «Artículos automáticos».
- 30/12/2026: artículo automático «Análisis de las alfombrillas QUEMAR para Tesla Model 3» (/guias/review-alfombrillas-quemar-tesla-model-3-borde-negro). Workflow «Artículos automáticos».

## 30/12/2026 - YouTube, X y Pinterest en la central
- `/central`: tarjetas nuevas en «Redes sociales» de cada marca, cuatro filas en «Las 4 marcas de un vistazo» y X y Pinterest en «Visitas que traen las redes». Datos de `reels/metricas_redes.json` de cada repo (`metricas_redes.py`, flujo «Métricas», dos veces al día).
- X se lee por api.fxtwitter.com, servicio no oficial: si un día falla, la tarjeta enseña el último dato en rojo.
- Deshacer: revertir el PR y lanzar «Publicar las webs».

## 30/12/2026 - Logo de cada web en la central
- `/central`: logo pequeño de Recetas, Chollesla, Chollo Voltio y Chollobrico junto a su nombre (menú, portada, comparativa, gráficos, fichas, accesos y avisos). `LogoWeb.tsx` e imágenes en `public/control/webs`. Web nueva: añadirla ahí.
- Deshacer: revertir el PR y lanzar «Publicar las webs».
- 31/12/2026: artículo automático «Alfombrillas QUEMAR vs TPE 8 Piezas para Tesla Model 3» (/guias/alfombrillas-quemar-vs-tpe-8-piezas-tesla-model-3-comparativa). Workflow «Artículos automáticos».
- 01/01/2027: artículo automático «Cojín TPARTS vs Cobertura GAFAT para Tesla» (/guias/tparts-cojin-vs-gafat-cobertura-reposabrazos-tesla-comparativa). Workflow «Artículos automáticos».
- 02/01/2027: artículo automático «Alfombrillas QUEMAR vs GAFAT para Tesla Model 3» (/guias/quemar-vs-gafat-alfombrillas-tesla-model-3-comparativa). Workflow «Artículos automáticos».

## 02/01/2027 - Páginas como archivos fijos: casi cero consumo en Cloudflare
- `paginas-fijas.mjs` (igual en Chollesla, Chollo Voltio y Chollobrico) se ejecuta al final de `cf:build` y copia cada página generada a los archivos fijos. Cloudflare los sirve gratis, sin límite y sin CPU. Solo pasan por el Worker `/api`, `/ir`, `/buscar`, `/pinterest`, las redirecciones y las páginas que no existen.
- `components/Enlace.tsx` es ahora un enlace normal. No importar `next/link`: pediría cada página dos veces.
- `/api/populares` y `/api/destacado` se copian una hora. Las direcciones típicas de robots (`.php`, `/wp-…`, `/.env`) se contestan con 404 sin gastar CPU.
- «Publicar las webs» mira cada hora si hay cambios (compara `/version.txt` con main) y publica solo la web que los tenga. Ya no hace falta que Cloudflare compile nada.
- `scripts/www`: Worker mínimo `chollos-www` con el 301 de www en Voltio y Chollobrico (las páginas fijas ya no pasan por el Worker de la web). Publicarlo antes que esas webs.
- Deshacer: quitar `&& node paginas-fijas.mjs` de `cf:build` en las tres webs y lanzar «Publicar las webs».
- 02/01/2027: el buscador instantáneo abre la ficha con una carga normal (antes la pedía dos veces).
