import { access, readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const failures = [];
const warnings = [];
const requiredFiles = [
  "index.html",
  "manifest.json",
  "sw.js",
  "offline.html",
  "js/app.js",
  "js/auth-callback.js",
  "js/config.js",
  "js/public-config.js",
  "js/storage.js",
  "js/supabase.js",
  "assets/icons/bearinforcurso-mark.png",
  "assets/images/bearinforcurso-brand.jpg",
  "assets/images/keyboard-demo.svg",
  "assets/images/pix-qr.svg",
  ".env.example",
  ".gitignore",
  "package.json",
  "package-lock.json",
  "README.md",
  "supabase/config.toml",
  "supabase/seed.sql",
  "supabase/migrations/20261128000000_initial_schema.sql",
  "supabase/functions/criar-checkout-infinitepay/index.ts",
  "supabase/functions/webhook-infinitepay/index.ts",
  ".github/workflows/deploy.yml",
  ".github/copilot-instructions.md",
  "docs/README.md",
  "docs/ARCHITECTURE.md",
  "docs/SECURITY.md",
  "docs/DEPLOY.md",
  "docs/CONTENT.md",
  "docs/TROUBLESHOOTING.md",
  "tests/unit/course-data.test.js",
  "tests/unit/state.test.js",
  "tests/unit/security.test.js",
  "tests/unit/auth-callback.test.js",
];

for (const file of requiredFiles) {
  try {
    await access(resolve(root, file));
  } catch {
    failures.push({ file, reason: "Arquivo obrigatório ausente." });
  }
}

for (const file of ["manifest.json", "package.json"]) {
  try {
    JSON.parse(await readFile(resolve(root, file), "utf8"));
  } catch {
    failures.push({ file, reason: "JSON inválido." });
  }
}

const expectedPaths = ["css", "js", "assets", "supabase/migrations", "supabase/functions", "tests", "docs", ".github/workflows"];
for (const directory of expectedPaths) {
  try {
    const entries = await readdir(resolve(root, directory));
    if (!entries.length) failures.push({ file: directory, reason: "Diretório obrigatório vazio." });
  } catch {
    failures.push({ file: directory, reason: "Diretório obrigatório ausente." });
  }
}

const config = await readFile(resolve(root, "js/public-config.js"), "utf8").catch(() => "");
if (/supabaseUrl:\s*["'][^"']+["']|supabaseAnonKey:\s*["'][^"']+["']/.test(config)) warnings.push({ file: "js/public-config.js", reason: "Configuração pública Supabase preenchida; confirme que não contém credenciais privadas." });
else warnings.push({ file: "js/public-config.js", reason: "Supabase não configurado; autenticação remota e sincronização não ficam disponíveis." });
const runtimeConfig = await readFile(resolve(root, "js/config.js"), "utf8").catch(() => "");
if (/payments:\s*false/.test(runtimeConfig)) warnings.push({ file: "js/config.js", reason: "InfinitePay permanece desativada até habilitar Checkout Integrado, configurar a API Key server-side e ativar a flag de pagamento." });
warnings.push({ file: ".env.example", reason: "Configure os serviços externos e provisionamento admin antes de produção." });

const sw = await readFile(resolve(root, "sw.js"), "utf8").catch(() => "");
for (const [, asset] of sw.matchAll(/^\s*"(\.\/[^"]+)",?$/gm)) {
  try {
    await access(resolve(root, asset.slice(2)));
  } catch {
    failures.push({ file: "sw.js", reason: `Asset de precache ausente: ${asset}` });
  }
}

for (const directory of ["js", "scripts", "tests"]) {
  try {
    const files = await readdir(resolve(root, directory), { recursive: true });
    for (const file of files.filter((entry) => /\.(?:js|mjs)$/.test(entry))) {
      const path = resolve(root, directory, file);
      const parsed = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
      if (parsed.status !== 0) failures.push({ file: path.slice(root.length + 1), reason: (parsed.stderr || parsed.stdout).trim() || "Erro de sintaxe JavaScript." });
    }
  } catch {
    failures.push({ file: directory, reason: "Não foi possível validar a sintaxe JavaScript." });
  }
}

const secretPatterns = [
  /SUPABASE_SERVICE_ROLE_KEY\s*=\s*['"]?[^#\r\n\s'"]+/i,
  /INFINITEPAY_SECRET\s*=\s*['"]?[^#\r\n\s'"]+/i,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];
for (const candidate of ["js", "css", "scripts", "supabase/functions", "index.html", "manifest.json", "sw.js", ".env.example"]) {
  const paths = ["js", "css", "scripts", "supabase/functions"].includes(candidate)
    ? (await readdir(resolve(root, candidate), { recursive: true })).map((entry) => `${candidate}/${entry}`).filter((entry) => /\.(js|mjs|ts|css)$/.test(entry))
    : [candidate];
  for (const file of paths) {
    const content = await readFile(resolve(root, file), "utf8").catch(() => "");
    if (secretPatterns.some((pattern) => pattern.test(content))) failures.push({ file, reason: "Possível valor secreto encontrado em arquivo público." });
  }
}

console.log("BearInforCurso diagnóstico");
console.log(`STATUS: ${failures.length ? "FAIL" : warnings.length ? "WARNING" : "PASS"}`);
for (const item of failures) console.error(`FAIL ${item.file}: ${item.reason}`);
for (const item of warnings) console.warn(`WARNING ${item.file}: ${item.reason}`);
if (failures.length) process.exitCode = 1;

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  // The direct invocation is the supported diagnostic entry point.
}
