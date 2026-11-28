# Segurança e limites do MVP

## O que está implementado

- A aplicação não contém senhas, service-role key, webhook secret ou token administrativo.
- O frontend contém somente a URL e a chave Supabase publishable; acesso a dados é delimitado por RLS.
- Migrations habilitam RLS e limitam atualizações de perfil a colunas permitidas. Cliente não pode alterar `is_admin`, plano, módulos liberados, preços ou pedidos.
- Pedidos e logs não têm grants de escrita para `anon`/`authenticated`; alterações sensíveis são server-only.
- Conteúdo local/importado é validado e escapado. A importação limita o JSON a 2 MB.
- O servidor local expõe apenas os caminhos de assets e bloqueia diretórios ocultos, `.git` e arquivos de configuração.
- O service worker armazena somente recursos estáticos same-origin; não intercepta chamadas a outros domínios.
- CSP meta, `nosniff` e `Referrer-Policy` são aplicados onde o hosting permite.

## Antes de produção

- Provisionar admin por canal confiável e revisão humana. Nunca adicionar credencial de admin ao frontend.
- Aplicar/testar migrations e policies com contas anon, aluno, aluno pago e admin.
- Confirmar domínio Supabase e ajustar `connect-src` da CSP se necessário.
- Completar integração InfinitePay somente após confirmar documentação/contrato oficial vigente; habilitar assinatura/autenticidade do webhook, idempotência e comparação de valor/item no servidor.
- Configurar secrets exclusivamente nas Edge Functions/secret manager.
- Revisar headers do hosting. GitHub Pages não permite configurar todos os headers HTTP, então CSP via meta é defesa parcial.
- Definir política comercial e substituir preços demonstrativos.
- Testar política de upload antes de habilitar buckets. Uploads não estão disponíveis no MVP.

## Funcionalidades deliberadamente desativadas

Supabase Auth e sincronização remota estão configurados; e-mail exige confirmação pela configuração padrão do projeto. InfinitePay, checkout, confirmação de webhook, upload e IA estão desativados. A rota `#/admin` é um editor local de rascunho, não um painel administrativo seguro para publicar em produção.

## Reporte de incidentes

Não publique dados de aluno, tokens ou screenshots contendo informações privadas em issues públicas. Revogue credenciais expostas no provedor e substitua-as pelo canal seguro antes de retomar a integração.
