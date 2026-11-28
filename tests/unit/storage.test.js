import test from "node:test";
import assert from "node:assert/strict";
import { storage, preferences } from "../../js/storage.js";

test("storage API persists records and removes them", async () => {
  const key = `test-${Date.now()}`;
  await storage.set(key, { value: 42 });
  assert.deepEqual(await storage.get(key), { value: 42 });
  assert.equal(await storage.has(key), true);
  await storage.remove(key);
  assert.equal(await storage.has(key), false);
});

test("preference API safely falls back when localStorage is unavailable", () => {
  assert.equal(preferences.set("theme", "dark"), false);
  assert.equal(preferences.get("theme", "system"), "system");
});
