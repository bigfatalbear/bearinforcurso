export function parseAuthCallback(hash) {
  if (typeof hash !== "string" || (!hash.startsWith("#access_token=") && !hash.startsWith("#error="))) return null;
  const params = new URLSearchParams(hash.slice(1));
  const error = params.get("error");
  if (error) return { error: "O link de confirmação expirou ou já foi usado. Solicite outro." };

  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  const expiresIn = Number(params.get("expires_in"));
  if (!accessToken || !refreshToken || !Number.isFinite(expiresIn) || expiresIn <= 0) {
    return { error: "O link de confirmação está incompleto ou expirou. Solicite outro." };
  }
  return {
    accessToken,
    refreshToken,
    expiresIn,
    type: params.get("type") ?? "",
  };
}
