import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request) => {
  if (request.method !== "POST") return jsonResponse(405, { code: "method_not_allowed" });
  if (Deno.env.get("INFINITEPAY_ENABLED") !== "true") {
    return jsonResponse(503, { code: "webhook_disabled" });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const handle = Deno.env.get("INFINITEPAY_HANDLE");
  if (!supabaseUrl || !serviceRoleKey || !handle) {
    return jsonResponse(503, { code: "webhook_configuration_incomplete" });
  }

  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object") return jsonResponse(400, { code: "invalid_payload" });

  const orderNsu = typeof payload.order_nsu === "string" ? payload.order_nsu : "";
  const transactionNsu = typeof payload.transaction_nsu === "string" ? payload.transaction_nsu : "";
  const invoiceSlug = typeof payload.invoice_slug === "string" ? payload.invoice_slug : "";
  if (!orderNsu || !transactionNsu || !invoiceSlug) return jsonResponse(400, { code: "missing_payment_reference" });

  const adminClient = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  const { data: order, error: orderError } = await adminClient
    .from("pedidos_infinitepay")
    .select("order_nsu, valor_centavos, status")
    .eq("order_nsu", orderNsu)
    .maybeSingle();
  if (orderError) return jsonResponse(503, { code: "order_lookup_failed" });
  if (!order) return jsonResponse(400, { code: "unknown_order" });

  let verificationResponse: Response;
  try {
    verificationResponse = await fetch("https://api.checkout.infinitepay.io/payment_check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        handle,
        order_nsu: orderNsu,
        transaction_nsu: transactionNsu,
        slug: invoiceSlug,
      }),
    });
  } catch {
    return jsonResponse(503, { code: "provider_verification_unavailable" });
  }

  const verification = await verificationResponse.json().catch(() => ({}));
  if (!verificationResponse.ok) return jsonResponse(503, { code: "provider_verification_failed" });
  if (verification.success !== true || verification.paid !== true) {
    return jsonResponse(400, { code: "payment_not_verified" });
  }
  if (!Number.isInteger(verification.amount) || verification.amount !== order.valor_centavos) {
    return jsonResponse(400, { code: "payment_amount_mismatch" });
  }

  const safePayload = {
    order_nsu: orderNsu,
    transaction_nsu: transactionNsu,
    amount: verification.amount,
    paid_amount: Number.isInteger(verification.paid_amount) ? verification.paid_amount : null,
    installments: Number.isInteger(verification.installments) ? verification.installments : null,
  };
  const { data: confirmed, error: confirmError } = await adminClient.rpc("confirmar_pedido_infinitepay", {
    p_order_nsu: orderNsu,
    p_transaction_nsu: transactionNsu,
    p_amount: verification.amount,
    p_capture_method: typeof verification.capture_method === "string" ? verification.capture_method : "",
    p_invoice_slug: invoiceSlug,
    p_webhook_payload: safePayload,
  });
  if (confirmError) {
    console.error("InfinitePay payment confirmation failed.", confirmError.code);
    return jsonResponse(503, { code: "order_confirmation_failed" });
  }
  if (confirmed !== true) return jsonResponse(400, { code: "order_not_confirmable" });
  return jsonResponse(200, { received: true });
});
