# Solução de problemas

### A página abre sem estilos ou fica em branco

Use `npm start` e abra `http://127.0.0.1:4173`; executar ES modules diretamente em `file://` pode ser bloqueado pelo navegador. Confira o console e tente recarregar.

### Não consigo entrar ou criar conta

Auth remoto fica desativado enquanto `js/public-config.js` não tiver a URL e a chave anon de um projeto configurado. O perfil local é apenas preferencial, não autentica.

### O progresso não sincroniza

O MVP guarda dados no IndexedDB do navegador atual. Limpar os dados do site remove o progresso local. Exportações de conteúdo não incluem progresso pessoal.

### Módulos pagos aparecem bloqueados

Isso é intencional: os preços são exemplos e o checkout não foi habilitado. O módulo 1 é gratuito; não é possível liberar módulos pagos no cliente.

### O modo offline não aparece

O service worker exige HTTPS ou localhost. No desenvolvimento, abra pelo servidor `npm start`, não por `file://`. Depois da primeira carga, verifique se o navegador permitiu armazenar recursos.

### O diagnóstico mostra WARNING

Warnings identificam integrações externas ausentes ou desativadas. Revise cada item antes de produção; não habilite flags sem credentials, RLS e fluxo de confirmação verificados.
