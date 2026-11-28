import test from "node:test";
import assert from "node:assert/strict";
import { courseModules, findLesson, validateCourse } from "../../js/course-data.js";
import { PIX_PAYLOAD } from "../../js/payments.js";
import { parseRoute } from "../../js/router.js";

test("course starts with four real modules and the first one is free", () => {
  assert.equal(courseModules.length, 4);
  assert.equal(courseModules[0].id, "modulo_1");
  assert.equal(courseModules[0].free, true);
  assert.ok(courseModules.slice(1).every((module) => module.free === false));
  assert.deepEqual(courseModules.slice(1).map((module) => module.priceCents), [1990, 2490, 2990]);
});

test("first lesson includes the required interactive learning steps", () => {
  const result = findLesson("aula-primeiros-passos");
  assert.ok(result);
  const types = result.lesson.cards.map((card) => card.type);
  for (const type of ["opening", "objective", "demo", "hotspot", "shortcut", "mentor", "challenge", "enthusiast", "review", "conclusion"]) {
    assert.ok(types.includes(type), `missing ${type}`);
  }
  const text = JSON.stringify(result.lesson);
  assert.match(text, /Win<\/kbd> \+ <kbd>V/);
  assert.match(text, /Ctrl<\/kbd> \+ <kbd>Shift<\/kbd> \+ <kbd>T/);
  assert.ok(result.lesson.audioScript.length > 10);
});

test("hotspot coordinates are validated instead of silently clamped", () => {
  const modules = structuredClone(courseModules);
  modules[0].lessons[0].cards[4].hotspots[0].x = 101;
  assert.match(validateCourse(modules).join(" "), /entre 0 e 100/);
});

test("content import rejects unexpected fields instead of exporting secrets", () => {
  const modules = structuredClone(courseModules);
  modules[0].lessons[0].private_key = "not-allowed";
  assert.match(validateCourse(modules).join(" "), /Campo de aula não permitido/);
});

test("PIX string is preserved exactly", () => {
  assert.equal(PIX_PAYLOAD, "00020126330014br.gov.bcb.pix0111015619225015204000053039865802BR5921FABIO SILVA DOS ANJOS6009Sao Paulo62290525REC6AF09CB01264A2203363336304C140");
});

test("hash routing accepts GitHub Pages application routes", () => {
  assert.equal(parseRoute("#/inicio").name, "inicio");
  assert.equal(parseRoute("#/modulo/modulo_1").params.id, "modulo_1");
  assert.equal(parseRoute("#/aula/aula-primeiros-passos").params.id, "aula-primeiros-passos");
  assert.equal(parseRoute("#/aula/%3Cscript%3E").name, "not-found");
  assert.equal(parseRoute("#/pagamento-retorno?order_nsu=untrusted").name, "pagamento-retorno");
});
