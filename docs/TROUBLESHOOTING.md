# Solução de problemas

### A página abre sem estilos ou fica em branco

Use `npm start` e abra `http://127.0.0.1:4173`; executar ES modules diretamente em `file://` pode ser bloqueado pelo navegador. Confira o console e tente recarregar.

### Não consigo entrar ou criar conta

Auth remoto fica desativado enquanto `js/public-config.js` não tiver a URL e a chave anon de um projeto configurado. O perfil local é apenas preferencial, não autentica.

### O progresso não sincroniza

O MVP guarda dados no IndexedDB do navegador atual. Limpar os dados do site remove o progresso local. Exportações de conteúdo não incluem progresso pessoal.

### Checkout não abre ou o módulo continua bloqueado após pagar

Confirme que a pessoa está autenticada, que a Edge Function `criar-checkout-infinitepay` responde e que os secrets `INFINITEPAY_HANDLE`, `INFINITEPAY_API_KEY` e `INFINITEPAY_ENABLED=true` estão configurados no Supabase. Para pagamento confirmado sem acesso, confira os logs da Edge Function `webhook-infinitepay`; a liberação depende da verificação oficial `/payment_check`. Não conceda acesso manual pelo cliente.

### O modo offline não aparece

O service worker exige HTTPS ou localhost. No desenvolvimento, abra pelo servidor `npm start`, não por `file://`. Depois da primeira carga, verifique se o navegador permitiu armazenar recursos.

### O diagnóstico mostra WARNING

Warnings identificam integrações externas ausentes ou desativadas. Revise cada item antes de produção; não habilite flags sem credentials, RLS e fluxo de confirmação verificados.
