/* Currículo v2 nos 3 idiomas. Fonte: brief, Apêndice C (PT); EN e ES são tradução a revisar.
   Mesmos fatos, números e papéis nas 3 versões. Para editar, altere a mesma chave em pt, en e es
   e regenere os PDFs: node scripts/build-cv-pdf.mjs
   Marcação mínima nos textos: **destaque** vira <strong>; [PENDENTE: …] vira o marcador visível. */

export const LINKS = {
  email: "ana-vieira@live.com",
  phone: "+55 (19) 99992-8343",
  phoneHref: "tel:+5519999928343",
  linkedin: "https://www.linkedin.com/in/carolineevieiraaa/",
  linkedinLabel: "linkedin.com/in/carolineevieiraaa",
  portfolio: "https://carolvieiraa.github.io/carolinevieira/",
  portfolioLabel: "carolvieiraa.github.io/carolinevieira",
};

export const PDF = { pt: "cv/Caroline-Vieira-CV-PT.pdf", en: "cv/Caroline-Vieira-CV-EN.pdf", es: "cv/Caroline-Vieira-CV-ES.pdf" };

/* Foto só em PT e ES (decisão 7 do brief: sem foto no EN, norma nos EUA e no Reino Unido). */
export const PHOTO = { pt: true, en: false, es: true };

const HEADLINE = "Product Manager | AI & Data Products | Product Discovery & Strategy";
const TOOLS = ["SQL", "Power BI", "Excel", "Jira", "Confluence", "Figma", "Miro", "Claude / ChatGPT"];

