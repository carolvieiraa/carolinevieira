/* Conteúdo da home em 3 idiomas (ES module).
   - O português é a fonte. EN e ES são traduções fiéis, com os mesmos fatos,
     números e papéis, e AINDA PRECISAM DE REVISÃO da Caroline (review: true).
   - Para editar um texto, altere a mesma chave em pt, en e es.
   - Nada de número novo aqui sem fonte no brief ou no repositório. O que falta
     fica como `pending`, que a página mostra como [PENDENTE: ...]. */

export const LINKS = {
  email: "ana-vieira@live.com",
  linkedin: "https://www.linkedin.com/in/carolineevieiraaa/",
  whatsapp: "https://wa.me/5519999928343",
  cv: "cv.html",
};

/* Dashboards externos atuais (ilustrativos). Serão reconstruídos no DS (fase 4). */
export const DASHBOARDS = {
  jll: "https://heartfelt-sherbet-262976.netlify.app",
};

export const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
export const OG_LOCALE = { pt: "pt_BR", en: "en_US", es: "es_ES" };

/* Ordem dos cases (brief 4.3): força como evidência de PM, não cronologia. */
export const CASES = [
  { slug: "digital-twin-shop", n: "01", name: "Digital Twin Shop", preview: "flow" },
  { slug: "pague-menos", n: "02", name: "Pague Menos", preview: "bars" },
  { slug: "ai-sprint-sop", n: "03", name: "AI Sprint · S&OP", preview: "stack" },
  { slug: "novo-nordisk", n: "04", name: "Novo Nordisk", preview: "goal" },
];

export const LOGOS = [
  ["senac", "Senac"], ["novo-nordisk", "Novo Nordisk"], ["pague-menos", "Pague Menos"],
  ["jll", "JLL"], ["ale", "ALE"], ["gpa", "GPA"],
];

const caseHref = slug => `cases/${slug}.html`;

