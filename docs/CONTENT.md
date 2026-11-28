# Guia de conteúdo

`js/course-data.js` é a fonte de verdade de quatro módulos e 14 aulas, com duração estimada de 133 minutos, sem contar a prática. A trilha 1 é gratuita; os módulos 2–4 custam R$ 19,90, R$ 24,90 e R$ 29,90, em pagamento único e com acesso permanente. O checkout InfinitePay confirma pagamentos no servidor antes de liberar o acesso. O currículo cobre primeiros passos no computador, arquivos, navegação e segurança, comunicação digital, textos, PDFs, formulários, planilhas, nuvem e celular, serviços online e solução de problemas. O conteúdo está no repositório público e, portanto, não é confidencial.

## Estrutura de etapa

Cards suportam `opening`, `objective`, `explanation`, `demo`, `hotspot`, `shortcut`, `mentor`, `challenge`, `enthusiast`, `review` e `conclusion`. Hotspots recebem coordenadas percentuais entre 0 e 100, título e texto. Atalhos podem envolver teclas com marcação `<kbd>`.

Antes de guardar ou importar, o painel valida módulo/aula e coordenadas. IDs devem ser únicos; crie textos breves, instruções seguras e dicas que não dependam apenas de cor ou imagem. Não inclua senhas ou informações privadas em exemplos.

Use `npm run generate:seed` para validar o conteúdo com `validateCourse` e produzir `supabase/seed.sql` a partir da estrutura local. Os preços aprovados são gravados em centavos.
