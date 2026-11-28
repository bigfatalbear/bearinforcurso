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
        objective: "Ligar e desligar o computador com segurança, conectar-se a uma rede Wi-Fi conhecida, ajustar som e brilho e praticar mouse, teclado, tela sensível ao toque e atalhos úteis.",
        durationMinutes: 12,
        audioScript: "Olá! Vamos conhecer os controles básicos do computador: como ligar e desligar com segurança, conectar ao Wi-Fi, ajustar o som e o brilho e usar os controles disponíveis no seu aparelho. Depois, vamos experimentar alguns atalhos com calma.",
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
            text: "Ao final, você vai reconhecer os controles principais do aparelho, ajustar algumas configurações e praticar atalhos simples.",
            checklist: ["Ligar e desligar pelo sistema", "Conectar-se a um Wi-Fi conhecido", "Praticar no seu ritmo"],
          },
          {
            type: "explanation",
            title: "Ligar e desligar com segurança",
            text: "Use o botão de energia para ligar. Para desligar, salve o que estiver fazendo e escolha Desligar no menu do sistema. Evite retirar da tomada ou segurar o botão de energia enquanto o computador estiver funcionando; se ele travar completamente, peça ajuda antes de forçar o desligamento.",
          },
          {
            type: "explanation",
            title: "Conecte-se ao Wi-Fi de confiança",
            text: "Abra as configurações de rede, escolha o nome da rede que você reconhece e informe a senha sem compartilhá-la com outras pessoas. Em redes públicas, evite acessar banco ou digitar dados sensíveis.",
          },
          {
            type: "explanation",
            title: "Mouse, teclado e tela sensível ao toque",
            text: "Com o mouse, mova o ponteiro, clique uma vez para selecionar e use a roda para rolar. O teclado serve para digitar e usar atalhos. Em telas sensíveis ao toque, toque para selecionar e deslize para rolar; os gestos podem variar conforme o aparelho.",
          },
          {
            type: "explanation",
            title: "Ajuste som e brilho",
            text: "Use os controles de volume e brilho do teclado ou as configurações rápidas do sistema. Ajuste aos poucos até ficar confortável. Em notebooks, o brilho mais alto pode consumir mais bateria.",
          },
          {
            type: "explanation",
            title: "O teclado também é um caminho",
            text: "Atalhos são combinações de teclas que pedem ao computador uma ação direta. Eles não substituem o mouse; oferecem outra maneira de fazer a mesma tarefa. As teclas Windows, Ctrl e Shift aparecem em vários atalhos; em alguns teclados, a tecla Windows tem o símbolo de uma janela.",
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
            text: "Encontre os controles de volume e brilho, confira se está conectado a uma rede conhecida e mova o ponteiro ou toque na tela. Depois, teste os dois atalhos da aula sem copiar informações pessoais.",
            check: "Conseguiu experimentar os controles e os atalhos?",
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
              { question: "Qual é uma forma segura de desligar o computador?", answer: "Salvar o trabalho e escolher Desligar no menu do sistema." },
              { question: "O que conferir antes de conectar ao Wi-Fi?", answer: "Se o nome da rede é conhecido e confiável." },
              { question: "Qual atalho pode abrir o histórico da área de transferência do Windows?", answer: "Win + V" },
              { question: "Como reabrir uma aba fechada em muitos navegadores?", answer: "Ctrl + Shift + T" },
              { question: "O que fazer se um atalho não funcionar?", answer: "Confirmar qual janela está ativa e verificar as configurações do sistema ou aplicativo." },
            ],
          },
          {
            type: "conclusion",
            title: "Primeira etapa concluída",
            text: "Você já conhece os controles básicos e alguns atalhos úteis. Continue praticando no seu ritmo; o progresso desta aula fica salvo neste dispositivo.",
            next: "Continue explorando as próximas aulas da trilha.",
          },
        ],
      },
      {
        id: "aula-arquivos-pastas",
        title: "Arquivos e pastas sem mistério",
        subtitle: "Encontre e organize o que importa",
        objective: "Criar pastas, salvar, renomear, apagar e localizar documentos, fotos e downloads com segurança.",
        durationMinutes: 9,
        cards: [
          { type: "opening", title: "Um lugar para cada coisa", text: "Arquivos guardam informações; pastas ajudam a organizar documentos, fotos e downloads." },
          { type: "objective", title: "O que você vai praticar", text: "Vamos criar uma pasta de teste e praticar ações reversíveis antes de mexer nos seus arquivos importantes.", checklist: ["Criar uma pasta", "Salvar e renomear um arquivo", "Encontrar e apagar somente o arquivo de teste"] },
          { type: "explanation", title: "Crie pastas e salve no lugar certo", text: "Escolha uma pasta que você consiga localizar depois, como Documentos ou Imagens. Ao salvar um arquivo, confira o nome e a pasta de destino antes de confirmar." },
          { type: "explanation", title: "Renomear sem perder o arquivo", text: "Selecione o arquivo, escolha Renomear e use um nome curto que explique o conteúdo. Evite alterar a extensão final, como .pdf ou .jpg, se não souber o efeito." },
          { type: "explanation", title: "Apagar e recuperar um arquivo", text: "Para praticar, apague apenas o arquivo de teste. Em muitos computadores, ele vai para a Lixeira, de onde pode ser restaurado antes de esvaziá-la. Não apague arquivos do sistema nem esvazie a Lixeira sem conferir." },
          { type: "explanation", title: "Encontre documentos, fotos e downloads", text: "Use a busca do gerenciador de arquivos com parte do nome ou procure nas pastas Documentos, Imagens e Downloads. Abra downloads somente quando reconhecer a origem e o tipo de arquivo." },
          { type: "challenge", title: "Pratique com segurança", text: "Crie uma pasta chamada Pratica, salve nela um documento de teste, renomeie-o e use a busca para encontrá-lo. Depois, apague somente o arquivo de teste e confira a Lixeira.", check: "Você conseguiu encontrar e organizar o arquivo de teste?" },
          { type: "conclusion", title: "Organização é hábito", text: "Salvar no lugar certo e usar nomes claros facilita encontrar seus arquivos depois. Pratique primeiro com cópias e arquivos de teste." },
        ],
      },
      {
        id: "aula-navegacao-segura",
        title: "Navegação mais segura",
        subtitle: "Pausar, verificar, decidir",
        objective: "Criar senhas fortes e únicas, ativar verificação em duas etapas e reconhecer links, boletos e mensagens suspeitas.",
        durationMinutes: 10,
        cards: [
          { type: "opening", title: "Segurança começa com uma pausa", text: "Uma mensagem urgente pode tentar apressar você. Respirar e conferir o contexto é uma boa primeira defesa." },
          { type: "objective", title: "Proteja suas contas e seus dados", text: "Vamos reconhecer hábitos simples que reduzem o risco de golpes digitais.", checklist: ["Usar uma senha diferente para cada conta", "Ativar uma segunda etapa de verificação", "Conferir links e cobranças por canais oficiais"] },
          { type: "explanation", title: "Senhas fortes e únicas", text: "Prefira uma senha longa e diferente para cada serviço. Um gerenciador de senhas confiável pode ajudar. Não envie senhas por mensagem nem reutilize a senha do e-mail em outros sites." },
          { type: "explanation", title: "Ative a verificação em duas etapas", text: "Nas configurações de segurança do serviço oficial, procure a verificação em duas etapas. Ela pede uma segunda confirmação além da senha. Nunca compartilhe códigos de acesso ou códigos de recuperação com alguém que entrou em contato com você." },
          { type: "explanation", title: "Links, mensagens e boletos suspeitos", text: "Confira o endereço do site e o remetente; desconfie de urgência, erros e pedidos de segredo. Antes de pagar um boleto, confira beneficiário e valor no aplicativo ou canal oficial do banco. Um logotipo ou PDF bem feito não prova que a cobrança é legítima." },
          { type: "mentor", title: "Se estiver em dúvida", text: "Não clique nem pague naquele momento. Acesse o serviço pelo aplicativo ou endereço que você já conhece e confirme a situação usando um contato oficial." },
          { type: "challenge", title: "Desafio: pare, confira, decida", text: "Imagine uma mensagem inesperada pedindo pagamento imediato por um link. Identifique o que verificar e escolha um canal oficial para confirmar, sem abrir o link da mensagem.", check: "Você conseguiu identificar uma forma segura de confirmar?" },
          { type: "review", title: "Revisão rápida", questions: [{ question: "Você deve reutilizar a mesma senha em vários sites?", answer: "Não. Use senhas longas e únicas." }, { question: "O que fazer com um código de verificação que alguém pediu por mensagem?", answer: "Não compartilhar. Digite-o apenas na tela do serviço oficial quando você mesmo iniciou o acesso." }, { question: "Como conferir um boleto inesperado?", answer: "Abra o aplicativo ou canal oficial do banco e confira beneficiário e valor antes de pagar." }] },
          { type: "conclusion", title: "Uma pausa protege", text: "Desconfie da pressão para agir rápido. Acesse serviços por canais oficiais e peça ajuda a alguém de confiança se não tiver certeza." },
        ],
      },
    ],
  },
  {
    id: "modulo_2",
    order: 2,
    title: "Internet e produtividade",
    shortDescription: "Pesquise, organize abas, baixe arquivos e se comunique pela internet.",
    description: "Aprenda a pesquisar, organizar o navegador, baixar arquivos com cuidado e usar ferramentas de comunicação digital.",
    free: false,
    priceCents: 1990,
    active: true,
    lessons: [
      { id: "aula-pesquisa-eficiente", title: "Pesquisas que encontram respostas", subtitle: "Palavras-chave e fontes", objective: "Refinar uma busca e comparar fontes.", durationMinutes: 7, cards: [{ type: "opening", title: "Comece pela pergunta", text: "Uma pergunta clara ajuda a escolher termos úteis para pesquisar." }, { type: "challenge", title: "Compare duas fontes", text: "Pesquise um tema e confira autoria, data e referências antes de confiar em uma resposta." }, { type: "conclusion", title: "Pesquisar também é avaliar", text: "Compare informações antes de tomar decisões importantes." }] },
      { id: "aula-abas-favoritos", title: "Abas e favoritos com intenção", subtitle: "Organize seu espaço de trabalho", objective: "Organizar abas, favoritar sites e baixar arquivos de fontes confiáveis.", durationMinutes: 8, cards: [{ type: "opening", title: "Menos abas, mais clareza", text: "Mantenha abertas as páginas que usa agora e guarde as demais como favoritos." }, { type: "explanation", title: "Salve um site nos favoritos", text: "Quando encontrar uma página útil, use o comando de favorito do navegador e escolha uma pasta fácil de reconhecer. Confira o endereço antes de salvar e abrir o site depois." }, { type: "explanation", title: "Baixe arquivos com cuidado", text: "Baixe somente de sites oficiais ou fontes que você reconhece. Antes de abrir, confira o nome, o tipo e a pasta Downloads. Não instale programas inesperados nem habilite conteúdo só porque uma página pediu." }, { type: "challenge", title: "Organize uma pesquisa", text: "Abra duas páginas confiáveis sobre o mesmo assunto, mantenha apenas as abas necessárias, favorite a mais útil e localize a pasta Downloads sem abrir arquivos desconhecidos.", check: "Você sabe onde encontrar um favorito e revisar seus downloads?" }, { type: "conclusion", title: "Seu navegador, organizado", text: "Uma pequena revisão de abas e downloads evita distrações e ajuda a manter seus arquivos seguros." }] },
      {
        id: "aula-comunicacao-digital",
        title: "E-mail, WhatsApp Web e videochamadas",
        subtitle: "Converse e compartilhe com tranquilidade",
        objective: "Usar e-mail para responder e anexar arquivos, acessar o WhatsApp Web com segurança e participar de videochamadas.",
        durationMinutes: 12,
        cards: [
          { type: "opening", title: "A internet também aproxima pessoas", text: "E-mail, mensagens e chamadas de vídeo ajudam a conversar e compartilhar informações com familiares, amigos e serviços." },
          { type: "objective", title: "O que você vai praticar", text: "Vamos entender o básico das três formas de comunicação sem compartilhar senhas ou códigos.", checklist: ["Enviar e responder e-mails", "Anexar um arquivo", "Entrar em uma chamada de vídeo"] },
          { type: "explanation", title: "Crie e use seu e-mail", text: "Escolha um provedor conhecido e crie sua conta pelo site ou aplicativo oficial. Guarde a senha em local seguro. Para responder, use Responder e confira o destinatário antes de enviar." },
          { type: "explanation", title: "Anexe um arquivo ao e-mail", text: "Use o ícone de clipe ou a opção Anexar, escolha o arquivo e aguarde o carregamento. Confira o nome do anexo e o endereço de quem vai recebê-lo. Não anexe documentos pessoais se a solicitação não for confiável." },
          { type: "explanation", title: "Acesse o WhatsApp Web com cuidado", text: "Digite o endereço oficial do WhatsApp Web no navegador e vincule o computador pelo QR code usando o aplicativo do seu próprio celular. Não escaneie QR codes recebidos de desconhecidos e encerre a sessão em computadores compartilhados." },
          { type: "explanation", title: "Entre em uma videochamada", text: "Abra o convite esperado, confira quem enviou e permita câmera e microfone apenas no site ou aplicativo da chamada. Você pode silenciar o microfone e desligar a câmera pelos controles da tela." },
          { type: "mentor", title: "Cuide do que compartilha", text: "Antes de enviar uma foto ou documento, confira se ele contém dados que você não quer compartilhar. Nunca envie senha ou código de verificação em uma conversa." },
          { type: "challenge", title: "Pratique sem pressa", text: "Escreva um rascunho de e-mail para você mesmo, localize a opção de anexo sem enviar dados pessoais e encontre os controles de microfone e câmera em uma chamada de teste.", check: "Você conseguiu localizar destinatário, anexo e controles da chamada?" },
          { type: "review", title: "Revisão rápida", questions: [{ question: "O que conferir antes de enviar um anexo?", answer: "Destinatário, nome do arquivo e se o conteúdo pode ser compartilhado." }, { question: "Como vincular o WhatsApp Web com segurança?", answer: "Acessar o endereço oficial e escanear o QR code pelo aplicativo do próprio celular." }, { question: "Você deve compartilhar um código de verificação por mensagem?", answer: "Não." }] },
          { type: "conclusion", title: "Comunicação mais segura", text: "Confira destinatários e convites, use os sites oficiais e compartilhe apenas o necessário." },
        ],
      },
    ],
  },
  {
    id: "modulo_3",
    order: 3,
    title: "Documentos e colaboração",
    shortDescription: "Crie textos, PDFs e planilhas simples; compartilhe com cuidado.",
    description: "Formate documentos, preencha formulários, organize planilhas e compartilhe arquivos com segurança.",
    free: false,
    priceCents: 2490,
    active: true,
    lessons: [
      {
        id: "aula-documentos-claros",
        title: "Documentos fáceis de ler",
        subtitle: "Estrutura antes da decoração",
        objective: "Criar, salvar e formatar um texto simples usando títulos, parágrafos e listas.",
        durationMinutes: 8,
        cards: [
          { type: "opening", title: "Uma boa estrutura orienta", text: "Títulos claros ajudam quem lê a encontrar as informações." },
          { type: "objective", title: "Prepare um documento simples", text: "Você vai montar um texto curto e deixar o conteúdo fácil de ler.", checklist: ["Dar um nome ao arquivo", "Separar ideias em parágrafos", "Usar títulos e uma lista"] },
          { type: "explanation", title: "Comece pelo conteúdo", text: "Abra um editor de texto disponível no seu computador ou navegador. Escreva um título que descreva o assunto, depois organize cada ideia em um parágrafo." },
          { type: "explanation", title: "Formate para facilitar a leitura", text: "Use estilos de título para separar seções e listas para itens relacionados. Negrito pode destacar poucas palavras; evite colorir tudo ou usar várias fontes." },
          { type: "explanation", title: "Salve e encontre depois", text: "Escolha Salvar, dê um nome claro e confira a pasta de destino. Se o editor salvar automaticamente, verifique o indicador de salvamento antes de fechar." },
          { type: "challenge", title: "Organize uma ideia", text: "Crie um documento de teste com um título, dois subtítulos e uma lista curta para explicar um plano, como organizar uma semana. Salve com um nome fácil de encontrar.", check: "Seu documento tem título, seções e um nome reconhecível?" },
          { type: "conclusion", title: "Clareza é cuidado", text: "Um texto bem organizado ajuda você e outras pessoas a encontrarem o que importa." },
        ],
      },
      { id: "aula-compartilhar-arquivos", title: "Compartilhe arquivos com cuidado", subtitle: "Acesso certo para a pessoa certa", objective: "Compreender permissões básicas de compartilhamento.", durationMinutes: 6, cards: [{ type: "opening", title: "Compartilhar é escolher acesso", text: "Antes de enviar um arquivo, verifique quem poderá abrir e editar." }, { type: "mentor", title: "Use o menor acesso necessário", text: "Quando possível, prefira compartilhar com pessoas específicas e remova o acesso quando ele não for mais necessário." }, { type: "conclusion", title: "Revise antes de enviar", text: "Confirme destinatários e permissões antes de compartilhar." }] },
      {
        id: "aula-textos-pdf-formularios",
        title: "Textos, PDFs e formulários online",
        subtitle: "Prepare documentos para enviar",
        objective: "Converter um documento simples para PDF e preencher formulários online com atenção à privacidade.",
        durationMinutes: 10,
        cards: [
          { type: "opening", title: "Um formato fácil de compartilhar", text: "PDF costuma preservar a aparência de um documento quando ele é aberto em outro aparelho." },
          { type: "explanation", title: "Salve uma cópia em PDF", text: "No editor, procure Exportar, Baixar ou Salvar como e escolha PDF. Confira o nome e a pasta antes de salvar. Mantenha o arquivo original se ainda precisar editá-lo." },
          { type: "explanation", title: "Revise o PDF antes de enviar", text: "Abra a cópia e confira se o texto está legível e completo. Um PDF pode conter informações pessoais; envie somente para quem precisa recebê-lo." },
          { type: "explanation", title: "Preencha formulários online com segurança", text: "Confira o endereço do site e por que os dados estão sendo solicitados. Preencha apenas o necessário, revise antes de enviar e não informe senhas ou códigos de autenticação em formulários comuns." },
          { type: "mentor", title: "Cuidado com links recebidos", text: "Se um formulário pedir documentos, dados bancários ou pagamento por uma mensagem inesperada, pare e acesse o serviço pelo endereço oficial que você já conhece." },
          { type: "challenge", title: "Pratique com dados fictícios", text: "Abra o documento de teste da aula anterior, exporte uma cópia em PDF e confira o resultado. Se quiser explorar um formulário de demonstração, use apenas informações inventadas.", check: "Você consegue localizar a opção PDF e revisar a cópia?" },
          { type: "conclusion", title: "Revise antes de compartilhar", text: "Confira arquivo, destinatário e endereço do serviço antes de enviar documentos ou formulários." },
        ],
      },
      {
        id: "aula-planilhas-praticas",
        title: "Planilhas práticas para o dia a dia",
        subtitle: "Tabelas simples que ajudam",
        objective: "Montar tabelas simples para controle de gastos pessoais, listas de compras ou agendas.",
        durationMinutes: 12,
        cards: [
          { type: "opening", title: "Uma tabela pode organizar muita coisa", text: "Planilhas organizam informações em colunas e linhas, como uma lista de compras ou uma agenda." },
          { type: "objective", title: "O que você vai montar", text: "Vamos criar uma tabela pequena e experimentar a soma sem usar dados financeiros reais.", checklist: ["Nomear as colunas", "Preencher algumas linhas", "Conferir um total"] },
          { type: "explanation", title: "Colunas para cada tipo de informação", text: "Em uma lista de compras, use colunas como Item, Quantidade e Comprado. Em uma agenda, use Data, Compromisso e Horário. Mantenha um tipo de informação por coluna." },
          { type: "explanation", title: "Controle de gastos de exemplo", text: "Para praticar, crie linhas fictícias com Data, Categoria e Valor. Uma planilha pode somar uma faixa de células; o nome da função pode variar conforme o aplicativo e o idioma. Use Soma automática ou a ajuda do próprio editor." },
          { type: "explanation", title: "Confira antes de confiar no resultado", text: "Verifique se os valores estão nas células esperadas e se o total inclui todas as linhas. Formatação visual não substitui a conferência dos dados." },
          { type: "challenge", title: "Monte uma tabela útil", text: "Escolha uma lista de compras, uma agenda simples ou gastos fictícios. Crie três colunas, preencha ao menos quatro linhas e confira se a tabela está fácil de entender.", check: "Sua tabela tem títulos claros e informações organizadas?" },
          { type: "mentor", title: "Proteja sua privacidade", text: "Use dados fictícios para aprender. Não publique planilhas com endereço, documentos, senhas ou dados bancários." },
          { type: "conclusion", title: "Pequenas tabelas, mais clareza", text: "Comece simples. Você pode acrescentar fórmulas e formatos quando entender para que cada um serve." },
        ],
      },
    ],
  },
  {
    id: "modulo_4",
    order: 4,
    title: "Fundamentos de tecnologia",
    shortDescription: "Use a nuvem, serviços online e cuidados básicos de manutenção.",
    description: "Aprenda sobre nuvem e celular, serviços digitais do cotidiano, segurança e solução de problemas simples.",
    free: false,
    priceCents: 2990,
    active: true,
    lessons: [
      {
        id: "aula-nuvem",
        title: "Nuvem e celular conectado",
        subtitle: "Acesse seus arquivos em mais de um aparelho",
        objective: "Salvar fotos e arquivos no Google Drive ou OneDrive e transferir arquivos entre celular e computador com segurança.",
        durationMinutes: 12,
        cards: [
          { type: "opening", title: "Seus arquivos podem viajar", text: "Serviços em nuvem guardam dados em servidores acessíveis pela internet e podem sincronizar arquivos entre aparelhos." },
          { type: "explanation", title: "Use o serviço oficial", text: "Abra o aplicativo ou site oficial do Google Drive ou OneDrive e entre na sua própria conta. Crie uma pasta com nome claro e envie um arquivo de teste que não contenha informações pessoais." },
          { type: "explanation", title: "Fotos do celular para o computador", text: "Você pode usar o aplicativo oficial da nuvem nos dois aparelhos para acessar arquivos da mesma conta. Confira se a cópia terminou antes de apagar qualquer coisa do celular." },
          { type: "explanation", title: "Transferência por cabo", text: "Com um cabo USB que permita transferência de dados, conecte o celular ao computador e escolha a opção de transferência de arquivos no aparelho, se ela aparecer. Copie os arquivos para uma pasta conhecida e confira se abriram antes de desconectar." },
          { type: "explanation", title: "Sincronização não é backup", text: "Uma exclusão pode ser sincronizada para outros aparelhos. Para arquivos importantes, mantenha uma cópia independente em local seguro e confira as opções de recuperação do serviço." },
          { type: "mentor", title: "Confira as permissões", text: "Ao compartilhar, escolha pessoas específicas e o menor acesso necessário. Evite links públicos para fotos, documentos pessoais ou arquivos de trabalho." },
          { type: "challenge", title: "Faça um teste sem dados pessoais", text: "Crie um arquivo de texto sem informações privadas, envie para uma pasta de teste na nuvem e abra essa cópia em outro aparelho. Confirme que o original continua disponível.", check: "Você conseguiu localizar a cópia no segundo aparelho?" },
          { type: "conclusion", title: "Acesse com cuidado", text: "Escolha serviços oficiais, confira a sincronização e mantenha cópias importantes antes de liberar espaço no celular." },
        ],
      },
      { id: "aula-atualizacoes", title: "Atualizações sem susto", subtitle: "Manutenção que protege", objective: "Reconhecer por que atualizações ajudam a manter sistemas seguros.", durationMinutes: 5, cards: [{ type: "opening", title: "Atualizar também é cuidar", text: "Atualizações podem corrigir problemas e melhorar compatibilidade." }, { type: "conclusion", title: "Planeje quando possível", text: "Salve seu trabalho e use os canais oficiais do fabricante." }] },
      {
        id: "aula-servicos-online",
        title: "Serviços online do cotidiano",
        subtitle: "Acesse serviços sem cair em armadilhas",
        objective: "Usar portais Gov.br, bancos, lojas online e serviços para emitir segundas vias com segurança.",
        durationMinutes: 12,
        cards: [
          { type: "opening", title: "Serviços úteis também pedem atenção", text: "Portais públicos, bancos e lojas ajudam a resolver tarefas do dia a dia. Acesse-os com calma e pelos canais oficiais." },
          { type: "explanation", title: "Acesse o Gov.br pelo canal oficial", text: "Digite o endereço oficial do portal no navegador ou use o aplicativo oficial. Confira o domínio antes de entrar. Não informe senha ou código em um link recebido inesperadamente." },
          { type: "explanation", title: "Cuidados ao acessar bancos", text: "Prefira o aplicativo oficial ou digite o endereço que você já conhece. Confira o nome do serviço e nunca compartilhe senha, código de autenticação ou acesso remoto. Se algo parecer diferente, interrompa e ligue para um número oficial." },
          { type: "explanation", title: "Compras online confiáveis", text: "Confira o nome e os dados de contato da loja, a descrição, o valor final e as condições de entrega e devolução. Desconfie de preço fora do comum, urgência e pedidos para pagar por um canal estranho." },
          { type: "explanation", title: "Emita segundas vias pelo fornecedor", text: "Para uma conta ou documento, acesse o site ou aplicativo oficial da empresa, prefeitura ou instituição. Antes de pagar, confira beneficiário e valor no canal do banco. Não use um boleto inesperado sem confirmar sua origem." },
          { type: "mentor", title: "Não entregue o controle do aparelho", text: "Um atendente legítimo não precisa que você revele senhas ou códigos. Não instale aplicativo de acesso remoto a pedido de alguém que ligou ou enviou mensagem." },
          { type: "challenge", title: "Escolha o caminho seguro", text: "Imagine que recebeu uma mensagem com link para uma segunda via. Em vez de abrir o link, descreva como encontraria o fornecedor por um aplicativo, favorito ou endereço oficial já conhecido.", check: "Você consegue explicar como chegar ao serviço sem usar o link inesperado?" },
          { type: "conclusion", title: "Serviços oficiais, decisões tranquilas", text: "Confira o endereço, proteja seus códigos e confirme cobranças pelo canal da instituição antes de agir." },
        ],
      },
      {
        id: "aula-solucao-problemas",
        title: "Solução de problemas simples",
        subtitle: "Pequenos cuidados antes de pedir ajuda",
        objective: "Liberar espaço com segurança, fechar programas travados, reiniciar equipamentos e atualizar aplicativos.",
        durationMinutes: 10,
        cards: [
          { type: "opening", title: "Nem todo problema exige uma solução complicada", text: "Alguns passos cuidadosos resolvem situações comuns. Salve seu trabalho e evite apagar arquivos que você não reconhece." },
          { type: "explanation", title: "Quando o espaço está acabando", text: "Confira o armazenamento nas configurações do sistema. Revise Downloads, fotos duplicadas e a Lixeira, mantendo apenas itens que reconhece. Faça uma cópia de arquivos importantes antes de removê-los." },
          { type: "explanation", title: "Um programa parou de responder", text: "Espere um pouco e veja se o programa volta. Se continuar travado, tente fechá-lo pelo menu normal. Em último caso, use o gerenciador de tarefas para encerrar somente o aplicativo que não responde; isso pode descartar trabalho não salvo." },
          { type: "explanation", title: "Reinicie depois de salvar", text: "Feche os programas, salve seus arquivos e escolha Reiniciar no menu do sistema. Reiniciar pode resolver falhas temporárias. Não retire o equipamento da tomada enquanto ele estiver atualizando." },
          { type: "explanation", title: "Atualize pelos canais oficiais", text: "Use as configurações do sistema ou a loja oficial do aparelho para procurar atualizações. Confira se o nome do aplicativo está correto e evite instaladores enviados por mensagens ou anúncios." },
          { type: "challenge", title: "Monte seu plano de primeiros passos", text: "Escolha um problema de exemplo: pouco espaço ou aplicativo travado. Escreva uma ação segura, algo que você não deve apagar ou compartilhar e quando pedir ajuda.", check: "Seu plano salva o trabalho e evita apagar itens desconhecidos?" },
          { type: "review", title: "Revisão rápida", questions: [{ question: "O que fazer antes de reiniciar?", answer: "Salvar o trabalho e fechar os programas quando possível." }, { question: "É seguro apagar pastas do sistema para liberar espaço?", answer: "Não. Remova apenas itens que reconhece pelas opções do sistema." }, { question: "Onde procurar atualizações de aplicativos?", answer: "Nas configurações do sistema ou na loja oficial do aparelho." }] },
          { type: "conclusion", title: "Resolva com calma", text: "Faça uma mudança por vez, preserve seus arquivos e procure ajuda quando não reconhecer o que a tela está pedindo." },
        ],
      },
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