export const I18N = {
  /* ============================== PORTUGUÊS (fonte) ============================== */
  pt: {
    review: false,
    pendingWord: "PENDENTE",
    meta: {
      title: "Caroline Vieira — Product Manager | AI & Data",
      description: "Product Manager com base em discovery e dados. Transformo problemas ambíguos em decisões de produto mensuráveis em saúde, varejo e B2B.",
    },
    skip: "Pular para o conteúdo",
    nav: { cases: "Cases", process: "Como trabalho", about: "Sobre", testimonials: "Reconhecimento", contact: "Contato", cv: "CV", menu: "Menu", lang: "Idioma", home: "Caroline Vieira, início" },
    hero: {
      role: "Product Manager · AI & Data",
      phrase: "Transformo problemas ambíguos em <em>decisões de produto</em>.",
      support: "8 anos entre pesquisa, dados e estratégia, em produtos digitais de saúde, varejo farma e B2B.",
      ctaCases: "Ver cases",
      ctaCv: "Baixar CV",
      location: "Campinas, Brasil · aberta a vagas remotas",
    },
    logos: { title: "Produtos e operações em que atuei", pending: "logo do Digital Twin Shop (arquivo a enviar)" },
    impact: {
      eyebrow: "Impacto",
      title: "Resultados que vão <em>além da entrega</em>.",
      lead: "Cada número leva ao case de onde ele vem.",
      items: [
        { value: 480, prefix: "R$ ", suffix: " mil", label: "em perdas com causa raiz identificada", pending: "rótulo (decisão 2)", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 60, prefix: "+", suffix: "%", label: "acima da meta nacional de vendas", pending: "meta de vendas ou de diagnósticos? (decisão 1)", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 33, prefix: "R$ ", suffix: " mil", label: "de receita adicional gerada para a consultoria", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 14, prefix: "+", suffix: " mil", label: "avaliações de usuários analisadas", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 270, prefix: "+", suffix: " mil", label: "pedidos processados", source: "Ale Combustíveis", href: "#outros" },
      ],
    },
    cases: {
      eyebrow: "Cases",
      title: "Cases <em>selecionados</em>.",
      lead: "Como cada problema foi resolvido, e a linha de raciocínio por trás dele.",
      qLabel: "Pergunta-chave",
      items: {
        "digital-twin-shop": { tags: ["Product management", "MVP", "Marketplace B2B"], pending: "pergunta-chave" },
        "pague-menos": { tags: ["Customer analytics", "Product discovery", "Product strategy"], q: "Consertar bugs ou redesenhar a proposta de valor?" },
        "ai-sprint-sop": { tags: ["AI product discovery", "S&OP", "POC"], client: "Indústria nacional de fertilizantes", pending: "pergunta-chave" },
        "novo-nordisk": { tags: ["Data-driven strategy", "Research", "Healthcare"], q: "O gargalo era o acesso ao tratamento ou o diagnóstico?" },
      },
      othersTitle: "Outros projetos",
      others: [
        {
          id: "jll", client: "JLL", sector: "Real estate · América Latina",
          title: "Conectando estratégia, cultura e agilidade organizacional",
          tags: ["Business Agility Transformation", "Deep Design", "Consultoria Estratégica"],
          text: "Como engajar equipes em 10 países, conectando EX e CX para criar um ecossistema de agilidade que impulsione o crescimento exponencial?",
          stats: [["30", "entrevistas qualitativas"], ["10", "países da América Latina"], ["13", "pain-points mapeados"]],
          results: ["Alinhamento total da liderança (Presidente e VPs) ao programa transformacional.", "Definição de quick wins estratégicos para reduzir a erosão de margem.", "Continuação do projeto em uma segunda etapa de implementação."],
          dashboard: "jll",
        },
        {
          id: "ale", client: "Ale Combustíveis", sector: "Combustíveis",
          pending: "descrição do projeto da Ale",
          stats: [["+270 mil", "pedidos processados"]],
        },
      ],
      openDashboard: "Abrir dashboard",
      dashboardTitle: "outros projetos / jll / dashboard",
      dashboardNote: "Dashboard atual, só em português. Será refeito na nova identidade.",
      illustrative: "Dados ilustrativos",
      close: "Fechar",
    },
    process: {
      eyebrow: "Como trabalho",
      title: "Da pergunta certa <em>à decisão certa</em>.",
      steps: [
        { name: "Entender o problema", desc: "Qual problema vale resolver, para quem, e como saberemos se funcionou." },
        { name: "Formular hipóteses", desc: "Transformar o que sabemos em apostas explícitas e testáveis." },
        { name: "Validar", desc: "O método que reduz mais incerteza pelo menor custo.", tags: ["Pesquisa", "Dado", "Protótipo", "POC"] },
        { name: "Decidir e priorizar", desc: "Evidência vira roadmap e backlog, com o trade-off dito em voz alta." },
        { name: "Medir", desc: "Definir antes como vamos saber se funcionou, e voltar ao começo com o que aprendemos." },
      ],
      loop: "↺ e volta",
      roleLabel: "Meu papel",
      role: "Trabalho no upstream de produto, junto com engenharia e negócio: reduzo incerteza antes do time construir, e defino como vamos saber se funcionou.",
    },
    skills: {
      eyebrow: "Habilidades",
      title: "O que eu faço, <em>e por quê</em>.",
      items: [
        { title: "Product Discovery", statement: "Encontro o problema que vale resolver.", tags: ["Entrevistas", "Análise de reviews em escala", "Benchmarking", "Opportunity Solution Tree", "Test cards"] },
        { title: "Dados & Métricas", statement: "Decido com dado e defino como medir.", tags: ["SQL", "Power BI", "Excel avançado", "KPIs/OKRs", "Métricas HEART", "Análise de causa raiz"] },
        { title: "IA aplicada a produto", statement: "Sei onde IA gera valor e onde não gera.", tags: ["Identificação de casos de uso", "Critérios de POC", "Risco e custo de IA", "Prototipação com LLMs", "Agentes e skills com Claude"] },
        { title: "Estratégia & Delivery", statement: "Transformo evidência em roadmap e backlog.", tags: ["Priorização (RICE, impacto × esforço)", "MVP", "Roadmap", "User stories e critérios de aceite", "Jira", "Alinhamento executivo"] },
      ],
    },
    about: {
      eyebrow: "Sobre",
      title: "Boas decisões de produto começam <em>no problema certo</em>.",
      p: [
        "Há mais de 3 anos atuo em Product Discovery na Performa IT, conduzindo discovery de produtos digitais para empresas como Pague Menos, Novo Nordisk e JLL — e, como freelance, fui Product Manager do Digital Twin Shop, marketplace B2B americano. Na prática, faço o trabalho de upstream de produto: defino o problema, levanto evidência, priorizo e defendo o roadmap com a liderança.",
        "Antes, passei 6 anos no Senac em CRM e experiência do cliente, onde aprendi a ler comportamento em dados. Fiz MBA em Big Data (ESPM) e hoje conduzo AI Design Sprints: identifico onde IA gera valor, defino critérios de sucesso de POC e levo para validação com usuários reais.",
      ],
      chips: [["MBA Big Data", "ESPM"], ["AI Product Specialist", "PM3 · em andamento"], ["Scrum Fundamentals", ""]],
      diffLabel: "Diferencial",
      diff: ["Business Design", "UX Research", "Analytics"],
      sign: "Entender antes de <em>transformar</em>.",
    },
    testimonials: {
      eyebrow: "Reconhecimento",
      title: "Quem trabalhou comigo <em>diz</em>.",
      lead: "A percepção de quem acompanhou meu trabalho em projetos de transformação digital, estratégia e inovação.",
      prev: "Depoimento anterior", next: "Próximo depoimento", region: "Depoimentos",
      items: [
        { name: "Juliana Amorim", role: "Head de Design", company: "Performa IT", quote: "Uma profissional organizada, dedicada e sempre à frente na adoção de novas tecnologias como IA." },
        { name: "Marcy Reinert", role: "Tech Lead", company: "Performa IT", quote: "Entrega com visão estratégica, domínio técnico e espírito de liderança." },
        { name: "Rodrigo Cheida", role: "Business Strategist", company: "Compass UOL", quote: "A Carol é uma Service Designer nata, com visão estratégica de negócio e excelente capacidade de consolidar insights." },
        { name: "Flavia de Castro", role: "Delivery Manager", company: "BRQ", quote: "Comprometida, ética e excelente em pesquisas centradas no usuário, sempre buscando aprofundar o entendimento dos problemas." },
        { name: "Camila Falabella", role: "Business & Service Designer", company: "", quote: "Fiquei impressionada com a Carol: ela mapeia jornadas complexas a partir dos primeiros dados, ainda superficiais, e sabe exatamente como proceder e quais ferramentas e métodos usar conforme a necessidade de cada projeto." },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos <em>conversar</em>?",
      lead: "Busco uma posição de Product Manager em produtos de dados ou IA, remota. Se você está contratando, vamos conversar.",
      linkedin: "Falar no LinkedIn",
      email: "Enviar e-mail",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
      cv: "Ver currículo",
      whatsapp: "Agendar uma conversa pelo WhatsApp",
    },
    footer: {
      line: "Product Manager · Discovery · Dados · IA aplicada a produto",
      contact: "Contato",
      langs: "Idiomas",
      top: "Voltar ao topo",
    },
  },

  /* ============================== ENGLISH (tradução, revisar) ============================== */
  en: {
    review: true,
    pendingWord: "PENDING",
    meta: {
      title: "Caroline Vieira — Product Manager | AI & Data",
      description: "Product Manager grounded in discovery and data. I turn ambiguous problems into measurable product decisions in healthcare, retail and B2B.",
    },
    skip: "Skip to content",
    nav: { cases: "Cases", process: "How I work", about: "About", testimonials: "Recognition", contact: "Contact", cv: "CV", menu: "Menu", lang: "Language", home: "Caroline Vieira, home" },
    hero: {
      role: "Product Manager · AI & Data",
      phrase: "I turn ambiguous problems into <em>product decisions</em>.",
      support: "8 years across research, data and strategy, in digital products for healthcare, pharma retail and B2B.",
      ctaCases: "See cases",
      ctaCv: "Download CV",
      location: "Campinas, Brazil · open to remote roles",
    },
    logos: { title: "Products and operations I've worked on", pending: "Digital Twin Shop logo (file to be sent)" },
    impact: {
      eyebrow: "Impact",
      title: "Results that go <em>beyond the deliverable</em>.",
      lead: "Each number links to the case it comes from.",
      items: [
        { value: 480, prefix: "R$ ", suffix: "k", label: "in losses with root cause identified", pending: "label (decision 2)", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 60, prefix: "+", suffix: "%", label: "above the national sales goal", pending: "sales goal or diagnosis goal? (decision 1)", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 33, prefix: "R$ ", suffix: "k", label: "in additional revenue generated for the consultancy", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 14, prefix: "+", suffix: "k", label: "user reviews analyzed", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 270, prefix: "+", suffix: "k", label: "orders processed", source: "Ale Combustíveis", href: "#outros" },
      ],
    },
    cases: {
      eyebrow: "Cases",
      title: "Selected <em>cases</em>.",
      lead: "How each problem was solved, and the reasoning behind it.",
      qLabel: "Key question",
      items: {
        "digital-twin-shop": { tags: ["Product management", "MVP", "B2B marketplace"], pending: "key question" },
        "pague-menos": { tags: ["Customer analytics", "Product discovery", "Product strategy"], q: "Fix bugs, or redesign the value proposition?" },
        "ai-sprint-sop": { tags: ["AI product discovery", "S&OP", "POC"], client: "Brazilian fertilizer manufacturer", pending: "key question" },
        "novo-nordisk": { tags: ["Data-driven strategy", "Research", "Healthcare"], q: "Was the bottleneck access to treatment, or diagnosis?" },
      },
      othersTitle: "Other projects",
      others: [
        {
          id: "jll", client: "JLL", sector: "Real estate · Latin America",
          title: "Connecting strategy, culture and organizational agility",
          tags: ["Business Agility Transformation", "Deep Design", "Strategy Consulting"],
          text: "How do we engage teams across 10 countries, connecting EX and CX to build an agility ecosystem that drives exponential growth?",
          stats: [["30", "qualitative interviews"], ["10", "Latin American countries"], ["13", "pain points mapped"]],
          results: ["Full leadership alignment (President and VPs) with the transformation program.", "Strategic quick wins defined to reduce margin erosion.", "Project extended into a second implementation phase."],
          dashboard: "jll",
        },
        {
          id: "ale", client: "Ale Combustíveis", sector: "Fuel distribution",
          pending: "Ale project description",
          stats: [["270k+", "orders processed"]],
        },
      ],
      openDashboard: "Open dashboard",
      dashboardTitle: "other projects / jll / dashboard",
      dashboardNote: "Current dashboard, in Portuguese only. It will be rebuilt in the new identity.",
      illustrative: "Illustrative data",
      close: "Close",
    },
    process: {
      eyebrow: "How I work",
      title: "From the right question <em>to the right decision</em>.",
      steps: [
        { name: "Understand the problem", desc: "Which problem is worth solving, for whom, and how we'll know it worked." },
        { name: "Form hypotheses", desc: "Turn what we know into explicit, testable bets." },
        { name: "Validate", desc: "The method that reduces the most uncertainty at the lowest cost.", tags: ["Research", "Data", "Prototype", "POC"] },
        { name: "Decide and prioritize", desc: "Evidence becomes roadmap and backlog, with the trade-off said out loud." },
        { name: "Measure", desc: "Define up front how we'll know it worked, and loop back with what we learned." },
      ],
      loop: "↺ and back",
      roleLabel: "My role",
      role: "I work in product upstream, alongside engineering and business: I reduce uncertainty before the team builds, and I define how we'll know it worked.",
    },
    skills: {
      eyebrow: "Skills",
      title: "What I do, <em>and why</em>.",
      items: [
        { title: "Product Discovery", statement: "I find the problem worth solving.", tags: ["Interviews", "Review analysis at scale", "Benchmarking", "Opportunity Solution Tree", "Test cards"] },
        { title: "Data & Metrics", statement: "I decide with data and define how to measure.", tags: ["SQL", "Power BI", "Advanced Excel", "KPIs/OKRs", "HEART metrics", "Root cause analysis"] },
        { title: "AI applied to product", statement: "I know where AI creates value, and where it doesn't.", tags: ["Use case identification", "POC criteria", "AI risk and cost", "Prototyping with LLMs", "Agents and skills with Claude"] },
        { title: "Strategy & Delivery", statement: "I turn evidence into roadmap and backlog.", tags: ["Prioritization (RICE, impact × effort)", "MVP", "Roadmap", "User stories and acceptance criteria", "Jira", "Executive alignment"] },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Good product decisions start <em>with the right problem</em>.",
      p: [
        "For more than 3 years I've worked in Product Discovery at Performa IT, leading discovery for digital products at companies such as Pague Menos, Novo Nordisk and JLL — and, as a freelancer, I was the Product Manager of Digital Twin Shop, a US B2B marketplace. In practice, I do product upstream work: I define the problem, gather evidence, prioritize and defend the roadmap with leadership.",
        "Before that, I spent 6 years at Senac in CRM and customer experience, where I learned to read behavior in data. I hold an MBA in Big Data (ESPM), and today I run AI Design Sprints: I identify where AI creates value, define POC success criteria and take it to validation with real users.",
      ],
      chips: [["MBA Big Data", "ESPM"], ["AI Product Specialist", "PM3 · in progress"], ["Scrum Fundamentals", ""]],
      diffLabel: "What sets me apart",
      diff: ["Business Design", "UX Research", "Analytics"],
      sign: "Understand before <em>transforming</em>.",
    },
    testimonials: {
      eyebrow: "Recognition",
      title: "What colleagues <em>say</em>.",
      lead: "How people who followed my work on digital transformation, strategy and innovation projects see it.",
      prev: "Previous testimonial", next: "Next testimonial", region: "Testimonials",
      items: [
        { name: "Juliana Amorim", role: "Head of Design", company: "Performa IT", quote: "An organized, dedicated professional who is always ahead in adopting new technologies such as AI." },
        { name: "Marcy Reinert", role: "Tech Lead", company: "Performa IT", quote: "She delivers with strategic vision, technical mastery and a true leadership spirit." },
        { name: "Rodrigo Cheida", role: "Business Strategist", company: "Compass UOL", quote: "Carol is a natural-born Service Designer, with a strategic business vision and an excellent ability to consolidate insights." },
        { name: "Flavia de Castro", role: "Delivery Manager", company: "BRQ", quote: "Committed, ethical and excellent at user-centered research, always looking to deepen the understanding of problems." },
        { name: "Camila Falabella", role: "Business & Service Designer", company: "", quote: "Carol impressed me: she maps complex journeys from the very first, still superficial data, and knows exactly how to proceed and which tools and methods to use for each project's needs." },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Shall we <em>talk</em>?",
      lead: "I'm looking for a remote Product Manager role in data or AI products. If you're hiring, let's talk.",
      linkedin: "Message me on LinkedIn",
      email: "Send an email",
      copy: "Copy email",
      copied: "Email copied",
      cv: "View resume",
      whatsapp: null,
    },
    footer: {
      line: "Product Manager · Discovery · Data · AI applied to product",
      contact: "Contact",
      langs: "Languages",
      top: "Back to top",
    },
  },

  /* ============================== ESPAÑOL (traducción, revisar) ============================== */
  es: {
    review: true,
    pendingWord: "PENDIENTE",
    meta: {
      title: "Caroline Vieira — Product Manager | AI & Data",
      description: "Product Manager con base en discovery y datos. Transformo problemas ambiguos en decisiones de producto medibles en salud, retail y B2B.",
    },
    skip: "Saltar al contenido",
    nav: { cases: "Casos", process: "Cómo trabajo", about: "Sobre mí", testimonials: "Reconocimiento", contact: "Contacto", cv: "CV", menu: "Menú", lang: "Idioma", home: "Caroline Vieira, inicio" },
    hero: {
      role: "Product Manager · AI & Data",
      phrase: "Transformo problemas ambiguos en <em>decisiones de producto</em>.",
      support: "8 años entre investigación, datos y estrategia, en productos digitales de salud, retail farmacéutico y B2B.",
      ctaCases: "Ver casos",
      ctaCv: "Descargar CV",
      location: "Campinas, Brasil · abierta a vacantes remotas",
    },
    logos: { title: "Productos y operaciones en los que trabajé", pending: "logo de Digital Twin Shop (archivo por enviar)" },
    impact: {
      eyebrow: "Impacto",
      title: "Resultados que van <em>más allá de la entrega</em>.",
      lead: "Cada número lleva al caso del que proviene.",
      items: [
        { value: 480, prefix: "R$ ", suffix: " mil", label: "en pérdidas con causa raíz identificada", pending: "rótulo (decisión 2)", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 60, prefix: "+", suffix: "%", label: "por encima de la meta nacional de ventas", pending: "¿meta de ventas o de diagnósticos? (decisión 1)", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 33, prefix: "R$ ", suffix: " mil", label: "de ingresos adicionales generados para la consultora", source: "Novo Nordisk", href: caseHref("novo-nordisk") },
        { value: 14, prefix: "+", suffix: " mil", label: "reseñas de usuarios analizadas", source: "Pague Menos", href: caseHref("pague-menos") },
        { value: 270, prefix: "+", suffix: " mil", label: "pedidos procesados", source: "Ale Combustíveis", href: "#outros" },
      ],
    },
    cases: {
      eyebrow: "Casos",
      title: "Casos <em>seleccionados</em>.",
      lead: "Cómo se resolvió cada problema, y el razonamiento detrás de él.",
      qLabel: "Pregunta clave",
      items: {
        "digital-twin-shop": { tags: ["Product management", "MVP", "Marketplace B2B"], pending: "pregunta clave" },
        "pague-menos": { tags: ["Customer analytics", "Product discovery", "Product strategy"], q: "¿Corregir bugs o rediseñar la propuesta de valor?" },
        "ai-sprint-sop": { tags: ["AI product discovery", "S&OP", "POC"], client: "Industria nacional de fertilizantes", pending: "pregunta clave" },
        "novo-nordisk": { tags: ["Data-driven strategy", "Research", "Healthcare"], q: "¿El cuello de botella era el acceso al tratamiento o el diagnóstico?" },
      },
      othersTitle: "Otros proyectos",
      others: [
        {
          id: "jll", client: "JLL", sector: "Real estate · América Latina",
          title: "Conectando estrategia, cultura y agilidad organizacional",
          tags: ["Business Agility Transformation", "Deep Design", "Consultoría Estratégica"],
          text: "¿Cómo involucrar a equipos en 10 países, conectando EX y CX para crear un ecosistema de agilidad que impulse un crecimiento exponencial?",
          stats: [["30", "entrevistas cualitativas"], ["10", "países de América Latina"], ["13", "pain points mapeados"]],
          results: ["Alineación total del liderazgo (Presidente y VPs) con el programa de transformación.", "Definición de quick wins estratégicos para reducir la erosión de margen.", "Continuidad del proyecto en una segunda etapa de implementación."],
          dashboard: "jll",
        },
        {
          id: "ale", client: "Ale Combustíveis", sector: "Combustibles",
          pending: "descripción del proyecto de Ale",
          stats: [["+270 mil", "pedidos procesados"]],
        },
      ],
      openDashboard: "Abrir dashboard",
      dashboardTitle: "otros proyectos / jll / dashboard",
      dashboardNote: "Dashboard actual, solo en portugués. Se rehará con la nueva identidad.",
      illustrative: "Datos ilustrativos",
      close: "Cerrar",
    },
    process: {
      eyebrow: "Cómo trabajo",
      title: "De la pregunta correcta <em>a la decisión correcta</em>.",
      steps: [
        { name: "Entender el problema", desc: "Qué problema vale la pena resolver, para quién, y cómo sabremos si funcionó." },
        { name: "Formular hipótesis", desc: "Convertir lo que sabemos en apuestas explícitas y comprobables." },
        { name: "Validar", desc: "El método que reduce más incertidumbre al menor costo.", tags: ["Investigación", "Datos", "Prototipo", "POC"] },
        { name: "Decidir y priorizar", desc: "La evidencia se vuelve roadmap y backlog, con el trade-off dicho en voz alta." },
        { name: "Medir", desc: "Definir de antemano cómo sabremos si funcionó, y volver al inicio con lo aprendido." },
      ],
      loop: "↺ y vuelve",
      roleLabel: "Mi rol",
      role: "Trabajo en el upstream de producto, junto con ingeniería y negocio: reduzco la incertidumbre antes de que el equipo construya, y defino cómo sabremos si funcionó.",
    },
    skills: {
      eyebrow: "Habilidades",
      title: "Lo que hago, <em>y por qué</em>.",
      items: [
        { title: "Product Discovery", statement: "Encuentro el problema que vale la pena resolver.", tags: ["Entrevistas", "Análisis de reseñas a escala", "Benchmarking", "Opportunity Solution Tree", "Test cards"] },
        { title: "Datos y Métricas", statement: "Decido con datos y defino cómo medir.", tags: ["SQL", "Power BI", "Excel avanzado", "KPIs/OKRs", "Métricas HEART", "Análisis de causa raíz"] },
        { title: "IA aplicada a producto", statement: "Sé dónde la IA genera valor y dónde no.", tags: ["Identificación de casos de uso", "Criterios de POC", "Riesgo y costo de IA", "Prototipado con LLMs", "Agentes y skills con Claude"] },
        { title: "Estrategia y Delivery", statement: "Transformo evidencia en roadmap y backlog.", tags: ["Priorización (RICE, impacto × esfuerzo)", "MVP", "Roadmap", "User stories y criterios de aceptación", "Jira", "Alineación ejecutiva"] },
      ],
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Las buenas decisiones de producto empiezan <em>en el problema correcto</em>.",
      p: [
        "Desde hace más de 3 años trabajo en Product Discovery en Performa IT, conduciendo el discovery de productos digitales para empresas como Pague Menos, Novo Nordisk y JLL — y, como freelance, fui Product Manager de Digital Twin Shop, un marketplace B2B estadounidense. En la práctica, hago el trabajo de upstream de producto: defino el problema, levanto evidencia, priorizo y defiendo el roadmap con el liderazgo.",
        "Antes, pasé 6 años en Senac en CRM y experiencia del cliente, donde aprendí a leer el comportamiento en los datos. Hice un MBA en Big Data (ESPM) y hoy conduzco AI Design Sprints: identifico dónde la IA genera valor, defino criterios de éxito de la POC y la llevo a validación con usuarios reales.",
      ],
      chips: [["MBA Big Data", "ESPM"], ["AI Product Specialist", "PM3 · en curso"], ["Scrum Fundamentals", ""]],
      diffLabel: "Diferencial",
      diff: ["Business Design", "UX Research", "Analytics"],
      sign: "Entender antes de <em>transformar</em>.",
    },
    testimonials: {
      eyebrow: "Reconocimiento",
      title: "Lo que <em>dicen</em> de mi trabajo.",
      lead: "La percepción de quienes acompañaron mi trabajo en proyectos de transformación digital, estrategia e innovación.",
      prev: "Testimonio anterior", next: "Siguiente testimonio", region: "Testimonios",
      items: [
        { name: "Juliana Amorim", role: "Head de Diseño", company: "Performa IT", quote: "Una profesional organizada, dedicada y siempre a la vanguardia en la adopción de nuevas tecnologías como la IA." },
        { name: "Marcy Reinert", role: "Tech Lead", company: "Performa IT", quote: "Entrega con visión estratégica, dominio técnico y espíritu de liderazgo." },
        { name: "Rodrigo Cheida", role: "Business Strategist", company: "Compass UOL", quote: "Carol es una Service Designer nata, con visión estratégica de negocio y una excelente capacidad para consolidar insights." },
        { name: "Flavia de Castro", role: "Delivery Manager", company: "BRQ", quote: "Comprometida, ética y excelente en investigaciones centradas en el usuario, siempre buscando profundizar la comprensión de los problemas." },
        { name: "Camila Falabella", role: "Business & Service Designer", company: "", quote: "Carol me impresionó: mapea recorridos complejos a partir de los primeros datos, aún superficiales, y sabe exactamente cómo proceder y qué herramientas y métodos usar según la necesidad de cada proyecto." },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿<em>Conversamos</em>?",
      lead: "Busco una posición de Product Manager en productos de datos o IA, remota. Si estás contratando, conversemos.",
      linkedin: "Escríbeme en LinkedIn",
      email: "Enviar e-mail",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
      cv: "Ver currículum",
      whatsapp: null,
    },
    footer: {
      line: "Product Manager · Discovery · Datos · IA aplicada a producto",
      contact: "Contacto",
      langs: "Idiomas",
      top: "Volver arriba",
    },
  },
};
