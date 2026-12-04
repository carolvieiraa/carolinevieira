/* Textos novos da proposta, em 3 idiomas.
   Cases, depoimentos e contato vêm de ../assets/js/i18n.js e a experiência vem de
   ../_archive/site-v1/assets/js/cv-data.js (mesma fonte do site atual e do currículo), para não haver
   duas versões do mesmo texto. Posicionamento: Business, Data & Digital Products. */
window.PROPOSTA = {
  pt: {
    meta: { title: "Caroline Vieira — Business, Data & Digital Products (proposta)" },
    ribbon: "Protótipo · proposta de novo portfólio",
    skip: "Ir para o conteúdo",
    nav: { about: "Sobre", cases: "Projetos", skills: "Habilidades", experience: "Experiência", voices: "Depoimentos", contact: "Contato", cv: "Currículo", menu: "Menu", close: "Fechar", lang: "Idioma" },
    hero: {
      role: "Business, Data & Digital Products",
      title: "Transformo desafios de negócio em oportunidades digitais orientadas por *dados*.",
      lead: "Conecto estratégia, discovery, análise de dados e tecnologia para estruturar soluções que geram valor para pessoas e organizações.",
      chips: ["Data Product Strategy", "Product Discovery", "Business Transformation", "SQL & Power BI"],
      badge: "Disponível para projetos · remoto e internacional", ctaCases: "Ver projetos", ctaContact: "Vamos conversar", proof: "Resultados em destaque"
    },
    about: {
      eyebrow: "Sobre minha atuação",
      title: "Onde negócio, dados e produto *se encontram*.",
      text: "Profissional com mais de 8 anos de experiência em Business & Service Design, pesquisa, estratégia e transformação digital. Experiência com análise de dados, SQL, Power BI, discovery e gestão de iniciativas que conectam necessidades de negócio e soluções tecnológicas.",
      facts: [
        ["Experiência", "Desde 2017, de CRM e experiência do cliente a Business & Service Design."],
        ["Setores", "Saúde, varejo, real estate, indústria e educação."],
        ["Idiomas", "Português nativo · inglês avançado · espanhol intermediário."],
        ["Base", "Campinas, Brasil · remoto e projetos internacionais."]
      ],
      cv: "Abrir currículo completo"
    },
    cases: {
      question: "A pergunta de negócio", changed: "Decisões e resultados", how: "Contribuição", toolsLabel: "Dados e ferramentas",
      items: {
        "novo-nordisk": { focus: "Data Analytics & Business Intelligence", tools: ["SQL", "Power BI"] },
        "pague-menos": { focus: "Digital Product & Data-driven Experience", tools: ["SQL", "Power BI"] },
        "jll": { focus: "Business Transformation", tools: [] }
      }
    },
    skills: {
      eyebrow: "Habilidades e ferramentas",
      title: "Produto, dados e *tecnologia*.",
      lead: "Competências agrupadas por área e as ferramentas que usei nos projetos.",
      groups: [
        ["Gestão de Produto", ["Product Discovery", "Product Strategy", "Roadmapping", "Priorização"]],
        ["Dados e Analytics", ["SQL", "Power BI", "Análise de dados", "Definição de KPIs", "Visualização de dados"]],
        ["Estratégia de Negócio", ["Business Analysis", "Strategic Discovery", "Business Transformation"]],
        ["Pesquisa", ["UX Research", "Desk Research", "Customer Insights"]],
        ["Entrega e Colaboração", ["Gestão de stakeholders", "Facilitação de workshops"]]
      ],
      toolsTitle: "Ferramentas",
      tools: [
        ["Dados e Analytics", ["SQL", "Power BI", "Excel", "RapidMiner"]],
        ["Produto e Discovery", ["Jira", "Mural", "Microsoft Forms"]],
        ["Gestão de projetos", ["Trello", "Jira"]],
        ["Digital e Negócio", ["Vtex", "NMarket"]]
      ],
      highlight: ["SQL", "Power BI"]
    },
    xp: { eyebrow: "Experiência", title: "Trajetória *profissional*.", eduTitle: "Formação" },
    footer: { line: "Business, Data & Digital Products · Data Product Strategy · Product Discovery · Business Transformation" },
    contact: {
      direct: "Ou fale direto",
      name: "Nome", namePh: "Como posso te chamar?",
      email: "E-mail", emailPh: "voce@empresa.com",
      message: "Mensagem", messagePh: "Conte um pouco do seu desafio",
      send: "Enviar mensagem", hint: "Abre o seu app de e-mail com a mensagem pronta.",
      required: "Preencha este campo.",
      invalidEmail: "Confira o e-mail: ele precisa de @ e domínio, como voce@empresa.com.",
      sent: "Mensagem pronta no seu app de e-mail.",
      subject: "Contato pelo portfólio"
    }
  },

  en: {
    meta: { title: "Caroline Vieira — Business, Data & Digital Products (proposal)" },
    ribbon: "Prototype · new portfolio proposal",
    skip: "Skip to content",
    nav: { about: "About", cases: "Projects", skills: "Skills & Tools", experience: "Experience", voices: "Testimonials", contact: "Contact", cv: "Resume", menu: "Menu", close: "Close", lang: "Language" },
    hero: {
      role: "Business, Data & Digital Products",
      title: "I turn business challenges into digital opportunities driven by *data*.",
      lead: "I connect strategy, discovery, data analysis and technology to shape solutions that create value for people and organizations.",
      chips: ["Data Product Strategy", "Product Discovery", "Business Transformation", "SQL & Power BI"],
      badge: "Available for projects · remote and international", ctaCases: "See projects", ctaContact: "Let's talk", proof: "Highlighted results"
    },
    about: {
      eyebrow: "About my work",
      title: "Where business, data and product *meet*.",
      text: "Professional with over 8 years of experience in Business & Service Design, research, strategy and digital transformation. Experience with data analysis, SQL, Power BI, discovery and managing initiatives that connect business needs and technology solutions.",
      facts: [
        ["Experience", "Since 2017, from CRM and customer experience to Business & Service Design."],
        ["Industries", "Healthcare, retail, real estate, industry and education."],
        ["Languages", "Portuguese native · English advanced · Spanish intermediate."],
        ["Based in", "Campinas, Brazil · remote and international projects."]
      ],
      cv: "Open full resume"
    },
    cases: {
      question: "The business question", changed: "Decisions and results", how: "Contribution", toolsLabel: "Data and tools",
      items: {
        "novo-nordisk": { focus: "Data Analytics & Business Intelligence", tools: ["SQL", "Power BI"] },
        "pague-menos": { focus: "Digital Product & Data-driven Experience", tools: ["SQL", "Power BI"] },
        "jll": { focus: "Business Transformation", tools: [] }
      }
    },
    skills: {
      eyebrow: "Skills & tools",
      title: "Product, data and *technology*.",
      lead: "Skills grouped by area, and the tools I've used on projects.",
      groups: [
        ["Product Management", ["Product Discovery", "Product Strategy", "Roadmapping", "Prioritization"]],
        ["Data & Analytics", ["SQL", "Power BI", "Data analysis", "KPI definition", "Data visualization"]],
        ["Business Strategy", ["Business Analysis", "Strategic Discovery", "Business Transformation"]],
        ["Research", ["UX Research", "Desk Research", "Customer Insights"]],
        ["Delivery & Collaboration", ["Stakeholder management", "Workshop facilitation"]]
      ],
      toolsTitle: "Tools",
      tools: [
        ["Data & Analytics", ["SQL", "Power BI", "Excel", "RapidMiner"]],
        ["Product & Discovery", ["Jira", "Mural", "Microsoft Forms"]],
        ["Project management", ["Trello", "Jira"]],
        ["Digital & Business", ["Vtex", "NMarket"]]
      ],
      highlight: ["SQL", "Power BI"]
    },
    xp: { eyebrow: "Experience", title: "Professional *journey*.", eduTitle: "Education" },
    footer: { line: "Business, Data & Digital Products · Data Product Strategy · Product Discovery · Business Transformation" },
    contact: {
      direct: "Or reach out directly",
      name: "Name", namePh: "What should I call you?",
      email: "Email", emailPh: "you@company.com",
      message: "Message", messagePh: "Tell me a bit about your challenge",
      send: "Send message", hint: "Opens your email app with the message ready.",
      required: "Please fill in this field.",
      invalidEmail: "Check the email: it needs an @ and a domain, like you@company.com.",
      sent: "Message ready in your email app.",
      subject: "Contact from the portfolio"
    }
  },

  es: {
    meta: { title: "Caroline Vieira — Business, Data & Digital Products (propuesta)" },
    ribbon: "Prototipo · propuesta de nuevo portafolio",
    skip: "Ir al contenido",
    nav: { about: "Sobre mí", cases: "Proyectos", skills: "Habilidades", experience: "Experiencia", voices: "Testimonios", contact: "Contacto", cv: "Currículum", menu: "Menú", close: "Cerrar", lang: "Idioma" },
    hero: {
      role: "Business, Data & Digital Products",
      title: "Transformo desafíos de negocio en oportunidades digitales impulsadas por *datos*.",
      lead: "Conecto estrategia, discovery, análisis de datos y tecnología para estructurar soluciones que generan valor para las personas y las organizaciones.",
      chips: ["Data Product Strategy", "Product Discovery", "Business Transformation", "SQL & Power BI"],
      badge: "Disponible para proyectos · remoto e internacional", ctaCases: "Ver proyectos", ctaContact: "Conversemos", proof: "Resultados destacados"
    },
    about: {
      eyebrow: "Sobre mi trabajo",
      title: "Donde negocio, datos y producto *se encuentran*.",
      text: "Profesional con más de 8 años de experiencia en Business & Service Design, investigación, estrategia y transformación digital. Experiencia con análisis de datos, SQL, Power BI, discovery y gestión de iniciativas que conectan necesidades de negocio y soluciones tecnológicas.",
      facts: [
        ["Experiencia", "Desde 2017, del CRM y la experiencia del cliente al Business & Service Design."],
        ["Sectores", "Salud, retail, real estate, industria y educación."],
        ["Idiomas", "Portugués nativo · inglés avanzado · español intermedio."],
        ["Base", "Campinas, Brasil · remoto y proyectos internacionales."]
      ],
      cv: "Abrir el currículum completo"
    },
    cases: {
      question: "La pregunta de negocio", changed: "Decisiones y resultados", how: "Contribución", toolsLabel: "Datos y herramientas",
      items: {
        "novo-nordisk": { focus: "Data Analytics & Business Intelligence", tools: ["SQL", "Power BI"] },
        "pague-menos": { focus: "Digital Product & Data-driven Experience", tools: ["SQL", "Power BI"] },
        "jll": { focus: "Business Transformation", tools: [] }
      }
    },
    skills: {
      eyebrow: "Habilidades y herramientas",
      title: "Producto, datos y *tecnología*.",
      lead: "Competencias agrupadas por área y las herramientas que usé en los proyectos.",
      groups: [
        ["Gestión de Producto", ["Product Discovery", "Product Strategy", "Roadmapping", "Priorización"]],
        ["Datos y Analytics", ["SQL", "Power BI", "Análisis de datos", "Definición de KPIs", "Visualización de datos"]],
        ["Estrategia de Negocio", ["Business Analysis", "Strategic Discovery", "Business Transformation"]],
        ["Investigación", ["UX Research", "Desk Research", "Customer Insights"]],
        ["Entrega y Colaboración", ["Gestión de stakeholders", "Facilitación de workshops"]]
      ],
      toolsTitle: "Herramientas",
      tools: [
        ["Datos y Analytics", ["SQL", "Power BI", "Excel", "RapidMiner"]],
        ["Producto y Discovery", ["Jira", "Mural", "Microsoft Forms"]],
        ["Gestión de proyectos", ["Trello", "Jira"]],
        ["Digital y Negocio", ["Vtex", "NMarket"]]
      ],
      highlight: ["SQL", "Power BI"]
    },
    xp: { eyebrow: "Experiencia", title: "Trayectoria *profesional*.", eduTitle: "Formación" },
    footer: { line: "Business, Data & Digital Products · Data Product Strategy · Product Discovery · Business Transformation" },
    contact: {
      direct: "O escríbeme directo",
      name: "Nombre", namePh: "¿Cómo te llamo?",
      email: "E-mail", emailPh: "tu@empresa.com",
      message: "Mensaje", messagePh: "Cuéntame un poco de tu desafío",
      send: "Enviar mensaje", hint: "Abre tu app de correo con el mensaje listo.",
      required: "Completa este campo.",
      invalidEmail: "Revisa el e-mail: necesita @ y dominio, como tu@empresa.com.",
      sent: "Mensaje listo en tu app de correo.",
      subject: "Contacto desde el portafolio"
    }
  }
};
