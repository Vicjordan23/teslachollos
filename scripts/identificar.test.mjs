import assert from "node:assert/strict";
import { test } from "node:test";
import { PASOS, RASGOS } from "../apps/web/src/lib/identificar.ts";

test("todas las respuestas acaban en una versión con sus rasgos, y se llega a las seis", () => {
  const finales = new Set();
  const recorrer = (id, vistos) => {
    assert.ok(PASOS[id] && !vistos.includes(id), id);
    for (const { lleva } of PASOS[id].opciones) {
      if ("version" in lleva) finales.add(lleva.version);
      else recorrer(lleva.paso, [...vistos, id]);
    }
  };
  recorrer("modelo", []);
  assert.deepEqual([...finales].sort(), Object.keys(RASGOS).sort());
});
