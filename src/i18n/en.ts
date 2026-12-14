// EN texts — translated from the French reference (Marta's words, December 2026).
import type { Content } from "./fr";

const en: Content = {
  nav: {
    home: "Home",
    services: "Services",
    about: "About us",
    method: "Our method",
    why: "Why us",
    compare: "Resources",
    jobs: "Careers",
    quote: "Request a quote",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    language: "Language",
  },
  footer: {
    rights: "BestCall 2026 • All rights reserved",
    company: "Unipessoal, Lda. Portugal",
    legal: "Legal notice",
  },
  languages: ["Français", "Português", "English", "Español", "Italiano", "Deutsch", "Türkçe"],
  form: {
    name: "Your full name",
    email: "Your email",
    phone: "Your phone number",
    company: "Your company name",
    project: "Your project in a few words",
    job: "Position you are applying for",
    cv: "Your CV",
    cover: "Cover letter",
    message: "Anything you would like to add?",
    optional: "(optional)",
    consent:
      "Your data is processed in order to respond to your requests for information. For more information on how your data is processed and how to exercise your rights, please refer to our <a href=\"{legal}\">Terms of Use</a>.",
    sendQuote: "Send your request",
    sendJob: "Send your application",
  },
  pages: {
    home: {
      title: "BestCall | French-speaking call centre in Portugal",
      description:
        "Advisors dedicated to your company, from Portugal, in 7 languages. Start with one advisor and a 30-day trial, no commitment.",
      h1Seo: "BestCall, French-speaking call centre in Portugal:",
      pill: "French-speaking call centre · Portugal",
      heroA: "Your voice,",
      heroB: "carried by BestCall.",
      intro: "Advisors dedicated to your company. Your customers won't feel the difference.",
      ctaQuote: "Request a quote",
      ctaWho: "Discover BestCall",
      stats: [
        { value: "7", label: "languages" },
        { value: "16", label: "advisors" },
        { value: "30 d", label: "trial, no commitment" },
      ],
      trustTitle: "They trust us with their voice",
      whyEyebrow: "Why BestCall",
      whyTitle: "Small, on purpose.",
      pillars: [
        { title: "Dedicated advisors", text: "Always the same people, at the same hours, trained in your brand." },
        { title: "A founder you can reach", text: "You talk to Marta directly. No middleman." },
        { title: "From one advisor", text: "Small volumes are welcome. Your team grows with you." },
      ],
      founderEyebrow: "The founder",
      founderQuote: "“Quantity doesn't make quality.”",
      founderText: "Almost 25 years in call centres, in Portugal and France. Marta founded BestCall to do things differently.",
      signature: "Marta Alves",
      signatureRole: "Founder of BestCall",
      founderLink: "Her story",
      proofEyebrow: "Our first client",
      proofTitle: "Wengo, for 3 years",
      proofBeforeLabel: "At the start",
      proofBefore: ["2 advisors", "1 language", "Customer service"],
      proofAfterLabel: "Today",
      proofAfter: ["3 languages", "Inbound and outbound calls", "E-mails"],
      testimonial:
        "Customer service is a lever for revenue growth! At BestCall you’ll find passionate, curious and agile people.",
      testimonialAuthor: "Anne-Fleur, Director, MyBestPro (Wengo)",
      startTitle: "Getting started, simply",
      start: [
        { title: "You write to us", text: "Marta replies within 48 hours." },
        { title: "We train your team", text: "In place within 2 to 4 weeks." },
        { title: "You try it for 30 days", text: "No commitment, with a review." },
      ],
      ctaTitle: "Let's talk about your project.",
      ctaText: "A reply within 48 hours, from Marta.",
      ctaBtn: "Request a quote",
    },

    services: {
      title: "Outsourced customer service in 7 languages | BestCall",
      description:
        "Customer service, outbound calls, appointment setting, amicable debt collection: dedicated advisors from Portugal, from a single advisor.",
      h1: "Our services",
      sub: "Dedicated advisors, trained in the way you work.",
      btn: "Request a quote",
      servicesTitle: "What we do",
      items: [
        { title: "Customer service", text: "Inbound calls and e-mails. A personal welcome, never recited." },
        { title: "Outbound calls and appointments", text: "Follow-ups, sign-ups, appointment setting. Useful calls, on contacts you know." },
        { title: "Amicable debt collection", text: "Always amicable first. Firm when needed, professional always." },
        { title: "Retention", text: "Listen, understand the real need, offer the right solution." },
      ],
      refuse: "No pushy selling, no purchased lists, no promises we can't keep.",
      stepsTitle: "How it works",
      steps: [
        { title: "Your needs", text: "A reply within 48 hours." },
        { title: "Recruitment", text: "Language test validated by you." },
        { title: "Training", text: "Team in place within 2 to 4 weeks." },
        { title: "Trial", text: "30 days, no commitment." },
      ],
      whyTitle: "In short",
      why: [
        { value: "7", title: "languages", text: "FR, PT, EN, ES, IT, DE, TR." },
        { value: "1", title: "advisor to start", text: "Your team grows with your results." },
        { value: "30", title: "day trial", text: "No commitment." },
      ],
      compareText: "In-house team or outsourcing? <a href=\"{compare}\">Compare the two models</a>.",
      quoteBtn: "Request a quote",
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "Do I need to commit for long?", a: ["No. You start with a 30-day trial, with no commitment."] },
        { q: "Do my advisors work for other clients?", a: ["Your hours are yours alone: always the same advisors, at the same hours."] },
        { q: "Where do your advisors work?", a: ["Remotely, with a computer provided by BestCall. Support is daily."] },
        { q: "How is the service billed?", a: ["By production hour, or per action when the job allows it. Tailored quote."] },
      ],
      moreBtn: "Another question?",
    },

    about: {
      title: "About us | BestCall, founded by Marta Alves",
      description:
        "BestCall was founded by Marta Alves after almost 25 years in call centres, in Portugal and France. 16 advisors, on a human scale.",
      eyebrow: "About us",
      h1: "“I'm small, but I want to be about quality.”",
      sub: "Marta Alves, founder of BestCall.",
      storyTitle: "A story born from a real need",
      story: [
        "Almost 25 years in call centres: advisor, supervisor, manager, then customer service lead at Wengo. When the provider could no longer find Portuguese-speaking advisors for nights and weekends, Marta founded BestCall.",
        "She trains every new advisor herself and follows results closely.",
      ],
      storyQuote: "I manage my team the way I always wished I had been managed.",
      signature: "Marta Alves",
      signatureRole: "Founder of BestCall",
      photoAlt: "Marta Alves, founder of BestCall",
      originsTitle: "Portugal and French",
      origins: [
        "Born in Portugal, in France for 16 years. Portugal has French-speaking advisors of great quality, often trilingual.",
      ],
      wordsTitle: "Our words",
      wordsLead: "",
      words: [
        { no: "Operator", yes: "Advisor", why: "An advisor guides and helps." },
        { no: "Call floor", yes: "Team", why: "We don't run a call floor." },
        { no: "Provider", yes: "Partner", why: "We bring you back your customers' voice." },
      ],
      refuseTitle: "What we refuse",
      refuse: [
        "Pushy selling",
        "Calls on purchased lists",
        "Promises we can't keep",
        "Growing just for the sake of it",
      ],
      teamTitle: "16 advisors, a real team",
      team: [
        "Remote, but never alone: we help each other, and asking for help is the rule. A mistake is fixed for the customer first, then discussed in private.",
      ],
      teamStoryTitle: "",
      teamStory: "",
      teamQuote: "“Quality doesn't leave with an advisor. It stays at BestCall.”",
      ctaBtn: "Request a quote",
    },

    method: {
      title: "Our method and technology | BestCall",
      description:
        "Recruitment, training by the founder, double listening, ongoing training and analysis with Graam: the BestCall method.",
      eyebrow: "Our method",
      h1: "It's not what you say, it's how you say it.",
      sub: "Recruit, train, support, analyse.",
      stepsTitle: "Six steps",
      steps: [
        { title: "Recruit", text: "For ease of communication, more than experience." },
        { title: "Test with you", text: "You validate the language test." },
        { title: "Train", text: "By Marta, from 2 hours to 5 days depending on the job." },
        { title: "Listen from day one", text: "Double listening at start-up." },
        { title: "Support", text: "Call reviews and spoken feedback, every week." },
        { title: "Analyse to act", text: "Figures are there to help the team improve." },
      ],
      timeline: [
        { value: "2–4 wks", label: "for a new team" },
        { value: "3 months", label: "to speak like you" },
        { value: "6 months", label: "to be fully autonomous" },
      ],
      dedicatedTitle: "A truly dedicated team",
      dedicated: [
        "Always the same advisors, at the same hours. Your hours are yours alone.",
      ],
      toolsEyebrow: "Technology",
      toolsTitle: "People, helped by tools",
      tools: [
        "Our calls run on <strong>Graam</strong>, cloud telephony that lets us analyse quickly and act.",
        "AI helps us plan and train. It doesn't replace the conversation: an angry or worried customer needs a person.",
      ],
      graamLink: "Discover Graam",
      graamAlt: "Interface of Graam cloud telephony",
      quote: "The further AI goes, the more people will be there at the moment that matters.",
      ctaBtn: "Request a quote",
    },

    why: {
      title: "Why choose BestCall for your call centre?",
      description:
        "Dedicated advisors, a founder you can reach, from a single advisor, a 30-day trial: what sets BestCall apart.",
      h1: "Why BestCall?",
      sub: "“You're right to compare. Ask the other one who will be answering your customers in six months.”",
      btn: "What sets us apart",
      cards: [
        { title: "Dedicated advisors", text: "The same people, who know your company." },
        { title: "A reachable founder", text: "No account manager in between." },
        { title: "From one advisor", text: "Large providers start at 20 seats." },
        { title: "Partner", text: "We bring you back what your customers say." },
        { title: "Ongoing training", text: "Quality is built every day." },
        { title: "30-day trial", text: "No commitment." },
      ],
      philoTitle: "Our conviction",
      philoLead: "Customer service should be the priority: your customers are what make your company grow.",
      philo: [
        "A customer who calls must feel they are calling your company, not a call centre. And one badly handled call costs far more than the difference in price.",
      ],
      compareText: "In-house team or outsourcing? <a href=\"{compare}\">Compare the two models</a>.",
      quoteBtn: "Request a quote",
      testiTitle: "They trust us",
      testiSub: "",
      testimonial: [
        "“Marta and her team have been working for us for 3 years, across every area of customer relations — acquisition, retention, service, debt collection.",
        "Customer service is a lever for revenue growth! At BestCall you’ll find passionate, curious and agile people. Want to know more? Don’t hesitate!”",
      ],
      author: "Anne-Fleur, Director, MyBestPro (Wengo)",
      finalBtn: "Request a quote",
    },

    compare: {
      title: "Traditional or outsourced call centre: which should you choose?",
      description:
        "Traditional call centre or nearshore outsourcing? Compare costs, lead times, languages, technology and GDPR compliance to choose your model.",
      eyebrow: "Comparison",
      h1: "BestCall vs a traditional call centre: which model should you choose?",
      summaryLabel: "In short",
      summary:
        "A traditional call centre relies on an in-house team: direct control, but high fixed costs and a long set-up. BestCall’s nearshore model outsources customer relations from Portugal, with hourly billing, a team in place within two weeks to a month, seven languages and 24/7 coverage. The right choice mainly depends on your call volumes, your language needs and your tolerance for fixed costs.",
      tocTitle: "Contents",
      toc: [
        "Two models for the same mission",
        "Comparison table, criterion by criterion",
        "What each criterion really changes",
        "When each model is the right choice",
        "5 questions to ask yourself",
        "Frequently asked questions",
      ],
      intro: [
        "Customer relations (support, prospecting, debt collection, sales restructuring) can be managed in two ways: in-house, with a traditional call centre, or by entrusting the activity to an external provider.",
        "In France, customer relations are still mostly managed in-house: outsourcing accounts for around a quarter of contact centre activity (Xerfi, 2023). Both models coexist, and the right choice depends on each company’s context.",
        "Both approaches meet the same need, but their cost structure, speed of deployment and flexibility are not comparable. This page compares the two models without naming any competing provider: the comparison is about two ways of organising, not about companies. Discover the details of <a href=\"{services}\">our outsourced customer relations solutions</a>.",
      ],
      models: [
        {
          title: "The traditional call centre",
          text: [
            "An in-house structure: the company recruits and trains its advisors, rents premises, funds its telephony infrastructure and handles supervision itself. Management control is direct and integration into the company culture is total. On the other hand, significant fixed costs remain due whatever the actual volume.",
          ],
        },
        {
          title: "Nearshore outsourcing",
          text: [
            "Entrusting customer relations to a provider that is geographically and culturally close. BestCall operates from Portugal (Amora, Seixal), with advisors working remotely. No more fixed in-house team costs: an hourly rate indexed to actual activity, on infrastructure and supervision that are already in place.",
            "Nearshore sits between two extremes: the domestic call centre, close but expensive, and distant offshore, cheap but culturally remote and outside the EU. Portugal combines European proximity with labour costs (employer cost) lower than in France in administrative and support services, which include call centres (Eurostat, 2025).",
            "To understand our philosophy, see <a href=\"{why}\">why choose BestCall</a>.",
          ],
        },
      ],
      tableEyebrow: "Comparison table",
      tableTitle: "The two models, criterion by criterion",
      tableHead: ["Criterion", "Traditional call centre", "Nearshore outsourcing (BestCall)"],
      rows: [
        ["Cost model", "High fixed costs: recruitment, training, premises, supervision, technology, social charges", "Hourly billing, variable costs indexed to actual activity"],
        ["Set-up time", "Several weeks to several months", "A team in place within two weeks to a month"],
        ["Scalability", "Slow: every increase in workload requires a new recruitment cycle", "Fast, up or down, without internal reorganisation"],
        ["Languages covered", "Usually 1 to 2 languages, limited to the local labour pool", "7 languages: French, Portuguese, English, Spanish, Italian, German, Turkish"],
        ["Channels", "Often focused on voice", "Phone (inbound / outbound), email, live chat and social media"],
        ["Hours", "Limited by internal organisation and the cost of night teams", "24/7"],
        ["Technology", "To be funded and maintained in-house (telephony, supervision, reporting)", "Cloud infrastructure included, with the Graam cloud phone system"],
        ["Tool integration", "Depends on the internal IT system; integration projects are often heavy", "Compatible with most CRMs on the market: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM; workflows adapted to the client’s processes"],
        ["Legal framework", "Under the company’s full and sole responsibility", "Provider established in the EU (Portugal)"],
        ["Location", "On company premises, in the home country", "Head office in Portugal (Amora, Seixal), advisors working remotely"],
        ["Contractual commitment", "Long-term structure: permanent contracts, leases, equipment depreciated over several years", "Flexible model, no long-term commitment imposed"],
        ["Management and control", "Direct control, close supervision", "Supervision provided by the provider, with reporting and processes adapted to the client"],
        ["Experience", "Varies from one company to another", "Team led by professionals with more than 25 years of combined experience in customer relations"],
      ],
      analysisEyebrow: "Analysis",
      analysisTitle: "What each criterion really changes",
      analysis: [
        {
          title: "Costs: fixed versus variable",
          text: [
            "This is the fundamental difference. An in-house call centre turns customer relations into a fixed cost centre: salaries and charges are due every month, whether the phone rings or not. Hourly outsourcing converts these fixed costs into variable costs, aligned with actual volumes. For a seasonal or growing business, the difference in financial risk is significant.",
            "The billing method matters as much as the amount. An hourly rate indexed to advisors’ actual production time, the Agent Production Hour, can be checked line by line, whereas an overall monthly flat fee makes spending hard to link to activity. BestCall bills per production hour, with no opaque flat fees.",
          ],
          note: "With an in-house team, payroll and charges are due even when volume drops. With hourly billing, spending follows actual activity, up or down.",
        },
        {
          title: "Set-up time",
          text: [
            "Building an in-house team means recruiting, training, equipping and breaking in advisors: a cycle measured in weeks, often months. A provider that already has the teams, technology and procedures can put a team in place much faster: at BestCall, within two weeks to a month. This speed matters for a product launch, an unexpected peak in activity or taking over a failing service.",
          ],
        },
        {
          title: "Language coverage",
          text: [
            "An in-house call centre is limited by its local labour pool: recruiting native advisors in five or six languages in the same place is difficult and expensive. BestCall’s nearshore model covers seven languages (French, Portuguese, English, Spanish, Italian, German, Turkish) from a single set-up, making it possible to address several European markets without multiplying locations.",
          ],
        },
        {
          title: "Technology and integration",
          text: [
            "With a traditional call centre, telephony, supervision and reporting have to be funded and maintained in-house. The outsourced model includes this infrastructure: BestCall relies on the Graam cloud phone system and is compatible with the main CRMs on the market (Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM). In-house and external teams work on the same tools, as a single service.",
          ],
        },
        {
          title: "Compliance and security",
          text: [
            "Data protection is a concern in both models. In-house, the company bears sole responsibility. When outsourcing, it shares it with its provider, under a GDPR-compliant data processing agreement.",
            "A provider established in Portugal is directly subject to the GDPR, as the country is part of the European Union. With an offshore call centre outside the EU, any transfer of data to a third country must also be regulated.",
          ],
        },
      ],
      midCta: "Would you like to estimate the cost of an outsourced service for your business?",
      ctaBtn: "Request a free quote",
      decisionEyebrow: "Decision guide",
      decisionTitle: "When each model is the right choice",
      tradTitle: "The traditional model still makes sense if…",
      trad: [
        "your call volumes are very low and stable;",
        "your business is single-language, in a single time zone;",
        "you need direct day-to-day management control;",
        "your advisors must be physically integrated with other teams;",
        "internal regulatory constraints require on-site processing.",
      ],
      nearTitle: "Nearshore outsourcing wins if…",
      near: [
        "your volumes are variable, seasonal or growing fast;",
        "you need several European languages;",
        "you want to convert fixed costs into variable costs;",
        "you need to be operational quickly;",
        "you want extended hours (evenings, weekends, 24/7);",
        "you don’t want to invest in telephony infrastructure.",
      ],
      bothTitle: "What if the answer were both?",
      both: "Many companies don’t choose: they keep a small in-house team for high-value calls (strategic clients, technical cases, sensitive topics) and entrust first-level support, overflow and seasonal peaks to a provider. This hybrid model combines control over critical cases with cost flexibility on volume. BestCall also works in this configuration, alongside an in-house team.",
      methodEyebrow: "Method",
      methodTitle: "How to choose: 5 questions to ask yourself",
      questions: [
        { q: "Are my volumes stable or variable?", a: "The more they vary, the more advantageous the hourly model." },
        { q: "Do I need several languages?", a: "Beyond two languages, an in-house team quickly becomes hard to staff." },
        { q: "What share of fixed costs am I prepared to carry?", a: "Outsourcing reduces them, at the price of less direct control." },
        { q: "How soon do I need to be operational?", a: "Two weeks to a month with BestCall, often several months in-house." },
        { q: "Is telephony infrastructure part of my core business?", a: "If not, maintaining it in-house is rarely profitable." },
      ],
      methodOutro:
        "Whichever model you choose, its success depends above all on management: KPIs defined from the start, regular call reviews and a dedicated contact on the provider’s side.",
      methodologyEyebrow: "Methodology",
      methodology:
        "This comparison is based on common practice in the customer relations sector and on BestCall’s operating model: hourly billing, based in Portugal, seven languages, cloud infrastructure. No competing provider is named: the comparison concerns two organisational models. Information specific to BestCall can be checked on our <a href=\"{services}\">Services & Solutions</a> and <a href=\"{legal}\">Legal notice</a> pages.",
      faqEyebrow: "Frequently asked questions",
      faqTitle: "What companies ask us",
      faq: [
        { q: "What is the difference between a traditional call centre and an outsourced call centre?", a: "A traditional call centre is managed in-house: the company recruits, trains and supervises its advisors and funds its infrastructure. An outsourced call centre entrusts this activity to a provider, with billing indexed to actual activity rather than fixed costs." },
        { q: "Is outsourcing a call centre GDPR-compliant?", a: "It can be: the company that outsources remains the data controller and must bind its provider with a GDPR-compliant data processing agreement. A provider established in the European Union, such as in Portugal, is directly subject to the GDPR; with a provider outside the EU, any data transfer must also be regulated." },
        { q: "How long does it take to launch an outsourced service?", a: "At BestCall, two weeks to a month. The provider already has the teams, technology and procedures; there is no recruitment cycle or technical set-up for the client to handle." },
        { q: "Can an outsourced call centre be integrated with our CRM?", a: "Yes, without difficulty. BestCall solutions are compatible with most tools on the market: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM and many more. Workflows are adapted to the client’s internal processes." },
        { q: "In which languages does BestCall provide customer relations?", a: "In seven languages: French, Portuguese, English, Spanish, Italian, German and Turkish." },
        { q: "What is nearshore outsourcing?", a: "It means entrusting customer relations to a provider located in a country that is geographically and culturally close. BestCall operates from Portugal, within the European Union. In administrative and support services, which include call centres, labour costs (employer cost) in Portugal are lower than in France (Eurostat, 2025)." },
      ],
      finalTitle: "Not sure which model suits your business?",
    },

    jobs: {
      title: "Remote call centre jobs in Portugal | BestCall",
      description:
        "Join BestCall: remote advisor, dedicated to one project, in a real team.",
      h1a: "Join",
      h1b: "a real team",
      sub: "Remote, dedicated to one project. Your time isn't clocked: we work on trust.",
      lookTitle: "What we look for",
      look: [
        "Ease of communication counts more than experience. You bring yours, we support you.",
      ],
      perksTitle: "At BestCall",
      perks: [
        "A dedicated project, at the same hours",
        "Training, then daily support",
        "A team that helps each other",
        "A founder who is available",
      ],
      signature: "Marta, founder",
      count: "1",
      countLabel: "job open",
      offer: {
        date: "Posted on 13 October 2025",
        title: "Call centre operator (inbound/outbound)",
        facts: [
          ["Place of work", "Remote"],
          ["Contract type", "Part-time or full-time"],
          ["Availability", "Immediate"],
        ],
        more: "Learn more",
        less: "Show less",
        intro: "BestCall is looking for call centre operators to strengthen its inbound and outbound customer service team.",
        profileTitle: "Profile",
        profile: "If you have a sales / communication profile and speak several languages, this opportunity is for you!",
        reqTitle: "Requirements:",
        req: [
          "Fluency in Italian, Spanish, French or Turkish is required.",
          "Good sales / communication skills and the ability to work in a team (even remotely)",
          "Basic computer skills from a user’s point of view",
        ],
        condTitle: "Conditions:",
        cond: [
          "100% remote work",
          "Hours: Monday to Friday",
          "We lend laptops and the necessary equipment.",
          "Initial contract: service provision (freelance)",
        ],
        outro:
          "If you meet the requirements and would like to join a dynamic team, fill in the form or send your CV to <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>. You can also follow our job offers on <a href=\"https://www.instagram.com/bestcallpt/\" target=\"_blank\" rel=\"noopener\">Instagram</a>.",
        apply: "Apply now",
      },
      formTitle: "Apply",
      spontTitle: "Speculative application",
      spontSub: "Send your CV: we'll get back to you when a project opens in your language.",
      spontBtn: "Send my CV",
    },

    quote: {
      title: "Request a call centre quote | BestCall",
      description:
        "Describe your project: Marta, BestCall's founder, replies within 48 hours. 30-day trial, no commitment.",
      h1: "Let's talk about your project",
      sub: "A reply within 48 hours, from Marta.",
      intro: "A few words are enough: your volumes, languages and hours.",
      nextTitle: "Next",
      next: [
        "Marta replies within 48 hours.",
        "You receive a tailored proposal.",
        "You start with a 30-day trial.",
      ],
      recruitTitle: "Looking for a job?",
      recruitText: "We hire remote advisors.",
      recruitSub: "",
      recruitBtn: "See careers",
    },

    legal: {
      title: "Legal notice - BestCall",
      description: "Legal notice for the bestcall.pt website, published by BestCall Unipessoal, Lda.",
      h1: "Legal notice",
      sections: [
        {
          text: [
            "This website, available at bestcall.pt (the “Site”), is published by BestCall Unipessoal, located at Rua 1º de Maio, nº 101 – 1º C, 2845-125 Amora – Seixal – Setúbal, Portugal.",
            "Portuguese registration number (NIPC): PT517355817",
            "Hosting: GANDI SAS, a simplified joint-stock company with a share capital of €630,000, whose registered office is at 63-65 boulevard Masséna, 75013 Paris, France, registered with the Paris Trade and Companies Register under number 423 093 459.",
            "Phone: (+33)6 20 17 54 31<br>Email: <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>",
          ],
        },
        {
          title: "Intellectual property",
          text: [
            "All content on this site (texts, images, logos, graphics) is the exclusive property of BestCall Unipessoal, Lda., unless otherwise stated. Any reproduction, representation, modification or use, in whole or in part, of this content, by any means whatsoever, without the prior written consent of BestCall, is prohibited and constitutes infringement.",
          ],
        },
        {
          title: "Data collection",
          text: [
            "When you use this site, BestCall may collect personal data through its forms:",
            "— <em>Contact / quote request form</em>: first name, last name, email address, phone number. This data is processed solely to respond to your request for information.",
            "— <em>Application form (recruitment)</em>: first name, last name, email, phone, desired position, CV and cover letter. This data is processed as part of our recruitment processes and kept for the duration of the process, then for a maximum of 2 years if there is no follow-up, unless you object.",
            "In all cases, your data is collected with your consent and kept for as long as necessary to process your request, in accordance with applicable legal obligations. Under the General Data Protection Regulation (GDPR), you have the right to access, rectify, erase and object to the processing of your data. To exercise these rights, you can contact us at <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>.",
          ],
        },
        {
          title: "Cookies",
          text: [
            "This site uses technical cookies necessary for it to work properly. You can configure your browser at any time to refuse cookies or to be notified when they are placed.",
          ],
        },
      ],
    },
  },
};

export default en;
