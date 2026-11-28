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

Quando um projeto estiver provisionado:

1. Configure apenas a URL do projeto e a chave **anon/public** em `js/public-config.js`.
2. Aplique `supabase/migrations/20261128000000_initial_schema.sql`.
3. Atualize os dados de curso e aplique `supabase/seed.sql`.
4. Configure Auth URLs e provedores no Supabase conforme o domínio usado.

Chaves públicas não substituem RLS. Não coloque `service_role`, tokens administrativos ou chaves privadas no JavaScript. O exemplo de ambiente deixa variáveis sem valor; segredos server-side devem ser definidos como secrets da Edge Function, nunca em `.env` com commit.

## Seed de conteúdo

`js/course-data.js` é a fonte de verdade do curso incorporado. Depois de alterar o conteúdo, execute `npm run generate:seed` para atualizar as linhas SQL. Preços no seed ficam em zero até que uma política comercial seja aprovada. A primeira trilha é gratuita.

## Administração local

`#/admin` contém ferramentas de rascunho local para criar módulos/aulas, validar JSON, pré-visualizar e importar/exportar conteúdo. As alterações ficam no IndexedDB deste navegador, não são publicadas, não concedem papel administrativo e não devem ser usadas como painel de produção. Para publicar conteúdo remoto, configure um fluxo administrativo autenticado com políticas RLS.

## PWA e instalação

Use um servidor HTTP local (`npm start`) ou GitHub Pages; o service worker não é registrado em `file://`. O manifesto e o service worker usam caminhos relativos para suportar o endereço `https://bigfatalbear.github.io/bearinforcurso/`. O cache contém apenas recursos estáticos públicos. O conteúdo e o progresso local permanecem no IndexedDB.

## Pagamentos

O modal de apoio exibe um QR local gerado do payload PIX fornecido, sem API externa. Os preços de módulos pagos são exemplos visuais. O checkout e o webhook InfinitePay estão desativados; não há criação de pedido, confirmação ou liberação por retorno do navegador. Para ativar a integração, confirme a política comercial, handle e contrato de API oficial, configure secrets em Supabase Edge Functions e complete validação criptográfica/idempotente do webhook antes de alterar as flags.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` testa e constrói `dist/`. Em pull requests, somente valida; no branch `main`, publica automaticamente no ambiente GitHub Pages. Habilite Pages usando GitHub Actions nas configurações do repositório. Nenhum secret é necessário para o deploy estático do MVP.
