# BearInforCurso — instruções de contribuição

- Mantenha a aplicação leve, em JavaScript ES modules, sem framework obrigatório.
- Todos os caminhos de assets e links devem continuar relativos para funcionar em `/{REPOSITORY}/` no GitHub Pages.
- Use `npm test`, `npm run check`, `npm run build` e `npm start` para validar e executar localmente.
- Preserve o UUID público do projeto e o payload PIX exatamente como estão definidos no código e na documentação.
- Nunca coloque service-role key, segredo de webhook, senha ou credencial de pagamento no frontend, no Git, em logs ou exportações.
- A autorização de produção depende do Supabase RLS e de Edge Functions; controles de interface e conteúdo local não são autorização.
- Não habilite pagamentos reais nem prometa preço comercial até uma política aprovada, credenciais e validação de webhook estarem disponíveis.
- Texto dinâmico precisa ser escapado; não renderize conteúdo importado ou remoto como HTML confiável.
- O progresso deve funcionar offline, ser atualizado de modo idempotente e nunca substituir estado de permissão definido pelo servidor.
- Toda mudança de conteúdo deve passar por `validateCourse` antes de ser guardada/importada.
- Prefira HTML semântico, foco visível, nomes acessíveis e suporte a `prefers-reduced-motion`.
