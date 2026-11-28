import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("public application assets use relative paths for Pages subdirectories", async () => {
  const html = await readFile(new URL("../../index.html", import.meta.url), "utf8");
  const manifest = JSON.parse(await readFile(new URL("../../manifest.json", import.meta.url), "utf8"));
  assert.match(html, /href="\.\/css\/tokens\.css"/);
  assert.match(html, /src="\.\/js\/app\.js"/);
  assert.equal(manifest.scope, "./");
  assert.match(manifest.start_url, /^\.\//);
  const config = await readFile(new URL("../../js/public-config.js", import.meta.url), "utf8");
  assert.match(config, /supabaseUrl: "https:\/\/[a-z0-9]+\.supabase\.co"/);
  assert.match(config, /supabaseAnonKey: "sb_publishable_/);
  assert.doesNotMatch(config, /service_role|secret[_-]?key/i);
});
