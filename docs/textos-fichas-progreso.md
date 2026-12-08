# Textos propios de las fichas (progreso)

Textos en `apps/web/src/datos/textos-propios.json` (por slug). Una ficha con texto propio pasa `tieneContenidoReal` y entra en el sitemap.

Reglas: 2-4 frases, solo datos del título o la descripción de la tienda, nada de valoraciones ni opiniones, versiones Legacy/Highland/Juniper/Standard (nunca «antiguo»), un consejo práctico, sin repetir frases entre fichas.

Orden: Amazon (carga, alfombrillas, asientos, volante, pantalla, interior, organización, exterior, resto) y después Tesery, Hansshow, Yeslak, Jowua y Temu.

## Hecho
- Tanda 1 (08/12/2026): 87 fichas de Amazon (carga, alfombrillas, asientos, volante y parte de pantalla).
- Tanda 2 (08/12/2026): 87 fichas de Amazon (resto de pantalla, interior, organización, exterior, electrónica, soportes, iluminación y otros). **Amazon completo: 178/178.**

- Tanda 3 (08/12/2026): 90 fichas de Tesery (carga, alfombrillas y parte de asientos). Las de Tesery solo traen título: los textos se basan en él.

- Tanda 4 (08/12/2026): 90 fichas de Tesery (resto de asientos y volante).

- Tanda 5 (08/12/2026): 90 fichas de Tesery (resto de volante, pantalla y parte de interior).

- Tanda 6 (08/12/2026): 90 fichas de Tesery (resto de interior, organización y primeros alerones de exterior).

- Tanda 7 (08/12/2026): 90 fichas de Tesery (exterior: alerones, espejos, tapacubos, emblemas, kits de carrocería).

## Siguiente
- Tesery (739), Hansshow (456), Yeslak (502), Jowua (154), Temu (35). Para sacar la lista pendiente: filtrar `oficiales.json` por tienda y quitar los slugs que ya están en `textos-propios.json`.
