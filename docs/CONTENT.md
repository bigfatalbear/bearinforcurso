# Guia de conteúdo

`js/course-data.js` contém quatro módulos iniciais. O primeiro é gratuito; os demais mostram conteúdo de prévia e preços explicitamente demonstrativos. A primeira aula cobre objetivos, explicação, hotspot, atalhos, dica, desafio de dois minutos, modo entusiasta, revisão, roteiro opcional de áudio e conclusão.

## Estrutura de etapa

Cards suportam `opening`, `objective`, `explanation`, `demo`, `hotspot`, `shortcut`, `mentor`, `challenge`, `enthusiast`, `review` e `conclusion`. Hotspots recebem coordenadas percentuais entre 0 e 100, título e texto. Atalhos podem envolver teclas com marcação `<kbd>`.

Antes de guardar ou importar, o painel valida módulo/aula e coordenadas. IDs devem ser únicos; crie textos breves, instruções seguras e dicas que não dependam apenas de cor ou imagem. Não inclua senhas ou informações privadas em exemplos.

Use `npm run generate:seed` para produzir `supabase/seed.sql` a partir da estrutura local. O seed mantém preço zero até existir política comercial aprovada.
