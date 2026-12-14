// Textes FR — référence. Réécrits en décembre 2026 à partir des vidéos de Marta
// (voir les documents « memoire-site » du projet). Ne rien inventer : chiffres, clients, promesses.
// Dans les chaînes HTML, {services} {about} {method} {why} {compare} {jobs} {quote} {legal}
// sont remplacés automatiquement par l'URL de la page dans la bonne langue.

const fr = {
  nav: {
    home: "Accueil",
    services: "Services & solutions",
    about: "Qui sommes-nous",
    method: "Notre méthode",
    why: "Pourquoi nous",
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
      title: "BestCall | Centre d'appel francophone au Portugal",
      description:
        "Des conseillers dédiés à votre entreprise, depuis le Portugal, en 7 langues. Dès un conseiller, essai de 30 jours sans engagement. Devis gratuit, réponse sous 48 h.",
      h1Seo: "BestCall, centre d'appel francophone au Portugal :",
      pill: "7 langues · conseillers dédiés",
      heroA: "Votre voix,",
      heroB: "portée par BestCall.",
      script: "Des conseillers dédiés, dans 7 langues",
      intro: "Ils apprennent votre marque et restent sur votre projet. Vos clients ne sentent pas la différence.",
      ctaPrimary: "Découvrir nos services",
      ctaQuote: "Devis gratuit",
      badgeTitle: "Équipe basée au Portugal",
      badgeText: "Conseillers formés à votre marque",
      languagesTitle: "Nos conseillers parlent votre langue",
      aboutEyebrow: "Qui sommes-nous",
      aboutTitle: "Une équipe humaine, fondée par Marta",
      aboutText: "Près de 25 ans en centre d'appel, au Portugal et en France. Marta Alves a créé BestCall pour faire autrement : des conseillers dédiés, formés par elle, toujours sur votre projet. « La quantité ne fait pas la qualité. »",
      aboutLink: "Notre histoire",
      stats: [
        { value: "7", label: "langues" },
        { value: "16", label: "conseillers" },
        { value: "30 j", label: "d'essai sans engagement" },
      ],
      techEyebrow: "Notre technologie",
      techTitle: "Propulsés par Graam",
      techText: "Nos appels passent par Graam, une téléphonie cloud qui enregistre chaque action. Nous analysons vite, nous agissons vite. Et l'humain reste au cœur de chaque conversation.",
      tech: [
        { title: "Appels analysés", text: "Chaque appel aide l'équipe à progresser." },
        { title: "Double écoute dès le 1er jour", text: "Marta écoute avec chaque nouveau conseiller." },
        { title: "Formation continue", text: "Des modules tenus à jour, chaque semaine." },
      ],
      servicesEyebrow: "Nos services",
      servicesTitle: "Ce qu'on fait, on le fait à fond",
      services: [
        { title: "Service client", text: "Appels entrants et e-mails, un accueil jamais récité." },
        { title: "Recouvrement amiable", text: "L'amiable d'abord. Ferme si besoin, professionnel toujours." },
        { title: "Appels sortants & rendez-vous", text: "Relances et prises de rendez-vous, sur des contacts que vous connaissez." },
        { title: "Rétention", text: "Écouter, comprendre, proposer la bonne solution." },
      ],
      testiScript: "Ce qu'en disent nos clients",
      testimonial: "« Le service client c'est un levier de développement de chiffre d'affaires ! Chez BestCall vous aurez des profils passionnés, curieux et agiles. »",
      testiInitials: "AF",
      testiName: "Anne-Fleur",
      testiRole: "Directrice, MyBestPro (Wengo), cliente depuis 3 ans",
      trustTitle: "Ils nous font confiance",
      yourLogo: "+ Votre logo",
      ctaTitle: "Parlons de votre projet.",
      ctaText: "Un devis gratuit, une réponse sous 48 h, par Marta.",
      ctaBtn: "Obtenir un devis gratuit",
    },

    services: {
      title: "Externalisation du service client en 7 langues | BestCall",
      description:
        "Service client, appels sortants, prise de rendez-vous, recouvrement amiable : des conseillers dédiés depuis le Portugal, dès un conseiller.",
      h1: "Nos services",
      sub: "Des conseillers dédiés, formés à votre façon de faire.",
      btn: "Demander un devis",
      servicesTitle: "Ce que nous faisons",
      items: [
        { title: "Service client", text: "Appels entrants et e-mails. Un accueil personnalisé, jamais récité." },
        { title: "Appels sortants et rendez-vous", text: "Relances, inscriptions, prise de rendez-vous. Des appels utiles, sur des contacts que vous connaissez." },
        { title: "Recouvrement amiable", text: "Toujours l'amiable d'abord. Ferme si besoin, professionnel toujours." },
        { title: "Rétention", text: "Écouter, comprendre le vrai besoin, proposer la bonne solution." },
      ],
      refuse: "Ni vente forcée, ni fichiers achetés, ni promesses intenables.",
      stepsTitle: "Comment ça se passe",
      steps: [
        { title: "Votre besoin", text: "Réponse sous 48 h." },
        { title: "Le recrutement", text: "Test de langue validé par vous." },
        { title: "La formation", text: "Équipe en place en 2 à 4 semaines." },
        { title: "L'essai", text: "30 jours, sans engagement." },
      ],
      whyTitle: "En bref",
      why: [
        { value: "7", title: "langues", text: "FR, PT, EN, ES, IT, DE, TR." },
        { value: "1", title: "conseiller pour commencer", text: "Votre équipe grandit avec vos résultats." },
        { value: "30", title: "jours d'essai", text: "Sans engagement." },
      ],
      compareText: "Équipe interne ou externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Faut-il s'engager longtemps ?", a: ["Non. Vous commencez par un essai de 30 jours, sans engagement."] },
        { q: "Mes conseillers travaillent-ils pour d'autres clients ?", a: ["Vos heures ne sont qu'à vous : toujours les mêmes conseillers, aux mêmes horaires."] },
        { q: "Où travaillent vos conseillers ?", a: ["En télétravail, avec un ordinateur fourni par BestCall. Le suivi est quotidien."] },
        { q: "Comment est facturé le service ?", a: ["À l'heure de production, ou à l'acte quand la mission s'y prête. Devis personnalisé."] },
      ],
      moreBtn: "Une autre question ?",
    },

    about: {
      title: "Qui sommes-nous ? | BestCall, fondé par Marta Alves",
      description:
        "BestCall a été créé par Marta Alves après près de 25 ans en centre d'appel, au Portugal et en France. 16 conseillers, à taille humaine.",
      eyebrow: "Qui sommes-nous",
      h1: "« Je suis petite, mais je veux être qualitative. »",
      sub: "Marta Alves, fondatrice de BestCall.",
      storyTitle: "Une histoire née d'un vrai besoin",
      story: [
        "Près de 25 ans en centre d'appel : conseillère, superviseure, manager, puis pilote du service client chez Wengo. Quand le prestataire n'a plus trouvé de conseillers lusophones pour les nuits et les week-ends, Marta a créé BestCall.",
        "Elle forme elle-même chaque nouveau conseiller et suit les résultats de près.",
      ],
      storyQuote: "Je dirige mes conseillères comme j'aurais aimé être dirigée.",
      signature: "Marta Alves",
      signatureRole: "Fondatrice de BestCall",
      photoAlt: "Marta Alves, fondatrice de BestCall",
      originsTitle: "Le Portugal et le français",
      origins: [
        "Née au Portugal, en France depuis 16 ans. Au Portugal, on trouve des conseillers francophones d'une grande qualité, souvent trilingues.",
      ],
      wordsTitle: "Nos mots",
      wordsLead: "",
      words: [
        { no: "Téléopérateur", yes: "Conseiller", why: "Un conseiller oriente et aide." },
        { no: "Plateau", yes: "Équipe", why: "Nous ne gérons pas un plateau." },
        { no: "Prestataire", yes: "Partenaire", why: "Nous vous remontons la voix de vos clients." },
      ],
      refuseTitle: "Ce que nous refusons",
      refuse: [
        "La vente forcée",
        "Les appels sur fichiers achetés",
        "Les promesses que l'on ne peut pas tenir",
        "Grossir pour grossir",
      ],
      teamTitle: "16 conseillers, une vraie équipe",
      team: [
        "En télétravail, mais jamais seuls : on s'entraide, et demander de l'aide est la règle. Une erreur se règle d'abord pour le client, puis en privé.",
      ],
      teamStoryTitle: "",
      teamStory: "",
      teamQuote: "« La qualité ne part pas avec un conseiller. Elle reste chez BestCall. »",
      ctaBtn: "Demander un devis",
    },

    method: {
      title: "Notre méthode et notre technologie | BestCall",
      description:
        "Recrutement, formation par la fondatrice, double écoute, formation continue et analyse avec Graam : la méthode BestCall.",
      eyebrow: "Notre méthode",
      h1: "Ce n'est pas ce qu'on dit, c'est la façon de le dire.",
      sub: "Recruter, former, accompagner, analyser.",
      stepsTitle: "Six étapes",
      steps: [
        { title: "Recruter", text: "Sur l'aisance à communiquer, plus que sur l'expérience." },
        { title: "Tester avec vous", text: "Le test de langue est validé par vous." },
        { title: "Former", text: "Par Marta, de 2 heures à 5 jours selon la mission." },
        { title: "Écouter dès le 1er jour", text: "Double écoute au démarrage." },
        { title: "Accompagner", text: "Écoutes et retours de vive voix, chaque semaine." },
        { title: "Analyser pour agir", text: "Les chiffres servent à faire progresser l'équipe." },
      ],
      timeline: [
        { value: "2–4 sem.", label: "pour une nouvelle équipe" },
        { value: "3 mois", label: "pour parler comme vous" },
        { value: "6 mois", label: "pour une autonomie totale" },
      ],
      dedicatedTitle: "Une équipe vraiment dédiée",
      dedicated: [
        "Toujours les mêmes conseillers, aux mêmes horaires. Vos heures ne sont qu'à vous.",
      ],
      toolsEyebrow: "Technologie",
      toolsTitle: "L'humain, aidé par les outils",
      tools: [
        "Nos appels passent par <strong>Graam</strong>, une téléphonie cloud qui nous permet d'analyser vite et d'agir.",
        "L'IA nous aide à planifier et à former. Elle ne remplace pas la conversation : un client en colère ou inquiet a besoin d'une personne.",
      ],
      graamLink: "Découvrir Graam",
      graamAlt: "Interface de la téléphonie cloud Graam",
      quote: "Plus l'IA avancera, plus l'humain sera là au moment qui compte.",
      ctaBtn: "Demander un devis",
    },

    why: {
      title: "Pourquoi choisir BestCall pour votre centre d'appel ?",
      description:
        "Conseillers dédiés, fondatrice joignable, dès un conseiller, essai de 30 jours : ce qui distingue BestCall.",
      h1: "Pourquoi BestCall ?",
      sub: "« Vous avez raison de comparer. Demandez à l'autre qui répondra à vos clients dans six mois. »",
      btn: "Ce qui nous distingue",
      cards: [
        { title: "Conseillers dédiés", text: "Les mêmes personnes, qui connaissent votre maison." },
        { title: "Fondatrice joignable", text: "Pas de gestionnaire de compte entre nous." },
        { title: "Dès un conseiller", text: "Les grands acteurs démarrent à 20 postes." },
        { title: "Partenaire", text: "Nous vous remontons ce que disent vos clients." },
        { title: "Formation continue", text: "La qualité se construit chaque jour." },
        { title: "Essai de 30 jours", text: "Sans engagement." },
      ],
      philoTitle: "Notre conviction",
      philoLead: "Le service client doit être la priorité : ce sont vos clients qui font grandir votre entreprise.",
      philo: [
        "Un client qui appelle doit avoir l'impression d'appeler votre entreprise, pas un centre d'appel. Et un appel mal pris coûte bien plus que la différence de prix.",
      ],
      compareText: "Équipe interne ou externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      testiTitle: "Ils nous font confiance",
      testiSub: "",
      testimonial: [
        "“Marta et son équipe travaillent pour nous depuis 3 ans, sur tous les métiers de la relation client - acquisition, rétention, service, recouvrement.",
        "Le service client c'est un levier de développement de chiffre d'affaires ! Chez BestCall vous aurez des profils passionnés, curieux et agiles. Vous voulez plus d'info ? N'hésitez pas !”",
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
        "Rejoignez BestCall : conseiller en télétravail, dédié à un projet, dans une vraie équipe.",
      h1a: "Rejoins",
      h1b: "une vraie équipe",
      sub: "En télétravail, dédié à un projet. Ton temps n'est pas chronométré : on travaille sur la confiance.",
      lookTitle: "Ce que nous cherchons",
      look: [
        "L'aisance à communiquer compte plus que l'expérience. Tu apportes la tienne, on t'accompagne.",
      ],
      perksTitle: "Chez BestCall",
      perks: [
        "Un projet dédié, aux mêmes horaires",
        "Une formation, puis un suivi au quotidien",
        "Une équipe qui s'entraide",
        "Une fondatrice disponible",
      ],
      signature: "Marta, fondatrice",
      count: "1",
      countLabel: "offre à pourvoir",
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
      formTitle: "Postuler",
      spontTitle: "Candidature spontanée",
      spontSub: "Envoie ton CV : on te recontacte dès qu'un projet s'ouvre dans ta langue.",
      spontBtn: "Envoyer mon CV",
    },

    quote: {
      title: "Demander un devis centre d'appel | BestCall",
      description:
        "Décrivez votre projet : Marta, fondatrice de BestCall, vous répond sous 48 h. Essai de 30 jours sans engagement.",
      h1: "Parlons de votre projet",
      sub: "Réponse sous 48 h, par Marta.",
      intro: "Quelques mots suffisent : vos volumes, vos langues, vos horaires.",
      nextTitle: "Ensuite",
      next: [
        "Marta vous répond sous 48 h.",
        "Vous recevez une proposition personnalisée.",
        "Vous démarrez par un essai de 30 jours.",
      ],
      recruitTitle: "Vous cherchez un emploi ?",
      recruitText: "Nous recrutons des conseillers en télétravail.",
      recruitSub: "",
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
