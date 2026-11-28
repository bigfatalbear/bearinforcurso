# Guia de execução

## Requisitos

- Node.js 20+ e npm.
- Não é necessário framework, build, serviço remoto ou credencial para abrir o MVP local.

## Desenvolvimento local

```powershell
npm install
npm start
```

O servidor local escuta `127.0.0.1:4173` e serve apenas os assets públicos da aplicação. Para outra porta, use `$env:PORT=4174; npm start`.

## Identidade visual

O logo oficial fornecido para o curso está em `assets/images/bearinforcurso-brand.jpg`. O recorte do urso usado no cabeçalho, favicon e ícone PWA está em `assets/icons/bearinforcurso-mark.png`.

Comandos:

| Comando | Finalidade |
| --- | --- |
| `npm test` | testes unitários de conteúdo, rota, progresso e estrutura |
| `npm run check` | diagnóstico de arquivos, configuração e segredos |
| `npm run build` | cópia estática segura para `dist/` |
| `npm run generate:pix-qr` | gera localmente o SVG QR correspondente ao PIX constante |
| `npm run generate:seed` | sincroniza seed SQL a partir do conteúdo em JavaScript |

O perfil de estudante e o progresso são locais. Não são uma conta autenticada nem sincronizam entre dispositivos.

## Configuração pública do Supabase

Projeto Supabase vinculado: `hvpmyxpwfxseuyluqkss` (BearInforCurso).

1. `js/public-config.js` contém somente a URL e a chave **publishable** (pública).
2. A migration e o seed local definem o schema e as trilhas publicadas.
3. Auth usa GitHub Pages como URL principal e localhost como URL de desenvolvimento.

Chaves públicas não substituem RLS. Não coloque `service_role`, tokens administrativos ou chaves privadas no JavaScript. O exemplo de ambiente deixa variáveis sem valor; segredos server-side devem ser definidos como secrets da Edge Function, nunca em `.env` com commit.

## Seed de conteúdo

`js/course-data.js` é a fonte de verdade do curso incorporado. Depois de alterar o conteúdo, execute `npm run generate:seed` para validar as aulas com `validateCourse` e atualizar as linhas SQL. A primeira trilha é gratuita; os preços dos módulos pagos aprovados são R$ 19,90, R$ 24,90 e R$ 29,90.

## Administração local

`#/admin` contém ferramentas de rascunho local para criar módulos/aulas, validar JSON, pré-visualizar e importar/exportar conteúdo. As alterações ficam no IndexedDB deste navegador, não são publicadas, não concedem papel administrativo e não devem ser usadas como painel de produção. Para publicar conteúdo remoto, configure um fluxo administrativo autenticado com políticas RLS.

## PWA e instalação

Use um servidor HTTP local (`npm start`) ou GitHub Pages; o service worker não é registrado em `file://`. O manifesto e o service worker usam caminhos relativos para suportar o endereço `https://bigfatalbear.github.io/bearinforcurso/`. O cache contém apenas recursos estáticos públicos. O conteúdo e o progresso local permanecem no IndexedDB.

## Pagamentos

O modal de apoio exibe um QR local gerado do payload PIX fornecido, sem API externa. O checkout InfinitePay cria pedidos com preço lido no servidor e só libera acesso após confirmar cada notificação no endpoint oficial `/payment_check`; os parâmetros de retorno do navegador não são prova de pagamento. A integração permanece desativada até ativar o Checkout Integrado e cadastrar `INFINITEPAY_HANDLE` e `INFINITEPAY_API_KEY` como secrets das Edge Functions. A API key é necessária aqui para links de uso único e expiração. O webhook InfinitePay não tem assinatura, portanto a verificação remota e a atualização idempotente são obrigatórias.

Preços atuais: R$ 19,90 no módulo 2, R$ 24,90 no módulo 3 e R$ 29,90 no módulo 4, em pagamento único com acesso permanente. O preço definitivo sempre vem de `public.modulos.preco_centavos` e pode ser alterado no SQL Editor do Supabase. A migration `20261128130000_suggested_course_prices.sql` aplica estes valores ao catálogo conectado. O checkout InfinitePay confirma pagamentos no servidor antes de liberar o acesso. O conteúdo atual também está no repositório público; o bloqueio da interface não impede que alguém leia os arquivos-fonte.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` testa e constrói `dist/`. Em pull requests, somente valida; no branch padrão, publica automaticamente no ambiente GitHub Pages. Nenhum secret é necessário para o deploy estático do MVP.
