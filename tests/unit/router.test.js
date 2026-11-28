import test from "node:test";
import assert from "node:assert/strict";
import { getAppBaseUrl, parseRoute, safeLessonRoute } from "../../js/router.js";

test("parses a registration return destination", () => {
  const route = parseRoute("#/cadastro?next=%2Faula%2Faula-primeiros-passos");
  assert.equal(route.name, "cadastro");
  assert.equal(route.query.get("next"), "/aula/aula-primeiros-passos");
});

test("accepts only internal lesson routes as account return destinations", () => {
  assert.equal(safeLessonRoute("/aula/aula-primeiros-passos"), "/aula/aula-primeiros-passos");
  assert.equal(safeLessonRoute("https://example.com"), null);
  assert.equal(safeLessonRoute("/perfil"), null);
  assert.equal(safeLessonRoute("//example.com/aula/start"), null);
});

test("keeps email callbacks on the GitHub Pages repository path", () => {
  assert.equal(getAppBaseUrl("https://bigfatalbear.github.io/bearinforcurso/#/cadastro"), "https://bigfatalbear.github.io/bearinforcurso/");
  assert.equal(getAppBaseUrl("http://127.0.0.1:4173/#/cadastro"), "http://127.0.0.1:4173/");
});