export const CV = {
  pt: {
    meta: { title: "Currículo — Caroline Vieira", description: "Currículo de Caroline Vieira, Product Manager em produtos de dados e IA: Product Discovery, dados e estratégia." },
    ui: { skip: "Pular para o currículo", back: "Voltar ao portfólio", download: "Baixar PDF", print: "Imprimir", lang: "Idioma do currículo", pending: "PENDENTE" },
    name: "Caroline Vieira",
    headline: HEADLINE,
    location: "Campinas, SP",
    summary: {
      title: "Resumo",
      text: "Profissional de produto com 8 anos entre dados, experiência do cliente e estratégia, hoje em Product Discovery, Dados e IA. Na Performa IT, conduzo discovery de produtos digitais e AI Design Sprints para empresas como Pague Menos, Novo Nordisk e JLL: defino o problema, levanto evidência qualitativa e quantitativa, priorizo e defendo o roadmap com a diretoria. MBA em Big Data (ESPM). Busco posição de Product Manager em produtos de dados ou IA.",
    },
    experience: {
      title: "Experiência",
      jobs: [
        {
          role: "Business & Service Designer", org: "Performa_IT", period: "Abr 2023 – Atual", place: "Campinas, Brasil",
          bullets: [
            "Conduzi estratégia e discovery para mais de 8 clientes, com AI Design Sprints do kick-off à POC (indústria de fertilizantes: motor de decisão de S&OP com IA, POC com **17 de 53 user stories atendidas**).",
            "Pague Menos: diagnostiquei **R$ 480 mil em perdas** (6 h de APIs fora do ar) cruzando 14 mil avaliações e 32 entrevistas, e planejei 41.580 h para o primeiro horizonte do roadmap.",
            "Novo Nordisk: priorização geográfica de um programa de diagnóstico de doença ultrarrara, com **5 diagnósticos contra meta de 3 (+66%)**; e maturidade analítica (3P1T) em 18 unidades de negócio.",
            "Discovery do SAV da Furacão Auto Peças (15 processos, 58 dores): **upsell de R$ 403 mil** para refazer o ERP. Na Ale, o redesign B2B levou a **+60% em pedidos digitais**.",
            "Projeto PIN: metodologia de diagnóstico de talentos com comitês do Senac, com elogio público formal da Secretaria de Desenvolvimento Econômico.",
            "Estruturei pesquisa multi-país (10 países da América Latina) para a JLL, sustentando o alinhamento da liderança regional.",
          ],
        },
        {
          role: "Product Manager", org: "Freelance, Digital Twin Shop", period: "Out 2025 – Dez 2025", place: "Remoto, cliente nos EUA",
          bullets: [
            "Defini visão de produto, arquitetura da informação e MVP de um marketplace B2B de dados técnicos de engenharia; **MVP lançado em 2 meses**, com processo de RFQ e checkout via Stripe.",
          ],
        },
        {
          role: "Assistente de Negócios II · Analista de CRM", org: "Senac São Paulo", period: "Mar 2017 – Abr 2023", place: "Campinas, Brasil",
          bullets: [
            "Desenhou jornada completa de experiência para um projeto de Empoderamento Feminino (multinacional) — NPS 8,5/10, com renovação contratual e aporte adicional de US$ 70 mil (Assistente de Negócios II, 2022–2023).",
            "Redesenhou jornadas de consumidores, com aumento de 50% na produtividade operacional (Analista de CRM, 2017–2022).",
            "Gestão de CRM, experiência do cliente e iniciativas de relacionamento B2B/B2C em canais digitais, incluindo cross-sell, upsell e resolução de problemas complexos.",
          ],
        },
      ],
    },
    education: {
      title: "Formação",
      items: [
        ["AI Product Specialist — PM3", "em andamento"],
        ["MBA, Big Data Aplicado ao Marketing — ESPM", "2021–2024"],
        ["Produtos Digitais — Escola Korú", "2022–2023"],
        ["Data Analytics — Coderhouse", "2022"],
        ["Graduação Tecnológica em Marketing — ESAMC", "2017–2020"],
      ],
    },
    expertise: { title: "Áreas de expertise", items: ["Product Discovery", "Dados & Métricas", "IA aplicada a produto", "Priorização & Roadmap", "Pesquisa com usuários", "Alinhamento executivo"] },
    tools: { title: "Ferramentas", items: TOOLS.map(x => x === "Excel" ? "Excel avançado" : x) },
    languages: { title: "Idiomas", items: ["Português — Nativo", "Inglês — Avançado", "Espanhol — Intermediário"] },
    certifications: {
      title: "Certificações",
      items: ["Claude Certified Associate – Foundations (Anthropic, 2026)", "AI Fluency Framework & Foundations (Anthropic)", "Scrum Fundamentals Certified (SFC™)", "Formação em Liderança (Conquer)", "Gerência de Projetos: Gestão de Comunicação com Stakeholders", "Design Thinking (Alura)"],
    },
  },

  en: {
    meta: { title: "Resume — Caroline Vieira", description: "Resume of Caroline Vieira, Product Manager for data and AI products: Product Discovery, data and strategy." },
    ui: { skip: "Skip to resume", back: "Back to portfolio", download: "Download PDF", print: "Print", lang: "Resume language", pending: "PENDING" },
    name: "Caroline Vieira",
    headline: HEADLINE,
    location: "Campinas, SP, Brazil",
    summary: {
      title: "Summary",
      text: "Product professional with 8 years across data, customer experience and strategy, now in Product Discovery, Data and AI. At Performa IT, I lead digital product discovery and AI Design Sprints for companies such as Pague Menos, Novo Nordisk and JLL: I define the problem, gather qualitative and quantitative evidence, prioritize and defend the roadmap with senior leadership. As a freelancer, I was the Product Manager of the Digital Twin Shop MVP (a US B2B marketplace). MBA in Big Data (ESPM). Seeking a Product Manager role in data or AI products.",
    },
    experience: {
      title: "Experience",
      jobs: [
        {
          role: "Business & Service Designer", org: "Performa_IT", period: "Apr 2023 – Present", place: "Campinas, Brazil",
          bullets: [
            "Led strategy and discovery work for 8+ clients, with AI Design Sprints from kick-off to POC: use cases, AI Canvas, business case and real-user testing (fertilizer manufacturer: AI decision engine for S&OP, POC with **17 of 53 user stories met**).",
            "Pague Menos: shifting the app toward a digital health hub. Analyzed 14k+ reviews, 32 interviews and API gaps; diagnosed **BRL 480k in downtime losses** and defined a 3-horizon roadmap with a 41,580-hour capacity plan.",
            "Novo Nordisk: shortening diagnosis of an ultra-rare disease. Led 7 interviews and a hospital scorecard in 3 waves; **exceeded the target by 66% (5 vs. 3 patients)**. Also raised analytical maturity (3P1T) across 18 business units.",
            "Furacão Auto Peças: mapped 15 processes and 58 pain points in the legacy sales portal, leading to a **BRL 403k ERP upsell contract**. Ale: B2B redesign drove **+60% digital orders**.",
            "PIN: standardized a regional talent diagnostic across 3 fronts with Senac committees, earning formal public praise from the Economic Development Secretariat.",
            "Structured multi-country research (10 Latin American countries) for JLL, supporting regional leadership alignment.",
          ],
        },
        {
          role: "Product Manager", org: "Freelance, Digital Twin Shop", period: "Oct 2025 – Dec 2025", place: "Remote, US client",
          bullets: [
            "Defined the product vision, information architecture and MVP of a B2B marketplace for engineering technical data; **MVP launched in 2 months**, with an RFQ process and Stripe checkout.",
          ],
        },
        {
          role: "Business Assistant II · CRM Analyst", org: "Senac São Paulo", period: "Mar 2017 – Apr 2023", place: "Campinas, Brazil",
          bullets: [
            "Designed the end-to-end experience journey for a Women's Empowerment project (multinational) — NPS 8.5/10, with contract renewal and an additional US$ 70K investment (Business Assistant II, 2022–2023).",
            "Redesigned consumer journeys, increasing operational productivity by 50% (CRM Analyst, 2017–2022).",
            "CRM management, customer experience and B2B/B2C relationship initiatives in digital channels, including cross-sell, upsell and complex problem resolution.",
          ],
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        ["AI Product Specialist — PM3", "in progress"],
        ["MBA, Big Data Applied to Marketing — ESPM", "2021–2024"],
        ["Digital Products — Escola Korú", "2022–2023"],
        ["Data Analytics — Coderhouse", "2022"],
        ["Associate Degree in Marketing — ESAMC", "2017–2020"],
      ],
    },
    expertise: { title: "Areas of expertise", items: ["Product Discovery", "Data & Metrics", "AI applied to product", "Prioritization & Roadmap", "User research", "Executive alignment"] },
    tools: { title: "Tools", items: TOOLS.map(x => x === "Excel" ? "Advanced Excel" : x) },
    languages: { title: "Languages", items: ["Portuguese — Native", "English — Advanced", "Spanish — Intermediate"] },
    certifications: {
      title: "Certifications",
      items: ["Claude Certified Associate – Foundations (Anthropic, 2026)", "AI Fluency Framework & Foundations (Anthropic)", "Scrum Fundamentals Certified (SFC™)", "Leadership Program (Conquer)", "Project Management: Stakeholder Communication Management", "Design Thinking (Alura)"],
    },
  },

  es: {
    meta: { title: "Currículum — Caroline Vieira", description: "Currículum de Caroline Vieira, Product Manager en productos de datos e IA: Product Discovery, datos y estrategia." },
    ui: { skip: "Saltar al currículum", back: "Volver al portafolio", download: "Descargar PDF", print: "Imprimir", lang: "Idioma del currículum", pending: "PENDIENTE" },
    name: "Caroline Vieira",
    headline: HEADLINE,
    location: "Campinas, SP, Brasil",
    summary: {
      title: "Resumen",
      text: "Profesional de producto con 8 años entre datos, experiencia del cliente y estrategia, hoy en Product Discovery, Datos e IA. En Performa IT, conduzco discovery de productos digitales y AI Design Sprints para empresas como Pague Menos, Novo Nordisk y JLL: defino el problema, reúno evidencia cualitativa y cuantitativa, priorizo y defiendo el roadmap con la dirección. MBA en Big Data (ESPM). Busco un puesto de Product Manager en productos de datos o IA.",
    },
    experience: {
      title: "Experiencia",
      jobs: [
        {
          role: "Business & Service Designer", org: "Performa_IT", period: "Abr 2023 – Actualidad", place: "Campinas, Brasil",
          bullets: [
            "Conduje estrategia y discovery para más de 8 clientes, con AI Design Sprints del kick-off a la POC (industria de fertilizantes: motor de decisión de S&OP con IA, POC con **17 de 53 user stories atendidas**).",
            "Diagnostiqué la causa raíz de **R$ 480 mil en pérdidas** en la app de Pague Menos (6 h de inactividad de APIs), cruzando 14 mil reseñas con 32 entrevistas, y planifiqué la capacidad del primer horizonte del roadmap (41.580 h).",
            "Novo Nordisk: priorización geográfica de un programa de diagnóstico de enfermedad ultrarrara, con **5 diagnósticos frente a una meta de 3 (+66%)**; y madurez analítica (3P1T) en 18 unidades de negocio.",
            "Discovery del SAV de Furacão Auto Peças (15 procesos, 58 dolores): **upsell de R$ 403 mil** para rehacer el ERP. En Ale, el rediseño B2B llevó a **+60% en pedidos digitales**.",
            "Proyecto PIN: metodología de diagnóstico de talento con comités del Senac, con elogio público formal de la Secretaría de Desarrollo Económico.",
            "Estructuré una investigación multipaís (10 países de América Latina) para JLL, que sustentó la alineación del liderazgo regional.",
          ],
        },
        {
          role: "Product Manager", org: "Freelance, Digital Twin Shop", period: "Oct 2025 – Dic 2025", place: "Remoto, cliente en EE. UU.",
          bullets: [
            "Definí la visión de producto, la arquitectura de la información y el MVP de un marketplace B2B de datos técnicos de ingeniería; **MVP lanzado en 2 meses**, con proceso de RFQ y checkout con Stripe.",
          ],
        },
        {
          role: "Asistente de Negocios II · Analista de CRM", org: "Senac São Paulo", period: "Mar 2017 – Abr 2023", place: "Campinas, Brasil",
          bullets: [
            "Diseñó el recorrido completo de experiencia para un proyecto de Empoderamiento Femenino (multinacional) — NPS 8,5/10, con renovación contractual y un aporte adicional de US$ 70 mil (Asistente de Negocios II, 2022–2023).",
            "Rediseñó recorridos de consumidores, con un aumento del 50% en la productividad operativa (Analista de CRM, 2017–2022).",
            "Gestión de CRM, experiencia del cliente e iniciativas de relación B2B/B2C en canales digitales, incluidos cross-sell, upsell y resolución de problemas complejos.",
          ],
        },
      ],
    },
    education: {
      title: "Formación",
      items: [
        ["AI Product Specialist — PM3", "en curso"],
        ["MBA, Big Data Aplicado al Marketing — ESPM", "2021–2024"],
        ["Productos Digitales — Escola Korú", "2022–2023"],
        ["Data Analytics — Coderhouse", "2022"],
        ["Tecnicatura Superior en Marketing — ESAMC", "2017–2020"],
      ],
    },
    expertise: { title: "Áreas de especialización", items: ["Product Discovery", "Datos y métricas", "IA aplicada a producto", "Priorización y roadmap", "Investigación con usuarios", "Alineación ejecutiva"] },
    tools: { title: "Herramientas", items: TOOLS.map(x => x === "Excel" ? "Excel avanzado" : x) },
    languages: { title: "Idiomas", items: ["Portugués — Nativo", "Inglés — Avanzado", "Español — Intermedio"] },
    certifications: {
      title: "Certificaciones",
      items: ["Claude Certified Associate – Foundations (Anthropic, 2026)", "AI Fluency Framework & Foundations (Anthropic)", "Scrum Fundamentals Certified (SFC™)", "Formación en Liderazgo (Conquer)", "Gestión de Proyectos: Gestión de la Comunicación con Stakeholders", "Design Thinking (Alura)"],
    },
  },
};
