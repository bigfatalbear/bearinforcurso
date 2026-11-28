import { APP_CONFIG } from "./config.js";
import { getValidAuthSession } from "./auth.js";

async function requestTable(table, { method = "GET", query = "", body } = {}) {
  const session = await getValidAuthSession();
  if (!session?.access_token || !APP_CONFIG.features.supabase) {
    throw new Error("Entre com uma conta do Supabase configurado para sincronizar o progresso.");
  }
  const url = `${APP_CONFIG.supabase.url.replace(/\/$/, "")}/rest/v1/${table}${query ? `?${query}` : ""}`;
  const response = await fetch(url, {
    method,
    headers: {
      apikey: APP_CONFIG.supabase.anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw new Error(detail.message || "Não foi possível sincronizar agora.");
  }
  return response.status === 204 ? null : response.json().catch(() => null);
}

export async function loadPublicCatalogPrices() {
  if (!APP_CONFIG.features.supabase) return {};
  const query = new URLSearchParams({
    select: "id,preco_centavos,gratuito",
    ativo: "eq.true",
  });
  const response = await fetch(`${APP_CONFIG.supabase.url.replace(/\/$/, "")}/rest/v1/modulos?${query}`, {
    headers: { apikey: APP_CONFIG.supabase.anonKey },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Não foi possível carregar os preços atuais.");
  const rows = await response.json();
  return Object.fromEntries(rows.map((row) => [row.id, {
    priceCents: Number(row.preco_centavos),
    free: Boolean(row.gratuito),
  }]));
}

export async function loadRemoteEntitlements() {
  const session = await getValidAuthSession();
  if (!session?.user?.id) return { fullCourse: false, modules: [] };
  const query = new URLSearchParams({
    select: "plano_completo,modulos_liberados",
    id: `eq.${session.user.id}`,
    limit: "1",
  });
  const rows = await requestTable("perfis_alunos", { query: query.toString() });
  const profile = rows?.[0];
  return {
    fullCourse: Boolean(profile?.plano_completo),
    modules: Array.isArray(profile?.modulos_liberados) ? profile.modulos_liberados : [],
  };
}

export async function createCheckoutLink(itemId) {
  if (!APP_CONFIG.features.payments) throw new Error("O checkout ainda não foi habilitado.");
  const session = await getValidAuthSession();
  if (!session?.access_token) throw new Error("Entre na sua conta antes de comprar.");
  const response = await fetch(`${APP_CONFIG.supabase.url.replace(/\/$/, "")}/functions/v1/criar-checkout-infinitepay`, {
    method: "POST",
    headers: {
      apikey: APP_CONFIG.supabase.anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ item_id: itemId }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Não foi possível iniciar o checkout.");
  const checkoutUrl = new URL(String(result.checkout_url || ""));
  const host = checkoutUrl.hostname.toLowerCase();
  if (checkoutUrl.protocol !== "https:" || !(host.endsWith(".infinitepay.io") || host === "infinitepay.io" || host === "jim.com" || host.endsWith(".jim.com"))) {
    throw new Error("O provedor retornou um endereço de checkout inesperado.");
  }
  return checkoutUrl.href;
}

export async function loadRemoteProgress() {
  const session = await getValidAuthSession();
  if (!session?.user?.id) return null;
  const query = new URLSearchParams({
    select: "progresso_aulas,atualizado_em",
    id: `eq.${session.user.id}`,
    limit: "1",
  });
  const rows = await requestTable("perfis_alunos", { query: query.toString() });
  return rows?.[0]?.progresso_aulas && typeof rows[0].progresso_aulas === "object"
    ? rows[0].progresso_aulas
    : null;
}

export async function saveRemoteProgress(progress) {
  const session = await getValidAuthSession();
  if (!session?.user?.id) throw new Error("Entre novamente para sincronizar seu progresso.");
  const query = new URLSearchParams({ id: `eq.${session.user.id}` });
  return requestTable("perfis_alunos", {
    method: "PATCH",
    query: query.toString(),
    body: {
      progresso_aulas: progress.lessons,
      ultimo_acesso: new Date().toISOString(),
    },
  });
}
