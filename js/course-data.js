export const courseModules = [
  {
    id: "modulo_1",
    order: 1,
    title: "Primeiros passos digitais",
    shortDescription: "Conheça os recursos essenciais do computador e ganhe confiança.",
    description: "Uma trilha prática para organizar seu espaço digital, usar atalhos e navegar com segurança.",
    free: true,
    priceCents: null,
    active: true,
    lessons: [
      {
        id: "aula-primeiros-passos",
        title: "Seu computador, do seu jeito",
        subtitle: "Pequenos atalhos, mais liberdade",
        objective: "Identificar recursos úteis do Windows, organizar abas e praticar atalhos que economizam tempo.",
        durationMinutes: 8,
        audioScript: "Olá! Nesta aula, você vai conhecer três recursos simples que deixam o computador mais fácil de usar. Vamos experimentar com calma e praticar um passo de cada vez.",
        cards: [
          {
            type: "opening",
            title: "Bem-vindo à sua primeira prática",
            text: "Você não precisa saber tudo para começar. Nesta trilha, cada etapa é curta: observe, experimente e avance no seu ritmo.",
            visual: "welcome",
          },
          {
            type: "objective",
            title: "O que você vai aprender",
            text: "Ao final, você vai saber abrir o histórico da área de transferência, recuperar uma aba fechada e reconhecer um atalho de teclado.",
            checklist: ["Explorar sem medo", "Testar dois atalhos", "Guardar uma dica para depois"],
          },
          {
            type: "explanation",
            title: "O teclado também é um caminho",
            text: "Atalhos são combinações de teclas que pedem ao computador uma ação direta. Eles não substituem o mouse; oferecem outra maneira de fazer a mesma tarefa.",
            detail: "As teclas Windows, Ctrl e Shift aparecem em vários atalhos. Em alguns teclados, a tecla Windows tem o símbolo de uma janela.",
          },
          {
            type: "demo",
            title: "Encontre as teclas modificadoras",
            text: "Observe a ilustração. As teclas destacadas são usadas junto com outra tecla para formar um atalho.",
            visual: "keyboard",
            hotspots: [
              { x: 14, y: 78, title: "Ctrl", text: "A tecla Ctrl costuma ficar no canto inferior esquerdo. Em alguns atalhos, mantenha-a pressionada enquanto toca outra tecla.", order: 1 },
              { x: 70, y: 78, title: "Windows", text: "A tecla Windows costuma exibir o símbolo de uma janela e fica próxima à barra de espaço.", order: 2 },
              { x: 86, y: 78, title: "Shift", text: "Shift é usada para letras maiúsculas e também participa de vários atalhos.", order: 3 },
            ],
          },
          {
            type: "hotspot",
            title: "Uma tecla, muitas possibilidades",
            text: "Toque nos pontos numerados para conhecer as teclas. A posição é ilustrativa: o desenho pode variar entre modelos de teclado.",
            visual: "keyboard",
            hotspots: [
              { x: 14, y: 78, title: "Ctrl", text: "Use Ctrl junto de outras teclas para executar ações comuns.", order: 1 },
              { x: 70, y: 78, title: "Windows", text: "A tecla Windows abre recursos do próprio sistema.", order: 2 },
              { x: 86, y: 78, title: "Shift", text: "Shift pode mudar o comportamento de outra tecla quando pressionada em conjunto.", order: 3 },
            ],
          },
          {
            type: "shortcut",
            title: "Recupere algo que você copiou",
            text: "No Windows 10 ou 11, experimente <kbd>Win</kbd> + <kbd>V</kbd> para abrir o histórico da área de transferência. Na primeira utilização, o Windows pode pedir que você ative esse histórico.",
            note: "Copie apenas informações que você se sente confortável em manter no histórico. Evite guardar senhas e dados sensíveis ali.",
          },
          {
            type: "shortcut",
            title: "Reabra uma aba fechada",
            text: "Em navegadores populares, <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> reabre a última aba fechada. Pressione novamente para voltar por outras abas recentes.",
            note: "O atalho funciona quando o navegador está ativo. Ele não recupera janelas privadas depois de encerradas.",
          },
          {
            type: "mentor",
            title: "Dica do mentor",
            text: "Experimente um atalho por vez e observe o resultado. Se nada acontecer, clique primeiro na janela certa e tente novamente.",
            caution: "Atalhos podem variar entre sistemas, programas e configurações de teclado.",
          },
          {
            type: "challenge",
            title: "Desafio de 2 minutos",
            text: "Abra uma página no navegador, feche uma aba de teste e use o atalho para reabri-la. Depois, copie uma palavra sem dados pessoais e explore o histórico da área de transferência.",
            check: "Conseguiu testar os dois atalhos?",
          },
          {
            type: "enthusiast",
            title: "Modo entusiasta: o que acontece por trás",
            text: "Os aplicativos recebem combinações de teclas como eventos. O sistema e o aplicativo ativo decidem qual ação associar a cada combinação; por isso, o contexto importa.",
            command: "Windows PowerShell / CMD: não existe um comando equivalente confiável para reabrir uma aba do navegador; use o atalho no navegador ativo.",
            safety: "O histórico da área de transferência pode conservar trechos copiados. Desative o histórico ou limpe os itens quando usar informações privadas.",
          },
          {
            type: "review",
            title: "Revisão rápida",
            questions: [
              { question: "Qual atalho pode abrir o histórico da área de transferência do Windows?", answer: "Win + V" },
              { question: "Como reabrir uma aba fechada em muitos navegadores?", answer: "Ctrl + Shift + T" },
              { question: "O que fazer se um atalho não funcionar?", answer: "Confirmar qual janela está ativa e verificar as configurações do sistema ou aplicativo." },
            ],
          },
          {
            type: "conclusion",
            title: "Primeira etapa concluída",
            text: "Você já conhece dois atalhos úteis e sabe que pode praticar no seu ritmo. O progresso desta aula fica salvo neste dispositivo.",
            next: "Continue explorando as próximas aulas da trilha.",
          },
        ],
      },
      {
        id: "aula-arquivos-pastas",
        title: "Arquivos e pastas sem mistério",
        subtitle: "Encontre e organize o que importa",
        objective: "Reconhecer arquivos, pastas e extensões comuns.",
        durationMinutes: 6,
        cards: [
          { type: "opening", title: "Um lugar para cada coisa", text: "Arquivos guardam informações; pastas ajudam a organizá-los." },
          { type: "explanation", title: "Nomes que contam histórias", text: "Um nome claro facilita encontrar documentos. A extensão, como .pdf ou .jpg, ajuda a identificar o tipo de arquivo." },
          { type: "challenge", title: "Pratique com segurança", text: "Crie uma pasta de teste e dê a ela um nome que explique o conteúdo. Evite mover arquivos do sistema." },
          { type: "conclusion", title: "Organização é hábito", text: "Uma estrutura simples pode poupar tempo quando você volta a um projeto." },
        ],
      },
      {
        id: "aula-navegacao-segura",
        title: "Navegação mais segura",
        subtitle: "Pausar, verificar, decidir",
        objective: "Identificar sinais básicos de links suspeitos.",
        durationMinutes: 7,
        cards: [
          { type: "opening", title: "Segurança começa com uma pausa", text: "Uma mensagem urgente pode tentar apressar você. Respirar e conferir o contexto é uma boa primeira defesa." },
          { type: "explanation", title: "Confira antes de clicar", text: "Verifique o endereço do site, o remetente e se a solicitação faz sentido. Não digite senhas após abrir um link inesperado." },
          { type: "mentor", title: "Se estiver em dúvida", text: "Acesse o serviço pelo endereço que você já conhece ou procure o canal oficial de suporte." },
          { type: "conclusion", title: "Uma pausa protege", text: "Você não precisa responder a uma mensagem suspeita no mesmo instante." },
        ],
      },
    ],
  },
  {
    id: "modulo_2",
    order: 2,
    title: "Internet e produtividade",
    shortDescription: "Pesquise melhor e organize o trabalho no navegador.",
    description: "Aprenda a pesquisar, organizar abas e colaborar com ferramentas digitais.",
    free: false,
    priceCents: 1990,
    active: true,
    lessons: [
      { id: "aula-pesquisa-eficiente", title: "Pesquisas que encontram respostas", subtitle: "Palavras-chave e fontes", objective: "Refinar uma busca e comparar fontes.", durationMinutes: 7, cards: [{ type: "opening", title: "Comece pela pergunta", text: "Uma pergunta clara ajuda a escolher termos úteis para pesquisar." }, { type: "challenge", title: "Compare duas fontes", text: "Pesquise um tema e confira autoria, data e referências antes de confiar em uma resposta." }, { type: "conclusion", title: "Pesquisar também é avaliar", text: "Compare informações antes de tomar decisões importantes." }] },
      { id: "aula-abas-favoritos", title: "Abas e favoritos com intenção", subtitle: "Organize seu espaço de trabalho", objective: "Criar uma rotina simples para abas e favoritos.", durationMinutes: 5, cards: [{ type: "opening", title: "Menos abas, mais clareza", text: "Mantenha abertas as páginas que usa agora e guarde as demais como favoritos." }, { type: "conclusion", title: "Seu navegador, organizado", text: "Uma pequena revisão de abas evita distrações." }] },
    ],
  },
  {
    id: "modulo_3",
    order: 3,
    title: "Documentos e colaboração",
    shortDescription: "Crie documentos claros e compartilhe com cuidado.",
    description: "Formatação, colaboração online e boas práticas para seus documentos.",
    free: false,
    priceCents: 2490,
    active: true,
    lessons: [
      { id: "aula-documentos-claros", title: "Documentos fáceis de ler", subtitle: "Estrutura antes da decoração", objective: "Usar títulos e listas para organizar ideias.", durationMinutes: 6, cards: [{ type: "opening", title: "Uma boa estrutura orienta", text: "Títulos claros ajudam quem lê a encontrar as informações." }, { type: "challenge", title: "Organize uma ideia", text: "Escreva um título, dois subtítulos e uma lista curta para explicar um plano." }, { type: "conclusion", title: "Clareza é cuidado", text: "Pequenos ajustes tornam um documento mais acessível." }] },
      { id: "aula-compartilhar-arquivos", title: "Compartilhe arquivos com cuidado", subtitle: "Acesso certo para a pessoa certa", objective: "Compreender permissões básicas de compartilhamento.", durationMinutes: 6, cards: [{ type: "opening", title: "Compartilhar é escolher acesso", text: "Antes de enviar um arquivo, verifique quem poderá abrir e editar." }, { type: "mentor", title: "Use o menor acesso necessário", text: "Quando possível, prefira compartilhar com pessoas específicas e remova o acesso quando ele não for mais necessário." }, { type: "conclusion", title: "Revise antes de enviar", text: "Confirme destinatários e permissões antes de compartilhar." }] },
    ],
  },
  {
    id: "modulo_4",
    order: 4,
    title: "Fundamentos de tecnologia",
    shortDescription: "Entenda conceitos básicos para explorar mais longe.",
    description: "Conceitos de sistema operacional, nuvem, privacidade e manutenção.",
    free: false,
    priceCents: 2990,
    active: true,
    lessons: [
      { id: "aula-nuvem", title: "O que significa guardar na nuvem?", subtitle: "Arquivos em serviços online", objective: "Entender vantagens e cuidados com armazenamento remoto.", durationMinutes: 7, cards: [{ type: "opening", title: "Seus arquivos podem viajar", text: "Serviços em nuvem guardam dados em servidores acessíveis pela internet." }, { type: "explanation", title: "Sincronizar não é o mesmo que fazer backup", text: "Exclusões e alterações podem sincronizar também. Uma cópia independente ajuda a recuperar dados." }, { type: "conclusion", title: "Escolha com intenção", text: "Entenda as permissões e mantenha cópias importantes." }] },
      { id: "aula-atualizacoes", title: "Atualizações sem susto", subtitle: "Manutenção que protege", objective: "Reconhecer por que atualizações ajudam a manter sistemas seguros.", durationMinutes: 5, cards: [{ type: "opening", title: "Atualizar também é cuidar", text: "Atualizações podem corrigir problemas e melhorar compatibilidade." }, { type: "conclusion", title: "Planeje quando possível", text: "Salve seu trabalho e use os canais oficiais do fabricante." }] },
    ],
  },
];

