import assert from "node:assert/strict";
import { test } from "node:test";
import { canalPinterest } from "../apps/web/pinterest.mjs";

const pide = (ruta, respuesta) => canalPinterest(new Request(`https://chollesla.es${ruta}`), async (url) => respuesta ?? new Response(url));

test("sirve solo los tableros", async () => {
  const res = await pide("/pinterest/trucos.xml");
  assert.equal(await res.text(), "https://raw.githubusercontent.com/Vicjordan23/tesla-telegram/pines/trucos.xml?web");
  assert.match(res.headers.get("content-type"), /rss/);
  assert.equal(await pide("/pinterest/otro.xml"), null);
  assert.equal(await pide("/tu-tesla"), null);
});

test("si GitHub falla, 503 y que vuelva luego", async () => {
  assert.equal((await pide("/pinterest/carga.xml", new Response("", { status: 404 }))).status, 503);
});
