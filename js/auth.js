import { APP_CONFIG } from "./config.js";
import { getLearnerProfile, saveLearnerProfile } from "./state.js";
import { parseAuthCallback } from "./auth-callback.js";
import { localizeAuthError } from "./auth-errors.js";
import { getAppBaseUrl } from "./router.js";

export function authStatus() {
  return {
    connected: Boolean(APP_CONFIG.features.supabase && APP_CONFIG.supabase.url && APP_CONFIG.supabase.anonKey),
    mode: "local",
  };
}

function readSession() {
  try {
    return JSON.parse(localStorage.getItem("bearinforcurso:auth-session") ?? "null");
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (session) {
    const stored = { ...session };
    if (!stored.expires_at && Number.isFinite(stored.expires_in)) {
      stored.expires_at = Math.floor(Date.now() / 1000) + stored.expires_in;
    }
    localStorage.setItem("bearinforcurso:auth-session", JSON.stringify(stored));
  }
  else localStorage.removeItem("bearinforcurso:auth-session");
}

function authRedirectQuery() {
  return new URLSearchParams({ redirect_to: getAppBaseUrl(window.location.href) }).toString();
}

async function refreshSession(session) {
  const { url, anonKey } = APP_CONFIG.supabase;
  const response = await fetch(`${url.replace(/\/$/, "")}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: { apikey: anonKey, "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: session.refresh_token }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.access_token) {
    saveSession(null);
    throw new Error("Sua sessão online expirou. Entre novamente para sincronizar.");
  }
  saveSession(result);
  return readSession();
}

export async function getValidAuthSession() {
  const session = readSession();
  if (!session?.access_token) return null;
  if (Number(session.expires_at) > Math.floor(Date.now() / 1000) + 60) return session;
  if (!session.refresh_token || !authStatus().connected) return null;
  return refreshSession(session);
}

async function authRequest(path, { method = "POST", body, authenticated = false } = {}) {
  const { url, anonKey } = APP_CONFIG.supabase;
  if (!authStatus().connected) throw new Error("A autenticação online ainda não está configurada.");
  const session = authenticated ? await getValidAuthSession() : readSession();
  const headers = { apikey: anonKey, "Content-Type": "application/json" };
  if (authenticated && !session?.access_token) throw new Error("Entre novamente para continuar com sua conta.");
  if (authenticated) headers.Authorization = `Bearer ${session.access_token}`;
  const response = await fetch(`${url.replace(/\/$/, "")}/auth/v1/${path}`, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = result.msg || result.message || result.error_description || "Não foi possível concluir a operação da conta.";
    throw new Error(localizeAuthError(message));
  }
  return result;
}

export async function signIn(email, password) {
  const result = await authRequest("token?grant_type=password", { body: { email, password } });
  if (!result.access_token || !result.refresh_token) throw new Error("O serviço não retornou uma sessão válida.");
  saveSession(result);
  return result.user;
}

export async function signUp(email, password, name = "") {
  const result = await authRequest(`signup?${authRedirectQuery()}`, { body: { email, password, data: { name } } });
  if (result.access_token) saveSession(result);
  return result;
}

export async function requestPasswordRecovery(email) {
  await authRequest(`recover?${authRedirectQuery()}`, { body: { email } });
}

export async function updatePassword(password) {
  return authRequest("user", { method: "PUT", authenticated: true, body: { password } });
}

export async function signOut() {
  if (readSession()?.access_token && authStatus().connected) {
    try {
      await authRequest("logout", { authenticated: true });
    } finally {
      saveSession(null);
    }
  } else {
    saveSession(null);
  }
  return true;
}

export function getAuthSession() {
  return readSession();
}

export async function completeAuthCallback() {
  const callback = parseAuthCallback(window.location.hash);
  if (!callback) return null;

  const hasError = Boolean(callback.error);
  const route = hasError ? "/login" : callback.type === "recovery" ? "/redefinir-senha" : "/perfil";
  const replaceRoute = (nextRoute) => window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${nextRoute}`);
  replaceRoute(route);
  if (hasError) return { route, error: callback.error };
  if (!authStatus().connected) {
    replaceRoute("/login");
    return { route: "/login", error: "A autenticação online não está configurada." };
  }

  const session = {
    access_token: callback.accessToken,
    refresh_token: callback.refreshToken,
    expires_in: callback.expiresIn,
    token_type: "bearer",
  };
  saveSession(session);
  try {
    const user = await authRequest("user", { method: "GET", authenticated: true });
    saveSession({ ...session, user });
    return { route, error: null };
  } catch {
    saveSession(null);
    replaceRoute("/login");
    return { route: "/login", error: "Não foi possível validar o link. Solicite uma nova confirmação e tente novamente." };
  }
}

export function getLocalProfile() {
  return getLearnerProfile();
}

export function updateLocalProfile(profile) {
  saveLearnerProfile(profile);
}

export function requireRemoteAuth() {
  const status = authStatus();
  if (!status.connected) {
    throw new Error("Este recurso requer a configuração do Supabase. Nenhuma senha foi armazenada.");
  }
}
