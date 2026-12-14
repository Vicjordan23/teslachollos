# Mapa de intenciones — sprint de consolidación 1 (14/12/2026)

Estado a 14/12/2026: 107 guías (`/guias/*`), 22 comparativas (`/comparativas/*`) y su espejo en
inglés (`/en/*`), 12 categorías, hubs de modelo/versión y ~457 fichas. Search Console
(20/11-12/12) solo registra tráfico de marca/home, así que **ninguna guía se fusiona ni se
redirige todavía**: este mapa propone URL principal por intención y acción, a confirmar con
impresiones por URL cuando haya datos no de marca.

## Clústeres que compiten

| Intención | URL principal propuesta | Apoyo (mantener, enlazar a la principal) | Acción |
|---|---|---|---|
| Regalos Tesla | `/guias/regalos-para-quien-tiene-un-tesla` | papá-noel, reyes, amigo-invisible, 20-50 €, premium, sin-saber-de-coches, padre/madre, familias, viaja-mucho, última-hora, duenos | Mantener como apoyo estacional; títulos ya diferenciados por ocasión/presupuesto. Revisar tras Reyes si alguna no recibe impresiones: candidata a fusionar en la principal. |
| Carga Tesla | `/guias/cargadores-y-cables-para-tesla` | cable-tipo-2-espana, wall-connector-precio, wall-connector-o-wallbox, cargador-portatil-wallbox-comparativa, `/categoria/carga`, `/comparativas/carga`, `/comparativas/carga-movil-usb` | Mantener: cada una responde a una subpregunta (qué cable, cuánto cuesta, qué formato). La categoría queda como catálogo, ordenada coche → móvil. |
| Alfombrillas | `/guias/alfombrillas-para-tesla-model-3-y-model-y` | alfombrillas-maletero, mejores-alfombrillas-juniper, mejores-alfombrillas-highland, comparativa 3 juegos, reviews LANTU/3W, `/categoria/alfombrillas`, `/comparativas/alfombrillas` | Mantener; las de versión y maletero son subintenciones claras. |
| Model Y Juniper | `/modelo/model-y-juniper` (catálogo) + `/guias/accesorios-imprescindibles-model-y-juniper` (editorial) | chuches-juniper, cuanto-cuesta-equipar, pack-viaje | Mantener ambas: una es catálogo y otra guía de compra; se enlazan entre sí. |
| Model 3 Highland | `/modelo/model-3-highland` + `/guias/accesorios-imprescindibles-model-3-highland` | chuches-highland, pack-highland | Idem. |
| Protectores pantalla | `/comparativas/protectores-pantalla` | guía protectores, review Spigen EZ Fit, SKTU/CYBERBEANS, `/categoria/pantalla` | Mantener; review de producto concreto como apoyo. |
| Organizadores | `/guias/organizadores-y-almacenaje-para-tesla` | mejores-organizadores-consola, Spigen/Wigoo, Spigen/LANTU, organizador-maletero, `/comparativas/organizadores-*` | Mantener; vigilar solape consola vs almacenaje general. |
| Parasoles | `/guias/parasol-para-tesla-model-3-y-model-y` | parasol-techo-juniper, ventanillas-o-parabrisas, review ZATOOTO, `/comparativas/parasoles` | Mantener. |
| Volante | `/guias/volante-para-tesla-model-3-y-model-y-fibra-de-carbono-alcantara` | volante-yoke, fundas-volante, review TSLDRV, `/comparativas/volantes`, `/categoria/volante` | Mantener. |
| «Mejores X» (35 guías) | cada una en su nicho | comparativas del mismo tipo | Riesgo principal de canibalización guía↔comparativa. Sin datos, mantener; cuando haya impresiones, la que pierda pasa a apoyar a la otra o se fusiona. |
| Entrega / chuches | `/guias/chuches-para-tesla-antes-de-la-entrega` | chuches-juniper, chuches-highland, errores, que-llevar, primera-semana, checklist | Mantener; intención de espera distinta de la de compra. |
| Barato | `/guias/accesorios-tesla-baratos-menos-de-20-euros` | mejores-menos-de-10, amigo-invisible | Mantener; amigo invisible es estacional. |

## Huérfanas y enlaces internos

- `/guias` lista las 107 guías y `guiasRelacionadas()` garantiza al menos un enlace entrante
  circular por guía («Sigue leyendo»), además de los de categoría (`guiasDeCategoria`, 5 por
  categoría) y ficha (`guiasDeProducto`). No hay guías huérfanas por construcción; el riesgo es
  de profundidad (solo enlazadas desde el índice), no de orfandad.
- Home enlaza a Model Y Juniper, Model 3 Highland, alfombrillas, protectores de pantalla, carga
  y, desde este sprint, a la guía de regalos.
- Cada ficha enlaza a su categoría (migas y texto), a los hubs de versión compatibles y a guías
  relacionadas.
- Ningún enlace interno principal apunta a paginación profunda; la paginación solo se enlaza
  desde su propio listado y va `noindex,follow` con canonical propio.

## Qué decidir con datos (28 días)

1. Guías estacionales de regalos sin impresiones tras Reyes → fusionar en la principal con 301.
2. Pares guía «mejores X» / comparativa X donde una acapare impresiones → la otra apoya o se fusiona.
3. URLs con www y paginación residuales en Search Console → deben tender a cero tras el 301 y el noindex.
