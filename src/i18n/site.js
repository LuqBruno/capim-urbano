// Textos das páginas nas três línguas. tests/i18n.test.js confere que as três têm as mesmas chaves.
const ptBR = {
  meta: {
    ogLocale: 'pt_BR',
    telefone: '(48) 99176-5295'
  },
  comum: {
    pular: 'Pular para o conteúdo',
    inicioRotulo: 'Capim Urbano, página inicial',
    navRotulo: 'Navegação principal',
    abrirMenu: 'Abrir menu',
    linguas: 'Idioma',
    voceEstaEm: 'Você está em',
    carimbo: 'Herbário Capim Urbano · Tubarão · SC · ',
    menu: {
      inicio: 'Início',
      servicos: 'Serviços',
      assinatura: 'Assinatura',
      eternizacao: 'Eternização',
      oficinas: 'Oficinas',
      conversar: 'Conversar'
    },
    servicos: { assinatura: 'Assinatura floral', eternizacao: 'Eternização de flores', oficinas: 'Oficinas florais' },
    rodape: {
      texto: 'Flores desidratadas em composições autorais, criadas em Tubarão, Santa Catarina. <em>Plantar beleza, colher alegria.</em>',
      servicos: 'Serviços',
      conversar: 'Conversar',
      whatsapp: 'WhatsApp',
      local: 'Tubarão · SC',
      marca: 'Capim Urbano Ateliê Floral',
      assinatura: 'Feito com carinho, flor por flor.'
    },
    instagram: 'Ver o ateliê no Instagram',
    conversarWhatsapp: 'Conversar no WhatsApp',
    whatsapp: {
      servico: 'Oi, Capim Urbano! Quero conversar sobre um serviço floral.',
      qualServico: 'Oi, Capim Urbano! Quero entender qual serviço combina comigo.',
      assinatura: 'Oi, Capim Urbano! Tenho interesse na assinatura floral.',
      eternizacao: 'Oi, Capim Urbano! Quero saber sobre eternização de flores.',
      oficina: 'Oi, Capim Urbano! Quero organizar uma oficina floral.'
    }
  },
  inicio: {
    titulo: 'Capim Urbano | Ateliê floral de flores desidratadas em Tubarão',
    descricao: 'Ateliê de flores desidratadas em Tubarão (SC): assinatura floral, eternização de flores e oficinas florais.',
    lema: 'plantar beleza, colher alegria',
    linha1: 'Flores para',
    linha2: '<em>habitar</em> o tempo.',
    lead: 'Composições autorais com flores desidratadas para espaços, memórias, presentes e encontros. Feitas à mão, com presença e intenção.',
    conhecer: 'Conhecer os serviços',
    falar: 'Falar no WhatsApp',
    heroAlt: 'Composição de estúdio com arranjos de flores desidratadas em tons de creme, vinho e dourado ao redor de uma cadeira de madeira',
    selo: 'Natureza preservada',
    seloTexto: 'Flores que acompanham a vida por muito mais tempo, sem perder a poesia.',
    varalLead: 'Arraste o varal, toque numa foto ou use as setas.',
    rolar: 'Role para entrar no ateliê',
    varalRotulo: 'Fotos do ateliê',
    varal: [
      [
        'Cone floral',
        'Flores desidratadas em tons de laranja e marrom num cone',
        'Arranjo de flores desidratadas em tons de laranja e marrom num cone com etiqueta'
      ],
      [
        'Mesa de oficina',
        'Flores e materiais separados para criar',
        'Flores desidratadas, ramos e materiais sobre a mesa durante uma oficina'
      ],
      [
        'Flores eternizadas',
        'Quadro com flores preservadas no cavalete',
        'Quadro com flores coloridas preservadas exposto num cavalete de madeira'
      ],
      [
        'Vaso terracota',
        'Vaso de cerâmica terracota com capim tingido em laranja queimado',
        'Vaso de cerâmica terracota com capim tingido em laranja queimado'
      ],
      ['Oficina de guirlanda', 'Oficina de guirlanda', 'Oficina de guirlanda'],
      [
        'Fim de oficina',
        'Participantes com as peças que criaram',
        'Grupo de participantes reunido com as peças florais feitas na oficina'
      ],
      ['Arranjo 180 graus', 'Oficina de arranjos 180 graus', 'Oficina de arranjos 180 graus'],
      ['Escapulários', 'Oficina de escapulários', 'Oficina de escapulários']
    ],
    manifesto: 'A flor desidratada não é uma flor parada. Ela guarda <em>textura, memória, forma e presença.</em>',
    fundadora: 'Juliana Luque, fundadora e designer floral',
    servicosTitulo: 'Três jeitos de levar <em>flores</em> para a sua história.',
    servicosLead: 'Cada projeto começa numa conversa: você traz a intenção, o ateliê cuida da forma, da matéria e dos detalhes.',
    servicos: {
      assinatura: {
        para: 'para transformar ambientes',
        texto: 'Todo mês, um novo arranjo de flores desidratadas chega ao seu espaço, com uma paleta inspirada nas causas do calendário. Entregamos a nova composição e recolhemos a anterior.',
        pontos: ['Contrato anual, com troca mensal', 'De 1 a 3 arranjos por mês'],
        link: 'Conhecer a assinatura',
        alt: 'Raminho de flores desidratadas claras numa garrafinha de vidro'
      },
      eternizacao: {
        para: 'para preservar histórias',
        texto: 'Buquês de casamento, flores de um presente, de uma despedida. Preservamos flores afetivas e as transformamos em uma peça única, respeitando as marcas de cada memória.',
        pontos: ['Avaliação inicial por fotos', 'Quadro, arranjo ou objeto decorativo'],
        link: 'Entender o processo',
        alt: 'Quadro com buquê de flores brancas e folhagens preservado em moldura de acrílico, apoiado numa superfície clara'
      },
      oficinas: {
        para: 'para criar conexões',
        texto: 'Uma pausa sensorial para empresas, eventos e grupos: técnica, criatividade e a alegria de levar para casa algo feito com as próprias mãos.',
        pontos: ['A partir de 10 participantes', 'Todo o material levado pelo ateliê'],
        link: 'Explorar as oficinas',
        alt: 'Participantes trabalhando com flores desidratadas ao redor de uma mesa de oficina'
      }
    },
    atelieTitulo: 'O ateliê vai até a <em>sua história.</em>',
    atelieTexto: [
      'A Capim Urbano nasceu em Tubarão como a primeira floricultura especializada em flores desidratadas da cidade. Hoje o ateliê cria por meio de projetos, encomendas e experiências, sem ponto comercial aberto ao público.',
      'O atendimento é personalizado: cada ideia é construída em conversa, do primeiro rascunho à entrega.'
    ],
    atelieAssinatura: 'plantar beleza,<br>colher alegria.',
    atelieAlt: 'Juliana Luque, fundadora da Capim Urbano, segurando um buquê de flores desidratadas',
    instaTitulo: 'O dia a dia do ateliê, <em>flor por flor.</em>',
    instaLead: 'Bastidores, novas composições, oficinas e encomendas que ganharam casa. Acompanhe no Instagram.',
    ctaTitulo: 'Qual história você quer contar com <em>flores?</em>',
    ctaLead: 'Conte a sua ideia, mesmo que ainda esteja só no sentimento. A gente encontra o melhor caminho juntos.'
  },
  servicos: {
    titulo: 'Serviços florais | Capim Urbano',
    descricao: 'Assinatura floral, eternização de flores e oficinas: encontre a experiência Capim Urbano ideal para o seu momento.',
    h1: 'Flores para o espaço, a memória e o <em>encontro.</em>',
    nota: 'Três caminhos com a mesma linguagem: flores desidratadas, trabalho à mão e atenção a cada detalhe.',
    indice: 'Serviços Capim Urbano',
    itens: {
      assinatura: 'Todo mês uma cor, todo mês uma causa: um novo arranjo desidratado no seu espaço, com troca mensal.',
      eternizacao: 'Buquês e flores afetivas transformados em uma peça autoral, para que a lembrança continue presente.',
      oficinas: 'Experiências guiadas para empresas, eventos e grupos que querem desacelerar e criar juntos.'
    },
    passosTitulo: 'Da sua intenção à peça final.',
    passos: [
      [
        'Conte o que imagina',
        'Uma necessidade prática, uma lembrança, um evento ou só uma sensação que gostaria de criar.'
      ],
      ['Receba uma proposta', 'Formato, materiais, prazo e investimento definidos conforme o contexto do projeto.'],
      [
        'Acompanhe o processo',
        'Você sabe o que esperar em cada etapa, do primeiro contato à entrega ou realização.'
      ]
    ],
    ctaTitulo: 'Não sabe por onde começar? <em>Conte a sua ideia.</em>',
    ctaLead: 'A gente ajuda a encontrar o serviço que combina com o seu momento.'
  },
  assinatura: {
    titulo: 'Assinatura floral | Capim Urbano',
    descricao: 'Assinatura Floral Capim Urbano: todo mês um novo arranjo de flores desidratadas, com uma cor e uma causa. Contrato anual com troca mensal, de 1 a 3 arranjos por mês.',
    h1: 'Todo mês uma cor. <em>Todo mês uma causa.</em>',
    nota: 'Flores desidratadas para transformar a rotina dos ambientes com beleza, significado e praticidade.',
    bannerAlt: 'Composição de estúdio com arranjos de flores desidratadas em tons de creme, vinho e dourado',
    conceitoTitulo: 'Uma decoração que acompanha o <em>tempo.</em>',
    conceitoTexto: [
      'A Assinatura Floral Capim Urbano é um serviço de decoração recorrente com arranjos de flores desidratadas.',
      'A cada mês, uma nova composição chega ao seu espaço, trazendo uma paleta de cores diferente e uma atmosfera renovada.'
    ],
    conceitoDestaque: 'Mais do que decorar, é criar uma experiência contínua: cada mês apresenta uma cor, uma intenção e uma nova maneira de transformar o ambiente.',
    conceitoAlt: 'Arranjo de flores desidratadas em tons de vinho, creme e amarelo',
    calendarioTitulo: 'Doze meses. Novas cores e <em>intenções.</em>',
    calendarioTexto: 'As paletas são inspiradas nas campanhas de conscientização e nas causas sociais presentes no calendário ao longo do ano.',
    calendarioRotulo: 'Alguns exemplos do calendário',
    meses: [['Setembro', 'Amarelo'], ['Outubro', 'Rosa'], ['Novembro', 'Azul']],
    passosTitulo: 'Uma experiência simples, com cuidado em <em>cada etapa.</em>',
    passos: [
      ['Contratação', 'A assinatura é feita por meio de contrato anual.'],
      ['Calendário', 'A cada mês, uma paleta temática orienta a criação do arranjo.'],
      ['Entrega e troca', 'Levamos a nova composição até o seu espaço e recolhemos a anterior.'],
      ['Renovação', 'O ambiente recebe novas cores, texturas e uma atmosfera renovada.']
    ],
    trocaTitulo: 'Um novo arranjo, o mesmo <em>cuidado.</em>',
    trocaTexto: 'No período combinado, a Capim Urbano faz a renovação do arranjo: entregamos a nova composição e recolhemos o arranjo anterior.',
    trocaMedida: 'Arranjos para vasos de 20 × 10 cm',
    trocaAnterior: 'Arranjo anterior',
    trocaNova: 'Nova composição',
    trocaAlts: [
      'Arranjo de flores desidratadas vinho num vaso branco com etiqueta Capim Urbano',
      'Arranjo de flores desidratadas em tons de creme e laranja num vaso branco texturizado'
    ],
    cuidadosTitulo: 'Beleza que pede <em>pouco.</em>',
    cuidadosTexto: 'Os arranjos são feitos com flores desidratadas, que não precisam de água e pedem pouca manutenção.',
    cuidadosRotulo: 'Cuidados simples',
    cuidados: [
      'Mantenha em local seco e arejado',
      'Evite sol direto e umidade',
      'Não regue nem borrife água',
      'Evite manusear flores e hastes com frequência'
    ],
    cuidadosFecho: 'Praticidade para a rotina. Beleza para todos os dias.',
    planosTitulo: 'Um ano de renovação <em>floral.</em>',
    planosContrato: 'Contrato anual: a assinatura tem duração de 12 meses.',
    planosValor: 'Valor mensal',
    planos: [
      [
        'Plano 1',
        '1 arranjo floral desidratado por mês',
        'R$ 98,00',
        'Oi, Capim Urbano! Tenho interesse no Plano 1 da assinatura floral (1 arranjo por mês).'
      ],
      [
        'Plano 2',
        '2 arranjos florais desidratados por mês',
        'R$ 176,00',
        'Oi, Capim Urbano! Tenho interesse no Plano 2 da assinatura floral (2 arranjos por mês).'
      ],
      [
        'Plano 3',
        '3 arranjos florais desidratados por mês',
        'R$ 254,00',
        'Oi, Capim Urbano! Tenho interesse no Plano 3 da assinatura floral (3 arranjos por mês).'
      ]
    ],
    planosEscolher: 'Quero este plano',
    verPlanos: 'Ver os planos',
    ctaTitulo: 'Seu espaço merece florescer o ano <em>inteiro.</em>',
    ctaLead: 'Leve mais cor, significado e beleza para o seu ambiente. Peça mais informações pelo WhatsApp.',
    ctaBotao: 'Pedir informações'
  },
  eternizacao: {
    titulo: 'Eternização de flores | Capim Urbano',
    descricao: 'Eternização de flores da Capim Urbano: preservação afetiva de buquês, presentes e flores de momentos especiais.',
    migalha: 'Eternização',
    h1: 'Flores que guardaram um momento também podem <em>guardar forma.</em>',
    nota: 'Preservação para flores com valor afetivo: buquês, presentes, cerimônias, despedidas e datas que merecem permanência.',
    fotoAlt: 'Quadro com buquê de flores brancas e folhagens preservado em moldura de acrílico, apoiado numa superfície clara',
    galeriaTitulo: 'Peças que saíram do <em>ateliê.</em>',
    galeriaAlts: [
      'Rosas creme preservadas com laço branco num quadro de moldura branca',
      'Buquê de flores claras e folhas verdes preservado num quadro de moldura branca',
      'Quadro com flores coloridas preservadas exposto num cavalete de madeira'
    ],
    h2: 'Um registro delicado do que foi <em>vivido.</em>',
    texto: [
      'O ateliê recebe flores frescas ou já separadas para um processo de desidratação e composição. O resultado pode virar quadro, arranjo, objeto decorativo ou outra solução definida em conversa.',
      'Como cada flor responde ao tempo de um jeito, a avaliação inicial é parte importante do cuidado. Quanto antes as flores chegarem, melhor.'
    ],
    chips: ['Buquê de casamento', 'Flores de presente', 'Cerimônias', 'Homenagens'],
    passosTitulo: 'Um processo feito com <em>calma.</em>',
    passos: [
      ['Recebimento', 'Você conta a história das flores e envia fotos para a avaliação inicial.'],
      ['Preservação', 'As flores passam por desidratação e seleção conforme estado, espécie e resultado esperado.'],
      ['Composição', 'O ateliê cria a peça final com linguagem natural, afetiva e fiel à memória.']
    ],
    ctaTitulo: 'Tem flores que gostaria de <em>preservar?</em>',
    ctaLead: 'Envie uma foto e conte a história delas. A avaliação começa por aí.',
    ctaBotao: 'Solicitar avaliação'
  },
  oficinas: {
    titulo: 'Oficinas florais | Capim Urbano',
    descricao: 'Oficinas florais da Capim Urbano: experiências com flores desidratadas para empresas, marcas, eventos e grupos.',
    migalha: 'Oficinas',
    h1: 'Uma experiência que floresce <em>conexões</em> e memórias.',
    nota: 'Mais do que montar arranjos, a oficina cria uma pausa sensorial para desacelerar, despertar a criatividade e transformar um encontro comum em lembrança afetiva.',
    organizar: 'Organizar uma oficina',
    verFormatos: 'Ver formatos',
    galeria: 'Oficina floral em ação',
    galeriaAlts: [
      'Participantes trabalhando com flores desidratadas ao redor de uma mesa de oficina',
      'Flores desidratadas, ramos e materiais sobre a mesa durante uma oficina',
      'Grupo de participantes reunido com as peças florais feitas na oficina'
    ],
    frase: 'Não entregamos apenas flores. Entregamos a <em>alegria do processo.</em>',
    publicosTitulo: 'Para empresas, marcas, eventos e <em>encontros especiais.</em>',
    publicos: [
      [
        'Corporativo & equipes',
        'Empresas, consultórios, construtoras e imobiliárias que buscam valorizar colaboradores e cuidar de verdade das pessoas.'
      ],
      [
        'Varejo & relacionamento',
        'Lojas, clínicas, salões e marcas que querem encantar clientes com ações de fidelização de alto valor percebido.'
      ],
      [
        'Eventos & datas',
        'Lançamentos, feiras, encontros e datas comemorativas que pedem uma experiência estética e memorável.'
      ]
    ],
    beneficiosTitulo: 'Bem-estar, criatividade e <em>vínculo.</em>',
    beneficiosTexto: 'Ao final, cada participante leva para casa a própria criação. Toda vez que olhar para aquele arranjo, vai lembrar do cuidado que recebeu.',
    beneficios: [
      'Reduz o estresse pelo contato com a natureza',
      'Estimula a criatividade de forma leve e prática',
      'Gera interação genuína entre as pessoas',
      'Cria momentos bonitos para registro e redes sociais',
      'Mostra uma marca que cuida de gente',
      'Deixa uma lembrança física que continua depois do evento'
    ],
    formatosTitulo: 'Escolha o formato que combina com o <em>encontro.</em>',
    formatos: [
      ['Arranjos 180 graus', 'Oficina de arranjos 180 graus'],
      ['Guirlanda', 'Oficina de guirlanda'],
      ['Arranjos no vaso', 'Oficina de arranjos no vaso'],
      ['Escapulários', 'Oficina de escapulários']
    ],
    passosTitulo: 'Zero preocupação para <em>quem contrata.</em>',
    passos: [
      ['Preparação', 'Levamos flores, ferramentas e todos os insumos da atividade prática.'],
      ['Experiência guiada', 'Orientação acolhedora e especializada para cada participante durante a montagem.'],
      ['O presente', 'Cada pessoa leva sua criação para decorar a casa ou presentear alguém especial.']
    ],
    passosNota: 'Mínimo de 10 participantes. A oficina não inclui alimentos, bebidas ou locação do espaço: o contratante disponibiliza o ambiente, com mesas e cadeiras para todos.',
    conduzAlt: 'Juliana Luque, fundadora e designer floral da Capim Urbano',
    conduzTitulo: 'Quem conduz: <em>Juliana Luque.</em>',
    conduzTexto: [
      'Fundadora e designer floral da Capim Urbano, Juliana une sensibilidade estética, criatividade e sofisticação em um trabalho autoral com flores, arte botânica e decoração afetiva.',
      'Com experiência em imagem, moda e comunicação, conduz a oficina de forma acolhedora, clara e adaptada ao perfil de cada grupo.'
    ],
    ctaTitulo: 'Vamos criar uma experiência floral para o seu <em>grupo?</em>',
    ctaLead: 'Conte a data, o número de pessoas e o objetivo do encontro.',
    ctaBotao: 'Pedir uma proposta'
  },
  contato: {
    titulo: 'Contato | Capim Urbano',
    descricao: 'Fale com a Capim Urbano pelo WhatsApp ou Instagram sobre assinatura floral, eternização de flores e oficinas florais.',
    h1: 'Vamos conversar sobre flores, espaços e <em>memórias?</em>',
    nota: 'O atendimento é pelo WhatsApp, de forma próxima e personalizada. O ateliê não tem loja aberta ao público; encontros presenciais são combinados com antecedência.',
    whatsappTexto: '(48) 99176-5295 · o caminho mais rápido',
    local: 'Tubarão · SC',
    localTexto: 'Projetos, encomendas e experiências sob consulta',
    topicosTitulo: 'Já sabe o que procura? <em>Vá direto ao assunto.</em>',
    topicos: ['Assinatura floral', 'Eternização', 'Oficinas'],
    comecar: 'Começar conversa'
  }
};

