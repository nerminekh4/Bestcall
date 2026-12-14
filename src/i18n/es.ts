// Textos ES — traducidos de la referencia francesa (palabras de Marta, diciembre de 2026).
import type { Content } from "./fr";

const es: Content = {
  nav: {
    home: "Inicio",
    services: "Servicios",
    about: "Quiénes somos",
    method: "Nuestro método",
    why: "Por qué nosotros",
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
      title: "BestCall | Call center francófono en Portugal",
      description:
        "Asesores dedicados a su empresa, desde Portugal, en 7 idiomas. Desde un asesor, con una prueba de 30 días sin compromiso.",
      h1Seo: "BestCall, call center francófono en Portugal:",
      pill: "Call center francófono · Portugal",
      heroA: "Su voz,",
      heroB: "llevada por BestCall.",
      intro: "Asesores dedicados a su empresa. Sus clientes no notan la diferencia.",
      ctaQuote: "Solicitar presupuesto",
      ctaWho: "Conocer BestCall",
      stats: [
        { value: "7", label: "idiomas" },
        { value: "16", label: "asesores" },
        { value: "30 d", label: "de prueba sin compromiso" },
      ],
      trustTitle: "Nos confían su voz",
      whyEyebrow: "Por qué BestCall",
      whyTitle: "Pequeños, y a propósito.",
      pillars: [
        { title: "Asesores dedicados", text: "Siempre los mismos, en los mismos horarios, formados en su marca." },
        { title: "La fundadora, accesible", text: "Habla directamente con Marta. Sin intermediarios." },
        { title: "Desde un asesor", text: "Un volumen pequeño es bienvenido. Su equipo crece con usted." },
      ],
      founderEyebrow: "La fundadora",
      founderQuote: "«La cantidad no hace la calidad.»",
      founderText: "Casi 25 años en call centers, en Portugal y en Francia. Marta creó BestCall para hacer las cosas de otra manera.",
      signature: "Marta Alves",
      signatureRole: "Fundadora de BestCall",
      founderLink: "Su historia",
      proofEyebrow: "Nuestro primer cliente",
      proofTitle: "Wengo, desde hace 3 años",
      proofBeforeLabel: "Al principio",
      proofBefore: ["2 asesores", "1 idioma", "Atención al cliente"],
      proofAfterLabel: "Hoy",
      proofAfter: ["3 idiomas", "Llamadas entrantes y salientes", "E-mails"],
      testimonial:
        "¡La atención al cliente es una palanca de crecimiento de la facturación! En BestCall encontrará perfiles apasionados, curiosos y ágiles.",
      testimonialAuthor: "Anne-Fleur, directora, MyBestPro (Wengo)",
      startTitle: "Empezar, de forma sencilla",
      start: [
        { title: "Nos escribe", text: "Marta le responde en 48 horas." },
        { title: "Formamos a su equipo", text: "En marcha en 2 a 4 semanas." },
        { title: "Lo prueba 30 días", text: "Sin compromiso, con un balance." },
      ],
      ctaTitle: "Hablemos de su proyecto.",
      ctaText: "Respuesta en 48 horas, de Marta.",
      ctaBtn: "Solicitar presupuesto",
    },

    services: {
      title: "Externalización de la atención al cliente en 7 idiomas | BestCall",
      description:
        "Atención al cliente, llamadas salientes, concertación de citas, recobro amistoso: asesores dedicados desde Portugal, desde un solo asesor.",
      h1: "Nuestros servicios",
      sub: "Asesores dedicados, formados en su manera de trabajar.",
      btn: "Solicitar presupuesto",
      servicesTitle: "Lo que hacemos",
      items: [
        { title: "Atención al cliente", text: "Llamadas entrantes y e-mails. Una bienvenida personalizada, nunca recitada." },
        { title: "Llamadas salientes y citas", text: "Seguimientos, registros, concertación de citas. Llamadas útiles, sobre contactos que conoce." },
        { title: "Recobro amistoso", text: "Siempre primero la vía amistosa. Firme si hace falta, profesional siempre." },
        { title: "Retención", text: "Escuchar, entender la necesidad real, proponer la solución adecuada." },
      ],
      refuse: "Ni ventas forzadas, ni ficheros comprados, ni promesas imposibles.",
      stepsTitle: "Cómo funciona",
      steps: [
        { title: "Su necesidad", text: "Respuesta en 48 horas." },
        { title: "La selección", text: "Prueba de idioma validada por usted." },
        { title: "La formación", text: "Equipo en marcha en 2 a 4 semanas." },
        { title: "La prueba", text: "30 días, sin compromiso." },
      ],
      whyTitle: "En resumen",
      why: [
        { value: "7", title: "idiomas", text: "FR, PT, EN, ES, IT, DE, TR." },
        { value: "1", title: "asesor para empezar", text: "Su equipo crece con sus resultados." },
        { value: "30", title: "días de prueba", text: "Sin compromiso." },
      ],
      compareText: "¿Equipo interno o externalización? <a href=\"{compare}\">Compare los dos modelos</a>.",
      quoteBtn: "Solicitar presupuesto",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { q: "¿Hay que comprometerse por mucho tiempo?", a: ["No. Empieza con una prueba de 30 días, sin compromiso."] },
        { q: "¿Mis asesores trabajan para otros clientes?", a: ["Sus horas son solo suyas: siempre los mismos asesores, en los mismos horarios."] },
        { q: "¿Dónde trabajan los asesores?", a: ["En teletrabajo, con un ordenador proporcionado por BestCall. El seguimiento es diario."] },
        { q: "¿Cómo se factura el servicio?", a: ["Por hora de producción, o por acto cuando la misión lo permite. Presupuesto personalizado."] },
      ],
      moreBtn: "¿Otra pregunta?",
    },

    about: {
      title: "Quiénes somos | BestCall, fundada por Marta Alves",
      description:
        "BestCall fue creada por Marta Alves tras casi 25 años en call centers, en Portugal y en Francia. 16 asesores, a escala humana.",
      eyebrow: "Quiénes somos",
      h1: "«Soy pequeña, pero quiero ser de calidad.»",
      sub: "Marta Alves, fundadora de BestCall.",
      storyTitle: "Una historia nacida de una necesidad real",
      story: [
        "Casi 25 años en call centers: asesora, supervisora, mánager y luego responsable de atención al cliente en Wengo. Cuando el proveedor dejó de encontrar asesores lusófonos para noches y fines de semana, Marta creó BestCall.",
        "Ella misma forma a cada nuevo asesor y sigue los resultados de cerca.",
      ],
      storyQuote: "Dirijo a mis colaboradoras como siempre me habría gustado que me dirigieran.",
      signature: "Marta Alves",
      signatureRole: "Fundadora de BestCall",
      photoAlt: "Marta Alves, fundadora de BestCall",
      originsTitle: "Portugal y el francés",
      origins: [
        "Nacida en Portugal, en Francia desde hace 16 años. En Portugal hay asesores francófonos de gran calidad, a menudo trilingües.",
      ],
      wordsTitle: "Nuestras palabras",
      wordsLead: "",
      words: [
        { no: "Teleoperador", yes: "Asesor", why: "Un asesor orienta y ayuda." },
        { no: "Plataforma", yes: "Equipo", why: "No gestionamos una plataforma." },
        { no: "Proveedor", yes: "Socio", why: "Le hacemos llegar la voz de sus clientes." },
      ],
      refuseTitle: "Lo que rechazamos",
      refuse: [
        "Las ventas forzadas",
        "Las llamadas sobre ficheros comprados",
        "Las promesas que no podemos cumplir",
        "Crecer por crecer",
      ],
      teamTitle: "16 asesores, un verdadero equipo",
      team: [
        "En teletrabajo, pero nunca solos: nos ayudamos, y pedir ayuda es la norma. Un error se resuelve primero para el cliente, luego en privado.",
      ],
      teamStoryTitle: "",
      teamStory: "",
      teamQuote: "«La calidad no se va con un asesor. Se queda en BestCall.»",
      ctaBtn: "Solicitar presupuesto",
    },

    method: {
      title: "Nuestro método y nuestra tecnología | BestCall",
      description:
        "Selección, formación por la fundadora, doble escucha, formación continua y análisis con Graam: el método BestCall.",
      eyebrow: "Nuestro método",
      h1: "No es lo que se dice, es cómo se dice.",
      sub: "Seleccionar, formar, acompañar, analizar.",
      stepsTitle: "Seis etapas",
      steps: [
        { title: "Seleccionar", text: "Por la soltura al comunicar, más que por la experiencia." },
        { title: "Probar con usted", text: "La prueba de idioma la valida usted." },
        { title: "Formar", text: "Por Marta, de 2 horas a 5 días según la misión." },
        { title: "Escuchar desde el día 1", text: "Doble escucha al principio." },
        { title: "Acompañar", text: "Escuchas y comentarios de viva voz, cada semana." },
        { title: "Analizar para actuar", text: "Las cifras sirven para hacer progresar al equipo." },
      ],
      timeline: [
        { value: "2–4 sem.", label: "para un nuevo equipo" },
        { value: "3 meses", label: "para hablar como usted" },
        { value: "6 meses", label: "para una autonomía total" },
      ],
      dedicatedTitle: "Un equipo realmente dedicado",
      dedicated: [
        "Siempre los mismos asesores, en los mismos horarios. Sus horas son solo suyas.",
      ],
      toolsEyebrow: "Tecnología",
      toolsTitle: "Las personas, ayudadas por las herramientas",
      tools: [
        "Nuestras llamadas pasan por <strong>Graam</strong>, una telefonía en la nube que nos permite analizar rápido y actuar.",
        "La IA nos ayuda a planificar y a formar. No sustituye la conversación: un cliente enfadado o preocupado necesita a una persona.",
      ],
      graamLink: "Conocer Graam",
      graamAlt: "Interfaz de la telefonía en la nube Graam",
      quote: "Cuanto más avance la IA, más estará lo humano en el momento que cuenta.",
      ctaBtn: "Solicitar presupuesto",
    },

    why: {
      title: "¿Por qué elegir BestCall para su call center?",
      description:
        "Asesores dedicados, fundadora accesible, desde un solo asesor, prueba de 30 días: lo que distingue a BestCall.",
      h1: "¿Por qué BestCall?",
      sub: "«Hace bien en comparar. Pregunte al otro quién atenderá a sus clientes dentro de seis meses.»",
      btn: "Lo que nos distingue",
      cards: [
        { title: "Asesores dedicados", text: "Las mismas personas, que conocen su casa." },
        { title: "Fundadora accesible", text: "Sin gestor de cuenta de por medio." },
        { title: "Desde un asesor", text: "Los grandes proveedores empiezan en 20 puestos." },
        { title: "Socio", text: "Le hacemos llegar lo que dicen sus clientes." },
        { title: "Formación continua", text: "La calidad se construye cada día." },
        { title: "Prueba de 30 días", text: "Sin compromiso." },
      ],
      philoTitle: "Nuestra convicción",
      philoLead: "La atención al cliente debe ser la prioridad: son sus clientes quienes hacen crecer su empresa.",
      philo: [
        "Quien llama debe sentir que llama a su empresa, no a un call center. Y una llamada mal atendida cuesta mucho más que la diferencia de precio.",
      ],
      compareText: "¿Equipo interno o externalización? <a href=\"{compare}\">Compare los dos modelos</a>.",
      quoteBtn: "Solicitar presupuesto",
      testiTitle: "Confían en nosotros",
      testiSub: "",
      testimonial: [
        "“Marta y su equipo trabajan para nosotros desde hace 3 años, en todos los ámbitos de la relación con el cliente: captación, retención, servicio, recobro.",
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
        "Únase a BestCall: asesor en teletrabajo, dedicado a un proyecto, en un verdadero equipo.",
      h1a: "Únete a",
      h1b: "un verdadero equipo",
      sub: "En teletrabajo, dedicado a un proyecto. Tu tiempo no se cronometra: trabajamos sobre la confianza.",
      lookTitle: "Lo que buscamos",
      look: [
        "La soltura al comunicar cuenta más que la experiencia. Tú aportas la tuya, nosotros te acompañamos.",
      ],
      perksTitle: "En BestCall",
      perks: [
        "Un proyecto dedicado, en los mismos horarios",
        "Una formación y seguimiento diario",
        "Un equipo que se ayuda",
        "Una fundadora disponible",
      ],
      signature: "Marta, fundadora",
      count: "1",
      countLabel: "oferta disponible",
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
      formTitle: "Presentar mi candidatura",
      spontTitle: "Candidatura espontánea",
      spontSub: "Envía tu CV: te contactamos cuando se abra un proyecto en tu idioma.",
      spontBtn: "Enviar mi CV",
    },

    quote: {
      title: "Solicitar presupuesto de call center | BestCall",
      description:
        "Describa su proyecto: Marta, fundadora de BestCall, le responde en 48 horas. Prueba de 30 días sin compromiso.",
      h1: "Hablemos de su proyecto",
      sub: "Respuesta en 48 horas, de Marta.",
      intro: "Bastan unas palabras: sus volúmenes, idiomas y horarios.",
      nextTitle: "Después",
      next: [
        "Marta le responde en 48 horas.",
        "Recibe una propuesta personalizada.",
        "Empieza con una prueba de 30 días.",
      ],
      recruitTitle: "¿Busca empleo?",
      recruitText: "Contratamos asesores en teletrabajo.",
      recruitSub: "",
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
