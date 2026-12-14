// Textes FR — référence. Réécrits en décembre 2026 à partir des vidéos de Marta
// (voir les documents « memoire-site » du projet). Ne rien inventer : chiffres, clients, promesses.
// Dans les chaînes HTML, {services} {about} {method} {why} {compare} {jobs} {quote} {legal}
// sont remplacés automatiquement par l'URL de la page dans la bonne langue.

const fr = {
  nav: {
    home: "Accueil",
    services: "Services",
    about: "Qui sommes-nous",
    method: "Notre méthode",
    why: "Pourquoi nous ?",
    compare: "Ressources",
    jobs: "Recrutement",
    quote: "Demander un devis",
    menu: "Menu",
    close: "Fermer",
    skip: "Aller au contenu",
    language: "Langue",
  },
  footer: {
    rights: "BestCall 2026 • Tous droits réservés",
    company: "Unipessoal, Lda. Portugal",
    legal: "Mentions légales",
  },
  languages: ["Français", "Português", "English", "Español", "Italiano", "Deutsch", "Türkçe"],
  form: {
    name: "Votre nom et prénom",
    email: "Votre e-mail",
    phone: "Votre téléphone",
    company: "Nom de votre société",
    project: "Votre projet en quelques mots",
    job: "Poste recherché",
    cv: "Votre CV",
    cover: "Lettre de motivation",
    message: "Un petit mot à ajouter ?",
    optional: "(optionnel)",
    consent:
      "Vos données sont traitées afin de répondre à vos demandes d'information. Pour plus d'informations sur le traitement de vos données et l'exercice de vos droits, reportez-vous aux <a href=\"{legal}\">Conditions Générales d'Utilisation</a>.",
    sendQuote: "Envoyer votre demande",
    sendJob: "Envoyer votre candidature",
  },
  pages: {
    home: {
      title: "BestCall | Centre d'appel francophone au Portugal, à taille humaine",
      description:
        "BestCall porte la voix de votre entreprise au téléphone, depuis le Portugal : des conseillers dédiés, formés à votre marque, en 7 langues. Dès un conseiller, avec un essai de 30 jours.",
      welcome: "Bienvenue chez BestCall",
      h1: "BestCall, centre d'appel francophone au Portugal",
      pill: "7 langues · conseillers dédiés · dès 1 conseiller",
      heroA: "Votre voix,",
      heroB: "portée par BestCall.",
      script: "à taille humaine, depuis le Portugal",
      intro:
        "Quand vos clients appellent, ils ne doivent pas se rendre compte qu'ils parlent à un prestataire. Nos conseillers apprennent votre marque, vos procédures et votre façon de parler. Et ils restent sur votre projet.",
      partner: "Pour les PME qui veulent grandir, sans centre d'appel à l'esprit d'usine.",
      ctaWho: "Qui sommes-nous ?",
      ctaQuote: "Parler de mon projet",
      languagesTitle: "Nos conseillers parlent votre langue",
      stats: [
        { value: "7", label: "langues couvertes" },
        { value: "16", label: "conseillers dans l'équipe" },
        { value: "1", label: "conseiller suffit pour commencer" },
      ],
      painEyebrow: "Pourquoi BestCall existe",
      painTitle: "Ce que j'ai vu ailleurs, et que je refuse de faire",
      painLead:
        "J'ai passé près de 25 ans en centre d'appel. J'ai aussi été de l'autre côté, à piloter des prestataires pour un client. Voici ce que je ne voulais pas reproduire.",
      pains: [
        {
          title: "Une formation au départ, puis plus rien",
          text: "Un script, des objectifs, et le conseiller se débrouille. Chez nous, on investit plus dans la formation continue que dans la formation initiale.",
        },
        {
          title: "Un conseiller qui change tous les trois mois",
          text: "Et un client qui doit répéter son histoire à chaque appel. Vos conseillers restent sur votre projet, aux mêmes horaires.",
        },
        {
          title: "La faute rejetée sur les conseillers",
          text: "La faute n'est pas aux conseillers, elle est à celui qui leur donne les clés. Si quelque chose ne va pas, je le reconnais et j'arrive avec une solution.",
        },
        {
          title: "Un client réduit à un chiffre",
          text: "« Objectif atteint, point. » Derrière les chiffres, il y a une qualité qui se joue au quotidien, dans l'accompagnement et la communication.",
        },
      ],
      originEyebrow: "Notre histoire",
      originTitle: "« Pourquoi pas moi ? »",
      origin: [
        "BestCall est né d'un vrai besoin. J'étais pilote du service client chez Wengo, pour les marchés portugais et turc. Le prestataire de l'époque n'arrivait pas à trouver des conseillers lusophones pour les nuits et les week-ends.",
        "J'en ai parlé autour d'un café avec la dirigeante de Wengo, qui m'a fait confiance. Conseillère, superviseure, manager, pilote : j'avais occupé tous les postes d'un centre d'appel. Il ne me restait qu'à passer de l'autre côté.",
      ],
      signature: "Marta Alves",
      signatureRole: "Fondatrice de BestCall",
      originLink: "Lire notre histoire",
      methodEyebrow: "Comment on travaille",
      methodTitle: "Ce n'est pas ce qu'on dit, c'est la façon de le dire",
      steps: [
        { title: "Je recrute pour votre projet", text: "Je cherche d'abord l'aisance à communiquer. Le test de langue se fait avec vous." },
        { title: "Je forme moi-même l'équipe", text: "De deux heures à cinq jours selon la mission, puis une double écoute dès le premier jour." },
        { title: "On accompagne chaque jour", text: "Écoutes, retours de vive voix, modules mis à jour : la qualité se construit au quotidien." },
        { title: "J'analyse pour agir", text: "Les chiffres servent à faire évoluer l'équipe, pas seulement à remplir un rapport." },
      ],
      methodNote: "Une nouvelle équipe est en place en deux semaines à un mois.",
      methodLink: "Découvrir notre méthode",
      proofEyebrow: "Notre premier client",
      proofTitle: "Avec Wengo, on a grandi grâce aux résultats",
      proofBeforeLabel: "Au départ, il y a trois ans",
      proofBefore: ["2 conseillers", "1 langue", "le service client"],
      proofAfterLabel: "Aujourd'hui",
      proofAfter: ["3 langues", "appels entrants et sortants", "e-mails"],
      proofQuote:
        "Au téléphone, les clients de Wengo parlent à notre équipe comme s'ils parlaient à Wengo. C'est l'une de mes plus grandes fiertés.",
      testimonial:
        "Le service client c'est un levier de développement de chiffre d'affaires ! Chez BestCall vous aurez des profils passionnés, curieux et agiles.",
      testimonialAuthor: "Anne-Fleur, directrice, MyBestPro (Wengo)",
      offerEyebrow: "Commencer simplement",
      offerTitle: "Pas besoin de vous engager pour des années",
      offers: [
        {
          title: "Dès un conseiller",
          text: "Les grands centres d'appel ont besoin d'une vingtaine de postes pour qu'un projet soit rentable. Chez nous, vous êtes le bienvenu dès un conseiller.",
        },
        {
          title: "Un essai de 30 jours",
          text: "Sans engagement. À la fin, on fait le bilan ensemble, et vous décidez.",
        },
        {
          title: "Une facturation claire",
          text: "À l'heure de production, ou à l'acte quand la mission s'y prête. Le prix reste très avantageux face au marché portugais.",
        },
      ],
      offerQuote: "Un appel mal pris vous coûtera bien plus que la différence de prix.",
      aiEyebrow: "Ma conviction",
      aiTitle: "L'humain, là où l'IA ne peut pas aller",
      ai: [
        "Un robot donne très bien un horaire, un suivi de colis ou un rendez-vous simple. Mais face à quelqu'un en colère, inquiet, ou mal à l'aise avec internet, il faut une personne qui écoute vraiment.",
        "Chez BestCall, l'IA nous aide à planifier, à analyser et à tenir nos formations à jour. Elle ne remplace pas la conversation.",
      ],
      aiQuote: "Plus l'IA avancera, plus l'humain sera là au moment qui compte.",
      trustTitle: "Ils nous font confiance",
      ctaTitle: "Parlons de votre projet.",
      ctaText: "C'est moi qui vous réponds, sous 48 h. — Marta",
      ctaBtn: "Demander un devis",
    },

    services: {
      title: "Externalisation du service client en 7 langues | BestCall",
      description:
        "Service client, appels sortants, prise de rendez-vous, recouvrement amiable : BestCall met à votre disposition des conseillers dédiés depuis le Portugal, dès un conseiller, avec un essai de 30 jours.",
      h1: "Externalisation du service client, en 7 langues",
      sub: "Des conseillers dédiés à votre entreprise, formés à votre façon de faire. Vos clients ne doivent pas sentir la différence.",
      btn: "Parler de mon projet",
      servicesTitle: "Ce que nous faisons pour vous",
      items: [
        {
          title: "Service client",
          text: "Appels entrants et e-mails, traités comme vous le feriez. Un accueil de base, puis personnalisé : pas de phrase récitée, et pas d'appel chronométré à trois minutes si le client n'a pas sa solution.",
        },
        {
          title: "Appels sortants et prise de rendez-vous",
          text: "Relancer un client, l'aider à finir une inscription, prendre un rendez-vous. Des appels pertinents, sur une base de contacts que vous connaissez bien, et pour un produit auquel nous croyons.",
        },
        {
          title: "Recouvrement amiable",
          text: "On ouvre toujours la porte par l'amiable. Si ça ne suffit pas, le discours devient ferme, mais il reste professionnel et cohérent d'une semaine à l'autre.",
        },
        {
          title: "Rétention et fidélisation",
          text: "Écouter, identifier le vrai besoin, proposer la bonne solution : c'est la base d'un bon appel, et c'est ce qui fait rester un client.",
        },
      ],
      refuse:
        "Ce que je ne fais pas : de la vente forcée, des appels sur des fichiers achetés, ou des promesses de résultats que je ne peux pas garantir.",
      stepsTitle: "Comment ça se passe",
      steps: [
        { title: "On parle de votre besoin", text: "Je vous réponds sous 48 h. Volumes, langues, horaires, objectifs : on cadre ensemble." },
        { title: "Je recrute votre équipe", text: "Entretiens, puis un test de langue que vous validez vous-même." },
        { title: "Je la forme à votre marque", text: "Votre équipe est en place en deux semaines à un mois." },
        { title: "Vous testez 30 jours", text: "Sans engagement. On fait le bilan ensemble à la fin." },
      ],
      whyTitle: "En bref",
      why: [
        { value: "7", title: "langues", text: "Français, portugais, anglais, espagnol, italien, allemand, turc." },
        { value: "1", title: "conseiller pour commencer", text: "Un petit volume est le bienvenu. Votre équipe grandit avec vos résultats." },
        { value: "30", title: "jours d'essai", text: "Sans engagement, avec un bilan à la fin de l'essai." },
      ],
      compareText:
        "Vous hésitez entre une équipe interne et l'externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      faqTitle: "Vous vous demandez peut-être…",
      faq: [
        {
          q: "Comment démarrer avec BestCall ?",
          a: [
            "Vous m'écrivez, je vous réponds sous 48 h. On parle de votre besoin : volumes, langues, horaires, objectifs. Je recrute, je forme moi-même l'équipe, et elle est en place en deux semaines à un mois.",
          ],
        },
        {
          q: "Faut-il s'engager sur une longue durée ?",
          a: ["Non. Vous pouvez commencer par un essai de 30 jours, sans engagement. À la fin, on fait le bilan ensemble."],
        },
        {
          q: "Mes conseillers travailleront-ils aussi pour d'autres clients ?",
          a: [
            "Les heures qui vous sont réservées ne sont qu'à vous. Un conseiller peut partager sa journée entre deux projets, mais pendant vos heures, il porte votre casquette, et seulement la vôtre. Ce sont toujours les mêmes conseillers, aux mêmes horaires.",
          ],
        },
        {
          q: "Où travaillent vos conseillers ?",
          a: [
            "En télétravail. BestCall leur fournit l'ordinateur, pour des raisons de sécurité. Le suivi se fait chaque jour, à distance : double écoute au démarrage, écoutes régulières, retours de vive voix.",
          ],
        },
        {
          q: "Comment le service est-il facturé ?",
          a: [
            "À l'heure de production, ou à l'acte quand la mission s'y prête. Je cherche toujours l'équilibre entre ce que vous payez, ce que gagne le conseiller et le temps qu'il y consacre. Votre devis est personnalisé.",
          ],
        },
        {
          q: "Dans quelles langues travaillez-vous ?",
          a: ["En sept langues : français, portugais, anglais, espagnol, italien, allemand et turc."],
        },
      ],
      moreBtn: "Une autre question ? Écrivez-moi",
    },

    about: {
      title: "Qui sommes-nous ? | BestCall, fondé par Marta Alves",
      description:
        "BestCall a été créé par Marta Alves après près de 25 ans en centre d'appel, au Portugal et en France. Une équipe de 16 conseillers, à taille humaine.",
      eyebrow: "Qui sommes-nous",
      h1: "« Je suis petite, mais je veux être qualitative. »",
      sub: "BestCall a été créé par Marta Alves, après près de 25 ans en centre d'appel, au Portugal et en France.",
      storyTitle: "D'où je viens",
      story: [
        "Je suis née au Portugal, et c'est là que j'ai appris ce métier. Banque, assurances, télécoms : en près de 25 ans, j'ai été conseillère, superviseure, manager, puis pilote. Quand j'étais conseillère, je recevais presque chaque mois le diplôme de la qualité de service, sur des écoutes surprises.",
        "Je vis en France depuis 16 ans. Chez Wengo, je pilotais le service client des marchés portugais et turc, et je gérais aussi des prestataires. Quand ils n'ont plus suivi la croissance, j'ai créé BestCall pour répondre à ce besoin. Puis BestCall a eu ses propres besoins : grandir, structurer, transmettre.",
        "Aujourd'hui, je garde volontairement certaines choses pour moi : la formation initiale de chaque nouveau conseiller, l'analyse des résultats, et la santé de l'entreprise. Je veux savoir où on en est, à tout moment.",
      ],
      storyQuote: "Je dirige mes conseillères comme j'aurais toujours aimé être dirigée.",
      signature: "Marta Alves",
      signatureRole: "Fondatrice de BestCall",
      photoAlt: "Marta Alves, fondatrice de BestCall",
      originsTitle: "Pourquoi le Portugal, et pourquoi le français",
      origins: [
        "Le Portugal est mon pays, la France mon deuxième pays. Beaucoup de Portugais sont revenus de France, de Suisse ou du Luxembourg : on trouve au Portugal des conseillers francophones d'une grande qualité, souvent bilingues ou trilingues.",
        "Deux heures d'avion, une heure de décalage : je suis vite sur place, et je connais les deux côtés.",
      ],
      wordsTitle: "Mes mots",
      wordsLead: "Il y a des mots du métier que je ne veux pas utiliser. Voici ce que je dis à la place.",
      words: [
        { no: "Téléopérateur", yes: "Conseiller", why: "Un conseiller oriente et aide. Téléopérateur, ça me fait penser à une machine." },
        { no: "Plateau", yes: "Équipe", why: "Mes conseillers travaillent de chez eux. Je ne gère pas un plateau, je gère une équipe." },
        { no: "Prestataire", yes: "Partenaire", why: "Je vous aide à construire votre service, et je vous fais remonter la voix de vos clients." },
      ],
      refuseTitle: "Ce que je refuse, même si ça rapporte",
      refuse: [
        "La vente forcée et les appels sur des fichiers achetés",
        "Promettre des résultats que je ne peux pas garantir",
        "Demander à mes conseillers de faire ce qu'ils détesteraient faire",
        "Accepter un client juste pour grossir, à un prix cassé",
      ],
      teamTitle: "Une équipe de 16 conseillers",
      team: [
        "Nos conseillers travaillent depuis chez eux, mais ils forment une vraie équipe. Sur notre groupe, on se dit bonjour, on s'entraide, et il y a toujours quelqu'un qui a la réponse, sinon la superviseure.",
        "Chez BestCall, demander de l'aide est une règle : aucun conseiller n'est passé ici sans le faire. Et si une erreur arrive, on la règle d'abord pour le client, puis on en parle en privé avec le collègue. Jamais devant tout le monde.",
      ],
      teamStoryTitle: "Le conseiller de la brasserie",
      teamStory:
        "L'un de nos meilleurs conseillers n'avait jamais travaillé en centre d'appel. Il venait d'une brasserie au Portugal, où il discutait toute la journée avec les clients. Je l'ai senti dès l'entretien. Il a fait une intégration excellente, avec une satisfaction unanime de l'équipe.",
      teamQuote: "La qualité ne part pas quand un conseiller part. Elle est à BestCall.",
      ctaBtn: "Parler de mon projet",
    },

    method: {
      title: "Notre méthode et notre technologie | BestCall",
      description:
        "Recrutement, formation par la fondatrice, double écoute, formation continue, analyse avec Graam : comment les conseillers BestCall deviennent la voix de votre entreprise.",
      eyebrow: "Notre méthode",
      h1: "Ce n'est pas ce qu'on dit, c'est la façon de le dire",
      sub: "Recruter, former, accompagner, analyser : voici comment nos conseillers deviennent la voix de votre entreprise.",
      stepsTitle: "Six étapes, toujours les mêmes",
      steps: [
        {
          title: "Recruter sur la communication",
          text: "Je publie l'annonce, puis je fais les entretiens en visio. Je cherche quelqu'un à l'aise, qui répond avec des exemples vécus. Je préfère une personne qui communique bien et n'a jamais travaillé en centre d'appel à quelqu'un qui croit déjà tout savoir.",
        },
        {
          title: "Un test de langue avec vous",
          text: "Le test de langue se fait avec le client, et c'est vous qui le validez. Ensuite viennent le contrat et le matériel : l'ordinateur est fourni par BestCall, pour des raisons de sécurité.",
        },
        {
          title: "La formation initiale, par moi",
          text: "De deux heures pour une mission simple à cinq jours pour une mission complexe. Je privilégie la vidéo, parce qu'elle permet d'expliquer le pourquoi, pas seulement le comment.",
        },
        {
          title: "La double écoute dès le premier jour",
          text: "Le premier jour de production, j'écoute les appels en même temps que le conseiller. Ses premières difficultés sont accompagnées tout de suite.",
        },
        {
          title: "La formation continue",
          text: "Quand quelque chose change chez vous, l'équipe le sait vite : l'information est transmise, comprise, pratiquée. Après les écoutes, les retours se font de vive voix. Le ton, le sourire, ça change tout.",
        },
        {
          title: "Analyser pour agir",
          text: "Je regarde les résultats pour savoir ce qu'il faut changer dans l'équipe, ou pour vérifier qu'une stratégie a marché. Et quand une décision est à prendre, on la prend, on l'assume, et on vous explique pourquoi.",
        },
      ],
      timeline: [
        { value: "2 à 4 sem.", label: "pour mettre une nouvelle équipe en place" },
        { value: "3 mois", label: "pour qu'un conseiller parle comme vous" },
        { value: "6 mois", label: "pour qu'il soit tout à fait à l'aise" },
      ],
      dedicatedTitle: "Une équipe dédiée, vraiment",
      dedicated: [
        "Vos conseillers sont toujours les mêmes, aux mêmes horaires. Ils gèrent votre service de A à Z et sont formés à votre façon de faire : vos procédures, votre pitch, vos valeurs.",
        "Un conseiller peut partager sa journée entre deux clients. Mais les heures qui vous sont réservées ne sont qu'à vous.",
      ],
      toolsEyebrow: "Notre technologie",
      toolsTitle: "Des outils au service de l'humain",
      tools: [
        "Nos appels passent par <strong>Graam</strong>, une solution de téléphonie cloud. Elle enregistre les actions de chaque conseiller, ce qui me permet d'analyser les appels rapidement et d'aider l'équipe à progresser.",
        "Ce n'est pas l'outil seul qui fait la différence : c'est l'humain et l'outil ensemble. L'IA, elle, nous aide à planifier, à analyser et à tenir à jour les modules de la BestCall Académie.",
      ],
      graamLink: "En savoir plus sur Graam",
      graamAlt: "Interface de la solution de téléphonie cloud Graam",
      quote: "Un conseiller frustré perd vite sa motivation. C'est pour ça qu'on investit autant dans la formation continue.",
      ctaBtn: "Parler de mon projet",
    },

    why: {
      title: "Pourquoi choisir BestCall pour votre centre d'appel ?",
      description:
        "Conseillers dédiés, fondatrice joignable, dès un conseiller, essai de 30 jours : ce qui distingue BestCall d'un grand centre d'appel.",
      h1: "Pourquoi choisir BestCall ?",
      sub: "« Vous avez raison de comparer. Demandez simplement à l'autre qui répondra à vos clients dans six mois. »",
      btn: "Ce qui nous distingue",
      cards: [
        { title: "Des conseillers dédiés", text: "Les mêmes personnes, aux mêmes horaires, qui connaissent votre maison. Certains sont sur le même projet depuis le premier jour." },
        { title: "La fondatrice au bout du fil", text: "Vous pouvez m'appeler directement. Pas de gestionnaire de compte entre nous." },
        { title: "Dès un conseiller", text: "Un petit volume, un petit budget : vous êtes le bienvenu. Un grand acteur n'est pas organisé pour ça." },
        { title: "Un partenaire, pas un prestataire", text: "Je vous fais remonter ce que disent vos clients : les problèmes, les améliorations, leurs attentes." },
        { title: "La formation continue", text: "On investit plus dans le quotidien que dans le démarrage. C'est là que se fait la qualité." },
        { title: "Un essai de 30 jours", text: "Sans engagement. On fait le bilan ensemble à la fin." },
      ],
      philoTitle: "Notre philosophie",
      philoLead: "Le service client doit être la priorité de toute entreprise : ce sont les clients qui la font grandir.",
      philo: [
        "Les attentes ont changé en vingt ans. Un client mécontent laisse un avis sur les réseaux sociaux en quelques secondes. Aucune entreprise ne peut se permettre de laisser son service client de côté.",
        "Ce qu'une entreprise croit acheter, ce sont des bras et un volume d'appels. Ce qu'elle achète vraiment, c'est sa propre voix, portée par quelqu'un d'autre. Un client qui appelle doit avoir l'impression d'appeler l'entreprise, pas un centre d'appel.",
        "<strong>Si BestCall disparaissait demain</strong>, le service, on pourrait le confier ailleurs. Mais vous perdriez tout ce que nous savons de vous et de vos clients, et il faudrait tout réexpliquer.",
      ],
      compareText:
        "Vous hésitez entre une équipe interne et l'externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      testiTitle: "Ils nous font confiance",
      testiSub: "Wengo est notre premier client. En trois ans, nous sommes passés de 2 conseillers sur une langue à une équipe sur trois langues.",
      testimonial: [
        "“Marta et son équipe travaillent pour nous depuis 2 ans, sur tous les métiers de la relation client - acquisition, rétention, service, recouvrement.",
        "Le service client c'est un levier de développement de chiffre d'affaires ! Chez BestCall vous aurez des profils passionnés, curieux et agiles. Vous voulez plus d'info ? N'hésitez pas !”",
      ],
      author: "Anne-Fleur, directrice, MyBestPro (Wengo)",
      finalBtn: "Demander un devis",
    },

    compare: {
      title: "Centre d'appel traditionnel ou externalisé : que choisir ?",
      description:
        "Centre d'appel traditionnel ou externalisation nearshore ? Comparez coûts, délais, langues, technologie et conformité RGPD pour choisir votre modèle.",
      eyebrow: "Comparatif",
      h1: "BestCall face au centre d’appel traditionnel : quel modèle choisir ?",
      summaryLabel: "En résumé",
      summary:
        "Un centre d’appel traditionnel repose sur une équipe interne : contrôle direct, mais coûts fixes élevés et mise en route longue. Le modèle nearshore de BestCall externalise la relation client depuis le Portugal, avec une facturation horaire, une équipe en place en deux semaines à un mois, sept langues et une couverture 24h/7j. Le bon choix dépend surtout de vos volumes d’appels, de vos besoins linguistiques et de votre tolérance aux coûts fixes.",
      tocTitle: "Sommaire",
      toc: [
        "Deux modèles pour une même mission",
        "Tableau comparatif, critère par critère",
        "Ce que change réellement chaque critère",
        "Quand chaque modèle est le bon choix",
        "5 questions à se poser",
        "Questions fréquentes",
      ],
      intro: [
        "La relation client (support, prospection, recouvrement, restructuration commerciale) peut se gérer de deux façons : en interne, avec un centre d’appel traditionnel, ou en confiant l’activité à un prestataire externe.",
        "En France, la relation client reste majoritairement gérée en interne : l’externalisation représente environ un quart de l’activité des centres de contacts (Xerfi, 2023). Les deux modèles coexistent, et le bon choix dépend du contexte de chaque entreprise.",
        "Les deux approches répondent au même besoin, mais leur structure de coûts, leur rapidité de déploiement et leur souplesse n’ont rien de comparable. Cette page compare les deux modèles, sans citer de prestataire concurrent : la comparaison porte sur deux modes d’organisation, pas sur des entreprises. Découvrez le détail de <a href=\"{services}\">nos solutions de relation client externalisée</a>.",
      ],
      models: [
        {
          title: "Le centre d’appel traditionnel",
          text: [
            "Une structure interne : l’entreprise recrute ses conseillers, les forme, loue des locaux, finance son infrastructure téléphonique et assure elle-même l’encadrement. Le contrôle hiérarchique est direct et l’intégration à la culture de l’entreprise totale. En contrepartie, des coûts fixes importants restent dus quel que soit le volume réel.",
          ],
        },
        {
          title: "L’externalisation nearshore",
          text: [
            "Confier la relation client à un prestataire proche géographiquement et culturellement. BestCall opère depuis le Portugal (Amora, Seixal), avec des conseillers en télétravail. Plus de coûts fixes d’équipe interne : un tarif horaire indexé sur l’activité réelle, sur une infrastructure et un encadrement déjà en place.",
            "Le nearshore se situe entre deux extrêmes : le centre d’appel national, proche mais coûteux, et l’offshore lointain, économique mais éloigné culturellement et hors UE. Le Portugal réunit proximité européenne et un coût de main-d’œuvre (coût employeur) inférieur à celui de la France dans les services administratifs et de soutien, dont relèvent notamment les centres d’appels (Eurostat, 2025).",
            "Pour comprendre notre philosophie, consultez <a href=\"{why}\">pourquoi choisir BestCall</a>.",
          ],
        },
      ],
      tableEyebrow: "Tableau comparatif",
      tableTitle: "Les deux modèles, critère par critère",
      tableHead: ["Critère", "Centre d’appel traditionnel", "Externalisation nearshore (BestCall)"],
      rows: [
        ["Modèle de coût", "Coûts fixes élevés : recrutement, formation, locaux, encadrement, technologie, charges sociales", "Facturation horaire, coûts variables indexés sur l’activité réelle"],
        ["Délai de mise en route", "Plusieurs semaines à plusieurs mois", "Une équipe en place en deux semaines à un mois"],
        ["Scalabilité", "Lente : chaque montée en charge suppose un nouveau cycle de recrutement", "Rapide, à la hausse comme à la baisse, sans réorganisation interne"],
        ["Langues couvertes", "Généralement 1 à 2 langues, limitées au bassin d’emploi local", "7 langues : français, portugais, anglais, espagnol, italien, allemand, turc"],
        ["Canaux", "Souvent centrés sur la voix", "Téléphone (entrant / sortant), e-mail, chat en direct et réseaux sociaux"],
        ["Horaires", "Amplitude limitée par l’organisation interne et le coût des équipes de nuit", "24h/7j"],
        ["Technologie", "À financer et maintenir en interne (téléphonie, supervision, reporting)", "Infrastructure cloud incluse, avec le standard téléphonique cloud Graam"],
        ["Intégration aux outils", "Dépend du système d’information interne ; projets d’intégration souvent lourds", "Compatible avec la plupart des CRM du marché : Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM ; flux de travail adaptés aux processus du client"],
        ["Cadre juridique", "Sous la responsabilité pleine et entière de l’entreprise", "Prestataire établi dans l’UE (Portugal)"],
        ["Localisation", "Dans les locaux de l’entreprise, sur le territoire national", "Siège au Portugal (Amora, Seixal), conseillers en télétravail"],
        ["Engagement contractuel", "Structure durable : CDI, baux, matériel amortis sur plusieurs années", "Modèle flexible, sans engagement long terme imposé"],
        ["Pilotage et contrôle", "Contrôle direct, supervision de proximité", "Encadrement assuré par le prestataire, avec reporting et adaptation des process au client"],
        ["Expérience", "Variable selon l’entreprise", "Équipe dirigée par des professionnels cumulant plus de 25 ans d’expérience en relation client"],
      ],
      analysisEyebrow: "Analyse",
      analysisTitle: "Ce que change réellement chaque critère",
      analysis: [
        {
          title: "Coûts : fixes contre variables",
          text: [
            "C’est la différence structurante. Un centre d’appel interne transforme la relation client en centre de coûts fixes : les salaires et les charges tombent chaque mois, que le téléphone sonne ou non. L’externalisation horaire convertit ces coûts fixes en coûts variables, alignés sur les volumes réels. Pour une activité saisonnière ou en croissance, l’écart de risque financier est important.",
            "Le mode de facturation compte autant que le montant. Un tarif horaire indexé sur le temps de production réel des conseillers, l’Heure de Production de l’Agent (HPA), se vérifie ligne à ligne, là où un forfait mensuel global rend la dépense difficile à rattacher à l’activité. BestCall facture à l’heure de production, sans forfait opaque.",
          ],
          note: "Avec une équipe interne, la masse salariale et les charges sont dues même quand le volume baisse. Avec la facturation horaire, la dépense suit l’activité réelle, à la hausse comme à la baisse.",
        },
        {
          title: "Délai de mise en route",
          text: [
            "Monter une équipe interne demande de recruter, former, équiper et roder les conseillers : un cycle qui se compte en semaines, souvent en mois. Un prestataire disposant déjà des équipes, de la technologie et des procédures met une équipe en place bien plus vite : chez BestCall, en deux semaines à un mois. Cette rapidité compte lors d’un lancement de produit, d’un pic d’activité imprévu ou d’une reprise d’un service défaillant.",
          ],
        },
        {
          title: "Couverture linguistique",
          text: [
            "Un centre d’appel interne est limité par son bassin d’emploi local : recruter des conseillers natifs dans cinq ou six langues au même endroit est difficile et coûteux. Le modèle nearshore de BestCall couvre sept langues (français, portugais, anglais, espagnol, italien, allemand, turc) depuis un même dispositif, ce qui permet d’adresser plusieurs marchés européens sans multiplier les implantations.",
          ],
        },
        {
          title: "Technologie et intégration",
          text: [
            "Avec un centre d’appel traditionnel, la téléphonie, la supervision et le reporting sont à financer et à maintenir en interne. Le modèle externalisé inclut cette infrastructure : BestCall s’appuie sur le standard téléphonique cloud Graam et est compatible avec les principaux CRM du marché (Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM). Les équipes internes et externes travaillent sur les mêmes outils, comme un seul service.",
          ],
        },
        {
          title: "Conformité et sécurité",
          text: [
            "La protection des données reste un enjeu dans les deux modèles. En interne, l’entreprise en porte seule la responsabilité. En externalisation, elle la partage avec son prestataire, encadré par un contrat de sous-traitance conforme au RGPD.",
            "Un prestataire établi au Portugal relève directement du RGPD, puisque le pays fait partie de l’Union européenne. Avec un centre d’appel offshore hors UE, tout transfert de données vers un pays tiers doit en plus être encadré.",
          ],
        },
      ],
      midCta: "Vous voulez estimer le coût d’un service externalisé pour votre activité ?",
      ctaBtn: "Demander un devis gratuit",
      decisionEyebrow: "Aide à la décision",
      decisionTitle: "Quand chaque modèle est le bon choix",
      tradTitle: "Le traditionnel reste pertinent si…",
      trad: [
        "vos volumes d’appels sont très faibles et stables ;",
        "votre activité est mono-langue, sur un seul fuseau horaire ;",
        "vous avez besoin d’un contrôle hiérarchique direct au quotidien ;",
        "vos conseillers doivent être physiquement intégrés aux autres équipes ;",
        "des contraintes réglementaires internes imposent un traitement sur site.",
      ],
      nearTitle: "L’externalisation nearshore l’emporte si…",
      near: [
        "vos volumes sont variables, saisonniers ou en forte croissance ;",
        "vous avez besoin de plusieurs langues européennes ;",
        "vous voulez convertir des coûts fixes en coûts variables ;",
        "vous devez être opérationnel rapidement ;",
        "vous cherchez une couverture horaire étendue (soirée, week-end, 24h/7j) ;",
        "vous ne voulez pas investir dans une infrastructure téléphonique.",
      ],
      bothTitle: "Et si la réponse était les deux ?",
      both: "De nombreuses entreprises ne tranchent pas : elles gardent une petite équipe interne pour les appels à forte valeur (clients stratégiques, dossiers techniques, sujets sensibles) et confient à un prestataire le premier niveau, les débordements et les pics saisonniers. Ce modèle hybride associe le contrôle sur les cas critiques et la souplesse de coûts sur le volume. BestCall intervient aussi dans cette configuration, en complément d’une équipe interne.",
      methodEyebrow: "Méthode",
      methodTitle: "Comment choisir : 5 questions à se poser",
      questions: [
        { q: "Mes volumes sont-ils stables ou variables ?", a: "Plus ils varient, plus le modèle horaire est avantageux." },
        { q: "Ai-je besoin de plusieurs langues ?", a: "Au-delà de deux langues, l’interne devient vite difficile à staffer." },
        { q: "Quelle part de coûts fixes suis-je prêt à porter ?", a: "L’externalisation les réduit, au prix d’un contrôle moins direct." },
        { q: "Dans quel délai dois-je être opérationnel ?", a: "Deux semaines à un mois en externalisé chez BestCall, souvent plusieurs mois en interne." },
        { q: "L’infrastructure téléphonique fait-elle partie de mon cœur de métier ?", a: "Si non, la maintenir en interne est rarement rentable." },
      ],
      methodOutro:
        "Quel que soit le modèle retenu, sa réussite tient surtout au pilotage : des indicateurs définis dès le départ, des réécoutes régulières et un interlocuteur dédié côté prestataire.",
      methodologyEyebrow: "Méthodologie",
      methodology:
        "Ce comparatif s’appuie sur les pratiques courantes du secteur de la relation client et sur le modèle opérationnel de BestCall : facturation horaire, implantation au Portugal, sept langues, infrastructure cloud. Aucun prestataire concurrent n’est cité nommément : la comparaison porte sur deux modèles d’organisation. Les éléments propres à BestCall sont vérifiables sur nos pages <a href=\"{services}\">Nos Services & Solutions</a> et <a href=\"{legal}\">Mentions légales</a>.",
      faqEyebrow: "Questions fréquentes",
      faqTitle: "Ce que les entreprises nous demandent",
      faq: [
        { q: "Quelle est la différence entre un centre d’appel traditionnel et un centre d’appel externalisé ?", a: "Un centre d’appel traditionnel est géré en interne : l’entreprise recrute, forme et encadre ses conseillers et finance son infrastructure. Un centre d’appel externalisé confie cette activité à un prestataire, avec une facturation indexée sur l’activité réelle plutôt que sur des coûts fixes." },
        { q: "L’externalisation d’un centre d’appel est-elle conforme au RGPD ?", a: "Elle peut l’être : l’entreprise qui externalise reste responsable du traitement et doit encadrer son prestataire par un contrat de sous-traitance conforme au RGPD. Un prestataire établi dans l’Union européenne, comme au Portugal, relève directement du RGPD ; avec un prestataire hors UE, tout transfert de données doit en plus être encadré." },
        { q: "Combien de temps faut-il pour lancer un service externalisé ?", a: "Chez BestCall, en deux semaines à un mois. Le prestataire dispose déjà des équipes, de la technologie et des procédures ; il n’y a pas de cycle de recrutement ni de mise en place technique à la charge du client." },
        { q: "Peut-on intégrer un centre d’appel externalisé à son CRM ?", a: "Oui, sans difficulté. Les solutions BestCall sont compatibles avec la plupart des outils du marché : Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM, et bien d’autres. Les flux de travail sont adaptés aux processus internes du client." },
        { q: "Dans quelles langues BestCall assure-t-il la relation client ?", a: "En sept langues : français, portugais, anglais, espagnol, italien, allemand et turc." },
        { q: "Qu’est-ce que l’externalisation nearshore ?", a: "C’est le fait de confier la relation client à un prestataire situé dans un pays proche géographiquement et culturellement. BestCall opère depuis le Portugal, au sein de l’Union européenne. Dans les services administratifs et de soutien, dont relèvent notamment les centres d’appels, le coût de main-d’œuvre (coût employeur) au Portugal est inférieur à celui de la France (Eurostat, 2025)." },
      ],
      finalTitle: "Un doute sur le modèle adapté à votre activité ?",
    },

    jobs: {
      title: "Recrutement centre d'appel en télétravail au Portugal | BestCall",
      description:
        "Rejoignez BestCall : conseiller ou conseillère en télétravail, dédié à un projet, dans une vraie équipe. Découvrez nos offres et postulez.",
      h1a: "Rejoins",
      h1b: "une vraie équipe",
      sub: "Tu travailles depuis chez toi, pour nos clients, dédié à un projet. Ton temps n'est pas chronométré : on travaille sur la confiance.",
      lookTitle: "Ce que je cherche chez toi",
      look: [
        "La facilité à communiquer compte plus que l'expérience. L'un de nos meilleurs conseillers n'avait jamais travaillé en centre d'appel : il venait d'une brasserie.",
        "Je n'impose pas une façon d'être. Je te donne les outils et les conseils, puis je t'accompagne. Ici, tu peux apporter ton expérience, et même un peu plus.",
      ],
      perksTitle: "Ce que tu trouveras chez BestCall",
      perks: [
        "Un projet dédié, aux mêmes horaires",
        "Une formation au départ, puis un accompagnement au quotidien",
        "Une équipe qui s'entraide : demander de l'aide, ici, c'est la règle",
        "Une fondatrice toujours disponible si tu en as besoin",
      ],
      signature: "Marta, fondatrice",
      count: "1",
      countLabel: "offre d'emploi à pourvoir",
      offer: {
        date: "Publié le 13 octobre 2025",
        title: "Opérateur/opératrice de centre d'appels (entrants/sortants)",
        facts: [
          ["Lieu de travail", "Télétravail"],
          ["Type de contrat", "Temps partiel ou plein temps"],
          ["Disponibilité", "Immédiate"],
        ],
        more: "En savoir plus",
        less: "Réduire",
        intro: "BestCall recherche des opérateurs de centre d'appels pour renforcer son équipe de service clientèle entrant et sortant.",
        profileTitle: "Profil",
        profile: "Si tu as un profil commercial / communicatif et que tu maîtrises plusieurs langues, cette opportunité est faite pour toi !",
        reqTitle: "Exigences :",
        req: [
          "Maîtrise obligatoire de l'italien, de l'espagnol, du français ou du turc.",
          "Bonnes aptitudes commerciales / communicationnelles et capacité à travailler en équipe (même à distance)",
          "Connaissances informatiques de base du point de vue de l'utilisateur",
        ],
        condTitle: "Conditions:",
        cond: [
          "Travail 100 % à distance (télétravail)",
          "Horaires : du lundi au vendredi",
          "Nous prêtons des ordinateurs portables et le matériel nécessaire.",
          "Régime du contrat initial : Prestation de services",
        ],
        outro:
          "Si vous remplissez les conditions requises et souhaitez rejoindre une équipe dynamique, remplissez le formulaire ou envoyez votre CV à <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>. Suivez aussi nos offres sur <a href=\"https://www.instagram.com/bestcallpt/\" target=\"_blank\" rel=\"noopener\">Instagram</a>.",
        apply: "Postuler maintenant",
      },
      formTitle: "Postuler dès maintenant",
      spontTitle: "Candidature spontanée",
      spontSub: "Aucune offre ne te correspond ? Envoie-nous ton CV, on te recontacte quand un projet s'ouvre dans ta langue.",
      spontBtn: "Envoyer mon CV",
    },

    quote: {
      title: "Demander un devis centre d'appel | BestCall",
      description:
        "Décrivez votre projet en quelques mots : Marta, la fondatrice de BestCall, vous répond sous 48 h. Devis personnalisé, essai de 30 jours sans engagement.",
      h1: "Parlons de votre projet",
      sub: "C'est moi qui lis votre demande et qui vous réponds, sous 48 h. — Marta",
      intro:
        "Dites-moi en quelques mots ce dont vous avez besoin. Pas besoin de cahier des charges : une idée de vos volumes, de vos langues et de vos horaires suffit pour commencer.",
      nextTitle: "Et ensuite ?",
      next: [
        "Je vous réponds sous 48 h pour bien comprendre votre besoin.",
        "Je vous propose une organisation et un devis personnalisé.",
        "Vous pouvez commencer par un essai de 30 jours, sans engagement.",
      ],
      recruitTitle: "Vous cherchez un emploi ?",
      recruitText: "BestCall recrute régulièrement des conseillers en télétravail.",
      recruitSub: "Découvrez nos offres et notre façon de travailler.",
      recruitBtn: "Voir le recrutement",
    },

    legal: {
      title: "Mentions légales - BestCall",
      description: "Mentions légales du site bestcall.pt, édité par BestCall Unipessoal, Lda.",
      h1: "Mentions légales",
      sections: [
        {
          text: [
            "Le présent site, accessible à l’URL bestcall.pt (le « Site »), est édité par BestCall Unipessoal, domicilié à Rua 1º de Maio, nº 101 – 1º C, 2845-125 Amora – Seixal – Setúbal, Portugal.",
            "N° d’enregistrement au Portugal (NIPC) : PT517355817",
            // ⚠️ À METTRE À JOUR lors de la mise en ligne : le nouvel hébergeur (ex. Netlify) remplacera GANDI.
            "Hébergement du site : GANDI SAS, société par actions simplifiée au capital de 630 000 €, dont le siège social est situé 63-65 boulevard Masséna, 75013 Paris, France, immatriculée au RCS de Paris sous le numéro 423 093 459.",
            "Téléphone : (+33)6 20 17 54 31<br>E-mail : <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>",
          ],
        },
        {
          title: "Propriété intellectuelle",
          text: [
            "L’ensemble des contenus présents sur ce site (textes, images, logos, graphismes) est la propriété exclusive de BestCall Unipessoal, Lda., sauf mention contraire. Toute reproduction, représentation, modification ou exploitation, totale ou partielle, de ces contenus, par quelque procédé que ce soit, sans autorisation écrite préalable de BestCall, est interdite et constitutive d’une contrefaçon.",
          ],
        },
        {
          title: "Collecte des données",
          text: [
            "Dans le cadre de l’utilisation de ce site, BestCall est susceptible de collecter des données à caractère personnel via ses formulaires :",
            "— <em>Formulaire de contact / demande de devis</em> : nom, prénom, adresse e-mail, numéro de téléphone. Ces données sont traitées dans le seul but de répondre à votre demande d’information.",
            "— <em>Formulaire de candidature (recrutement)</em> : nom, prénom, e-mail, téléphone, poste souhaité, CV et lettre de motivation. Ces données sont traitées dans le cadre de nos processus de recrutement et sont conservées pendant la durée du processus, puis pendant une durée maximale de 2 ans en l’absence de suite donnée, sauf opposition de votre part.",
            "Dans tous les cas, vos données sont collectées avec votre consentement et conservées pendant la durée nécessaire au traitement de votre demande, conformément aux obligations légales applicables. Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification, d’effacement et d’opposition au traitement de vos données. Pour exercer ces droits, vous pouvez nous contacter à l’adresse <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>.",
          ],
        },
        {
          title: "Cookies",
          text: [
            "Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. Vous pouvez à tout moment configurer votre navigateur pour refuser les cookies ou être informé de leur dépôt.",
          ],
        },
      ],
    },
  },
};

export default fr;
export type Content = typeof fr;
