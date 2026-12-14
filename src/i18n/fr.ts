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
        "Des conseillers dédiés à votre entreprise, depuis le Portugal, en 7 langues. Démarrage dès un conseiller, essai de 30 jours sans engagement, réponse sous 48 h.",
      h1Seo: "BestCall, centre d'appel francophone au Portugal :",
      pill: "Centre d'appel francophone · Portugal",
      heroA: "Votre voix,",
      heroB: "portée par BestCall.",
      script: "Des conseillers dédiés, dans 7 langues",
      intro: "Ils apprennent votre marque, vos procédures et votre ton, puis restent sur votre projet. Pour vos clients, ils font partie de votre entreprise.",
      ctaPrimary: "Découvrir nos services",
      ctaQuote: "Devis gratuit",
      badgeTitle: "Équipe basée au Portugal",
      badgeText: "16 conseillers en télétravail",
      languagesTitle: "Nos conseillers parlent votre langue",
      aboutEyebrow: "Qui sommes-nous",
      aboutTitle: "Une équipe à taille humaine",
      aboutText: "Fondé par Marta Alves, BestCall fait le choix de la qualité plutôt que du volume : chaque conseiller est formé avec soin, puis accompagné semaine après semaine.",
      aboutLink: "Découvrir notre histoire",
      stats: [
        { value: "25 ans", label: "d'expérience" },
        { value: "16", label: "conseillers" },
        { value: "30 j", label: "d'essai gratuit" },
      ],
      techEyebrow: "Notre technologie",
      techTitle: "Propulsés par Graam",
      techText: "Nos appels passent par Graam, une solution de téléphonie cloud qui enregistre chaque interaction. Nous analysons rapidement, nous ajustons rapidement, et l'humain reste au cœur de chaque échange.",
      tech: [
        { title: "Appels analysés", text: "Chaque échange sert à faire progresser l'équipe." },
        { title: "Double écoute au démarrage", text: "Chaque nouveau conseiller est accompagné dès le premier jour." },
        { title: "Formation continue", text: "Des supports mis à jour au fil de vos évolutions." },
      ],
      servicesEyebrow: "Nos services",
      servicesTitle: "Ce que nous faisons, nous le faisons bien",
      services: [
        { title: "Service client", text: "Appels entrants et e-mails, avec un accueil personnalisé." },
        { title: "Recouvrement amiable", text: "Une approche amiable, ferme lorsque nécessaire, toujours professionnelle." },
        { title: "Appels sortants & rendez-vous", text: "Relances et prises de rendez-vous ciblées." },
        { title: "Fidélisation", text: "Comprendre le besoin réel et proposer la bonne solution." },
      ],
      testiScript: "Ce qu'en disent nos clients",
      testimonial: "« Le service client est un levier de développement du chiffre d'affaires. Chez BestCall, vous trouverez des profils passionnés, curieux et agiles. »",
      testiInitials: "AF",
      testiName: "Anne-Fleur",
      testiRole: "Directrice, MyBestPro (Wengo), cliente depuis 3 ans",
      trustTitle: "Ils nous font confiance",
      yourLogo: "+ Votre logo",
      ctaTitle: "Parlons de votre projet.",
      ctaText: "Un devis gratuit et une réponse personnelle sous 48 h.",
      ctaBtn: "Obtenir un devis gratuit",
    },

    services: {
      title: "Externalisation du service client en 7 langues | BestCall",
      description:
        "Service client, appels sortants, prise de rendez-vous, recouvrement amiable : des conseillers dédiés depuis le Portugal, dès un conseiller.",
      h1: "Services & solutions",
      sub: "Une équipe formée à vos méthodes de travail, qui parle à vos clients comme vous le feriez.",
      btn: "Demander un devis",
      servicesTitle: "Nos services",
      items: [
        { title: "Service client", text: "Appels entrants et e-mails. Un accueil personnalisé, à l'image de votre marque." },
        { title: "Appels sortants et prise de rendez-vous", text: "Relances, finalisation d'inscriptions, prise de rendez-vous : des appels utiles, sur des contacts qualifiés." },
        { title: "Recouvrement amiable", text: "Une approche amiable en priorité, ferme lorsque c'est nécessaire, toujours professionnelle." },
        { title: "Fidélisation", text: "Écouter, identifier le besoin réel et proposer la solution adaptée." },
      ],
      refuse: "Nous ne pratiquons ni la vente forcée, ni les appels sur fichiers achetés.",
      stepsTitle: "Comment nous démarrons",
      steps: [
        { title: "Votre besoin", text: "Une réponse sous 48 h." },
        { title: "Le recrutement", text: "Un test de langue que vous validez." },
        { title: "La formation", text: "Une équipe opérationnelle en 2 à 4 semaines." },
        { title: "L'essai", text: "30 jours, sans engagement." },
      ],
      whyTitle: "En bref",
      why: [
        { value: "7", title: "langues", text: "Français, portugais, anglais, espagnol, italien, allemand, turc." },
        { value: "1", title: "conseiller pour commencer", text: "Votre équipe évolue avec votre activité." },
        { value: "30", title: "jours d'essai", text: "Sans engagement." },
      ],
      compareText: "Équipe interne ou externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Faut-il s'engager sur la durée ?", a: ["Non. Vous commencez par un essai de 30 jours, sans engagement."] },
        { q: "Mes conseillers travaillent-ils pour d'autres clients ?", a: ["Les heures qui vous sont réservées vous sont entièrement dédiées, avec les mêmes conseillers, aux mêmes horaires."] },
        { q: "Où travaillent vos conseillers ?", a: ["En télétravail, sur un poste fourni et sécurisé par BestCall, avec un suivi quotidien."] },
        { q: "Comment le service est-il facturé ?", a: ["À l'heure de production, ou à l'acte lorsque la mission s'y prête. Chaque devis est personnalisé."] },
      ],
      moreBtn: "Une autre question ?",
    },

    about: {
      title: "Qui sommes-nous ? | BestCall, fondé par Marta Alves",
      description:
        "BestCall a été fondé par Marta Alves après près de 25 ans d'expérience en centre d'appel, au Portugal et en France. 16 conseillers, une équipe à taille humaine.",
      eyebrow: "Qui sommes-nous",
      h1: "Une entreprise à taille humaine, exigeante sur la qualité",
      sub: "BestCall a été fondé par Marta Alves, forte de près de 25 ans d'expérience en centre d'appel.",
      storyTitle: "Son parcours",
      story: [
        "Conseillère, superviseure, manager puis responsable de service client : Marta a exercé tous les métiers du centre d'appel, au Portugal comme en France. Elle a créé BestCall pour proposer une autre approche : une équipe à taille humaine, où chaque conseiller est formé et suivi de près. Wengo lui a fait confiance dès le lancement, et reste son client trois ans plus tard.",
        "Aujourd'hui encore, elle forme elle-même chaque nouveau conseiller et analyse les résultats.",
      ],
      storyQuote: "Je dirige mon équipe comme j'aurais aimé être dirigée.",
      signature: "Marta Alves",
      signatureRole: "Fondatrice de BestCall",
      photoAlt: "L'équipe BestCall au travail",
      originsTitle: "Le Portugal, un atout pour le marché francophone",
      origins: [
        "Née au Portugal et installée en France depuis 16 ans, Marta connaît les deux marchés. Le Portugal compte de nombreux conseillers francophones de grande qualité, souvent trilingues.",
      ],
      wordsTitle: "Notre vocabulaire",
      wordsLead: "",
      words: [
        { no: "Téléopérateur", yes: "Conseiller", why: "Un conseiller oriente et accompagne." },
        { no: "Plateau", yes: "Équipe", why: "Nos conseillers forment une véritable équipe." },
        { no: "Prestataire", yes: "Partenaire", why: "Nous vous faisons remonter la voix de vos clients." },
      ],
      refuseTitle: "Nos engagements",
      refuse: [
        "Pas de vente forcée",
        "Pas d'appels sur fichiers achetés",
        "Pas de promesses que nous ne pouvons pas tenir",
        "Une croissance maîtrisée, au service de la qualité",
      ],
      teamTitle: "16 conseillers, une véritable équipe",
      team: [
        "Nos conseillers travaillent à distance, mais jamais seuls : l'entraide est la règle. En cas d'erreur, la priorité est toujours le client, puis l'échange en privé avec le conseiller.",
      ],
      teamStoryTitle: "",
      teamStory: "",
      teamQuote: "« La qualité ne part pas avec un conseiller : elle appartient à BestCall. »",
      ctaBtn: "Demander un devis",
    },

    method: {
      title: "Notre méthode et notre technologie | BestCall",
      description:
        "Recrutement, formation par la fondatrice, double écoute, formation continue et analyse avec Graam : la méthode BestCall.",
      eyebrow: "Notre méthode",
      h1: "Tout est dans la manière de dire les choses",
      sub: "Recruter, former, accompagner, analyser : quatre étapes pour une qualité constante.",
      stepsTitle: "Six étapes clés",
      steps: [
        { title: "Recruter", text: "Nous privilégions l'aisance relationnelle à l'expérience." },
        { title: "Valider avec vous", text: "Vous validez vous-même le test de langue." },
        { title: "Former", text: "De 2 heures à 5 jours selon la mission, par Marta." },
        { title: "Accompagner dès le 1er jour", text: "Double écoute au démarrage de chaque conseiller." },
        { title: "Suivre au quotidien", text: "Écoutes régulières et retours personnalisés." },
        { title: "Analyser pour agir", text: "Les indicateurs servent à faire progresser l'équipe." },
      ],
      timeline: [
        { value: "2–4 sem.", label: "pour constituer une équipe" },
        { value: "3 mois", label: "pour maîtriser votre discours" },
        { value: "6 mois", label: "pour une autonomie complète" },
      ],
      dedicatedTitle: "Une équipe réellement dédiée",
      dedicated: [
        "Les mêmes conseillers, aux mêmes horaires. Les heures qui vous sont réservées vous sont entièrement consacrées.",
      ],
      toolsEyebrow: "Technologie",
      toolsTitle: "Des outils au service de l'humain",
      tools: [
        "Nos appels passent par <strong>Graam</strong>, une solution de téléphonie cloud qui nous permet d'analyser rapidement et d'agir.",
        "L'intelligence artificielle nous aide à planifier et à former. Elle ne remplace pas la conversation : un client inquiet ou mécontent a besoin d'un interlocuteur humain.",
      ],
      graamLink: "Découvrir Graam",
      graamAlt: "Interface de la solution de téléphonie cloud Graam",
      quote: "Plus l'IA progresse, plus l'humain fait la différence au moment qui compte.",
      ctaBtn: "Demander un devis",
    },

    why: {
      title: "Pourquoi choisir BestCall pour votre centre d'appel ?",
      description:
        "Conseillers dédiés, fondatrice joignable, démarrage dès un conseiller, essai de 30 jours : ce qui distingue BestCall.",
      h1: "Pourquoi choisir BestCall ?",
      sub: "Comparer est légitime. Posez simplement cette question : qui répondra à vos clients dans six mois ?",
      btn: "Ce qui nous distingue",
      cards: [
        { title: "Toujours les mêmes interlocuteurs", text: "Des conseillers qui connaissent votre entreprise." },
        { title: "Une fondatrice joignable", text: "Un contact direct, sans intermédiaire." },
        { title: "Dès un conseiller", text: "Là où les grands acteurs démarrent à 20 postes." },
        { title: "Un vrai partenaire", text: "Nous vous faisons remonter ce que disent vos clients." },
        { title: "Une formation continue", text: "Des écoutes et des retours chaque semaine." },
        { title: "Un essai de 30 jours", text: "Sans engagement." },
      ],
      philoTitle: "Notre conviction",
      philoLead: "Le service client doit être une priorité : ce sont vos clients qui font grandir votre entreprise.",
      philo: [
        "Un client qui appelle doit avoir le sentiment de s'adresser à votre entreprise, et non à un centre d'appel. Un appel mal géré coûte bien plus cher que la différence de prix.",
      ],
      compareText: "Équipe interne ou externalisation ? <a href=\"{compare}\">Comparez les deux modèles</a>.",
      quoteBtn: "Demander un devis",
      testiTitle: "Ils nous font confiance",
      testiSub: "",
      testimonial: [
        "« Marta et son équipe travaillent pour nous depuis 3 ans, sur l'ensemble de la relation client : acquisition, fidélisation, service et recouvrement.",
        "Le service client est un levier de développement du chiffre d'affaires. Chez BestCall, vous trouverez des profils passionnés, curieux et agiles. »",
      ],
      author: "Anne-Fleur, directrice, MyBestPro (Wengo)",
      finalBtn: "Demander un devis",
    },

    compare: {
      title: "Centre d'appel interne ou externalisé : que choisir ? | BestCall",
      description:
        "Centre d'appel interne ou externalisé au Portugal ? Coûts, délais, langues, flexibilité : l'essentiel pour choisir le bon modèle.",
      eyebrow: "Ressources",
      h1: "Centre d'appel interne ou externalisé : que choisir ?",
      summary:
        "Une équipe interne offre un contrôle direct, mais impose des coûts fixes et un démarrage long. L'externalisation au Portugal transforme ces coûts en dépense variable, avec une équipe opérationnelle en quelques semaines, dans plusieurs langues.",
      tableTitle: "L'essentiel en un coup d'œil",
      tableHead: ["", "Équipe interne", "Externalisation avec BestCall"],
      rows: [
        ["Coûts", "Fixes : salaires, locaux, outils", "Variables : facturation à l'heure de production"],
        ["Démarrage", "Plusieurs mois", "2 à 4 semaines"],
        ["Langues", "1 à 2, selon le bassin d'emploi", "7 langues"],
        ["Volume minimum", "Une équipe complète", "Dès un conseiller"],
        ["Flexibilité", "Lente : chaque hausse implique un recrutement", "Ajustement rapide, à la hausse comme à la baisse"],
        ["Engagement", "Contrats, baux, matériel", "Essai de 30 jours sans engagement"],
        ["Données", "Sous votre responsabilité", "Prestataire basé dans l'UE, conforme au RGPD"],
      ],
      chooseTitle: "Quel modèle vous correspond ?",
      tradTitle: "L'équipe interne, si…",
      trad: [
        "vos volumes sont faibles et stables ;",
        "vous travaillez dans une seule langue ;",
        "vous avez besoin d'un encadrement sur site.",
      ],
      nearTitle: "L'externalisation, si…",
      near: [
        "vos volumes varient ou augmentent ;",
        "vous avez besoin de plusieurs langues ;",
        "vous voulez démarrer rapidement ;",
        "vous préférez des coûts variables.",
      ],
      both: "Les deux modèles peuvent aussi se compléter : votre équipe garde les dossiers sensibles, BestCall prend en charge les pics d'activité et les autres langues.",
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "L'externalisation est-elle conforme au RGPD ?", a: "Oui. BestCall est une entreprise portugaise, donc établie dans l'Union européenne et soumise au RGPD. Un contrat de sous-traitance encadre le traitement des données." },
        { q: "Combien de temps faut-il pour démarrer ?", a: "Une équipe est opérationnelle en 2 à 4 semaines, recrutement et formation compris." },
        { q: "Peut-on commencer petit ?", a: "Oui, dès un conseiller, avec un essai de 30 jours sans engagement." },
        { q: "Dans quelles langues travaillez-vous ?", a: "Français, portugais, anglais, espagnol, italien, allemand et turc." },
      ],
      finalTitle: "Vous hésitez encore ? Parlons de votre activité.",
      ctaBtn: "Demander un devis",
    },

    jobs: {
      title: "Recrutement centre d'appel en télétravail au Portugal | BestCall",
      description:
        "Rejoignez BestCall : conseiller en télétravail, dédié à un projet, au sein d'une équipe soudée.",
      h1a: "Rejoignez",
      h1b: "une équipe soudée",
      sub: "En télétravail, dédié à un projet. Votre temps n'est pas chronométré : nous travaillons sur la confiance.",
      lookTitle: "Ce que nous recherchons",
      look: [
        "L'aisance relationnelle compte davantage que l'expérience. Vous apportez la vôtre, nous vous accompagnons.",
      ],
      perksTitle: "Chez BestCall",
      perks: [
        "Un projet dédié, avec des horaires fixes",
        "Une formation initiale, puis un accompagnement régulier",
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
      spontSub: "Envoyez-nous votre CV : nous vous recontacterons dès qu'un projet s'ouvre dans votre langue.",
      spontBtn: "Envoyer mon CV",
    },

    quote: {
      title: "Demander un devis centre d'appel | BestCall",
      description:
        "Décrivez votre projet : Marta, fondatrice de BestCall, vous répond sous 48 h. Essai de 30 jours sans engagement.",
      h1: "Parlons de votre projet",
      sub: "Une réponse personnelle sous 48 h.",
      intro: "Quelques informations suffisent : vos volumes, vos langues et vos horaires.",
      nextTitle: "La suite",
      next: [
        "Marta vous répond sous 48 h.",
        "Vous recevez une proposition personnalisée.",
        "Vous démarrez avec un essai de 30 jours.",
      ],
      recruitTitle: "Vous cherchez un emploi ?",
      recruitText: "Nous recrutons des conseillers en télétravail.",
      recruitSub: "",
      recruitBtn: "Voir nos offres",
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
