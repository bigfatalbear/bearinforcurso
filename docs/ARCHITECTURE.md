# Arquitetura

## Visão geral

Aplicação estática em JavaScript ES modules, HTML semântico e CSS por responsabilidade. A execução básica não exige bundler nem serviço backend.

| Camada | Componentes | Responsabilidade |
| --- | --- | --- |
| Interface | `index.html`, `css/`, `js/app.js`, `js/lesson-engine.js` | navegação, páginas, cards e interação acessível |
| Domínio | `js/course-data.js`, `js/state.js` | módulos/aulas, validação e regras de progresso local |
| Persistência | `js/storage.js`, `js/offline.js`, `sw.js` | IndexedDB, preferências e cache de assets estáticos |
| Configuração | `js/config.js`, `js/public-config.js` | identidade, feature flags e configuração pública |
| Backend opcional | `supabase/migrations/`, `supabase/functions/` | schema, RLS e bordas server-side com fail-closed |
| Conteúdo | `js/course-data.js`, `supabase/seed.sql` | dados demonstrativos e seed sincronizável |

## Rotas

SPA usa `#` para funcionar em raiz ou subdiretório GitHub Pages: início, curso, módulo, aula, progresso, perfil, login/cadastro/recuperação, administração e sobre.

## Persistência e sincronização

Progresso é gravado automaticamente em IndexedDB, incluindo índice do card, percentual, conclusão e timestamp. Preferências pequenas ficam no localStorage. Não há sincronização automática configurada sem Supabase.

## Limites de confiança

Conteúdo local/importado é validado em `validateCourse` e escapado ao renderizar. No modo local, direitos de acesso e edição servem apenas para demonstração; segurança de produção depende de JWT, RLS e Edge Functions. Nenhuma resposta do navegador libera compras.

## Identificador

UUID público do projeto: `2dfce9de-de4b-57ae-a291-a170c20195cd`. É metadado de identificação, não credencial.
