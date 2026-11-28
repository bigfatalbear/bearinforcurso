import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://bigfatalbear.github.io",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://bigfatalbear.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
});

function jsonResponse(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (request.method !== "POST") return jsonResponse(405, { code: "method_not_allowed" }, origin);
  if (Deno.env.get("INFINITEPAY_ENABLED") !== "true") {
    return jsonResponse(503, { code: "payments_disabled", message: "O checkout ainda não foi habilitado pelo administrador." }, origin);
  }

  const authorization = request.headers.get("Authorization");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const handle = Deno.env.get("INFINITEPAY_HANDLE");
  const apiKey = Deno.env.get("INFINITEPAY_API_KEY");
  const siteUrl = Deno.env.get("PUBLIC_SITE_URL") || "https://bigfatalbear.github.io/bearinforcurso/";
  if (!authorization?.startsWith("Bearer ") || !supabaseUrl || !anonKey || !serviceRoleKey || !handle || !apiKey) {
    return jsonResponse(503, { code: "checkout_configuration_incomplete", message: "A configuração server-side do checkout não está completa." }, origin);
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return jsonResponse(400, { code: "invalid_request" }, origin);
  const itemId = typeof body.item_id === "string" ? body.item_id : "";
  if (!/^[a-z0-9_-]+$/i.test(itemId)) return jsonResponse(400, { code: "invalid_item" }, origin);
  if (!/^[a-z0-9._-]+$/i.test(handle)) return jsonResponse(503, { code: "invalid_checkout_configuration" }, origin);

  const token = authorization.slice("Bearer ".length);
  const authClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });
  const { data: { user }, error: authError } = await authClient.auth.getUser(token);
  if (authError || !user) return jsonResponse(401, { code: "unauthorized" }, origin);

  const adminClient = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  const { data: item, error: itemError } = await adminClient
    .from("modulos")
    .select("id, titulo, preco_centavos, gratuito, ativo")
    .eq("id", itemId)
    .eq("ativo", true)
    .maybeSingle();
  if (itemError) return jsonResponse(503, { code: "catalog_unavailable" }, origin);
  if (!item || item.gratuito || item.preco_centavos < 100) return jsonResponse(400, { code: "item_not_sellable" }, origin);

  const { data: profile, error: profileError } = await adminClient
    .from("perfis_alunos")
    .select("plano_completo, modulos_liberados")
    .eq("id", user.id)
    .maybeSingle();
  if (profileError || !profile) return jsonResponse(503, { code: "profile_unavailable" }, origin);
  if (profile.plano_completo || profile.modulos_liberados?.includes(item.id)) {
    return jsonResponse(409, { code: "already_has_access" }, origin);
  }

  const orderNsu = crypto.randomUUID();
  const webhookUrl = `${supabaseUrl.replace(/\/$/, "")}/functions/v1/webhook-infinitepay`;
  const redirectUrl = `${siteUrl.replace(/\/?$/, "/")}#/pagamento-retorno`;
  const { error: orderError } = await adminClient.from("pedidos_infinitepay").insert({
    aluno_id: user.id,
    item_comprado: item.id,
    valor_centavos: item.preco_centavos,
    order_nsu: orderNsu,
  });
  if (orderError) return jsonResponse(503, { code: "order_creation_failed" }, origin);

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.checkout.infinitepay.io/links", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Api-Key": apiKey },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        handle,
        items: [{ quantity: 1, price: item.preco_centavos, description: item.titulo }],
        order_nsu: orderNsu,
        redirect_url: redirectUrl,
        webhook_url: webhookUrl,
        options: {
          single_payment: true,
          valid_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          require_delivery_address: false,
          payment_methods_enabled: ["credit_card", "pix"],
        },
      }),
    });
  } catch {
    const { error: failureUpdateError } = await adminClient.from("pedidos_infinitepay").update({ status: "falhou" }).eq("order_nsu", orderNsu);
    if (failureUpdateError) console.error("Could not mark failed InfinitePay order.", failureUpdateError.code);
    return jsonResponse(502, { code: "provider_unavailable", message: "A InfinitePay não respondeu. Tente novamente." }, origin);
  }

  const providerBody = await providerResponse.json().catch(() => ({}));
  const checkoutUrlValue = providerBody.url ?? providerBody.checkout_url ?? providerBody.link;
  let checkoutUrl: URL | null = null;
  if (typeof checkoutUrlValue === "string") {
    try {
      checkoutUrl = new URL(checkoutUrlValue);
    } catch {
      checkoutUrl = null;
    }
  }
  if (!providerResponse.ok || !checkoutUrl || checkoutUrl.protocol !== "https:") {
    const { error: failureUpdateError } = await adminClient.from("pedidos_infinitepay").update({ status: "falhou" }).eq("order_nsu", orderNsu);
    if (failureUpdateError) console.error("Could not mark failed InfinitePay order.", failureUpdateError.code);
    console.error("InfinitePay link creation failed.", providerResponse.status);
    return jsonResponse(502, { code: "provider_checkout_failed", message: "Não foi possível gerar o link de pagamento." }, origin);
  }

  const { error: updateError } = await adminClient
    .from("pedidos_infinitepay")
    .update({ checkout_url: checkoutUrl.href })
    .eq("order_nsu", orderNsu);
  if (updateError) {
    console.error("Could not save InfinitePay checkout URL.", updateError.code);
    return jsonResponse(503, { code: "checkout_persistence_failed" }, origin);
  }
  return jsonResponse(200, { checkout_url: checkoutUrl.href }, origin);
});
