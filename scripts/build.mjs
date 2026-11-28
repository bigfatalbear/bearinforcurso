import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "dist");
const files = [
  "index.html",
  "offline.html",
  "manifest.json",
  "robots.txt",
  "sitemap.xml",
  "sw.js",
  "css",
  "js",
  "assets",
];
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const path of files) {
  await cp(resolve(root, path), resolve(output, path), { recursive: true });
}
console.log(`GitHub Pages build ready: ${output}`);
