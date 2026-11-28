function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request) => {
  if (request.method !== "POST") return jsonResponse(405, { code: "method_not_allowed" });
  if (Deno.env.get("INFINITEPAY_ENABLED") !== "true" || Deno.env.get("INFINITEPAY_WEBHOOK_VERIFIED") !== "true") {
    return jsonResponse(503, { code: "webhook_disabled", message: "O webhook está desativado até a validação do contrato e da autenticidade do provedor." });
  }
  // Fail closed until provider authenticity/signature verification and the
  // exact webhook schema have been confirmed against official documentation.
  return jsonResponse(503, { code: "webhook_verification_unavailable" });
});
