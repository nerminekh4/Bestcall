// Textos ES — traducidos de la referencia francesa (palabras de Marta, diciembre de 2026).
import type { Content } from "./fr";

const es: Content = {
  nav: {
    home: "Inicio",
    services: "Servicios",
    about: "Quiénes somos",
    method: "Nuestro método",
    why: "¿Por qué nosotros?",
    compare: "Recursos",
    jobs: "Empleo",
    quote: "Solicitar presupuesto",
    menu: "Menú",
    close: "Cerrar",
    skip: "Ir al contenido",
    language: "Idioma",
  },
  footer: {
    rights: "BestCall 2026 • Todos los derechos reservados",
    company: "Unipessoal, Lda. Portugal",
    legal: "Aviso legal",
  },
  languages: ["Français", "Português", "English", "Español", "Italiano", "Deutsch", "Türkçe"],
  form: {
    name: "Su nombre y apellidos",
    email: "Su correo electrónico",
    phone: "Su teléfono",
    company: "Nombre de su empresa",
    project: "Su proyecto en pocas palabras",
    job: "Puesto al que aspira",
    cv: "Su CV",
    cover: "Carta de presentación",
    message: "¿Algo que añadir?",
    optional: "(opcional)",
    consent:
      "Sus datos se tratan para responder a sus solicitudes de información. Para más información sobre el tratamiento de sus datos y el ejercicio de sus derechos, consulte las <a href=\"{legal}\">Condiciones Generales de Uso</a>.",
    sendQuote: "Enviar su solicitud",
    sendJob: "Enviar su candidatura",
  },
  pages: {
    home: {
      title: "BestCall | Call center francófono en Portugal, a escala humana",
      description:
        "BestCall lleva la voz de su empresa al teléfono desde Portugal: asesores dedicados, formados en su marca, en 7 idiomas. Desde un solo asesor, con una prueba de 30 días.",
      welcome: "Bienvenido a BestCall",
      h1: "BestCall, call center francófono en Portugal",
      pill: "7 idiomas · asesores dedicados · desde 1 asesor",
      heroA: "Su voz,",
      heroB: "llevada por BestCall.",
      script: "a escala humana, desde Portugal",
      intro:
        "Cuando sus clientes llaman, no deben darse cuenta de que hablan con un proveedor externo. Nuestros asesores aprenden su marca, sus procedimientos y su manera de hablar. Y se quedan en su proyecto.",
      partner: "Para las pymes que quieren crecer, sin un call center con espíritu de fábrica.",
      ctaWho: "Quiénes somos",
      ctaQuote: "Hablar de mi proyecto",
      languagesTitle: "Nuestros asesores hablan su idioma",
      stats: [
        { value: "7", label: "idiomas cubiertos" },
        { value: "16", label: "asesores en el equipo" },
        { value: "1", label: "asesor basta para empezar" },
      ],
      painEyebrow: "Por qué existe BestCall",
      painTitle: "Lo que vi en otros sitios, y me niego a hacer",
      painLead:
        "Pasé casi 25 años en call centers. También estuve al otro lado, gestionando proveedores para un cliente. Esto es lo que no quería repetir.",
      pains: [
        {
          title: "Una formación al principio, y luego nada",
          text: "Un guion, unos objetivos, y el asesor que se las arregle. Nosotros invertimos más en la formación continua que en la inicial.",
        },
        {
          title: "Un asesor que cambia cada tres meses",
          text: "Y un cliente que tiene que repetir su historia en cada llamada. Sus asesores se quedan en su proyecto, en los mismos horarios.",
        },
        {
          title: "Echar la culpa a los asesores",
          text: "La culpa no es de los asesores, es de quien les da las llaves. Si algo no va bien, lo reconozco y llego con una solución.",
        },
        {
          title: "Un cliente reducido a una cifra",
          text: "«Objetivo cumplido, punto.» Detrás de las cifras hay una calidad que se juega cada día, en el acompañamiento y la comunicación.",
        },
      ],
      originEyebrow: "Nuestra historia",
      originTitle: "«¿Y por qué no yo?»",
      origin: [
        "BestCall nació de una necesidad real. Yo era responsable de atención al cliente en Wengo, para los mercados portugués y turco. El proveedor de entonces no conseguía encontrar asesores lusófonos para las noches y los fines de semana.",
        "Lo hablé tomando un café con la directora de Wengo, que confió en mí. Asesora, supervisora, mánager, responsable de operaciones: había ocupado todos los puestos de un call center. Solo me faltaba pasar al otro lado.",
      ],
      signature: "Marta Alves",
      signatureRole: "Fundadora de BestCall",
      originLink: "Leer nuestra historia",
      methodEyebrow: "Cómo trabajamos",
      methodTitle: "No es lo que se dice, es cómo se dice",
      steps: [
        { title: "Contrato para su proyecto", text: "Busco primero soltura al comunicar. La prueba de idioma se hace con usted." },
        { title: "Formo yo misma al equipo", text: "De dos horas a cinco días según la misión, y luego doble escucha desde el primer día." },
        { title: "Acompañamos cada día", text: "Escuchas, comentarios de viva voz, módulos actualizados: la calidad se construye a diario." },
        { title: "Analizo para actuar", text: "Las cifras sirven para hacer evolucionar al equipo, no solo para rellenar un informe." },
      ],
      methodNote: "Un nuevo equipo está en marcha en dos semanas a un mes.",
      methodLink: "Descubrir nuestro método",
      proofEyebrow: "Nuestro primer cliente",
      proofTitle: "Con Wengo, crecimos gracias a los resultados",
      proofBeforeLabel: "Al principio, hace tres años",
      proofBefore: ["2 asesores", "1 idioma", "la atención al cliente"],
      proofAfterLabel: "Hoy",
      proofAfter: ["3 idiomas", "llamadas entrantes y salientes", "e-mails"],
      proofQuote:
        "Al teléfono, los clientes de Wengo hablan con nuestro equipo como si hablaran con Wengo. Es uno de mis mayores orgullos.",
      testimonial:
        "¡La atención al cliente es una palanca de crecimiento de la facturación! En BestCall encontrará perfiles apasionados, curiosos y ágiles.",
      testimonialAuthor: "Anne-Fleur, directora, MyBestPro (Wengo)",
      offerEyebrow: "Empezar de forma sencilla",
      offerTitle: "No hace falta comprometerse durante años",
      offers: [
        {
          title: "Desde un solo asesor",
          text: "Los grandes call centers necesitan unos veinte puestos para que un proyecto sea rentable. Con nosotros, es bienvenido desde un asesor.",
        },
        {
          title: "Una prueba de 30 días",
          text: "Sin compromiso. Al final, hacemos balance juntos y usted decide.",
        },
        {
          title: "Una facturación clara",
          text: "Por hora de producción, o por acto cuando la misión lo permite. El precio es muy ventajoso frente al mercado portugués.",
        },
      ],
      offerQuote: "Una llamada mal atendida le costará mucho más que la diferencia de precio.",
      aiEyebrow: "Mi convicción",
      aiTitle: "Lo humano, donde la IA no puede llegar",
      ai: [
        "Un robot da muy bien un horario, el seguimiento de un paquete o una cita sencilla. Pero ante alguien enfadado, preocupado o poco cómodo con internet, hace falta una persona que escuche de verdad.",
        "En BestCall, la IA nos ayuda a planificar, a analizar y a mantener nuestras formaciones al día. No sustituye a la conversación.",
      ],
      aiQuote: "Cuanto más avance la IA, más estará lo humano en el momento que cuenta.",
      trustTitle: "Confían en nosotros",
      ctaTitle: "Hablemos de su proyecto.",
      ctaText: "Soy yo quien le responde, en 48 horas. — Marta",
      ctaBtn: "Solicitar presupuesto",
    },

    services: {
      title: "Externalización de la atención al cliente en 7 idiomas | BestCall",
      description:
        "Atención al cliente, llamadas salientes, concertación de citas, recobro amistoso: BestCall pone a su disposición asesores dedicados desde Portugal, desde un solo asesor, con una prueba de 30 días.",
      h1: "Externalización de la atención al cliente, en 7 idiomas",
      sub: "Asesores dedicados a su empresa, formados en su manera de trabajar. Sus clientes no deben notar la diferencia.",
      btn: "Hablar de mi proyecto",
      servicesTitle: "Lo que hacemos por usted",
      items: [
        {
          title: "Atención al cliente",
          text: "Llamadas entrantes y e-mails, tratados como usted lo haría. Una bienvenida básica y luego personalizada: nada de frases recitadas, ni llamadas cronometradas a tres minutos si el cliente no tiene su solución.",
        },
        {
          title: "Llamadas salientes y concertación de citas",
          text: "Volver a contactar a un cliente, ayudarle a terminar un registro, concertar una cita. Llamadas pertinentes, sobre una base de contactos que usted conoce bien, y para un producto en el que creemos.",
        },
        {
          title: "Recobro amistoso",
          text: "Siempre abrimos la puerta por la vía amistosa. Si no basta, el discurso se vuelve firme, pero sigue siendo profesional y coherente de una semana a otra.",
        },
        {
          title: "Retención y fidelización",
          text: "Escuchar, identificar la necesidad real, proponer la solución adecuada: es la base de una buena llamada, y es lo que hace que un cliente se quede.",
        },
      ],
      refuse:
        "Lo que no hago: ventas forzadas, llamadas sobre ficheros comprados o promesas de resultados que no puedo garantizar.",
      stepsTitle: "Cómo funciona",
      steps: [
        { title: "Hablamos de su necesidad", text: "Le respondo en 48 horas. Volúmenes, idiomas, horarios, objetivos: lo definimos juntos." },
        { title: "Selecciono a su equipo", text: "Entrevistas y una prueba de idioma que usted mismo valida." },
        { title: "Lo formo en su marca", text: "Su equipo está en marcha en dos semanas a un mes." },
        { title: "Lo prueba 30 días", text: "Sin compromiso. Al final, hacemos balance juntos." },
      ],
      whyTitle: "En resumen",
      why: [
        { value: "7", title: "idiomas", text: "Francés, portugués, inglés, español, italiano, alemán, turco." },
        { value: "1", title: "asesor para empezar", text: "Un volumen pequeño es bienvenido. Su equipo crece con sus resultados." },
        { value: "30", title: "días de prueba", text: "Sin compromiso, con un balance al final de la prueba." },
      ],
      compareText:
        "¿Duda entre un equipo interno y la externalización? <a href=\"{compare}\">Compare los dos modelos</a>.",
      quoteBtn: "Solicitar presupuesto",
      faqTitle: "Quizás se pregunte…",
      faq: [
        {
          q: "¿Cómo empezar con BestCall?",
          a: [
            "Me escribe y le respondo en 48 horas. Hablamos de su necesidad: volúmenes, idiomas, horarios, objetivos. Selecciono, formo yo misma al equipo, y está en marcha en dos semanas a un mes.",
          ],
        },
        {
          q: "¿Hay que comprometerse por mucho tiempo?",
          a: ["No. Puede empezar con una prueba de 30 días, sin compromiso. Al final, hacemos balance juntos."],
        },
        {
          q: "¿Mis asesores trabajarán también para otros clientes?",
          a: [
            "Las horas que le reservamos son solo suyas. Un asesor puede repartir su jornada entre dos proyectos, pero durante sus horas lleva su camiseta, y solo la suya. Siempre son los mismos asesores, en los mismos horarios.",
          ],
        },
        {
          q: "¿Dónde trabajan sus asesores?",
          a: [
            "En teletrabajo. BestCall les proporciona el ordenador, por motivos de seguridad. El seguimiento se hace cada día, a distancia: doble escucha al principio, escuchas periódicas, comentarios de viva voz.",
          ],
        },
        {
          q: "¿Cómo se factura el servicio?",
          a: [
            "Por hora de producción, o por acto cuando la misión lo permite. Siempre busco el equilibrio entre lo que usted paga, lo que gana el asesor y el tiempo que dedica. Su presupuesto es personalizado.",
          ],
        },
        {
          q: "¿En qué idiomas trabajan?",
          a: ["En siete idiomas: francés, portugués, inglés, español, italiano, alemán y turco."],
        },
      ],
      moreBtn: "¿Otra pregunta? Escríbame",
    },

    about: {
      title: "Quiénes somos | BestCall, fundada por Marta Alves",
      description:
        "BestCall fue creada por Marta Alves tras casi 25 años en call centers, en Portugal y en Francia. Un equipo de 16 asesores, a escala humana.",
      eyebrow: "Quiénes somos",
      h1: "«Soy pequeña, pero quiero ser de calidad.»",
      sub: "BestCall fue creada por Marta Alves, tras casi 25 años en call centers, en Portugal y en Francia.",
      storyTitle: "De dónde vengo",
      story: [
        "Nací en Portugal, y allí aprendí este oficio. Banca, seguros, telecomunicaciones: en casi 25 años fui asesora, supervisora, mánager y luego responsable de operaciones. Cuando era asesora, recibía casi todos los meses el diploma a la calidad del servicio, basado en escuchas sorpresa.",
        "Vivo en Francia desde hace 16 años. En Wengo dirigía la atención al cliente de los mercados portugués y turco, y también gestionaba proveedores externos. Cuando el proveedor dejó de seguir el crecimiento, creé BestCall para responder a esa necesidad. Después, BestCall tuvo sus propias necesidades: crecer, estructurarse, transmitir.",
        "Hoy guardo a propósito algunas cosas para mí: la formación inicial de cada nuevo asesor, el análisis de los resultados y la salud de la empresa. Quiero saber dónde estamos en todo momento.",
      ],
      storyQuote: "Dirijo a mis colaboradoras como siempre me habría gustado que me dirigieran a mí.",
      signature: "Marta Alves",
      signatureRole: "Fundadora de BestCall",
      photoAlt: "Marta Alves, fundadora de BestCall",
      originsTitle: "Por qué Portugal, y por qué el francés",
      origins: [
        "Portugal es mi país, Francia mi segundo país. Muchos portugueses han vuelto de Francia, Suiza o Luxemburgo: en Portugal se encuentran asesores francófonos de gran calidad, a menudo bilingües o trilingües.",
        "Dos horas de avión, una hora de diferencia: llego rápido, y conozco los dos lados.",
      ],
      wordsTitle: "Mis palabras",
      wordsLead: "Hay palabras del oficio que no quiero usar. Esto es lo que digo en su lugar.",
      words: [
        { no: "Teleoperador", yes: "Asesor", why: "Un asesor orienta y ayuda. Teleoperador me hace pensar en una máquina." },
        { no: "Plataforma", yes: "Equipo", why: "Mis asesores trabajan desde casa. No gestiono una plataforma, gestiono un equipo." },
        { no: "Proveedor", yes: "Socio", why: "Le ayudo a construir su servicio y le hago llegar la voz de sus clientes." },
      ],
      refuseTitle: "Lo que rechazo, aunque sea rentable",
      refuse: [
        "Las ventas forzadas y las llamadas sobre ficheros comprados",
        "Prometer resultados que no puedo garantizar",
        "Pedir a mis asesores que hagan lo que detestarían hacer",
        "Aceptar un cliente solo para crecer, a un precio de saldo",
      ],
      teamTitle: "Un equipo de 16 asesores",
      team: [
        "Nuestros asesores trabajan desde casa, pero forman un verdadero equipo. En nuestro grupo nos damos los buenos días, nos ayudamos, y siempre hay alguien que tiene la respuesta, si no, la supervisora.",
        "En BestCall, pedir ayuda es una norma: ningún asesor ha pasado por aquí sin hacerlo. Y si ocurre un error, primero lo resolvemos para el cliente y luego hablamos en privado con el compañero. Nunca delante de todos.",
      ],
      teamStoryTitle: "El asesor de la cervecería",
      teamStory:
        "Uno de nuestros mejores asesores nunca había trabajado en un call center. Venía de una cervecería en Portugal, donde charlaba todo el día con los clientes. Lo noté desde la entrevista. Se integró de forma excelente, con una satisfacción unánime del equipo.",
      teamQuote: "La calidad no se va cuando se va un asesor. Es de BestCall.",
      ctaBtn: "Hablar de mi proyecto",
    },

    method: {
      title: "Nuestro método y nuestra tecnología | BestCall",
      description:
        "Selección, formación por la fundadora, doble escucha, formación continua, análisis con Graam: cómo los asesores de BestCall se convierten en la voz de su empresa.",
      eyebrow: "Nuestro método",
      h1: "No es lo que se dice, es cómo se dice",
      sub: "Seleccionar, formar, acompañar, analizar: así es como nuestros asesores se convierten en la voz de su empresa.",
      stepsTitle: "Seis etapas, siempre las mismas",
      steps: [
        {
          title: "Seleccionar por la comunicación",
          text: "Publico la oferta y hago las entrevistas por videollamada. Busco a alguien cómodo, que responda con ejemplos vividos. Prefiero a una persona que comunica bien y nunca ha trabajado en un call center antes que a alguien que cree que ya lo sabe todo.",
        },
        {
          title: "Una prueba de idioma con usted",
          text: "La prueba de idioma se hace con el cliente, y es usted quien la valida. Después vienen el contrato y el material: BestCall proporciona el ordenador, por motivos de seguridad.",
        },
        {
          title: "La formación inicial, por mí",
          text: "De dos horas para una misión sencilla a cinco días para una compleja. Prefiero el vídeo, porque permite explicar el porqué, no solo el cómo.",
        },
        {
          title: "Doble escucha desde el primer día",
          text: "El primer día de producción, escucho las llamadas al mismo tiempo que el asesor. Sus primeras dificultades se acompañan de inmediato.",
        },
        {
          title: "La formación continua",
          text: "Cuando algo cambia en su empresa, el equipo lo sabe rápido: la información se transmite, se entiende y se practica. Tras las escuchas, los comentarios se dan de viva voz. El tono, la sonrisa, eso lo cambia todo.",
        },
        {
          title: "Analizar para actuar",
          text: "Miro los resultados para saber qué hay que cambiar en el equipo, o para comprobar que una estrategia ha funcionado. Y cuando hay que decidir, decidimos, lo asumimos y le explicamos por qué.",
        },
      ],
      timeline: [
        { value: "2 a 4 sem.", label: "para poner en marcha un nuevo equipo" },
        { value: "3 meses", label: "para que un asesor hable como usted" },
        { value: "6 meses", label: "para que esté totalmente cómodo" },
      ],
      dedicatedTitle: "Un equipo dedicado, de verdad",
      dedicated: [
        "Sus asesores son siempre los mismos, en los mismos horarios. Gestionan su servicio de la A a la Z y están formados en su manera de trabajar: sus procedimientos, su discurso, sus valores.",
        "Un asesor puede repartir su jornada entre dos clientes. Pero las horas que le reservamos son solo suyas.",
      ],
      toolsEyebrow: "Nuestra tecnología",
      toolsTitle: "Herramientas al servicio de las personas",
      tools: [
        "Nuestras llamadas pasan por <strong>Graam</strong>, una solución de telefonía en la nube. Registra las acciones de cada asesor, lo que me permite analizar las llamadas con rapidez y ayudar al equipo a progresar.",
        "No es solo la herramienta la que marca la diferencia: son las personas y la herramienta juntas. La IA nos ayuda a planificar, a analizar y a mantener al día los módulos de la BestCall Academia.",
      ],
      graamLink: "Más información sobre Graam",
      graamAlt: "Interfaz de la solución de telefonía en la nube Graam",
      quote: "Un asesor frustrado pierde la motivación rápidamente. Por eso invertimos tanto en la formación continua.",
      ctaBtn: "Hablar de mi proyecto",
    },

    why: {
      title: "¿Por qué elegir BestCall para su call center?",
      description:
        "Asesores dedicados, una fundadora accesible, desde un solo asesor, prueba de 30 días: lo que distingue a BestCall de un gran call center.",
      h1: "¿Por qué elegir BestCall?",
      sub: "«Hace bien en comparar. Pregúntele simplemente al otro quién atenderá a sus clientes dentro de seis meses.»",
      btn: "Lo que nos distingue",
      cards: [
        { title: "Asesores dedicados", text: "Las mismas personas, en los mismos horarios, que conocen su casa. Algunos están en el mismo proyecto desde el primer día." },
        { title: "La fundadora al teléfono", text: "Puede llamarme directamente. Sin gestor de cuenta de por medio." },
        { title: "Desde un solo asesor", text: "Poco volumen, poco presupuesto: es bienvenido. Un gran proveedor no está organizado para eso." },
        { title: "Un socio, no un proveedor", text: "Le hago llegar lo que dicen sus clientes: los problemas, las mejoras, sus expectativas." },
        { title: "La formación continua", text: "Invertimos más en el día a día que en el arranque. Ahí es donde se hace la calidad." },
        { title: "Una prueba de 30 días", text: "Sin compromiso. Al final, hacemos balance juntos." },
      ],
      philoTitle: "Nuestra filosofía",
      philoLead: "La atención al cliente debe ser la prioridad de cualquier empresa: son los clientes quienes la hacen crecer.",
      philo: [
        "Las expectativas han cambiado en veinte años. Un cliente descontento deja una opinión en las redes sociales en segundos. Ninguna empresa puede permitirse dejar de lado su atención al cliente.",
        "Lo que una empresa cree comprar son brazos y un volumen de llamadas. Lo que compra de verdad es su propia voz, llevada por otra persona. Quien llama debe sentir que llama a la empresa, no a un call center.",
        "<strong>Si BestCall desapareciera mañana</strong>, el servicio podría externalizarse en otro sitio. Pero perdería todo lo que sabemos de usted y de sus clientes, y tendría que volver a explicarlo todo.",
      ],
      compareText:
        "¿Duda entre un equipo interno y la externalización? <a href=\"{compare}\">Compare los dos modelos</a>.",
      quoteBtn: "Solicitar presupuesto",
      testiTitle: "Confían en nosotros",
      testiSub: "Wengo es nuestro primer cliente. En tres años, pasamos de 2 asesores en un idioma a un equipo en tres idiomas.",
      testimonial: [
        "“Marta y su equipo trabajan para nosotros desde hace 2 años, en todos los ámbitos de la relación con el cliente: captación, retención, servicio, recobro.",
        "¡La atención al cliente es una palanca de crecimiento de la facturación! En BestCall encontrará perfiles apasionados, curiosos y ágiles. ¿Quiere más información? ¡No lo dude!”",
      ],
      author: "Anne-Fleur, directora, MyBestPro (Wengo)",
      finalBtn: "Solicitar presupuesto",
    },

    compare: {
      title: "Call center tradicional o externalizado: ¿cuál elegir?",
      description:
        "¿Call center tradicional o externalización nearshore? Compare costes, plazos, idiomas, tecnología y cumplimiento del RGPD para elegir su modelo.",
      eyebrow: "Comparativa",
      h1: "BestCall frente al call center tradicional: ¿qué modelo elegir?",
      summaryLabel: "En resumen",
      summary:
        "Un call center tradicional se basa en un equipo interno: control directo, pero costes fijos elevados y una puesta en marcha larga. El modelo nearshore de BestCall externaliza la relación con el cliente desde Portugal, con facturación por horas, un equipo en marcha en dos semanas a un mes, siete idiomas y cobertura 24/7. La elección correcta depende sobre todo de sus volúmenes de llamadas, sus necesidades lingüísticas y su tolerancia a los costes fijos.",
      tocTitle: "Índice",
      toc: [
        "Dos modelos para una misma misión",
        "Tabla comparativa, criterio a criterio",
        "Lo que cambia realmente cada criterio",
        "Cuándo cada modelo es la elección correcta",
        "5 preguntas que hacerse",
        "Preguntas frecuentes",
      ],
      intro: [
        "La relación con el cliente (soporte, prospección, recobro, reestructuración comercial) puede gestionarse de dos formas: internamente, con un call center tradicional, o confiando la actividad a un proveedor externo.",
        "En Francia, la relación con el cliente sigue gestionándose mayoritariamente de forma interna: la externalización representa alrededor de una cuarta parte de la actividad de los centros de contacto (Xerfi, 2023). Ambos modelos coexisten y la elección correcta depende del contexto de cada empresa.",
        "Los dos enfoques responden a la misma necesidad, pero su estructura de costes, su rapidez de despliegue y su flexibilidad no son comparables. Esta página compara los dos modelos sin citar a ningún proveedor competidor: la comparación se refiere a dos formas de organización, no a empresas. Descubra el detalle de <a href=\"{services}\">nuestras soluciones de relación con el cliente externalizada</a>.",
      ],
      models: [
        {
          title: "El call center tradicional",
          text: [
            "Una estructura interna: la empresa contrata a sus asesores, los forma, alquila locales, financia su infraestructura telefónica y se encarga ella misma de la supervisión. El control jerárquico es directo y la integración en la cultura de la empresa es total. A cambio, los costes fijos importantes se mantienen sea cual sea el volumen real.",
          ],
        },
        {
          title: "La externalización nearshore",
          text: [
            "Confiar la relación con el cliente a un proveedor cercano geográfica y culturalmente. BestCall opera desde Portugal (Amora, Seixal), con asesores en teletrabajo. Sin costes fijos de equipo interno: una tarifa por hora indexada a la actividad real, sobre una infraestructura y una supervisión ya implantadas.",
            "El nearshore se sitúa entre dos extremos: el call center nacional, cercano pero caro, y el offshore lejano, económico pero culturalmente alejado y fuera de la UE. Portugal reúne proximidad europea y un coste laboral (coste para el empleador) inferior al de Francia en los servicios administrativos y de apoyo, a los que pertenecen los call centers (Eurostat, 2025).",
            "Para comprender nuestra filosofía, consulte <a href=\"{why}\">por qué elegir BestCall</a>.",
          ],
        },
      ],
      tableEyebrow: "Tabla comparativa",
      tableTitle: "Los dos modelos, criterio a criterio",
      tableHead: ["Criterio", "Call center tradicional", "Externalización nearshore (BestCall)"],
      rows: [
        ["Modelo de costes", "Costes fijos elevados: contratación, formación, locales, supervisión, tecnología, cargas sociales", "Facturación por horas, costes variables indexados a la actividad real"],
        ["Plazo de puesta en marcha", "De varias semanas a varios meses", "Un equipo en marcha en dos semanas a un mes"],
        ["Escalabilidad", "Lenta: cada aumento de carga supone un nuevo ciclo de contratación", "Rápida, al alza y a la baja, sin reorganización interna"],
        ["Idiomas cubiertos", "Generalmente 1 o 2 idiomas, limitados al mercado laboral local", "7 idiomas: francés, portugués, inglés, español, italiano, alemán, turco"],
        ["Canales", "A menudo centrados en la voz", "Teléfono (entrante / saliente), correo electrónico, chat en directo y redes sociales"],
        ["Horarios", "Amplitud limitada por la organización interna y el coste de los equipos nocturnos", "24/7"],
        ["Tecnología", "A financiar y mantener internamente (telefonía, supervisión, reporting)", "Infraestructura en la nube incluida, con la centralita en la nube Graam"],
        ["Integración con herramientas", "Depende del sistema de información interno; proyectos de integración a menudo pesados", "Compatible con la mayoría de los CRM del mercado: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM; flujos de trabajo adaptados a los procesos del cliente"],
        ["Marco jurídico", "Bajo la responsabilidad plena y total de la empresa", "Proveedor establecido en la UE (Portugal)"],
        ["Ubicación", "En las instalaciones de la empresa, en territorio nacional", "Sede en Portugal (Amora, Seixal), asesores en teletrabajo"],
        ["Compromiso contractual", "Estructura duradera: contratos indefinidos, alquileres, equipos amortizados en varios años", "Modelo flexible, sin compromiso a largo plazo impuesto"],
        ["Gestión y control", "Control directo, supervisión de proximidad", "Supervisión a cargo del proveedor, con reporting y adaptación de los procesos al cliente"],
        ["Experiencia", "Variable según la empresa", "Equipo dirigido por profesionales que suman más de 25 años de experiencia en relación con el cliente"],
      ],
      analysisEyebrow: "Análisis",
      analysisTitle: "Lo que cambia realmente cada criterio",
      analysis: [
        {
          title: "Costes: fijos frente a variables",
          text: [
            "Es la diferencia estructural. Un call center interno convierte la relación con el cliente en un centro de costes fijos: los salarios y las cargas llegan cada mes, suene o no el teléfono. La externalización por horas convierte esos costes fijos en costes variables, alineados con los volúmenes reales. Para una actividad estacional o en crecimiento, la diferencia de riesgo financiero es importante.",
            "La forma de facturación cuenta tanto como el importe. Una tarifa por hora indexada al tiempo de producción real de los asesores, la Hora de Producción del Agente, se verifica línea a línea, mientras que una cuota mensual global hace que el gasto sea difícil de vincular a la actividad. BestCall factura por hora de producción, sin cuotas opacas.",
          ],
          note: "Con un equipo interno, la masa salarial y las cargas se pagan aunque el volumen baje. Con la facturación por horas, el gasto sigue la actividad real, al alza y a la baja.",
        },
        {
          title: "Plazo de puesta en marcha",
          text: [
            "Montar un equipo interno exige contratar, formar, equipar y rodar a los asesores: un ciclo que se cuenta en semanas, a menudo en meses. Un proveedor que ya dispone de los equipos, la tecnología y los procedimientos pone un equipo en marcha mucho más rápido: en BestCall, en dos semanas a un mes. Esta rapidez cuenta en el lanzamiento de un producto, ante un pico de actividad imprevisto o al retomar un servicio deficiente.",
          ],
        },
        {
          title: "Cobertura lingüística",
          text: [
            "Un call center interno está limitado por su mercado laboral local: contratar asesores nativos en cinco o seis idiomas en el mismo lugar es difícil y caro. El modelo nearshore de BestCall cubre siete idiomas (francés, portugués, inglés, español, italiano, alemán, turco) desde un mismo dispositivo, lo que permite atender varios mercados europeos sin multiplicar las implantaciones.",
          ],
        },
        {
          title: "Tecnología e integración",
          text: [
            "Con un call center tradicional, la telefonía, la supervisión y el reporting deben financiarse y mantenerse internamente. El modelo externalizado incluye esta infraestructura: BestCall se apoya en la centralita en la nube Graam y es compatible con los principales CRM del mercado (Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM). Los equipos internos y externos trabajan con las mismas herramientas, como un único servicio.",
          ],
        },
        {
          title: "Cumplimiento y seguridad",
          text: [
            "La protección de datos sigue siendo un reto en ambos modelos. Internamente, la empresa asume sola la responsabilidad. En la externalización, la comparte con su proveedor, en el marco de un contrato de encargo de tratamiento conforme al RGPD.",
            "Un proveedor establecido en Portugal está sujeto directamente al RGPD, ya que el país forma parte de la Unión Europea. Con un call center offshore fuera de la UE, cualquier transferencia de datos a un tercer país debe además estar regulada.",
          ],
        },
      ],
      midCta: "¿Quiere estimar el coste de un servicio externalizado para su actividad?",
      ctaBtn: "Solicitar un presupuesto gratuito",
      decisionEyebrow: "Ayuda a la decisión",
      decisionTitle: "Cuándo cada modelo es la elección correcta",
      tradTitle: "El modelo tradicional sigue siendo pertinente si…",
      trad: [
        "sus volúmenes de llamadas son muy bajos y estables;",
        "su actividad es monolingüe, en un solo huso horario;",
        "necesita un control jerárquico directo en el día a día;",
        "sus asesores deben estar físicamente integrados en otros equipos;",
        "restricciones normativas internas imponen un tratamiento in situ.",
      ],
      nearTitle: "La externalización nearshore se impone si…",
      near: [
        "sus volúmenes son variables, estacionales o en fuerte crecimiento;",
        "necesita varios idiomas europeos;",
        "quiere convertir costes fijos en costes variables;",
        "debe estar operativo rápidamente;",
        "busca una cobertura horaria amplia (tarde, fin de semana, 24/7);",
        "no quiere invertir en una infraestructura telefónica.",
      ],
      bothTitle: "¿Y si la respuesta fueran los dos?",
      both: "Muchas empresas no eligen: mantienen un pequeño equipo interno para las llamadas de alto valor (clientes estratégicos, expedientes técnicos, temas sensibles) y confían a un proveedor el primer nivel, los desbordamientos y los picos estacionales. Este modelo híbrido combina el control sobre los casos críticos con la flexibilidad de costes sobre el volumen. BestCall también trabaja en esta configuración, como complemento de un equipo interno.",
      methodEyebrow: "Método",
      methodTitle: "Cómo elegir: 5 preguntas que hacerse",
      questions: [
        { q: "¿Mis volúmenes son estables o variables?", a: "Cuanto más varían, más ventajoso es el modelo por horas." },
        { q: "¿Necesito varios idiomas?", a: "A partir de dos idiomas, un equipo interno se vuelve rápidamente difícil de dotar." },
        { q: "¿Qué parte de costes fijos estoy dispuesto a asumir?", a: "La externalización los reduce, a cambio de un control menos directo." },
        { q: "¿En qué plazo debo estar operativo?", a: "De dos semanas a un mes con BestCall, a menudo varios meses internamente." },
        { q: "¿La infraestructura telefónica forma parte de mi actividad principal?", a: "Si no es así, mantenerla internamente rara vez es rentable." },
      ],
      methodOutro:
        "Sea cual sea el modelo elegido, su éxito depende sobre todo de la gestión: indicadores definidos desde el principio, escuchas periódicas de llamadas y un interlocutor dedicado por parte del proveedor.",
      methodologyEyebrow: "Metodología",
      methodology:
        "Esta comparativa se basa en las prácticas habituales del sector de la relación con el cliente y en el modelo operativo de BestCall: facturación por horas, implantación en Portugal, siete idiomas, infraestructura en la nube. No se cita por su nombre a ningún proveedor competidor: la comparación se refiere a dos modelos de organización. Los datos propios de BestCall pueden verificarse en nuestras páginas <a href=\"{services}\">Servicios y soluciones</a> y <a href=\"{legal}\">Aviso legal</a>.",
      faqEyebrow: "Preguntas frecuentes",
      faqTitle: "Lo que nos preguntan las empresas",
      faq: [
        { q: "¿Cuál es la diferencia entre un call center tradicional y un call center externalizado?", a: "Un call center tradicional se gestiona internamente: la empresa contrata, forma y supervisa a sus asesores y financia su infraestructura. Un call center externalizado confía esta actividad a un proveedor, con una facturación indexada a la actividad real en lugar de a costes fijos." },
        { q: "¿La externalización de un call center cumple el RGPD?", a: "Puede cumplirlo: la empresa que externaliza sigue siendo responsable del tratamiento y debe regular la relación con su proveedor mediante un contrato de encargo de tratamiento conforme al RGPD. Un proveedor establecido en la Unión Europea, como en Portugal, está sujeto directamente al RGPD; con un proveedor fuera de la UE, toda transferencia de datos debe además estar regulada." },
        { q: "¿Cuánto tiempo se necesita para lanzar un servicio externalizado?", a: "En BestCall, de dos semanas a un mes. El proveedor ya dispone de los equipos, la tecnología y los procedimientos; no hay ciclo de contratación ni puesta en marcha técnica a cargo del cliente." },
        { q: "¿Se puede integrar un call center externalizado con nuestro CRM?", a: "Sí, sin dificultad. Las soluciones de BestCall son compatibles con la mayoría de las herramientas del mercado: Salesforce, Zendesk, HubSpot, Freshdesk, Odoo, Zoho CRM y muchas más. Los flujos de trabajo se adaptan a los procesos internos del cliente." },
        { q: "¿En qué idiomas presta BestCall el servicio de relación con el cliente?", a: "En siete idiomas: francés, portugués, inglés, español, italiano, alemán y turco." },
        { q: "¿Qué es la externalización nearshore?", a: "Consiste en confiar la relación con el cliente a un proveedor situado en un país cercano geográfica y culturalmente. BestCall opera desde Portugal, dentro de la Unión Europea. En los servicios administrativos y de apoyo, a los que pertenecen los call centers, el coste laboral (coste para el empleador) en Portugal es inferior al de Francia (Eurostat, 2025)." },
      ],
      finalTitle: "¿Dudas sobre el modelo adecuado para su actividad?",
    },

    jobs: {
      title: "Empleo en call center en teletrabajo en Portugal | BestCall",
      description:
        "Únase a BestCall: asesor o asesora en teletrabajo, dedicado a un proyecto, en un verdadero equipo. Descubra nuestras ofertas y presente su candidatura.",
      h1a: "Únete a",
      h1b: "un verdadero equipo",
      sub: "Trabajas desde casa, para nuestros clientes, dedicado a un proyecto. Tu tiempo no se cronometra: trabajamos sobre la confianza.",
      lookTitle: "Lo que busco en ti",
      look: [
        "La soltura al comunicar cuenta más que la experiencia. Uno de nuestros mejores asesores nunca había trabajado en un call center: venía de una cervecería.",
        "No impongo una forma de ser. Te doy las herramientas y los consejos, y luego te acompaño. Aquí puedes aportar tu experiencia, e incluso un poco más.",
      ],
      perksTitle: "Lo que encontrarás en BestCall",
      perks: [
        "Un proyecto dedicado, en los mismos horarios",
        "Una formación al principio y acompañamiento cada día",
        "Un equipo que se ayuda: aquí, pedir ayuda es la norma",
        "Una fundadora siempre disponible si la necesitas",
      ],
      signature: "Marta, fundadora",
      count: "1",
      countLabel: "oferta de empleo disponible",
      offer: {
        date: "Publicado el 13 de octubre de 2025",
        title: "Operador/a de call center (entrantes/salientes)",
        facts: [
          ["Lugar de trabajo", "Teletrabajo"],
          ["Tipo de contrato", "Media jornada o jornada completa"],
          ["Disponibilidad", "Inmediata"],
        ],
        more: "Más información",
        less: "Ver menos",
        intro: "BestCall busca operadores de call center para reforzar su equipo de atención al cliente entrante y saliente.",
        profileTitle: "Perfil",
        profile: "Si tienes un perfil comercial / comunicativo y dominas varios idiomas, ¡esta oportunidad es para ti!",
        reqTitle: "Requisitos:",
        req: [
          "Dominio obligatorio del italiano, el español, el francés o el turco.",
          "Buenas aptitudes comerciales / de comunicación y capacidad para trabajar en equipo (incluso a distancia)",
          "Conocimientos informáticos básicos a nivel de usuario",
        ],
        condTitle: "Condiciones:",
        cond: [
          "Trabajo 100 % a distancia (teletrabajo)",
          "Horario: de lunes a viernes",
          "Prestamos ordenadores portátiles y el material necesario.",
          "Régimen del contrato inicial: prestación de servicios",
        ],
        outro:
          "Si cumples los requisitos y quieres unirte a un equipo dinámico, rellena el formulario o envía tu CV a <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>. Sigue también nuestras ofertas en <a href=\"https://www.instagram.com/bestcallpt/\" target=\"_blank\" rel=\"noopener\">Instagram</a>.",
        apply: "Postular ahora",
      },
      formTitle: "Presenta tu candidatura",
      spontTitle: "Candidatura espontánea",
      spontSub: "¿Ninguna oferta encaja contigo? Envíanos tu CV y te contactaremos cuando se abra un proyecto en tu idioma.",
      spontBtn: "Enviar mi CV",
    },

    quote: {
      title: "Solicitar presupuesto de call center | BestCall",
      description:
        "Describa su proyecto en pocas palabras: Marta, la fundadora de BestCall, le responde en 48 horas. Presupuesto personalizado, prueba de 30 días sin compromiso.",
      h1: "Hablemos de su proyecto",
      sub: "Soy yo quien lee su solicitud y le responde, en 48 horas. — Marta",
      intro:
        "Cuénteme en pocas palabras lo que necesita. No hace falta un pliego de condiciones: una idea de sus volúmenes, idiomas y horarios basta para empezar.",
      nextTitle: "¿Y después?",
      next: [
        "Le respondo en 48 horas para entender bien su necesidad.",
        "Le propongo una organización y un presupuesto personalizado.",
        "Puede empezar con una prueba de 30 días, sin compromiso.",
      ],
      recruitTitle: "¿Busca empleo?",
      recruitText: "BestCall contrata regularmente asesores en teletrabajo.",
      recruitSub: "Descubra nuestras ofertas y nuestra forma de trabajar.",
      recruitBtn: "Ver las ofertas",
    },

    legal: {
      title: "Aviso legal - BestCall",
      description: "Aviso legal del sitio bestcall.pt, editado por BestCall Unipessoal, Lda.",
      h1: "Aviso legal",
      sections: [
        {
          text: [
            "El presente sitio, accesible en la URL bestcall.pt (el «Sitio»), está editado por BestCall Unipessoal, con domicilio en Rua 1º de Maio, nº 101 – 1º C, 2845-125 Amora – Seixal – Setúbal, Portugal.",
            "Número de registro en Portugal (NIPC): PT517355817",
            "Alojamiento del sitio: GANDI SAS, sociedad por acciones simplificada con un capital de 630 000 €, con domicilio social en 63-65 boulevard Masséna, 75013 París, Francia, inscrita en el RCS de París con el número 423 093 459.",
            "Teléfono: (+33)6 20 17 54 31<br>Correo electrónico: <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>",
          ],
        },
        {
          title: "Propiedad intelectual",
          text: [
            "Todos los contenidos de este sitio (textos, imágenes, logotipos, grafismos) son propiedad exclusiva de BestCall Unipessoal, Lda., salvo indicación contraria. Queda prohibida cualquier reproducción, representación, modificación o explotación, total o parcial, de estos contenidos, por cualquier medio, sin la autorización previa por escrito de BestCall, y constituye una infracción.",
          ],
        },
        {
          title: "Recogida de datos",
          text: [
            "En el marco del uso de este sitio, BestCall puede recoger datos personales a través de sus formularios:",
            "— <em>Formulario de contacto / solicitud de presupuesto</em>: nombre, apellidos, dirección de correo electrónico, número de teléfono. Estos datos se tratan con el único fin de responder a su solicitud de información.",
            "— <em>Formulario de candidatura (empleo)</em>: nombre, apellidos, correo electrónico, teléfono, puesto deseado, CV y carta de presentación. Estos datos se tratan en el marco de nuestros procesos de selección y se conservan durante el proceso y, posteriormente, durante un máximo de 2 años si no hay continuidad, salvo oposición por su parte.",
            "En todos los casos, sus datos se recogen con su consentimiento y se conservan durante el tiempo necesario para tramitar su solicitud, de conformidad con las obligaciones legales aplicables. De acuerdo con el Reglamento General de Protección de Datos (RGPD), usted tiene derecho de acceso, rectificación, supresión y oposición al tratamiento de sus datos. Para ejercer estos derechos, puede escribirnos a <a href=\"mailto:contacto@bestcall.pt\">contacto@bestcall.pt</a>.",
          ],
        },
        {
          title: "Cookies",
          text: [
            "Este sitio utiliza cookies técnicas necesarias para su correcto funcionamiento. Puede configurar su navegador en cualquier momento para rechazar las cookies o para ser informado cuando se instalen.",
          ],
        },
      ],
    },
  },
};

export default es;
