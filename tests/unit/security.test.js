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

test("InfinitePay checkout and webhook fail closed while disabled or unverified", async () => {
  const checkout = await readFile(new URL("../../supabase/functions/criar-checkout-infinitepay/index.ts", import.meta.url), "utf8");
  const webhook = await readFile(new URL("../../supabase/functions/webhook-infinitepay/index.ts", import.meta.url), "utf8");
  assert.match(checkout, /INFINITEPAY_ENABLED.*!== "true"/);
  assert.match(checkout, /select\("id, preco_centavos, gratuito, ativo"\)/);
  assert.match(webhook, /INFINITEPAY_WEBHOOK_VERIFIED.*!== "true"/);
  assert.doesNotMatch(webhook, /update\("perfis_alunos"\)|plano_completo\s*=/);
});