const en = {
  meta: {
    ogLocale: 'en_US',
    telefone: '+55 (48) 99176-5295'
  },
  comum: {
    pular: 'Skip to content',
    inicioRotulo: 'Capim Urbano, home page',
    navRotulo: 'Main navigation',
    abrirMenu: 'Open menu',
    linguas: 'Language',
    voceEstaEm: 'You are here',
    carimbo: 'Capim Urbano Herbarium · Tubarão · SC · ',
    menu: {
      inicio: 'Home',
      servicos: 'Services',
      assinatura: 'Subscription',
      eternizacao: 'Preservation',
      oficinas: 'Workshops',
      conversar: "Let's talk"
    },
    servicos: { assinatura: 'Floral subscription', eternizacao: 'Flower preservation', oficinas: 'Floral workshops' },
    rodape: {
      texto: 'Dried flowers in original compositions, made in Tubarão, Santa Catarina, Brazil. <em>Plant beauty, harvest joy.</em>',
      servicos: 'Services',
      conversar: "Let's talk",
      whatsapp: 'WhatsApp',
      local: 'Tubarão · SC · Brazil',
      marca: 'Capim Urbano Ateliê Floral',
      assinatura: 'Made with care, flower by flower.'
    },
    instagram: 'See the atelier on Instagram',
    conversarWhatsapp: 'Chat on WhatsApp',
    whatsapp: {
      servico: "Hi, Capim Urbano! I'd like to talk about a floral service.",
      qualServico: "Hi, Capim Urbano! I'd like help choosing the right service.",
      assinatura: "Hi, Capim Urbano! I'm interested in the floral subscription.",
      eternizacao: "Hi, Capim Urbano! I'd like to know more about flower preservation.",
      oficina: "Hi, Capim Urbano! I'd like to organize a floral workshop."
    }
  },
  inicio: {
    titulo: 'Capim Urbano | Dried flower atelier in Tubarão, Brazil',
    descricao: 'Dried flower atelier in Tubarão (SC, Brazil): floral subscriptions, flower preservation and floral workshops.',
    lema: 'plant beauty, harvest joy',
    linha1: 'Flowers to',
    linha2: '<em>inhabit</em> time.',
    lead: 'Original dried flower compositions for spaces, memories, gifts and gatherings. Made by hand, with presence and intention.',
    conhecer: 'Explore the services',
    falar: 'Chat on WhatsApp',
    heroAlt: 'Studio composition with dried flower arrangements in cream, wine and gold tones around a wooden chair',
    selo: 'Nature, preserved',
    seloTexto: 'Flowers that stay with you for much longer, without losing their poetry.',
    varalLead: 'Drag the line, tap a photo or use the arrows.',
    rolar: 'Scroll to step inside',
    varalRotulo: 'Photos from the atelier',
    varal: [
      [
        'Floral cone',
        'Dried flowers in orange and brown tones in a cone',
        'Arrangement of dried flowers in orange and brown tones in a cone with a tag'
      ],
      [
        'Workshop table',
        'Flowers and materials set out for making',
        'Dried flowers, stems and materials on the table during a workshop'
      ],
      [
        'Preserved flowers',
        'Frame with preserved flowers on an easel',
        'Frame with colorful preserved flowers displayed on a wooden easel'
      ],
      [
        'Terracotta vase',
        'Terracotta ceramic vase with grass dyed burnt orange',
        'Terracotta ceramic vase with grass dyed burnt orange'
      ],
      ['Wreath workshop', 'Wreath workshop', 'Wreath workshop'],
      [
        'End of the workshop',
        'Participants with the pieces they made',
        'Group of participants together with the floral pieces made at the workshop'
      ],
      ['180-degree arrangement', '180-degree arrangement workshop', '180-degree arrangement workshop'],
      ['Scapulars', 'Scapular workshop', 'Scapular workshop']
    ],
    manifesto: 'A dried flower is not a still flower. It holds <em>texture, memory, form and presence.</em>',
    fundadora: 'Juliana Luque, founder and floral designer',
    servicosTitulo: 'Three ways to bring <em>flowers</em> into your story.',
    servicosLead: 'Every project starts with a conversation: you bring the intention, the atelier takes care of form, materials and details.',
    servicos: {
      assinatura: {
        para: 'to transform spaces',
        texto: 'Every month, a new dried flower arrangement arrives at your space, with a palette inspired by the causes on the calendar. We deliver the new composition and collect the previous one.',
        pontos: ['Annual contract, monthly swaps', '1 to 3 arrangements a month'],
        link: 'Discover the subscription',
        alt: 'Sprig of light dried flowers in a small glass bottle'
      },
      eternizacao: {
        para: 'to preserve stories',
        texto: 'Wedding bouquets, flowers from a gift or a farewell. We preserve meaningful flowers and turn them into a one-of-a-kind piece, honoring the traces of each memory.',
        pontos: ['Initial assessment from photos', 'Frame, arrangement or decorative object'],
        link: 'See how it works',
        alt: 'Frame with a preserved bouquet of white flowers and foliage in an acrylic case, resting on a light surface'
      },
      oficinas: {
        para: 'to create connections',
        texto: 'A sensory pause for companies, events and groups: technique, creativity and the joy of taking home something made with your own hands.',
        pontos: ['From 10 participants', 'All materials brought by the atelier'],
        link: 'Explore the workshops',
        alt: 'Participants working with dried flowers around a workshop table'
      }
    },
    atelieTitulo: 'The atelier comes to <em>your story.</em>',
    atelieTexto: [
      'Capim Urbano was born in Tubarão as the first florist in town dedicated to dried flowers. Today the atelier works through projects, commissions and experiences, with no storefront open to the public.',
      'Every client gets personal attention: each idea is shaped in conversation, from the first sketch to delivery.'
    ],
    atelieAssinatura: 'plant beauty,<br>harvest joy.',
    atelieAlt: 'Juliana Luque, founder of Capim Urbano, holding a dried flower bouquet',
    instaTitulo: 'Everyday life at the atelier, <em>flower by flower.</em>',
    instaLead: 'Behind the scenes, new compositions, workshops and commissions that found a home. Follow along on Instagram.',
    ctaTitulo: 'What story would you like to tell with <em>flowers?</em>',
    ctaLead: "Tell us your idea, even if it's still just a feeling. We'll find the best path together."
  },
  servicos: {
    titulo: 'Floral services | Capim Urbano',
    descricao: 'Floral subscriptions, flower preservation and workshops: find the Capim Urbano experience that suits your moment.',
    h1: 'Flowers for the space, the memory and the <em>gathering.</em>',
    nota: 'Three paths, one language: dried flowers, handwork and attention to every detail.',
    indice: 'Capim Urbano services',
    itens: {
      assinatura: 'A color every month, a cause every month: a new dried arrangement in your space, swapped monthly.',
      eternizacao: 'Bouquets and meaningful flowers turned into an original piece, so the memory stays present.',
      oficinas: 'Guided experiences for companies, events and groups who want to slow down and create together.'
    },
    passosTitulo: 'From your intention to the finished piece.',
    passos: [
      [
        'Tell us what you imagine',
        'A practical need, a memory, an event or just a feeling you would like to create.'
      ],
      ['Receive a proposal', 'Format, materials, timeline and investment defined according to the project.'],
      [
        'Follow the process',
        'You know what to expect at every stage, from the first contact to delivery or the event itself.'
      ]
    ],
    ctaTitulo: 'Not sure where to start? <em>Tell us your idea.</em>',
    ctaLead: "We'll help you find the service that suits your moment."
  },
  assinatura: {
    titulo: 'Floral subscription | Capim Urbano',
    descricao: 'Capim Urbano Floral Subscription: a new dried flower arrangement every month, with a color and a cause. Annual contract with monthly swaps, from 1 to 3 arrangements a month.',
    h1: 'A color every month. <em>A cause every month.</em>',
    nota: 'Dried flowers that bring beauty, meaning and ease to the everyday life of a space.',
    bannerAlt: 'Studio composition with dried flower arrangements in cream, wine and gold tones',
    conceitoTitulo: 'Decor that keeps pace with <em>time.</em>',
    conceitoTexto: [
      'The Capim Urbano Floral Subscription is a recurring decor service with dried flower arrangements.',
      'Every month a new composition arrives at your space, bringing a different color palette and a renewed atmosphere.'
    ],
    conceitoDestaque: 'More than decorating, it is an ongoing experience: each month brings a color, an intention and a new way to transform the space.',
    conceitoAlt: 'Dried flower arrangement in wine, cream and yellow tones',
    calendarioTitulo: 'Twelve months. New colors and <em>intentions.</em>',
    calendarioTexto: 'The palettes are inspired by the awareness campaigns and social causes on the calendar throughout the year.',
    calendarioRotulo: 'A few examples from the calendar',
    meses: [['September', 'Yellow'], ['October', 'Pink'], ['November', 'Blue']],
    passosTitulo: 'A simple experience, with care at <em>every step.</em>',
    passos: [
      ['Sign-up', 'The subscription is set up with an annual contract.'],
      ['Calendar', 'Each month, a themed palette guides the arrangement.'],
      ['Delivery and swap', 'We bring the new composition to your space and collect the previous one.'],
      ['Renewal', 'The space gets new colors, textures and a renewed atmosphere.']
    ],
    trocaTitulo: 'A new arrangement, the same <em>care.</em>',
    trocaTexto: 'On the agreed date, Capim Urbano renews the arrangement: we deliver the new composition and collect the previous one.',
    trocaMedida: 'Arrangements for 20 × 10 cm vases',
    trocaAnterior: 'Previous arrangement',
    trocaNova: 'New composition',
    trocaAlts: [
      'Wine-colored dried flower arrangement in a white vase with a Capim Urbano tag',
      'Dried flower arrangement in cream and orange tones in a textured white vase'
    ],
    cuidadosTitulo: 'Beauty that asks for <em>little.</em>',
    cuidadosTexto: 'The arrangements are made with dried flowers, which need no water and very little upkeep.',
    cuidadosRotulo: 'Simple care',
    cuidados: [
      'Keep in a dry, airy place',
      'Avoid direct sun and humidity',
      'Do not water or mist',
      'Avoid handling flowers and stems often'
    ],
    cuidadosFecho: 'Easy for your routine. Beautiful every day.',
    planosTitulo: 'A year of floral <em>renewal.</em>',
    planosContrato: 'Annual contract: the subscription lasts 12 months.',
    planosValor: 'Monthly price',
    planos: [
      [
        'Plan 1',
        '1 dried flower arrangement a month',
        'R$ 98.00',
        "Hi, Capim Urbano! I'm interested in Plan 1 of the floral subscription (1 arrangement a month)."
      ],
      [
        'Plan 2',
        '2 dried flower arrangements a month',
        'R$ 176.00',
        "Hi, Capim Urbano! I'm interested in Plan 2 of the floral subscription (2 arrangements a month)."
      ],
      [
        'Plan 3',
        '3 dried flower arrangements a month',
        'R$ 254.00',
        "Hi, Capim Urbano! I'm interested in Plan 3 of the floral subscription (3 arrangements a month)."
      ]
    ],
    planosEscolher: 'I want this plan',
    verPlanos: 'See the plans',
    ctaTitulo: 'Your space deserves to bloom all year <em>round.</em>',
    ctaLead: 'Bring more color, meaning and beauty to your space. Ask us for more information on WhatsApp.',
    ctaBotao: 'Ask for information'
  },
  eternizacao: {
    titulo: 'Flower preservation | Capim Urbano',
    descricao: 'Capim Urbano flower preservation: heartfelt preservation of bouquets, gifts and flowers from special moments.',
    migalha: 'Preservation',
    h1: 'Flowers that held a moment can also <em>hold their form.</em>',
    nota: 'Preservation for flowers with sentimental value: bouquets, gifts, ceremonies, farewells and dates that deserve to last.',
    fotoAlt: 'Frame with a preserved bouquet of white flowers and foliage in an acrylic case, resting on a light surface',
    galeriaTitulo: 'Pieces that left the <em>atelier.</em>',
    galeriaAlts: [
      'Cream roses preserved with a white bow in a white shadow-box frame',
      'Bouquet of light flowers and green leaves preserved in a white shadow-box frame',
      'Frame with colorful preserved flowers displayed on a wooden easel'
    ],
    h2: 'A delicate record of what was <em>lived.</em>',
    texto: [
      'The atelier receives fresh or already set-aside flowers for drying and composition. The result can become a frame, an arrangement, a decorative object or another solution agreed in conversation.',
      'Since every flower responds to time in its own way, the initial assessment is an important part of the care. The sooner the flowers arrive, the better.'
    ],
    chips: ['Wedding bouquet', 'Gifted flowers', 'Ceremonies', 'Tributes'],
    passosTitulo: 'A process done with <em>care.</em>',
    passos: [
      ['Receiving', 'You tell us the story of the flowers and send photos for the initial assessment.'],
      [
        'Preservation',
        'The flowers are dried and selected according to their condition, species and the desired result.'
      ],
      ['Composition', 'The atelier creates the final piece in a natural, heartfelt language, true to the memory.']
    ],
    ctaTitulo: 'Do you have flowers you would like to <em>preserve?</em>',
    ctaLead: 'Send a photo and tell us their story. The assessment starts there.',
    ctaBotao: 'Request an assessment'
  },
  oficinas: {
    titulo: 'Floral workshops | Capim Urbano',
    descricao: 'Capim Urbano floral workshops: dried flower experiences for companies, brands, events and groups.',
    migalha: 'Workshops',
    h1: 'An experience where <em>connections</em> and memories bloom.',
    nota: 'More than putting arrangements together, the workshop creates a sensory pause to slow down, spark creativity and turn an ordinary gathering into a fond memory.',
    organizar: 'Organize a workshop',
    verFormatos: 'See formats',
    galeria: 'Floral workshop in action',
    galeriaAlts: [
      'Participants working with dried flowers around a workshop table',
      'Dried flowers, stems and materials on the table during a workshop',
      'Group of participants together with the floral pieces made at the workshop'
    ],
    frase: "We don't just deliver flowers. We deliver the <em>joy of the process.</em>",
    publicosTitulo: 'For companies, brands, events and <em>special gatherings.</em>',
    publicos: [
      [
        'Corporate & teams',
        'Companies, practices, builders and real estate agencies that want to value their people and truly care for them.'
      ],
      [
        'Retail & relationships',
        'Shops, clinics, salons and brands that want to delight customers with high-value loyalty experiences.'
      ],
      [
        'Events & dates',
        'Launches, fairs, gatherings and celebrations that call for a beautiful, memorable experience.'
      ]
    ],
    beneficiosTitulo: 'Well-being, creativity and <em>connection.</em>',
    beneficiosTexto: 'At the end, every participant takes their own creation home. Each time they look at that arrangement, they will remember the care they received.',
    beneficios: [
      'Reduces stress through contact with nature',
      'Sparks creativity in a light, hands-on way',
      'Creates genuine interaction between people',
      'Makes beautiful moments for photos and social media',
      'Shows a brand that cares about people',
      'Leaves a physical keepsake that lasts beyond the event'
    ],
    formatosTitulo: 'Choose the format that suits the <em>gathering.</em>',
    formatos: [
      ['180-degree arrangements', '180-degree arrangement workshop'],
      ['Wreath', 'Wreath workshop'],
      ['Vase arrangements', 'Vase arrangement workshop'],
      ['Scapulars', 'Scapular workshop']
    ],
    passosTitulo: 'No worries for <em>whoever books it.</em>',
    passos: [
      ['Preparation', 'We bring the flowers, tools and every supply for the hands-on activity.'],
      ['Guided experience', 'Warm, expert guidance for each participant throughout the session.'],
      ['The keepsake', 'Each person takes their creation home to decorate or to give to someone special.']
    ],
    passosNota: 'Minimum of 10 participants. The workshop does not include food, drinks or venue rental: the client provides the space, with tables and chairs for everyone.',
    conduzAlt: 'Juliana Luque, founder and floral designer of Capim Urbano',
    conduzTitulo: 'Led by <em>Juliana Luque.</em>',
    conduzTexto: [
      'Founder and floral designer of Capim Urbano, Juliana brings together aesthetic sensitivity, creativity and sophistication in original work with flowers, botanical art and heartfelt decor.',
      'With a background in image, fashion and communication, she leads each workshop in a warm, clear way, adapted to every group.'
    ],
    ctaTitulo: 'Shall we create a floral experience for your <em>group?</em>',
    ctaLead: 'Tell us the date, the number of people and the goal of the gathering.',
    ctaBotao: 'Request a proposal'
  },
  contato: {
    titulo: 'Contact | Capim Urbano',
    descricao: 'Talk to Capim Urbano on WhatsApp or Instagram about floral subscriptions, flower preservation and floral workshops.',
    h1: 'Shall we talk about flowers, spaces and <em>memories?</em>',
    nota: 'We assist you on WhatsApp, in a close and personal way. The atelier has no storefront open to the public; in-person meetings are arranged in advance.',
    whatsappTexto: '+55 (48) 99176-5295 · the fastest way',
    local: 'Tubarão · SC · Brazil',
    localTexto: 'Projects, commissions and experiences by appointment',
    topicosTitulo: 'Know what you are looking for? <em>Get straight to it.</em>',
    topicos: ['Floral subscription', 'Preservation', 'Workshops'],
    comecar: 'Start a chat'
  }
};

