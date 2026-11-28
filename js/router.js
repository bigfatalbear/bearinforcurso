const KNOWN_STATIC_ROUTES = new Set([
  "/",
  "/inicio",
  "/curso",
  "/progresso",
  "/perfil",
  "/login",
  "/cadastro",
  "/recuperar-senha",
  "/redefinir-senha",
  "/pagamento-retorno",
  "/admin",
  "/sobre",
]);

export function parseRoute(hash = window.location.hash) {
  const raw = hash.replace(/^#/, "") || "/inicio";
  const [pathname, query = ""] = raw.split("?");
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (KNOWN_STATIC_ROUTES.has(path)) return { name: path.slice(1) || "inicio", path, params: {}, query: new URLSearchParams(query) };
  const moduleMatch = path.match(/^\/modulo\/([a-z0-9_-]+)$/i);
  if (moduleMatch) return { name: "modulo", path, params: { id: moduleMatch[1] }, query: new URLSearchParams(query) };
  const lessonMatch = path.match(/^\/aula\/([a-z0-9_-]+)$/i);
  if (lessonMatch) return { name: "aula", path, params: { id: lessonMatch[1] }, query: new URLSearchParams(query) };
  return { name: "not-found", path, params: {}, query: new URLSearchParams(query) };
}

export function navigate(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (`#${normalized}` === window.location.hash) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  window.location.hash = normalized;
}

export function routeHref(path) {
  return `#${path.startsWith("/") ? path : `/${path}`}`;
}

export function getAppBaseUrl(currentUrl) {
  return new URL("./", currentUrl).href;
}

export function safeLessonRoute(path) {
  return typeof path === "string" && /^\/aula\/[a-z0-9_-]+$/i.test(path) ? path : null;
}