let activeModules = courseModules;

export function getCourseModules() {
  return activeModules;
}

export function setCourseModules(modules) {
  const problems = validateCourse(modules);
  if (problems.length) throw new Error(problems.join(" "));
  activeModules = modules;
}

export function findModule(moduleId) {
  return activeModules.find((module) => module.id === moduleId) ?? null;
}

export function findLesson(lessonId) {
  for (const module of activeModules) {
    const lesson = module.lessons.find((item) => item.id === lessonId);
    if (lesson) return { lesson, module };
  }
  return null;
}

export function allLessons() {
  return activeModules.flatMap((module) => module.lessons.map((lesson) => ({ lesson, module })));
}

export function validateLesson(lesson) {
  const problems = [];
  if (!lesson || typeof lesson.id !== "string" || !/^[a-z0-9_-]+$/i.test(lesson.id)) problems.push("A aula precisa de um identificador simples e válido.");
  if (!lesson || typeof lesson.title !== "string" || !lesson.title.trim()) problems.push("A aula precisa de um título.");
  const lessonKeys = new Set(["id", "title", "subtitle", "objective", "durationMinutes", "audioScript", "audioUrl", "cards"]);
  for (const key of Object.keys(lesson ?? {})) if (!lessonKeys.has(key)) problems.push(`Campo de aula não permitido: ${key}.`);
  if (!Array.isArray(lesson?.cards) || lesson.cards.length < 2) problems.push("A aula precisa ter pelo menos duas etapas.");
  for (const [cardIndex, card] of (Array.isArray(lesson?.cards) ? lesson.cards : []).entries()) {
    if (!card || typeof card !== "object" || Array.isArray(card)) {
      problems.push(`Etapa ${cardIndex + 1}: dados inválidos.`);
      continue;
    }
    const cardKeys = new Set(["type", "title", "text", "visual", "checklist", "hotspots", "note", "caution", "check", "command", "safety", "questions", "next"]);
    for (const key of Object.keys(card ?? {})) if (!cardKeys.has(key)) problems.push(`Etapa ${cardIndex + 1}: campo não permitido: ${key}.`);
    if (!card || typeof card.type !== "string" || !["opening", "objective", "explanation", "demo", "hotspot", "shortcut", "mentor", "challenge", "enthusiast", "review", "conclusion"].includes(card.type)) problems.push(`Etapa ${cardIndex + 1}: tipo de card inválido.`);
    if (typeof card?.title !== "string" || !card.title.trim()) problems.push(`Etapa ${cardIndex + 1}: inclua um título.`);
    if (card?.text !== undefined && typeof card.text !== "string") problems.push(`Etapa ${cardIndex + 1}: o texto precisa ser uma string.`);
    if (card?.visual !== undefined && !["welcome", "keyboard"].includes(card.visual)) problems.push(`Etapa ${cardIndex + 1}: ilustração desconhecida.`);
    if (card?.checklist && (!Array.isArray(card.checklist) || card.checklist.some((item) => typeof item !== "string"))) problems.push(`Etapa ${cardIndex + 1}: lista de objetivos inválida.`);
    if (card?.questions && (!Array.isArray(card.questions) || card.questions.some((item) => typeof item?.question !== "string" || typeof item?.answer !== "string"))) problems.push(`Etapa ${cardIndex + 1}: perguntas de revisão inválidas.`);
    if (card.hotspots !== undefined && !Array.isArray(card.hotspots)) problems.push(`Etapa ${cardIndex + 1}: pontos interativos inválidos.`);
    for (const [hotspotIndex, hotspot] of (Array.isArray(card.hotspots) ? card.hotspots : []).entries()) {
      if (!hotspot || typeof hotspot !== "object") {
        problems.push(`Etapa ${cardIndex + 1}, ponto ${hotspotIndex + 1}: dados inválidos.`);
        continue;
      }
      for (const key of Object.keys(hotspot)) if (!["x", "y", "title", "text", "order"].includes(key)) problems.push(`Etapa ${cardIndex + 1}, ponto ${hotspotIndex + 1}: campo não permitido: ${key}.`);
      if (!Number.isFinite(hotspot.x) || hotspot.x < 0 || hotspot.x > 100 || !Number.isFinite(hotspot.y) || hotspot.y < 0 || hotspot.y > 100) {
        problems.push(`Etapa ${cardIndex + 1}, ponto ${hotspotIndex + 1}: x e y devem estar entre 0 e 100.`);
      }
      if (typeof hotspot.text !== "string" || !hotspot.text.trim()) problems.push(`Etapa ${cardIndex + 1}, ponto ${hotspotIndex + 1}: inclua uma explicação.`);
    }
  }
  return problems;
}

