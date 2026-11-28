import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(process.cwd());
const PORT = Number(process.env.PORT ?? 4173);
const PUBLIC_ROOTS = ["index.html", "offline.html", "manifest.json", "robots.txt", "sitemap.xml", "sw.js", "css", "js", "assets"];
const MIME_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".xml", "application/xml; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".png", "image/png"],
  [".webp", "image/webp"],
]);

function isPublicPath(relativePath) {
  const first = relativePath.split(/[\\/]/)[0];
  return PUBLIC_ROOTS.includes(relativePath) || PUBLIC_ROOTS.includes(first);
}

const server = createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method ?? "")) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  try {
    const url = new URL(request.url ?? "/", `http://localhost:${PORT}`);
    const decoded = decodeURIComponent(url.pathname).replace(/^\/+/, "") || "index.html";
    if (decoded.includes("\\") || decoded.split("/").some((part) => !part || part === "." || part === ".." || part.startsWith(".")) || !isPublicPath(decoded)) {
      response.writeHead(404).end("Not found");
      return;
    }
    const filePath = resolve(ROOT, decoded);
    if (!filePath.startsWith(`${ROOT}${sep}`) && filePath !== ROOT) {
      response.writeHead(404).end("Not found");
      return;
    }
    const info = await stat(filePath);
    if (!info.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    const content = request.method === "HEAD" ? null : await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": MIME_TYPES.get(extname(filePath)) ?? "application/octet-stream",
      "Content-Length": info.size,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": "no-cache",
    });
    response.end(content);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`BearInforCurso em http://127.0.0.1:${PORT}`);
});

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.on("SIGINT", () => server.close(() => process.exit(0)));
}
