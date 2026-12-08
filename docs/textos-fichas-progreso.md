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

- Tanda 8 (08/12/2026): 90 fichas de Tesery (resto de exterior y parte de electrónica: PPF, tapacubos, llaves, hubs USB).

- Tanda 9: Tesery 90 (electrónica, soportes, iluminación). Total propios: 824.

- Tanda 10: Tesery 105 (resto). Tesery terminado. Total propios: 929.

- Tanda 11: Hansshow 90. Total propios: 1019 (quedan 359 de Hansshow).

## Siguiente
- Hecho el 08/12/2026: las 2064 fichas tienen texto propio. Para fichas nuevas, usar los pasos de abajo. Ojo: el 08/12 el sitemap aún mostraba 1825 fichas (/chollo/); debería subir a unas 2064 tras el siguiente despliegue.

## Cómo seguir
1. `node scripts/textos-fichas-pendientes.cjs <tienda> 0 90` lista las fichas pendientes (slug|categoría|título|modelos|descripción si no es plantilla).
2. Escribe un JSON `{ "slug": ["frase...", "consejo..."] }` fuera del repo.
3. `node scripts/textos-fichas-juntar.cjs <ruta-del-json>` lo valida (slug existe, sin frases repetidas, sin «antiguo» ni comillas) y lo junta en `textos-propios.json`.
4. `npm run typecheck`, `npm test -w packages/core`, commit y `git pull --rebase && git push`.
Ojo: el campo `modelos` de Tesery viene casi siempre como «Model Y Juniper y Model 3 Highland»; fíate del título. Adaptadores NACS/CCS1/J1772 son de Norteamérica (en España, Tipo 2/CCS2).

- Tanda 12: Hansshow 90 (volantes, pantalla, interior, organización). Total propios: 1109 (quedan 269 de Hansshow).

- Tanda 13: Hansshow 90 (exterior: frunk, alerones, cámaras, faldillas). Total propios: 1199 (quedan 179 de Hansshow).

- Tanda 14: Hansshow 90 (exterior, electrónica, soportes, iluminación). Total propios: 1289 (quedan 89 de Hansshow).

- Tanda 15: Hansshow 89 (iluminación y otros). Hansshow terminado. Total propios: 1378.

- Tanda 16: Yeslak 95 (carga, alfombrillas, asientos, volante). Total propios: 1473 (quedan 407 de Yeslak).

- Tanda 17: Yeslak 95 (volante, pantalla, interior, organización). Total propios: 1568 (quedan 312 de Yeslak).

- Tanda 18: Yeslak 95 (organización, tapacubos, alerones). Total propios: 1663 (quedan 217 de Yeslak).

- Tanda 19: Yeslak 110 (exterior: espejos, tapacubos, difusores, labios). Total propios: 1773 (quedan 107 de Yeslak).

- Tanda 20: Yeslak 107 (electrónica, soportes, iluminación, otros). Yeslak terminado. Total propios: 1880.

- Tanda 21: Jowua 80 (carga y adaptadores, alfombrillas, asientos, interior). Total propios: 1960 (quedan 72 de Jowua).

- Tanda 22: Jowua 72 (organización, electrónica, soportes, iluminación). Jowua terminado. Total propios: 2032.

- Tanda 23: Temu 35. Todas las fichas con texto propio (2064 de 2064).