export function validateCourse(modules) {
  if (!Array.isArray(modules) || modules.length === 0) return ["O conteúdo precisa conter ao menos um módulo."];
  const problems = [];
  const moduleIds = new Set();
  const lessonIds = new Set();
  const moduleKeys = new Set(["id", "order", "title", "shortDescription", "description", "free", "priceCents", "demoPrice", "active", "coverUrl", "lessons"]);
  for (const module of modules) {
    if (!module || typeof module.id !== "string" || !/^[a-z0-9_-]+$/i.test(module.id)) {
      problems.push("Cada módulo precisa de um identificador simples e válido.");
      continue;
    }
    if (moduleIds.has(module.id)) problems.push(`O identificador do módulo "${module.id}" está duplicado.`);
    moduleIds.add(module.id);
    for (const key of Object.keys(module)) if (!moduleKeys.has(key)) problems.push(`Módulo "${module.id}": campo não permitido: ${key}.`);
    if (typeof module.title !== "string" || !module.title.trim()) problems.push(`O módulo "${module.id}" precisa de um título.`);
    if (module.priceCents !== undefined && module.priceCents !== null && (!Number.isInteger(module.priceCents) || module.priceCents < 0)) problems.push(`O módulo "${module.id}" tem preço inválido.`);
    if (module.demoPrice !== undefined && module.demoPrice !== null && (!Number.isInteger(module.demoPrice) || module.demoPrice < 0)) problems.push(`O módulo "${module.id}" tem preço antigo inválido.`);
    if (!Array.isArray(module.lessons) || !module.lessons.length) problems.push(`O módulo "${module.id}" precisa conter aulas.`);
    for (const lesson of (Array.isArray(module.lessons) ? module.lessons : [])) {
      if (lessonIds.has(lesson.id)) problems.push(`O identificador da aula "${lesson.id}" está duplicado.`);
      lessonIds.add(lesson.id);
      problems.push(...validateLesson(lesson).map((problem) => `${lesson.title || lesson.id}: ${problem}`));
    }
  }
  return problems;
}
