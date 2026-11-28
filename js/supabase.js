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
