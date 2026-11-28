import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("database migration protects profile role, entitlements, prices and orders", async () => {
  const migration = await readFile(new URL("../../supabase/migrations/20261128000000_initial_schema.sql", import.meta.url), "utf8");
  assert.match(migration, /alter table public\.perfis_alunos enable row level security/i);
  assert.match(migration, /create or replace function public\.tem_acesso_modulo\(p_modulo_id text\)[\s\S]*?security definer/i);
  assert.match(migration, /public\.tem_acesso_modulo\(public\.modulos\.id\)/i);
  assert.match(migration, /grant update \(nome, avatar_url, progresso_aulas, preferencias, ultimo_acesso, atualizado_em\)/i);
  assert.doesNotMatch(migration, /grant update[^;]*(?:is_admin|plano_completo|modulos_liberados|preco_centavos|pedidos_infinitepay)/is);
  assert.match(migration, /create trigger criar_perfil_apos_cadastro/i);
});

test("InfinitePay checkout uses server prices and fails closed while disabled", async () => {
  const checkout = await readFile(new URL("../../supabase/functions/criar-checkout-infinitepay/index.ts", import.meta.url), "utf8");
  const config = await readFile(new URL("../../js/config.js", import.meta.url), "utf8");
  assert.match(checkout, /INFINITEPAY_ENABLED.*!== "true"/);
  assert.match(checkout, /INFINITEPAY_API_KEY/);
  assert.match(checkout, /select\("id, titulo, preco_centavos, gratuito, ativo"\)/);
  assert.match(checkout, /price: item\.preco_centavos/);
  assert.match(checkout, /single_payment: true/);
  assert.match(checkout, /valid_until:/);
  assert.doesNotMatch(checkout, /body\.price|body\.amount|price:\s*body\./);
  assert.match(checkout, /https:\/\/api\.checkout\.infinitepay\.io\/links/);
  assert.match(config, /payments: false/);
});

test("InfinitePay webhook verifies payment with provider and grants access atomically", async () => {
  const webhook = await readFile(new URL("../../supabase/functions/webhook-infinitepay/index.ts", import.meta.url), "utf8");
  const migration = await readFile(new URL("../../supabase/migrations/20261128120000_infinitepay_checkout.sql", import.meta.url), "utf8");
  assert.match(webhook, /https:\/\/api\.checkout\.infinitepay\.io\/payment_check/);
  assert.match(webhook, /verification\.success !== true \|\| verification\.paid !== true/);
  assert.match(webhook, /verification\.amount !== order\.valor_centavos/);
  assert.match(webhook, /rpc\("confirmar_pedido_infinitepay"/);
  assert.match(migration, /for update/i);
  assert.match(migration, /grant execute on function public\.confirmar_pedido_infinitepay[\s\S]*to service_role/i);
  assert.doesNotMatch(migration, /grant execute on function public\.confirmar_pedido_infinitepay[^;]*to anon/i);
});
