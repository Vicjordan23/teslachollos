import assert from "node:assert/strict";
import { test } from "node:test";
import { componerCorreo, componerTelegram, salta } from "./lib/avisos-precio.mjs";

const p = { slug: "cable-tipo-2", titulo: 'Cable <b>"Tipo 2"</b>', foto: "https://m.media-amazon.com/images/I/x.jpg", precio: 9000 };
const aviso = (mas = {}) => ({ id: 7, web: "voltio", asin: "B000000001", base: 10000, objetivo: null, canal: "email", email: "a@b.es", firma: "abc", ...mas });

test("sin objetivo salta con un 3 % y 50 céntimos de bajada", () => {
  assert.equal(salta(aviso(), 9700), true);
  assert.equal(salta(aviso(), 9701), false);
  assert.equal(salta(aviso({ base: 1000 }), 960), false); // 4 %, pero solo 40 céntimos
  assert.equal(salta(aviso(), 10500), false);
});

test("con objetivo salta al llegar a ese precio", () => {
  assert.equal(salta(aviso({ objetivo: 8000 }), 8001), false);
  assert.equal(salta(aviso({ objetivo: 8000 }), 8000), true);
});

test("sin precio en el catálogo no salta", () => {
  for (const v of [undefined, null, 0, NaN]) assert.equal(salta(aviso(), v), false);
});

test("el correo enlaza a la ficha de su web, nunca a Amazon, y escapa el título", () => {
  const { html, asunto } = componerCorreo("voltio", [{ aviso: aviso(), p }]);
  assert.match(html, /https:\/\/chollovoltio\.es\/chollo\/cable-tipo-2\?/);
  assert.doesNotMatch(html, /amazon\.es|amzn\.to/);
  assert.doesNotMatch(html, /<b>"Tipo/);
  assert.match(html, /baja\?id=7&#38;f=abc/);
  assert.match(asunto, /90,00/);
});

test("el mensaje de Telegram lleva precio, el de antes y el enlace a la ficha", () => {
  const m = componerTelegram(aviso({ web: "brico" }), p);
  assert.match(m.texto, /90,00[\s\S]*100,00/);
  assert.match(m.url, /^https:\/\/chollobrico\.es\/chollo\/cable-tipo-2\?/);
});
