# Deploy no GitHub Pages

1. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
2. O workflow executa `npm ci`, testes, diagnóstico e build; pushes no branch padrão publicam `dist/`.
4. Para verificar localmente: `npm test; npm run check; npm run build`.
5. A URL do repositório é `https://bigfatalbear.github.io/bearinforcurso/`; os assets e o service worker usam caminhos relativos.

O workflow não injeta segredos nem dados de pagamento. O frontend usa apenas URL e chave Supabase publicável; RLS limita os dados acessíveis. Nunca use service-role key no Pages. Deploy em outro host/domínio requer atualizar canonical/sitemap e revisar CSP.
