# Deploy no GitHub Pages

1. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
2. O workflow executa `npm ci`, testes, diagnóstico e build; pushes no branch padrão publicam `dist/`.
4. Para verificar localmente: `npm test; npm run check; npm run build`.
5. A URL do repositório é `https://bigfatalbear.github.io/bearinforcurso/`; os assets e o service worker usam caminhos relativos.

O workflow não injeta segredos nem dados de pagamento. O frontend usa apenas URL e chave Supabase publicável; RLS limita os dados acessíveis. Nunca use service-role key no Pages. Deploy em outro host/domínio requer atualizar canonical/sitemap e revisar CSP.

## Checkout InfinitePay

1. Na conta comercial InfinitePay, confirme a InfiniteTag `fabiosilvaanjos` e ative **Checkout Integrado** nas configurações de checkout.
2. Crie uma API Key `inchk_...` nessa mesma conta. Ela é exigida para que cada link seja de uso único e expire em 24 horas. Não a envie por chat nem a coloque no repositório.
3. No Supabase Dashboard do projeto `hvpmyxpwfxseuyluqkss`, abra **Edge Functions → Secrets** e cadastre `INFINITEPAY_HANDLE=fabiosilvaanjos` e `INFINITEPAY_API_KEY` com a chave criada. `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY` são variáveis padrão das Edge Functions; nunca as copie para o frontend.
4. Aplique a migration `20261128120000_infinitepay_checkout.sql` e faça deploy das funções `criar-checkout-infinitepay` e `webhook-infinitepay`. O webhook precisa de `verify_jwt=false`; a função valida o pagamento chamando `/payment_check`.
5. Só depois de conferir os preços e os termos comerciais, habilite `INFINITEPAY_ENABLED=true` nos secrets e `payments: true` em `js/config.js`, publique o Pages e faça um teste controlado.

A InfinitePay informa que não há sandbox: criar um link não debita, mas concluir o teste exige uma compra real (mínimo R$ 1,00). Estorno é manual pelo app/conta web InfinitePay. Não execute compra de teste sem autorização do titular do cartão/conta.
