# Deploy no GitHub Pages

1. Confirme que `bigfatalbear/bearinforcurso` tem Pages habilitado e que o branch padrão é `main`.
2. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
3. O workflow executa `npm ci`, testes, diagnóstico e build; somente pushes em `main` publicam `dist/`.
4. Para verificar localmente: `npm test; npm run check; npm run build`.
5. A URL do repositório é `https://bigfatalbear.github.io/bearinforcurso/`; os assets e o service worker usam caminhos relativos.

O workflow não injeta configuração Supabase, segredos ou dados de pagamento. Para usar Auth, preencha `js/public-config.js` apenas com URL/chave anon pública e configure a RLS correspondente. Não use service-role key no Pages. Deploy em outro host/domínio requer atualizar canonical/sitemap e revisar CSP.
