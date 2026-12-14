// Textes PT — au plus près des mots portugais de Marta (vidéos de novembre 2026).
import type { Content } from "./fr";

const pt: Content = {
  nav: {
    home: "Início",
    services: "Serviços",
    about: "Quem somos",
    method: "O nosso método",
    why: "Porquê nós",
    compare: "Recursos",
    jobs: "Recrutamento",
    quote: "Pedir um orçamento",
    menu: "Menu",
    close: "Fechar",
    skip: "Ir para o conteúdo",
    language: "Idioma",
  },
  footer: {
    rights: "BestCall 2026 • Todos os direitos reservados",
    company: "Unipessoal, Lda. Portugal",
    legal: "Aviso legal",
  },
  languages: ["Français", "Português", "English", "Español", "Italiano", "Deutsch", "Türkçe"],
  form: {
    name: "O seu nome e apelido",
    email: "O seu e-mail",
    phone: "O seu telefone",
    company: "Nome da sua empresa",
    project: "O seu projeto em poucas palavras",
    job: "Cargo pretendido",
    cv: "O seu currículo",
    cover: "Carta de motivação",
    message: "Alguma mensagem a acrescentar?",
    optional: "(opcional)",
    consent:
      "Os seus dados são tratados com o objetivo de responder aos seus pedidos de informação. Para mais informações sobre o tratamento dos seus dados e o exercício dos seus direitos, consulte os <a href=\"{legal}\">Termos e Condições de Utilização</a>.",
    sendQuote: "Enviar o seu pedido",
    sendJob: "Enviar a sua candidatura",
  },
  pages: {
    home: {
      title: "BestCall | Call center francófono em Portugal",
      description:
        "Conselheiros dedicados à sua empresa, a partir de Portugal, em 7 idiomas. A partir de um conselheiro, teste de 30 dias sem compromisso.",
      h1Seo: "BestCall, call center francófono em Portugal:",
      pill: "Call center francófono · Portugal",
      heroA: "A sua voz,",
      heroB: "levada pela BestCall.",
      intro: "Conselheiros dedicados à sua empresa. Os seus clientes não sentem a diferença.",
      ctaQuote: "Pedir um orçamento",
      ctaWho: "Conhecer a BestCall",
      stats: [
        { value: "7", label: "idiomas" },
        { value: "16", label: "conselheiros" },
        { value: "30 d", label: "de teste sem compromisso" },
      ],
      trustTitle: "Confiam-nos a sua voz",
      whyEyebrow: "Porquê a BestCall",
      whyTitle: "Pequena, e de propósito.",
      pillars: [
        { title: "Conselheiros dedicados", text: "Sempre os mesmos, nos mesmos horários, formados à sua marca." },
        { title: "A fundadora contactável", text: "Fala diretamente com a Marta. Sem intermediários." },
        { title: "A partir de um conselheiro", text: "Um pequeno volume é bem-vindo. A sua equipa cresce consigo." },
      ],
      founderEyebrow: "A fundadora",
      founderQuote: "«A quantidade não faz a qualidade.»",
      founderText: "Quase 25 anos em call centers, em Portugal e em França. A Marta criou a BestCall para fazer de outra forma.",
      signature: "Marta Alves",
      signatureRole: "Fundadora da BestCall",
      founderLink: "A sua história",
      proofEyebrow: "O nosso primeiro cliente",
      proofTitle: "Wengo, há 3 anos",
      proofBeforeLabel: "No início",
      proofBefore: ["2 conselheiros", "1 idioma", "Apoio ao cliente"],
      proofAfterLabel: "Hoje",
      proofAfter: ["3 idiomas", "Chamadas de entrada e de saída", "E-mails"],
      testimonial:
        "O atendimento ao cliente é uma alavanca para o desenvolvimento do volume de negócios! Na BestCall, encontrará perfis apaixonados, curiosos e ágeis.",
      testimonialAuthor: "Anne-Fleur, diretora, MyBestPro (Wengo)",
      startTitle: "Começar, de forma simples",
      start: [
        { title: "Escreve-nos", text: "A Marta responde em 48 horas." },
        { title: "Formamos a sua equipa", text: "No terreno em 2 a 4 semanas." },
        { title: "Testa durante 30 dias", text: "Sem compromisso, com um balanço." },
      ],
      ctaTitle: "Vamos falar do seu projeto.",
      ctaText: "Resposta em 48 horas, pela Marta.",
      ctaBtn: "Pedir um orçamento",
    },

    services: {
      title: "Externalização do serviço ao cliente em 7 idiomas | BestCall",
      description:
        "Serviço ao cliente, chamadas de saída, marcação de reuniões, cobrança amigável: conselheiros dedicados a partir de Portugal, a partir de um conselheiro.",
      h1: "Os nossos serviços",
      sub: "Conselheiros dedicados, formados à sua maneira de fazer.",
      btn: "Pedir um orçamento",
      servicesTitle: "O que fazemos",
      items: [
        { title: "Serviço de apoio ao cliente", text: "Chamadas de entrada e e-mails. Um acolhimento personalizado, nunca decorado." },
        { title: "Chamadas de saída e marcações", text: "Relances, inscrições, marcação de reuniões. Chamadas úteis, sobre contactos que conhece." },
        { title: "Cobrança amigável", text: "Sempre o amigável primeiro. Firme se for preciso, sempre profissional." },
        { title: "Retenção", text: "Escutar, perceber a verdadeira necessidade, propor a solução certa." },
      ],
      refuse: "Nem vendas forçadas, nem ficheiros comprados, nem promessas impossíveis.",
      stepsTitle: "Como funciona",
      steps: [
        { title: "A sua necessidade", text: "Resposta em 48 horas." },
        { title: "O recrutamento", text: "Teste de língua validado por si." },
        { title: "A formação", text: "Equipa no terreno em 2 a 4 semanas." },
        { title: "O teste", text: "30 dias, sem compromisso." },
      ],
      whyTitle: "Em resumo",
      why: [
        { value: "7", title: "idiomas", text: "FR, PT, EN, ES, IT, DE, TR." },
        { value: "1", title: "conselheiro para começar", text: "A sua equipa cresce com os seus resultados." },
        { value: "30", title: "dias de teste", text: "Sem compromisso." },
      ],
      compareText: "Equipa interna ou externalização? <a href=\"{compare}\">Compare os dois modelos</a>.",
      quoteBtn: "Pedir um orçamento",
      faqTitle: "Perguntas frequentes",
      faq: [
        { q: "É preciso um compromisso longo?", a: ["Não. Começa com um teste de 30 dias, sem compromisso."] },
        { q: "Os meus conselheiros trabalham para outros clientes?", a: ["As suas horas são só suas: sempre os mesmos conselheiros, nos mesmos horários."] },
        { q: "Onde trabalham os conselheiros?", a: ["Em teletrabalho, com um PC fornecido pela BestCall. O acompanhamento é diário."] },
        { q: "Como é faturado o serviço?", a: ["À hora de produção, ou ao ato quando a missão o permite. Orçamento personalizado."] },
      ],
      moreBtn: "Outra pergunta?",
    },

    about: {
      title: "Quem somos? | BestCall, fundada por Marta Alves",
      description:
        "A BestCall foi criada por Marta Alves depois de quase 25 anos em call centers, em Portugal e em França. 16 conselheiros, à escala humana.",
      eyebrow: "Quem somos",
      h1: "«Sou pequenina, mas quero ser qualitativa.»",
      sub: "Marta Alves, fundadora da BestCall.",
      storyTitle: "Uma história nascida de uma necessidade real",
      story: [
        "Quase 25 anos em call centers: conselheira, supervisora, manager, depois piloto do serviço cliente na Wengo. Quando o prestador deixou de encontrar conselheiros lusófonos para as noites e os fins de semana, a Marta criou a BestCall.",
        "É ela que forma cada novo conselheiro e acompanha os resultados de perto.",
      ],
      storyQuote: "Dirijo as minhas colaboradoras como sempre gostei que me tivessem dirigido a mim.",
      signature: "Marta Alves",
      signatureRole: "Fundadora da BestCall",
      photoAlt: "Marta Alves, fundadora da BestCall",
      originsTitle: "Portugal e o francês",
      origins: [
        "Nascida em Portugal, em França há 16 anos. Em Portugal encontram-se conselheiros francófonos de uma qualidade tremenda, muitas vezes trilingues.",
      ],
      wordsTitle: "As nossas palavras",
      wordsLead: "",
      words: [
        { no: "Teleoperador", yes: "Conselheiro", why: "Um conselheiro orienta e ajuda." },
        { no: "Plateau", yes: "Equipa", why: "Não gerimos um plateau." },
        { no: "Prestador", yes: "Parceiro", why: "Fazemos-lhe chegar a voz dos seus clientes." },
      ],
      refuseTitle: "O que recusamos",
      refuse: [
        "Vendas forçadas",
        "Chamadas sobre ficheiros comprados",
        "Promessas que não podemos cumprir",
        "Crescer só por crescer",
      ],
      teamTitle: "16 conselheiros, uma verdadeira equipa",
      team: [
        "Em teletrabalho, mas nunca sozinhos: ajudamo-nos, e pedir ajuda é a regra. Um erro resolve-se primeiro para o cliente, depois em privado.",
      ],
      teamStoryTitle: "",
      teamStory: "",
      teamQuote: "«A qualidade não parte com um conselheiro. A qualidade é da BestCall.»",
      ctaBtn: "Pedir um orçamento",
    },

    method: {
      title: "O nosso método e a nossa tecnologia | BestCall",
      description:
        "Recrutamento, formação pela fundadora, dupla escuta, formação contínua e análise com a Graam: o método BestCall.",
      eyebrow: "O nosso método",
      h1: "Não é o que se diz, é a maneira como se diz.",
      sub: "Recrutar, formar, acompanhar, analisar.",
      stepsTitle: "Seis etapas",
      steps: [
        { title: "Recrutar", text: "Pelo à-vontade na comunicação, mais do que pela experiência." },
        { title: "Testar consigo", text: "O teste de língua é validado por si." },
        { title: "Formar", text: "Pela Marta, de 2 horas a 5 dias consoante a missão." },
        { title: "Escutar desde o 1.º dia", text: "Dupla escuta no arranque." },
        { title: "Acompanhar", text: "Escutas e feedback em voz alta, todas as semanas." },
        { title: "Analisar para agir", text: "Os números servem para fazer evoluir a equipa." },
      ],
      timeline: [
        { value: "2–4 sem.", label: "para uma nova equipa" },
        { value: "3 meses", label: "para falar como o cliente" },
        { value: "6 meses", label: "para total autonomia" },
      ],
      dedicatedTitle: "Uma equipa realmente dedicada",
      dedicated: [
        "Sempre os mesmos conselheiros, nos mesmos horários. As suas horas são só suas.",
      ],
      toolsEyebrow: "Tecnologia",
      toolsTitle: "O humano, ajudado pelas ferramentas",
      tools: [
        "As nossas chamadas passam pela <strong>Graam</strong>, uma telefonia cloud que nos permite analisar depressa e agir.",
        "A IA ajuda-nos a planear e a formar. Não substitui a conversa: um cliente zangado ou preocupado precisa de uma pessoa.",
      ],
      graamLink: "Conhecer a Graam",
      graamAlt: "Interface da telefonia cloud Graam",
      quote: "Quanto mais a IA avançar, mais o humano estará lá no momento que conta.",
      ctaBtn: "Pedir um orçamento",
    },

    why: {
      title: "Porquê escolher a BestCall para o seu call center?",
      description:
        "Conselheiros dedicados, fundadora contactável, a partir de um conselheiro, teste de 30 dias: o que distingue a BestCall.",
      h1: "Porquê a BestCall?",
      sub: "«Tem razão em comparar. Pergunte ao outro quem vai responder aos seus clientes daqui a seis meses.»",
      btn: "O que nos distingue",
      cards: [
        { title: "Conselheiros dedicados", text: "As mesmas pessoas, que conhecem a sua casa." },
        { title: "Fundadora contactável", text: "Sem gestor de conta entre nós." },
        { title: "A partir de um conselheiro", text: "Os grandes atores começam nos 20 postos." },
        { title: "Parceiro", text: "Fazemos-lhe chegar o que dizem os seus clientes." },
        { title: "Formação contínua", text: "A qualidade constrói-se todos os dias." },
        { title: "Teste de 30 dias", text: "Sem compromisso." },
      ],
      philoTitle: "A nossa convicção",
      philoLead: "O serviço ao cliente deve ser a prioridade: são os seus clientes que fazem a sua empresa crescer.",
      philo: [
        "Quem liga deve sentir que está a ligar para a sua empresa, e não para um call center. E uma chamada mal atendida custa muito mais do que a diferença de preço.",
      ],
      compareText: "Equipa interna ou externalização? <a href=\"{compare}\">Compare os dois modelos</a>.",
      quoteBtn: "Pedir um orçamento",
      testiTitle: "Confiam em nós",
      testiSub: "",
      testimonial: [
        "“A Marta e a sua equipa trabalham para nós há três anos, em todas as áreas do relacionamento com o cliente - aquisição, retenção, atendimento, cobrança.",
        "O atendimento ao cliente é uma alavanca para o desenvolvimento do volume de negócios! Na BestCall, encontrará perfis apaixonados, curiosos e ágeis. Quer mais informações? Não hesite!”",
      ],
      author: "Anne-Fleur, diretora, MyBestPro (Wengo)",
      finalBtn: "Pedir um orçamento",
    },

    compare: {
      title: "Call center tradicional ou externalizado: qual escolher?",
      description:
        "Call center tradicional ou externalização nearshore? Compare custos, prazos, idiomas, tecnologia e conformidade RGPD para escolher o seu modelo.",
      eyebrow: "Comparativo",
      h1: "BestCall face ao call center tradicional: que modelo escolher?",
      summaryLabel: "Em resumo",
      summary:
        "Um call center tradicional assenta numa equipa interna: controlo direto, mas custos fixos elevados e arranque demorado. O modelo nearshore da BestCall externaliza a relação com o cliente a partir de Portugal, com faturação à hora, uma equipa no terreno em duas semanas a um mês, sete idiomas e cobertura 24h/7d. A escolha certa depende sobretudo dos seus volumes de chamadas, das suas necessidades linguísticas e da sua tolerância a custos fixos.",
      tocTitle: "Índice",
      toc: [
        "Dois modelos para uma mesma missão",
        "Tabela comparativa, critério a critério",
        "O que muda realmente em cada critério",
        "Quando cada modelo é a escolha certa",
        "5 perguntas a fazer",
        "Perguntas frequentes",
      ],
      intro: [
        "A relação com o cliente (apoio, prospeção, cobrança, reestruturação comercial) pode ser gerida de duas formas: internamente, com um call center tradicional, ou confiando a atividade a um prestador externo.",
        "Em França, a relação com o cliente continua a ser gerida maioritariamente internamente: a externalização representa cerca de um quarto da atividade dos centros de contacto (Xerfi, 2023). Os dois modelos coexistem e a escolha certa depende do contexto de cada empresa.",
        "As duas abordagens respondem à mesma necessidade, mas a sua estrutura de custos, rapidez de implementação e flexibilidade não têm comparação. Esta página compara os dois modelos sem citar prestadores concorrentes: a comparação incide sobre dois modos de organização, não sobre empresas. Descubra o detalhe das <a href=\"{services}\">nossas soluções de relação com o cliente externalizada</a>.",
      ],
      models: [
        {
          title: "O call center tradicional",
          text: [
            "Uma estrutura interna: a empresa recruta os seus consultores, forma-os, arrenda instalações, financia a sua infraestrutura telefónica e assegura ela própria a supervisão. O controlo hierárquico é direto e a integração na cultura da empresa é total. Em contrapartida, há custos fixos importantes, seja qual for o volume real.",
          ],
        },
        {
          title: "A externalização nearshore",
          text: [
            "Confiar a relação com o cliente a um prestador próximo geográfica e culturalmente. A BestCall opera a partir de Portugal (Amora, Seixal), com conselheiros em teletrabalho. Sem custos fixos de equipa interna: uma tarifa horária indexada à atividade real, com infraestrutura e supervisão já implementadas.",
            "O nearshore situa-se entre dois extremos: o call center nacional, próximo mas caro, e o offshore distante, económico mas culturalmente afastado e fora da UE. Portugal reúne proximidade europeia e um custo de mão de obra (custo para o empregador) inferior ao de França nos serviços administrativos e de apoio, onde se incluem os call centers (Eurostat, 2025).",
            "Para compreender a nossa filosofia, consulte <a href=\"{why}\">porquê escolher a BestCall</a>.",
          ],
        },
      ],
      tableEyebrow: "Tabela comparativa",
      tableTitle: "Os dois modelos, critério a critério",
      tableHead: ["Critério", "Call center tradicional", "Externalização nearshore (BestCall)"],
      rows: [
        ["Modelo de custos", "Custos fixos elevados: recrutamento, formação, instalações, supervisão, tecnologia, encargos sociais", "Faturação à hora, custos variáveis indexados à atividade real"],
        ["Prazo de arranque", "Várias semanas a vários meses", "Uma equipa no terreno em duas semanas a um mês"],
        ["Escalabilidade", "Lenta: cada aumento de carga implica um novo ciclo de recrutamento", "Rápida, para cima e para baixo, sem reorganização interna"],
        ["Idiomas", "Geralmente 1 a 2 idiomas, limitados ao mercado de trabalho local", "7 idiomas: francês, português, inglês, espanhol, italiano, alemão, turco"],
        ["Canais", "Muitas vezes centrados na voz", "Telefone (inbound / outbound), e-mail, chat em direto e redes sociais"],
        ["Horários", "Amplitude limitada pela organização interna e pelo custo das equipas noturnas", "24h/7d"],
        ["Tecnologia", "A financiar e manter internamente (telefonia, supervisão, reporting)", "Infraestrutura cloud incluída, com a central telefónica cloud Graam"],
        ["Integração com ferramentas", "Depende do sistema de informação interno; projetos de integração muitas vezes pesados", "Compatível com a maioria dos CRM do mercado: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM; fluxos de trabalho adaptados aos processos do cliente"],
        ["Enquadramento jurídico", "Sob a responsabilidade plena e total da empresa", "Prestador estabelecido na UE (Portugal)"],
        ["Localização", "Nas instalações da empresa, no território nacional", "Sede em Portugal (Amora, Seixal), conselheiros em teletrabalho"],
        ["Compromisso contratual", "Estrutura duradoura: contratos sem termo, arrendamentos, equipamento amortizado ao longo de vários anos", "Modelo flexível, sem compromisso de longo prazo imposto"],
        ["Gestão e controlo", "Controlo direto, supervisão de proximidade", "Supervisão assegurada pelo prestador, com reporting e adaptação dos processos ao cliente"],
        ["Experiência", "Variável consoante a empresa", "Equipa dirigida por profissionais com mais de 25 anos de experiência acumulada em relação com o cliente"],
      ],
      analysisEyebrow: "Análise",
      analysisTitle: "O que muda realmente em cada critério",
      analysis: [
        {
          title: "Custos: fixos contra variáveis",
          text: [
            "É a diferença estrutural. Um call center interno transforma a relação com o cliente num centro de custos fixos: os salários e os encargos chegam todos os meses, quer o telefone toque ou não. A externalização à hora converte esses custos fixos em custos variáveis, alinhados com os volumes reais. Para uma atividade sazonal ou em crescimento, a diferença de risco financeiro é importante.",
            "O modo de faturação conta tanto como o montante. Uma tarifa horária indexada ao tempo de produção real dos consultores, a Hora de Produção do Agente (HPA), verifica-se linha a linha, enquanto uma avença mensal global torna a despesa difícil de associar à atividade. A BestCall fatura à hora de produção, sem avenças opacas.",
          ],
          note: "Com uma equipa interna, a massa salarial e os encargos são devidos mesmo quando o volume baixa. Com a faturação à hora, a despesa acompanha a atividade real, para cima e para baixo.",
        },
        {
          title: "Prazo de arranque",
          text: [
            "Montar uma equipa interna exige recrutar, formar, equipar e rodar os consultores: um ciclo que se conta em semanas, muitas vezes em meses. Um prestador que já dispõe das equipas, da tecnologia e dos procedimentos põe uma equipa no terreno muito mais depressa: na BestCall, em duas semanas a um mês. Esta rapidez conta no lançamento de um produto, num pico de atividade imprevisto ou na retoma de um serviço deficiente.",
          ],
        },
        {
          title: "Cobertura linguística",
          text: [
            "Um call center interno está limitado pelo seu mercado de trabalho local: recrutar consultores nativos em cinco ou seis idiomas no mesmo local é difícil e caro. O modelo nearshore da BestCall cobre sete idiomas (francês, português, inglês, espanhol, italiano, alemão, turco) a partir de um mesmo dispositivo, o que permite abordar vários mercados europeus sem multiplicar as implantações.",
          ],
        },
        {
          title: "Tecnologia e integração",
          text: [
            "Com um call center tradicional, a telefonia, a supervisão e o reporting têm de ser financiados e mantidos internamente. O modelo externalizado inclui essa infraestrutura: a BestCall apoia-se na central telefónica cloud Graam e é compatível com os principais CRM do mercado (Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM). As equipas internas e externas trabalham nas mesmas ferramentas, como um único serviço.",
          ],
        },
        {
          title: "Conformidade e segurança",
          text: [
            "A proteção de dados continua a ser um desafio nos dois modelos. Internamente, a empresa assume sozinha a responsabilidade. Na externalização, partilha-a com o seu prestador, enquadrado por um contrato de subcontratação conforme ao RGPD.",
            "Um prestador estabelecido em Portugal está diretamente sujeito ao RGPD, uma vez que o país faz parte da União Europeia. Com um call center offshore fora da UE, qualquer transferência de dados para um país terceiro tem ainda de ser enquadrada.",
          ],
        },
      ],
      midCta: "Quer estimar o custo de um serviço externalizado para a sua atividade?",
      ctaBtn: "Pedir um orçamento gratuito",
      decisionEyebrow: "Ajuda à decisão",
      decisionTitle: "Quando cada modelo é a escolha certa",
      tradTitle: "O tradicional continua pertinente se…",
      trad: [
        "os seus volumes de chamadas são muito baixos e estáveis;",
        "a sua atividade é monolingue, num único fuso horário;",
        "precisa de um controlo hierárquico direto no dia a dia;",
        "os seus consultores têm de estar fisicamente integrados nas outras equipas;",
        "restrições regulamentares internas impõem um tratamento no local.",
      ],
      nearTitle: "A externalização nearshore vence se…",
      near: [
        "os seus volumes são variáveis, sazonais ou em forte crescimento;",
        "precisa de vários idiomas europeus;",
        "quer converter custos fixos em custos variáveis;",
        "tem de estar operacional rapidamente;",
        "procura uma cobertura horária alargada (noite, fim de semana, 24h/7d);",
        "não quer investir numa infraestrutura telefónica.",
      ],
      bothTitle: "E se a resposta fosse os dois?",
      both: "Muitas empresas não escolhem: mantêm uma pequena equipa interna para as chamadas de alto valor (clientes estratégicos, processos técnicos, temas sensíveis) e confiam a um prestador o primeiro nível, os excedentes e os picos sazonais. Este modelo híbrido associa o controlo dos casos críticos à flexibilidade de custos no volume. A BestCall também intervém nesta configuração, em complemento de uma equipa interna.",
      methodEyebrow: "Método",
      methodTitle: "Como escolher: 5 perguntas a fazer",
      questions: [
        { q: "Os meus volumes são estáveis ou variáveis?", a: "Quanto mais variam, mais vantajoso é o modelo à hora." },
        { q: "Preciso de vários idiomas?", a: "A partir de dois idiomas, uma equipa interna torna-se rapidamente difícil de dimensionar." },
        { q: "Que parte de custos fixos estou disposto a suportar?", a: "A externalização reduz esses custos, em troca de um controlo menos direto." },
        { q: "Em que prazo tenho de estar operacional?", a: "Duas semanas a um mês com a BestCall, muitas vezes vários meses internamente." },
        { q: "A infraestrutura telefónica faz parte do meu core business?", a: "Se não, mantê-la internamente raramente é rentável." },
      ],
      methodOutro:
        "Seja qual for o modelo escolhido, o seu sucesso depende sobretudo da gestão: indicadores definidos desde o início, audições regulares de chamadas e um interlocutor dedicado do lado do prestador.",
      methodologyEyebrow: "Metodologia",
      methodology:
        "Este comparativo baseia-se nas práticas correntes do setor da relação com o cliente e no modelo operacional da BestCall: faturação à hora, implantação em Portugal, sete idiomas, infraestrutura cloud. Nenhum prestador concorrente é citado pelo nome: a comparação incide sobre dois modelos de organização. Os elementos próprios da BestCall são verificáveis nas nossas páginas <a href=\"{services}\">Serviços e soluções</a> e <a href=\"{legal}\">Aviso legal</a>.",
      faqEyebrow: "Perguntas frequentes",
      faqTitle: "O que as empresas nos perguntam",
      faq: [
        { q: "Qual é a diferença entre um call center tradicional e um call center externalizado?", a: "Um call center tradicional é gerido internamente: a empresa recruta, forma e supervisiona os seus consultores e financia a sua infraestrutura. Um call center externalizado confia esta atividade a um prestador, com uma faturação indexada à atividade real e não a custos fixos." },
        { q: "A externalização de um call center está em conformidade com o RGPD?", a: "Pode estar: a empresa que externaliza continua responsável pelo tratamento e deve enquadrar o seu prestador com um contrato de subcontratação conforme ao RGPD. Um prestador estabelecido na União Europeia, como em Portugal, está diretamente sujeito ao RGPD; com um prestador fora da UE, qualquer transferência de dados tem ainda de ser enquadrada." },
        { q: "Quanto tempo é preciso para lançar um serviço externalizado?", a: "Na BestCall, entre duas semanas e um mês. O prestador já dispõe das equipas, da tecnologia e dos procedimentos; não há ciclo de recrutamento nem implementação técnica a cargo do cliente." },
        { q: "É possível integrar um call center externalizado no nosso CRM?", a: "Sim, sem dificuldade. As soluções BestCall são compatíveis com a maioria das ferramentas do mercado: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM e muitas outras. Os fluxos de trabalho são adaptados aos processos internos do cliente." },
        { q: "Em que idiomas a BestCall assegura a relação com o cliente?", a: "Em sete idiomas: francês, português, inglês, espanhol, italiano, alemão e turco." },
        { q: "O que é a externalização nearshore?", a: "É confiar a relação com o cliente a um prestador situado num país próximo geográfica e culturalmente. A BestCall opera a partir de Portugal, dentro da União Europeia. Nos serviços administrativos e de apoio, onde se incluem os call centers, o custo de mão de obra (custo para o empregador) em Portugal é inferior ao de França (Eurostat, 2025)." },
      ],
      finalTitle: "Dúvidas sobre o modelo adequado à sua atividade?",
    },

    jobs: {
      title: "Recrutamento call center em teletrabalho em Portugal | BestCall",
      description:
        "Junte-se à BestCall: conselheiro em teletrabalho, dedicado a um projeto, numa verdadeira equipa.",
      h1a: "Junta-te a",
      h1b: "uma verdadeira equipa",
      sub: "Em teletrabalho, dedicado a um projeto. O teu tempo não é cronometrado: trabalhamos na base da confiança.",
      lookTitle: "O que procuramos",
      look: [
        "O à-vontade na comunicação conta mais do que a experiência. Trazes a tua, nós acompanhamos-te.",
      ],
      perksTitle: "Na BestCall",
      perks: [
        "Um projeto dedicado, nos mesmos horários",
        "Uma formação, depois acompanhamento diário",
        "Uma equipa que se ajuda",
        "Uma fundadora disponível",
      ],
      signature: "Marta, fundadora",
      count: "1",
      countLabel: "oferta disponível",
      offer: {
        date: "Publicado em 13 de outubro de 2025",
        title: "Operador/a de Call Center (Inbound/Outbound)",
        facts: [
          ["Local de trabalho", "Teletrabalho"],
          ["Tipo de contrato", "Part-time ou tempo inteiro"],
          ["Disponibilidade", "Imediata"],
        ],
        more: "Saber mais",
        less: "Ver menos",
        intro: "A BestCall está à procura de operadores de call center para reforçar a sua equipa de atendimento inbound & outbound.",
        profileTitle: "Perfil",
        profile: "Se tens um perfil comercial / comunicativo e domínio de idiomas, esta oportunidade é para ti!",
        reqTitle: "Requisitos:",
        req: [
          "Fluência obrigatória em italiano, espanhol, francês ou turco.",
          "Boa capacidade comercial / comunicação e trabalho em equipa (mesmo à distância)",
          "Conhecimentos básicos de informática na ótica do utilizador",
        ],
        condTitle: "Condições:",
        cond: [
          "Trabalho 100% remoto (teletrabalho)",
          "Horário: segunda a sexta-feira",
          "Emprestamos computador portátil e equipamento necessário",
          "Regime de contrato inicial: Prestação de serviços",
        ],
        outro:
          "Se preenches os requisitos e queres integrar uma equipa dinâmica, preenche o formulário, ou envia o teu CV para <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>. Segue também as nossas ofertas no <a href=\"https://www.instagram.com/bestcallpt/\" target=\"_blank\" rel=\"noopener\">Instagram</a>.",
        apply: "Candidatar agora",
      },
      formTitle: "Candidatar-me",
      spontTitle: "Candidatura espontânea",
      spontSub: "Envia o teu CV: voltamos a falar contigo quando abrir um projeto na tua língua.",
      spontBtn: "Enviar o meu CV",
    },

    quote: {
      title: "Pedir um orçamento de call center | BestCall",
      description:
        "Descreva o seu projeto: Marta, fundadora da BestCall, responde em 48 horas. Teste de 30 dias sem compromisso.",
      h1: "Vamos falar do seu projeto",
      sub: "Resposta em 48 horas, pela Marta.",
      intro: "Bastam poucas palavras: os seus volumes, idiomas e horários.",
      nextTitle: "Depois",
      next: [
        "A Marta responde-lhe em 48 horas.",
        "Recebe uma proposta personalizada.",
        "Começa com um teste de 30 dias.",
      ],
      recruitTitle: "Procura emprego?",
      recruitText: "Recrutamos conselheiros em teletrabalho.",
      recruitSub: "",
      recruitBtn: "Ver o recrutamento",
    },

    legal: {
      title: "Aviso legal - BestCall",
      description: "Aviso legal do site bestcall.pt, editado pela BestCall Unipessoal, Lda.",
      h1: "Aviso legal",
      sections: [
        {
          text: [
            "O presente site, acessível no endereço bestcall.pt (o «Site»), é editado pela BestCall Unipessoal, com sede na Rua 1º de Maio, nº 101 – 1º C, 2845-125 Amora – Seixal – Setúbal, Portugal.",
            "NIPC: PT517355817",
            "Alojamento do site: GANDI SAS, sociedade por ações simplificada com capital de 630 000 €, com sede em 63-65 boulevard Masséna, 75013 Paris, França, registada no RCS de Paris sob o número 423 093 459.",
            "Telefone: (+33)6 20 17 54 31<br>E-mail: <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>",
          ],
        },
        {
          title: "Propriedade intelectual",
          text: [
            "Todos os conteúdos presentes neste site (textos, imagens, logótipos, grafismos) são propriedade exclusiva da BestCall Unipessoal, Lda., salvo indicação em contrário. Qualquer reprodução, representação, modificação ou exploração, total ou parcial, destes conteúdos, por qualquer meio, sem autorização escrita prévia da BestCall, é proibida e constitui contrafação.",
          ],
        },
        {
          title: "Recolha de dados",
          text: [
            "No âmbito da utilização deste site, a BestCall pode recolher dados pessoais através dos seus formulários:",
            "— <em>Formulário de contacto / pedido de orçamento</em>: nome, apelido, endereço de e-mail, número de telefone. Estes dados são tratados com o único objetivo de responder ao seu pedido de informação.",
            "— <em>Formulário de candidatura (recrutamento)</em>: nome, apelido, e-mail, telefone, cargo pretendido, CV e carta de motivação. Estes dados são tratados no âmbito dos nossos processos de recrutamento e conservados durante o processo e, posteriormente, por um período máximo de 2 anos na ausência de seguimento, salvo oposição da sua parte.",
            "Em todos os casos, os seus dados são recolhidos com o seu consentimento e conservados durante o tempo necessário ao tratamento do seu pedido, em conformidade com as obrigações legais aplicáveis. Nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD), tem direito de acesso, retificação, apagamento e oposição ao tratamento dos seus dados. Para exercer estes direitos, pode contactar-nos através do endereço <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>.",
          ],
        },
        {
          title: "Cookies",
          text: [
            "Este site utiliza cookies técnicos necessários ao seu bom funcionamento. Pode, a qualquer momento, configurar o seu navegador para recusar os cookies ou ser informado da sua instalação.",
          ],
        },
      ],
    },
  },
};

export default pt;
