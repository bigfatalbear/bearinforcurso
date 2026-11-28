import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse(405, { code: "method_not_allowed" });
  if (Deno.env.get("INFINITEPAY_ENABLED") !== "true") {
    return jsonResponse(503, { code: "payments_disabled", message: "O checkout está desativado até a configuração segura do provedor." });
  }

  const authorization = request.headers.get("Authorization");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const handle = Deno.env.get("INFINITEPAY_HANDLE");
  if (!authorization?.startsWith("Bearer ") || !supabaseUrl || !anonKey || !serviceRoleKey || !handle) {
    return jsonResponse(503, { code: "checkout_configuration_incomplete", message: "A configuração server-side do checkout não está completa." });
  }

  try {
    const token = authorization.slice("Bearer ".length);
    const authClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });
    const { data: { user }, error: authError } = await authClient.auth.getUser(token);
    if (authError || !user) return jsonResponse(401, { code: "unauthorized" });

    const body = await request.json();
    const itemId = typeof body?.item_id === "string" ? body.item_id : "";
    if (!/^[a-z0-9_-]+$/i.test(itemId)) return jsonResponse(400, { code: "invalid_item" });

    const adminClient = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
    const { data: item, error: itemError } = await adminClient
      .from("modulos")
      .select("id, preco_centavos, gratuito, ativo")
      .eq("id", itemId)
      .eq("ativo", true)
      .maybeSingle();
    if (itemError) return jsonResponse(503, { code: "catalog_unavailable" });
    if (!item || item.gratuito || item.preco_centavos <= 0) return jsonResponse(400, { code: "item_not_sellable" });

    // The provider checkout adapter remains intentionally disabled until the
    // current InfinitePay API contract and owner credentials are provisioned.
    // No pending order is inserted and no client-supplied price is used here.
    return jsonResponse(503, {
      code: "provider_adapter_disabled",
      message: "O item e o preço foram validados no servidor, mas a integração de pagamento ainda não está habilitada.",
    });
  } catch {
    return jsonResponse(400, { code: "invalid_request" });
  }
});
