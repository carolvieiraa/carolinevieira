/* Case 02 · Pague Menos. Fontes: brief (Apêndice B) e site atual (i18n.js da v1).
   EN e ES: tradução fiel ao PT, a revisar. */
import { L } from "./_text.js";

const SRC = L("Case Pague Menos", "Pague Menos case", "Caso Pague Menos");

export default {
  slug: "pague-menos",
  n: "02",
  name: "Pague Menos",
  sector: L("Varejo farma · app", "Pharma retail · app", "Retail farmacéutico · app"),
  tags: ["Customer analytics", "Product discovery", "Product strategy"],
  meta: {
    title: L("Pague Menos: estabilizar antes de redesenhar — Caroline Vieira", "Pague Menos: stabilize before redesigning — Caroline Vieira", "Pague Menos: estabilizar antes de rediseñar — Caroline Vieira"),
    description: L(
      "Discovery do app de uma das maiores redes de farmácia do Brasil: 14 mil avaliações, 32 entrevistas e a decisão de estabilizar antes de lançar.",
      "Discovery for the app of one of Brazil's largest pharmacy chains: 14k reviews, 32 interviews and the decision to stabilize before launching.",
      "Discovery de la app de una de las mayores cadenas de farmacias de Brasil: 14 mil reseñas, 32 entrevistas y la decisión de estabilizar antes de lanzar."),
  },

  summary: {
    problem: L(
      "App de uma das maiores redes de farmácia do Brasil com avaliação em queda e sinais dispersos de insatisfação.",
      "The app of one of Brazil's largest pharmacy chains, with a falling rating and scattered signs of dissatisfaction.",
      "App de una de las mayores cadenas de farmacias de Brasil, con calificación en caída y señales dispersas de insatisfacción."),
    question: L("Consertar bugs ou redesenhar a proposta de valor?", "Fix bugs, or redesign the value proposition?", "¿Corregir bugs o rediseñar la propuesta de valor?"),
    decision: L("Estabilizar antes de lançar funcionalidades novas.", "Stabilize before launching new features.", "Estabilizar antes de lanzar funcionalidades nuevas."),
    result: L("R$ 480 mil em perdas diagnosticadas e mitigadas", "BRL 480k in losses diagnosed and mitigated", "R$ 480 mil en pérdidas diagnosticadas y mitigadas"),
    resultNote: L(
      "6 horas acumuladas de inoperância nas APIs de produto. A estabilização foi para o primeiro horizonte do roadmap, com 41.580 horas planejadas.",
      "6 cumulative hours of downtime in the product APIs. Stabilization went into the roadmap's first horizon, with 41,580 hours planned.",
      "6 horas acumuladas de inactividad en las APIs de producto. La estabilización pasó al primer horizonte del roadmap, con 41.580 horas planificadas."),
  },

  thread: {
    problem: L("Avaliação do app em queda", "App rating dropping", "Calificación de la app en caída"),
    hypothesis: L("Problema de propósito, não de performance", "A purpose problem, not a performance one", "Problema de propósito, no de rendimiento"),
    decision: L("Estabilizar antes de lançar", "Stabilize before launching", "Estabilizar antes de lanzar"),
    result: L("R$ 480 mil diagnosticados e mitigados", "BRL 480k diagnosed and mitigated", "R$ 480 mil diagnosticados y mitigados"),
  },

  diary: {
    context: {
      title: L("Transformar o app na “estrela digital” da companhia.", "Make the app the company's “digital star”.", "Convertir la app en la “estrella digital” de la compañía."),
      role: { kind: "led", text: L(
        "o discovery: análise de reviews em escala, entrevistas com stakeholders, benchmarking e definição dos horizontes de inovação.",
        "the discovery: review analysis at scale, stakeholder interviews, benchmarking and definition of the innovation horizons.",
        "el discovery: análisis de reseñas a escala, entrevistas con stakeholders, benchmarking y definición de los horizontes de innovación.") },
      parts: [
        { dt: L("Desafio do cliente", "Client challenge", "Desafío del cliente"), dd: L(
          "Como transformar o app na “estrela digital” da companhia, unindo a jornada transacional à saúde preventiva para impulsionar vendas e fidelização?",
          "How do we make the app the company's “digital star”, joining the transactional journey with preventive health to drive sales and loyalty?",
          "¿Cómo convertir la app en la “estrella digital” de la compañía, uniendo el recorrido transaccional con la salud preventiva para impulsar ventas y fidelización?") },
      ],
    },
    hypothesis: {
      title: L("Não era um problema de performance. Era de propósito.", "It wasn't a performance problem. It was a purpose problem.", "No era un problema de rendimiento. Era de propósito."),
      parts: [
        { dt: L("Hipótese", "Hypothesis", "Hipótesis"), dd: L(
          "O app não tinha um problema de performance, tinha um problema de propósito.",
          "The app didn't have a performance problem; it had a purpose problem.",
          "La app no tenía un problema de rendimiento, tenía un problema de propósito.") },
      ],
    },
    investigation: {
      title: L("Três fontes de evidência, cruzadas.", "Three sources of evidence, crossed.", "Tres fuentes de evidencia, cruzadas."),
      parts: [
        { dt: L("O que fiz", "What I did", "Qué hice"), dd: L(
          "Analisei mais de 14 mil avaliações de usuários, conduzi 32 entrevistas com stakeholders, fiz benchmarking de 23 marcas (diretas e indiretas), mapeei mais de 70 funcionalidades e facilitei um workshop de cocriação com lideranças estratégicas.",
          "I analyzed more than 14,000 user reviews, ran 32 stakeholder interviews, benchmarked 23 brands (direct and indirect), mapped more than 70 features and facilitated a co-creation workshop with strategic leaders.",
          "Analicé más de 14 mil reseñas de usuarios, conduje 32 entrevistas con stakeholders, hice benchmarking de 23 marcas (directas e indirectas), mapeé más de 70 funcionalidades y facilité un workshop de cocreación con líderes estratégicos.") },
      ],
      methods: [L("Análise de reviews", "Review analysis", "Análisis de reseñas"), L("Entrevistas", "Interviews", "Entrevistas"), "Benchmarking", L("Workshop de cocriação", "Co-creation workshop", "Workshop de cocreación")],
      chart: { type: "evidenceStrip", spec: {
        kicker: L("Pague Menos · como investiguei", "Pague Menos · how I investigated", "Pague Menos · cómo investigué"),
        title: L("O diagnóstico cruzou três fontes de evidência", "The diagnosis crossed three sources of evidence", "El diagnóstico cruzó tres fuentes de evidencia"),
        items: [
          { value: 14000, compact: true, label: L("avaliações analisadas", "app reviews analyzed", "reseñas analizadas"), method: L("Análise de reviews", "Review analysis", "Análisis de reseñas") },
          { value: 32, label: L("entrevistas com stakeholders", "stakeholder interviews", "entrevistas con stakeholders"), method: L("Entrevistas", "Interviews", "Entrevistas") },
          { value: 23, label: L("marcas no benchmarking", "brands benchmarked", "marcas en el benchmarking"), method: "Benchmarking" },
        ],
        source: SRC,
      } },
    },
    findings: {
      title: L("A perda tinha causa raiz técnica.", "The losses had a technical root cause.", "La pérdida tenía una causa raíz técnica."),
      parts: [
        { dt: L("O que descobri", "What I found", "Qué descubrí"), dd: L(
          "6 horas acumuladas de inoperância nas APIs de produto causaram R$ 480 mil em perdas. A causa raiz técnica foi diagnosticada e priorizada.",
          "6 cumulative hours of downtime in the product APIs caused BRL 480k in losses. The technical root cause was diagnosed and prioritized.",
          "6 horas acumuladas de inactividad en las APIs de producto causaron R$ 480 mil en pérdidas. Se diagnosticó y priorizó la causa raíz técnica.") },
      ],
      compare: [
        { dim: L("Enquadramento do problema", "Problem framing", "Encuadre del problema"),
          from: L("Consertar bugs", "Fix bugs", "Corregir bugs"),
          to: L("Redesenhar a proposta de valor, depois de estabilizar", "Redesign the value proposition, after stabilizing", "Rediseñar la propuesta de valor, después de estabilizar") },
      ],
    },
    decisions: {
      title: L("Estabilizar primeiro, com roadmap em 3 horizontes.", "Stabilize first, with a 3-horizon roadmap.", "Estabilizar primero, con un roadmap en 3 horizontes."),
      parts: [
        { dt: L("Decisão", "Decision", "Decisión"), dd: L(
          "Priorizar a estabilização (causa raiz técnica de R$ 480 mil em perdas) antes de funcionalidades novas, com roadmap em 3 horizontes (Agora / Próximo / Depois) conectado a OKRs de conversão e retenção.",
          "Prioritize stabilization (the technical root cause of BRL 480k in losses) before new features, with a 3-horizon roadmap (Now / Next / Later) tied to conversion and retention OKRs.",
          "Priorizar la estabilización (causa raíz técnica de R$ 480 mil en pérdidas) antes de funcionalidades nuevas, con un roadmap en 3 horizontes (Ahora / Siguiente / Después) conectado a OKRs de conversión y retención.") },
        { dt: L("Capacidade", "Capacity", "Capacidad"), dd: L(
          "41.580 horas planejadas para o primeiro horizonte (ondas 1 a 9), entre back-end, mobile, VTEX, QA, UX/UI, tech lead e arquitetura.",
          "41,580 hours planned for the first horizon (waves 1 to 9), across back end, mobile, VTEX, QA, UX/UI, tech lead and architecture.",
          "41.580 horas planificadas para el primer horizonte (olas 1 a 9), entre back-end, mobile, VTEX, QA, UX/UI, tech lead y arquitectura.") },
      ],
      tradeoff: L(
        "Assistentes de IA de saúde mais complexos e personalizações visuais avançadas foram para o segundo e o terceiro horizontes, para a engenharia focar na estabilidade do back-end e das APIs.",
        "More complex AI health assistants and advanced visual personalization moved to the second and third horizons, so engineering could focus on back-end and API stability.",
        "Los asistentes de IA de salud más complejos y las personalizaciones visuales avanzadas pasaron al segundo y tercer horizonte, para que ingeniería se enfocara en la estabilidad del back-end y de las APIs."),
      chart: { type: "horizonRoadmap", spec: {
        kicker: L("Pague Menos · roadmap", "Pague Menos · roadmap", "Pague Menos · roadmap"),
        title: L("Estabilizar primeiro, depois evoluir a proposta de valor", "Stabilize first, then evolve the value proposition", "Estabilizar primero, luego evolucionar la propuesta de valor"),
        horizons: [
          { key: "now", label: L("Agora", "Now", "Ahora"), items: [L("Corrigir e estabilizar", "Fix and stabilize", "Corregir y estabilizar")] },
          { key: "next", label: L("Próximo", "Next", "Siguiente"), items: [L("Reorganizar a jornada", "Reorganize the journey", "Reorganizar el recorrido")] },
          { key: "later", label: L("Depois", "Later", "Después"), items: [L("Redesenhar o propósito", "Redesign the purpose", "Rediseñar el propósito")] },
        ],
        source: SRC,
      } },
    },
    result: {
      title: L("R$ 480 mil em perdas, diagnosticadas e mitigadas.", "BRL 480k in losses, diagnosed and mitigated.", "R$ 480 mil en pérdidas, diagnosticadas y mitigadas."),
      parts: [
        { dt: L("Resultado", "Result", "Resultado"), dd: L(
          "A causa das perdas foi diagnosticada e mitigada, e a estabilização entrou no primeiro horizonte do roadmap, com 41.580 horas planejadas. O dashboard foi adotado como referência interna pela operação do cliente.",
          "The cause of the losses was diagnosed and mitigated, and stabilization went into the roadmap's first horizon, with 41,580 hours planned. The dashboard was adopted as an internal reference by the client's operations.",
          "La causa de las pérdidas fue diagnosticada y mitigada, y la estabilización entró en el primer horizonte del roadmap, con 41.580 horas planificadas. El dashboard fue adoptado como referencia interna por la operación del cliente.") },
        { dt: L("Metas projetadas", "Projected targets", "Metas proyectadas"), dd: L(
          "+18% de conversão e +27% de retenção são metas projetadas, não resultados medidos. Vêm de relatórios de mercado (Deloitte e IQVIA, 2024) e de OKRs definidos com a diretoria, como elevar a conversão de 10% para 13%.",
          "+18% conversion and +27% retention are projected targets, not measured results. They come from market reports (Deloitte and IQVIA, 2024) and from OKRs set with the leadership, such as raising conversion from 10% to 13%.",
          "+18% de conversión y +27% de retención son metas proyectadas, no resultados medidos. Vienen de informes de mercado (Deloitte e IQVIA, 2024) y de OKRs definidos con la dirección, como elevar la conversión del 10% al 13%.") },
      ],
    },
    different: { body: L(
      "Teria exigido a auditoria da telemetria das APIs logo no kickoff, para acelerar a aprovação do primeiro horizonte.",
      "I would have required the API telemetry audit right at kickoff, to speed up approval of the first horizon.",
      "Habría exigido la auditoría de la telemetría de las APIs desde el kickoff, para acelerar la aprobación del primer horizonte.") },
  },

  artifacts: [
    {
      type: "iframe", live: true,
      path: L("cases / pague-menos / <b>dashboard</b>", "cases / pague-menos / <b>dashboard</b>", "casos / pague-menos / <b>dashboard</b>"),
      dash: "pague-menos",
      title: L("Dashboard do case Pague Menos (dados ilustrativos)", "Pague Menos case dashboard (illustrative data)", "Dashboard del caso Pague Menos (datos ilustrativos)"),
      caption: L("Como 14 mil avaliações viraram temas priorizados.", "How 14,000 reviews became prioritized themes.", "Cómo 14 mil reseñas se convirtieron en temas priorizados."),
      illustrative: true,
    },
  ],
};