const es = {
  meta: {
    ogLocale: 'es_LA',
    telefone: '+55 (48) 99176-5295'
  },
  comum: {
    pular: 'Saltar al contenido',
    inicioRotulo: 'Capim Urbano, página de inicio',
    navRotulo: 'Navegación principal',
    abrirMenu: 'Abrir menú',
    linguas: 'Idioma',
    voceEstaEm: 'Estás en',
    carimbo: 'Herbario Capim Urbano · Tubarão · SC · ',
    menu: {
      inicio: 'Inicio',
      servicos: 'Servicios',
      assinatura: 'Suscripción',
      eternizacao: 'Preservación',
      oficinas: 'Talleres',
      conversar: 'Conversemos'
    },
    servicos: { assinatura: 'Suscripción floral', eternizacao: 'Preservación de flores', oficinas: 'Talleres florales' },
    rodape: {
      texto: 'Flores secas en composiciones de autor, creadas en Tubarão, Santa Catarina, Brasil. <em>Sembrar belleza, cosechar alegría.</em>',
      servicos: 'Servicios',
      conversar: 'Conversemos',
      whatsapp: 'WhatsApp',
      local: 'Tubarão · SC · Brasil',
      marca: 'Capim Urbano Ateliê Floral',
      assinatura: 'Hecho con cariño, flor por flor.'
    },
    instagram: 'Ver el atelier en Instagram',
    conversarWhatsapp: 'Conversar por WhatsApp',
    whatsapp: {
      servico: '¡Hola, Capim Urbano! Quiero conversar sobre un servicio floral.',
      qualServico: '¡Hola, Capim Urbano! Quiero saber qué servicio es el indicado para mí.',
      assinatura: '¡Hola, Capim Urbano! Me interesa la suscripción floral.',
      eternizacao: '¡Hola, Capim Urbano! Quiero saber sobre la preservación de flores.',
      oficina: '¡Hola, Capim Urbano! Quiero organizar un taller floral.'
    }
  },
  inicio: {
    titulo: 'Capim Urbano | Atelier de flores secas en Tubarão, Brasil',
    descricao: 'Atelier de flores secas en Tubarão (SC, Brasil): suscripción floral, preservación de flores y talleres florales.',
    lema: 'sembrar belleza, cosechar alegría',
    linha1: 'Flores para',
    linha2: '<em>habitar</em> el tiempo.',
    lead: 'Composiciones de autor con flores secas para espacios, recuerdos, regalos y encuentros. Hechas a mano, con presencia e intención.',
    conhecer: 'Conocer los servicios',
    falar: 'Escribir por WhatsApp',
    heroAlt: 'Composición de estudio con arreglos de flores secas en tonos crema, vino y dorado alrededor de una silla de madera',
    selo: 'Naturaleza preservada',
    seloTexto: 'Flores que acompañan la vida por mucho más tiempo, sin perder la poesía.',
    varalLead: 'Arrastra el tendedero, toca una foto o usa las flechas.',
    rolar: 'Desliza para entrar al atelier',
    varalRotulo: 'Fotos del atelier',
    varal: [
      [
        'Cono floral',
        'Flores secas en tonos naranja y marrón en un cono',
        'Arreglo de flores secas en tonos naranja y marrón en un cono con etiqueta'
      ],
      [
        'Mesa de taller',
        'Flores y materiales listos para crear',
        'Flores secas, ramas y materiales sobre la mesa durante un taller'
      ],
      [
        'Flores eternizadas',
        'Cuadro con flores preservadas en el caballete',
        'Cuadro con flores de colores preservadas expuesto en un caballete de madera'
      ],
      [
        'Florero de terracota',
        'Florero de cerámica de terracota con pasto teñido de naranja quemado',
        'Florero de cerámica de terracota con pasto teñido de naranja quemado'
      ],
      ['Taller de corona', 'Taller de corona floral', 'Taller de corona floral'],
      [
        'Fin del taller',
        'Participantes con las piezas que crearon',
        'Grupo de participantes reunido con las piezas florales hechas en el taller'
      ],
      ['Arreglo 180 grados', 'Taller de arreglos 180 grados', 'Taller de arreglos 180 grados'],
      ['Escapularios', 'Taller de escapularios', 'Taller de escapularios']
    ],
    manifesto: 'La flor seca no es una flor quieta. Guarda <em>textura, memoria, forma y presencia.</em>',
    fundadora: 'Juliana Luque, fundadora y diseñadora floral',
    servicosTitulo: 'Tres maneras de llevar <em>flores</em> a tu historia.',
    servicosLead: 'Cada proyecto empieza con una conversación: tú traes la intención, el atelier cuida la forma, los materiales y los detalles.',
    servicos: {
      assinatura: {
        para: 'para transformar ambientes',
        texto: 'Cada mes llega a tu espacio un nuevo arreglo de flores secas, con una paleta inspirada en las causas del calendario. Entregamos la nueva composición y retiramos la anterior.',
        pontos: ['Contrato anual, con cambio mensual', 'De 1 a 3 arreglos por mes'],
        link: 'Conocer la suscripción',
        alt: 'Ramita de flores secas claras en una botellita de vidrio'
      },
      eternizacao: {
        para: 'para preservar historias',
        texto: 'Ramos de novia, flores de un regalo o de una despedida. Preservamos flores con valor afectivo y las transformamos en una pieza única, respetando las huellas de cada recuerdo.',
        pontos: ['Evaluación inicial por fotos', 'Cuadro, arreglo u objeto decorativo'],
        link: 'Conocer el proceso',
        alt: 'Cuadro con un ramo de flores blancas y follaje preservado en un marco de acrílico, apoyado sobre una superficie clara'
      },
      oficinas: {
        para: 'para crear conexiones',
        texto: 'Una pausa sensorial para empresas, eventos y grupos: técnica, creatividad y la alegría de llevar a casa algo hecho con tus propias manos.',
        pontos: ['Desde 10 participantes', 'Todo el material lo lleva el atelier'],
        link: 'Explorar los talleres',
        alt: 'Participantes trabajando con flores secas alrededor de una mesa de taller'
      }
    },
    atelieTitulo: 'El atelier va hasta <em>tu historia.</em>',
    atelieTexto: [
      'Capim Urbano nació en Tubarão como la primera florería de la ciudad especializada en flores secas. Hoy el atelier crea a través de proyectos, encargos y experiencias, sin local abierto al público.',
      'La atención es personalizada: cada idea se construye conversando, desde el primer boceto hasta la entrega.'
    ],
    atelieAssinatura: 'sembrar belleza,<br>cosechar alegría.',
    atelieAlt: 'Juliana Luque, fundadora de Capim Urbano, sosteniendo un ramo de flores secas',
    instaTitulo: 'El día a día del atelier, <em>flor por flor.</em>',
    instaLead: 'Detrás de escena, nuevas composiciones, talleres y encargos que encontraron un hogar. Síguenos en Instagram.',
    ctaTitulo: '¿Qué historia quieres contar con <em>flores?</em>',
    ctaLead: 'Cuéntanos tu idea, aunque todavía sea solo un sentimiento. Juntos encontramos el mejor camino.'
  },
  servicos: {
    titulo: 'Servicios florales | Capim Urbano',
    descricao: 'Suscripción floral, preservación de flores y talleres: encuentra la experiencia Capim Urbano ideal para tu momento.',
    h1: 'Flores para el espacio, el recuerdo y el <em>encuentro.</em>',
    nota: 'Tres caminos con un mismo lenguaje: flores secas, trabajo a mano y atención a cada detalle.',
    indice: 'Servicios de Capim Urbano',
    itens: {
      assinatura: 'Cada mes un color, cada mes una causa: un nuevo arreglo de flores secas en tu espacio, con cambio mensual.',
      eternizacao: 'Ramos y flores con valor afectivo transformados en una pieza de autor, para que el recuerdo siga presente.',
      oficinas: 'Experiencias guiadas para empresas, eventos y grupos que quieren bajar el ritmo y crear juntos.'
    },
    passosTitulo: 'De tu intención a la pieza final.',
    passos: [
      [
        'Cuéntanos lo que imaginas',
        'Una necesidad práctica, un recuerdo, un evento o solo una sensación que te gustaría crear.'
      ],
      ['Recibe una propuesta', 'Formato, materiales, plazo e inversión definidos según el contexto del proyecto.'],
      [
        'Acompaña el proceso',
        'Sabes qué esperar en cada etapa, desde el primer contacto hasta la entrega o realización.'
      ]
    ],
    ctaTitulo: '¿No sabes por dónde empezar? <em>Cuéntanos tu idea.</em>',
    ctaLead: 'Te ayudamos a encontrar el servicio que va con tu momento.'
  },
  assinatura: {
    titulo: 'Suscripción floral | Capim Urbano',
    descricao: 'Suscripción Floral Capim Urbano: cada mes un nuevo arreglo de flores secas, con un color y una causa. Contrato anual con cambio mensual, de 1 a 3 arreglos por mes.',
    h1: 'Cada mes un color. <em>Cada mes una causa.</em>',
    nota: 'Flores secas para transformar la rutina de los ambientes con belleza, significado y practicidad.',
    bannerAlt: 'Composición de estudio con arreglos de flores secas en tonos crema, vino y dorado',
    conceitoTitulo: 'Una decoración que acompaña el <em>tiempo.</em>',
    conceitoTexto: [
      'La Suscripción Floral Capim Urbano es un servicio de decoración recurrente con arreglos de flores secas.',
      'Cada mes llega a tu espacio una nueva composición, con una paleta de colores diferente y una atmósfera renovada.'
    ],
    conceitoDestaque: 'Más que decorar, es crear una experiencia continua: cada mes trae un color, una intención y una nueva manera de transformar el ambiente.',
    conceitoAlt: 'Arreglo de flores secas en tonos vino, crema y amarillo',
    calendarioTitulo: 'Doce meses. Nuevos colores e <em>intenciones.</em>',
    calendarioTexto: 'Las paletas se inspiran en las campañas de concientización y las causas sociales presentes en el calendario a lo largo del año.',
    calendarioRotulo: 'Algunos ejemplos del calendario',
    meses: [['Septiembre', 'Amarillo'], ['Octubre', 'Rosa'], ['Noviembre', 'Azul']],
    passosTitulo: 'Una experiencia sencilla, con cuidado en <em>cada etapa.</em>',
    passos: [
      ['Contratación', 'La suscripción se hace mediante un contrato anual.'],
      ['Calendario', 'Cada mes, una paleta temática guía la creación del arreglo.'],
      ['Entrega y cambio', 'Llevamos la nueva composición a tu espacio y retiramos la anterior.'],
      ['Renovación', 'El ambiente recibe nuevos colores, texturas y una atmósfera renovada.']
    ],
    trocaTitulo: 'Un nuevo arreglo, el mismo <em>cuidado.</em>',
    trocaTexto: 'En la fecha acordada, Capim Urbano renueva el arreglo: entregamos la nueva composición y retiramos el arreglo anterior.',
    trocaMedida: 'Arreglos para floreros de 20 × 10 cm',
    trocaAnterior: 'Arreglo anterior',
    trocaNova: 'Nueva composición',
    trocaAlts: [
      'Arreglo de flores secas color vino en un florero blanco con etiqueta Capim Urbano',
      'Arreglo de flores secas en tonos crema y naranja en un florero blanco con textura'
    ],
    cuidadosTitulo: 'Belleza que pide <em>poco.</em>',
    cuidadosTexto: 'Los arreglos se hacen con flores secas, que no necesitan agua y piden poco mantenimiento.',
    cuidadosRotulo: 'Cuidados sencillos',
    cuidados: [
      'Mantener en un lugar seco y ventilado',
      'Evitar el sol directo y la humedad',
      'No regar ni rociar agua',
      'Evitar manipular flores y tallos con frecuencia'
    ],
    cuidadosFecho: 'Practicidad para la rutina. Belleza para todos los días.',
    planosTitulo: 'Un año de renovación <em>floral.</em>',
    planosContrato: 'Contrato anual: la suscripción dura 12 meses.',
    planosValor: 'Valor mensual',
    planos: [
      [
        'Plan 1',
        '1 arreglo de flores secas por mes',
        'R$ 98,00',
        '¡Hola, Capim Urbano! Me interesa el Plan 1 de la suscripción floral (1 arreglo por mes).'
      ],
      [
        'Plan 2',
        '2 arreglos de flores secas por mes',
        'R$ 176,00',
        '¡Hola, Capim Urbano! Me interesa el Plan 2 de la suscripción floral (2 arreglos por mes).'
      ],
      [
        'Plan 3',
        '3 arreglos de flores secas por mes',
        'R$ 254,00',
        '¡Hola, Capim Urbano! Me interesa el Plan 3 de la suscripción floral (3 arreglos por mes).'
      ]
    ],
    planosEscolher: 'Quiero este plan',
    verPlanos: 'Ver los planes',
    ctaTitulo: 'Tu espacio merece florecer todo el <em>año.</em>',
    ctaLead: 'Lleva más color, significado y belleza a tu ambiente. Pide más información por WhatsApp.',
    ctaBotao: 'Pedir información'
  },
  eternizacao: {
    titulo: 'Preservación de flores | Capim Urbano',
    descricao: 'Preservación de flores de Capim Urbano: conservación afectiva de ramos, regalos y flores de momentos especiales.',
    migalha: 'Preservación',
    h1: 'Las flores que guardaron un momento también pueden <em>guardar su forma.</em>',
    nota: 'Preservación para flores con valor afectivo: ramos, regalos, ceremonias, despedidas y fechas que merecen permanecer.',
    fotoAlt: 'Cuadro con un ramo de flores blancas y follaje preservado en un marco de acrílico, apoyado sobre una superficie clara',
    galeriaTitulo: 'Piezas que salieron del <em>atelier.</em>',
    galeriaAlts: [
      'Rosas crema preservadas con lazo blanco en un cuadro de marco blanco',
      'Ramo de flores claras y hojas verdes preservado en un cuadro de marco blanco',
      'Cuadro con flores de colores preservadas expuesto en un caballete de madera'
    ],
    h2: 'Un registro delicado de lo <em>vivido.</em>',
    texto: [
      'El atelier recibe flores frescas o ya separadas para un proceso de secado y composición. El resultado puede ser un cuadro, un arreglo, un objeto decorativo u otra solución definida conversando.',
      'Como cada flor responde al tiempo a su manera, la evaluación inicial es una parte importante del cuidado. Cuanto antes lleguen las flores, mejor.'
    ],
    chips: ['Ramo de novia', 'Flores de regalo', 'Ceremonias', 'Homenajes'],
    passosTitulo: 'Un proceso hecho con <em>calma.</em>',
    passos: [
      ['Recepción', 'Nos cuentas la historia de las flores y envías fotos para la evaluación inicial.'],
      ['Preservación', 'Las flores se secan y se seleccionan según su estado, especie y el resultado esperado.'],
      ['Composición', 'El atelier crea la pieza final con un lenguaje natural, afectivo y fiel al recuerdo.']
    ],
    ctaTitulo: '¿Tienes flores que te gustaría <em>preservar?</em>',
    ctaLead: 'Envía una foto y cuéntanos su historia. La evaluación empieza ahí.',
    ctaBotao: 'Solicitar una evaluación'
  },
  oficinas: {
    titulo: 'Talleres florales | Capim Urbano',
    descricao: 'Talleres florales de Capim Urbano: experiencias con flores secas para empresas, marcas, eventos y grupos.',
    migalha: 'Talleres',
    h1: 'Una experiencia que hace florecer <em>conexiones</em> y recuerdos.',
    nota: 'Más que armar arreglos, el taller crea una pausa sensorial para bajar el ritmo, despertar la creatividad y convertir un encuentro común en un recuerdo afectivo.',
    organizar: 'Organizar un taller',
    verFormatos: 'Ver formatos',
    galeria: 'Taller floral en acción',
    galeriaAlts: [
      'Participantes trabajando con flores secas alrededor de una mesa de taller',
      'Flores secas, ramas y materiales sobre la mesa durante un taller',
      'Grupo de participantes reunido con las piezas florales hechas en el taller'
    ],
    frase: 'No entregamos solo flores. Entregamos la <em>alegría del proceso.</em>',
    publicosTitulo: 'Para empresas, marcas, eventos y <em>encuentros especiales.</em>',
    publicos: [
      [
        'Corporativo y equipos',
        'Empresas, consultorios, constructoras e inmobiliarias que buscan valorar a sus colaboradores y cuidar de verdad a las personas.'
      ],
      [
        'Comercio y relación con clientes',
        'Tiendas, clínicas, salones y marcas que quieren encantar a sus clientes con acciones de fidelización de alto valor percibido.'
      ],
      [
        'Eventos y fechas',
        'Lanzamientos, ferias, encuentros y fechas especiales que piden una experiencia estética y memorable.'
      ]
    ],
    beneficiosTitulo: 'Bienestar, creatividad y <em>vínculo.</em>',
    beneficiosTexto: 'Al final, cada participante se lleva a casa su propia creación. Cada vez que mire ese arreglo, recordará el cuidado que recibió.',
    beneficios: [
      'Reduce el estrés gracias al contacto con la naturaleza',
      'Estimula la creatividad de forma ligera y práctica',
      'Genera una interacción genuina entre las personas',
      'Crea momentos bonitos para fotos y redes sociales',
      'Muestra una marca que cuida a la gente',
      'Deja un recuerdo físico que sigue después del evento'
    ],
    formatosTitulo: 'Elige el formato que va con el <em>encuentro.</em>',
    formatos: [
      ['Arreglos de 180 grados', 'Taller de arreglos de 180 grados'],
      ['Corona floral', 'Taller de corona floral'],
      ['Arreglos en florero', 'Taller de arreglos en florero'],
      ['Escapularios', 'Taller de escapularios']
    ],
    passosTitulo: 'Cero preocupaciones para <em>quien contrata.</em>',
    passos: [
      ['Preparación', 'Llevamos flores, herramientas y todos los insumos de la actividad práctica.'],
      ['Experiencia guiada', 'Orientación cálida y especializada para cada participante durante el armado.'],
      ['El regalo', 'Cada persona se lleva su creación para decorar su casa o regalar a alguien especial.']
    ],
    passosNota: 'Mínimo de 10 participantes. El taller no incluye comida, bebidas ni alquiler del espacio: quien contrata ofrece el lugar, con mesas y sillas para todos.',
    conduzAlt: 'Juliana Luque, fundadora y diseñadora floral de Capim Urbano',
    conduzTitulo: 'Quién lo guía: <em>Juliana Luque.</em>',
    conduzTexto: [
      'Fundadora y diseñadora floral de Capim Urbano, Juliana une sensibilidad estética, creatividad y sofisticación en un trabajo de autor con flores, arte botánico y decoración afectiva.',
      'Con experiencia en imagen, moda y comunicación, guía el taller de forma cálida, clara y adaptada a cada grupo.'
    ],
    ctaTitulo: '¿Creamos una experiencia floral para tu <em>grupo?</em>',
    ctaLead: 'Cuéntanos la fecha, la cantidad de personas y el objetivo del encuentro.',
    ctaBotao: 'Pedir una propuesta'
  },
  contato: {
    titulo: 'Contacto | Capim Urbano',
    descricao: 'Habla con Capim Urbano por WhatsApp o Instagram sobre suscripción floral, preservación de flores y talleres florales.',
    h1: '¿Conversamos sobre flores, espacios y <em>recuerdos?</em>',
    nota: 'La atención es por WhatsApp, de forma cercana y personalizada. El atelier no tiene local abierto al público; los encuentros presenciales se coordinan con anticipación.',
    whatsappTexto: '+55 (48) 99176-5295 · el camino más rápido',
    local: 'Tubarão · SC · Brasil',
    localTexto: 'Proyectos, encargos y experiencias a pedido',
    topicosTitulo: '¿Ya sabes lo que buscas? <em>Ve directo al tema.</em>',
    topicos: ['Suscripción floral', 'Preservación', 'Talleres'],
    comecar: 'Iniciar conversación'
  }
};

export const SITE = { 'pt-BR': ptBR, en, es };
export const siteDe = (lingua) => SITE[lingua] || ptBR;
