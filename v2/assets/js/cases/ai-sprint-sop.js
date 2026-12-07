/* Case 03 · AI Sprint · S&OP. Fonte: brief (Apêndice B).
   Cliente anonimizado (decisão 4): "indústria nacional de fertilizantes".
   Nada de nomes de pessoas, sistemas internos ou políticas de exposição.
   POC concluída NÃO é implantação em produção. EN e ES: tradução a revisar. */
import { L, P } from "./_text.js";

const SRC = L("Case AI Sprint · indústria nacional de fertilizantes", "AI Sprint case · Brazilian fertilizer manufacturer", "Caso AI Sprint · industria nacional de fertilizantes");

export default {
  slug: "ai-sprint-sop",
  n: "03",
  name: "AI Sprint · S&OP",
  client: L("Indústria nacional de fertilizantes", "Brazilian fertilizer manufacturer", "Industria nacional de fertilizantes"),
  sector: L("Indústria · planejamento de vendas e operações", "Manufacturing · sales and operations planning", "Industria · planificación de ventas y operaciones"),
  tags: ["AI product discovery", "S&OP", "POC"],
  meta: {
    title: L("AI Sprint de S&OP: automatizar o motor de decisão — Caroline Vieira", "S&OP AI Sprint: automating the decision engine — Caroline Vieira", "AI Sprint de S&OP: automatizar el motor de decisión — Caroline Vieira"),
    description: L(
      "AI Design Sprint para uma indústria nacional de fertilizantes: discovery com 7 áreas e uma POC concluída com 17 de 53 user stories totalmente atendidas.",
      "AI Design Sprint for a Brazilian fertilizer manufacturer: discovery across 7 areas and a completed POC with 17 of 53 user stories fully met.",
      "AI Design Sprint para una industria nacional de fertilizantes: discovery con 7 áreas y una POC concluida con 17 de 53 historias de usuario cubiertas por completo."),
  },

  summary: {
    problem: L(
      "O planejamento integrado de vendas e operações dependia de uma cadeia de planilhas manuais interligadas, sem rastreabilidade das decisões.",
      "Integrated sales and operations planning depended on a chain of interlinked manual spreadsheets, with no traceability of decisions.",
      "La planificación integrada de ventas y operaciones dependía de una cadena de planillas manuales interconectadas, sin trazabilidad de las decisiones."),
    question: L("Como usar IA e automação para encurtar o tempo de decisão no planejamento de vendas e operações (S&OP)?", "How can AI and automation shorten decision time in sales and operations planning (S&OP)?", "¿Cómo usar IA y automatización para acortar el tiempo de decisión en la planificación de ventas y operaciones (S&OP)?"),
    decision: L(
      "Automatizar o motor de decisão antes de resolver toda a governança de dados.",
      "Automate the decision engine before solving all of data governance.",
      "Automatizar el motor de decisión antes de resolver toda la gobernanza de datos."),
    result: L("POC concluída: 17 de 53 user stories totalmente atendidas, e 8 em parte", "Completed POC: 17 of 53 user stories fully met, and 8 partially", "POC concluida: 17 de 53 historias de usuario cubiertas por completo, y 8 en parte"),
    resultNote: L("POC concluída não é implantação em produção.", "A completed POC is not a production rollout.", "Una POC concluida no es una implantación en producción."),
  },

  thread: {
    problem: L("Planilhas manuais, sem rastreabilidade", "Manual spreadsheets, no traceability", "Planillas manuales, sin trazabilidad"),
    hypothesis: L("IA no motor de priorização + base única", "AI in the prioritization engine + a single base", "IA en el motor de priorización + base única"),
    decision: L("Motor de decisão antes da governança", "Decision engine before governance", "Motor de decisión antes de la gobernanza"),
    result: L("POC: 17 de 53 user stories", "POC: 17 of 53 user stories", "POC: 17 de 53 historias"),
  },

  diary: {
    context: {
      title: L("Decisões de carteira presas numa cadeia de planilhas.", "Portfolio decisions trapped in a chain of spreadsheets.", "Decisiones de cartera atrapadas en una cadena de planillas."),
      role: { kind: "conducted", text: L(
        "os workshops de discovery, facilitei o alinhamento entre as áreas, mapeei a jornada atual e levantei as hipóteses que direcionaram a POC.",
        "the discovery workshops, facilitated alignment across areas, mapped the current journey and raised the hypotheses that guided the POC.",
        "los workshops de discovery, facilité la alineación entre áreas, mapeé el recorrido actual y levanté las hipótesis que orientaron la POC.") },
      parts: [
        { dt: L("Contexto", "Context", "Contexto"), dd: L(
          "AI Design Sprint de S&OP (planejamento integrado de vendas e operações) para uma indústria nacional de fertilizantes.",
          "An S&OP (integrated sales and operations planning) AI Design Sprint for a Brazilian fertilizer manufacturer.",
          "AI Design Sprint de S&OP (planificación integrada de ventas y operaciones) para una industria nacional de fertilizantes.") },
      ],
    },
    hypothesis: {
      title: L("Velocidade e rastreabilidade, com menos erro humano.", "Speed and traceability, with less human error.", "Velocidad y trazabilidad, con menos error humano."),
      parts: [
        { dt: L("Hipótese", "Hypothesis", "Hipótesis"), dd: L(
          "Ao automatizar o motor de priorização de carteira com IA e centralizar as premissas das áreas numa base única, o time ganharia velocidade e rastreabilidade na decisão, com menos risco de erro humano.",
          "By automating the portfolio prioritization engine with AI and centralizing each area's assumptions in a single base, the team would gain speed and traceability in decisions, with less risk of human error.",
          "Al automatizar el motor de priorización de cartera con IA y centralizar las premisas de las áreas en una base única, el equipo ganaría velocidad y trazabilidad en la decisión, con menos riesgo de error humano.") },
      ],
    },
    investigation: {
      title: L("Quatro frentes de escuta antes de definir a POC.", "Four listening fronts before scoping the POC.", "Cuatro frentes de escucha antes de definir la POC."),
      parts: [
        { dt: L("O que fiz", "What I did", "Qué hice"), dd: L(
          "Mapeei 7 áreas; analisei mais de 16 ciclos de conversa e 12,5 horas de áudio e transcrição; entrevistei 15 stakeholders, da diretoria a especialistas operacionais; e fiz benchmark de mercado.",
          "I mapped 7 areas; analyzed more than 16 conversation cycles and 12.5 hours of audio and transcripts; interviewed 15 stakeholders, from the board to operational specialists; and ran a market benchmark.",
          "Mapeé 7 áreas; analicé más de 16 ciclos de conversación y 12,5 horas de audio y transcripción; entrevisté a 15 stakeholders, de la dirección a especialistas operativos; e hice un benchmark de mercado.") },
      ],
      methods: [L("Workshops de discovery", "Discovery workshops", "Workshops de discovery"), L("Entrevistas", "Interviews", "Entrevistas"), L("Mapa de jornada", "Journey map", "Mapa de recorrido"), "Benchmarking"],
      chart: { type: "evidenceStrip", spec: {
        kicker: L("AI Sprint · discovery", "AI Sprint · discovery", "AI Sprint · discovery"),
        title: L("Quatro frentes de escuta antes de definir a POC", "Four listening fronts before scoping the POC", "Cuatro frentes de escucha antes de definir la POC"),
        items: [
          { value: 7, label: L("áreas mapeadas", "areas mapped", "áreas mapeadas") },
          { value: 15, label: L("stakeholders entrevistados", "stakeholders interviewed", "stakeholders entrevistados") },
          { value: 16, suffix: "+", label: L("ciclos de conversa", "conversation cycles", "ciclos de conversación") },
          { value: 12.5, decimals: 1, suffix: " h", label: L("de áudio analisadas", "of audio analyzed", "de audio analizadas") },
        ],
        source: SRC,
      } },
    },
    findings: {
      title: L("A trava não era o modelo. Era o dado de entrada.", "The blocker wasn't the model. It was the input data.", "El freno no era el modelo. Era el dato de entrada."),
      parts: [
        { dt: L("O que descobri", "What I found", "Qué descubrí"), dd: L("A maior trava não era o modelo preditivo, e sim a falta de padronização na entrada de dados entre as áreas comercial e de suprimentos.", "The biggest blocker wasn't the predictive model but the lack of standardized data input between the sales and supply areas.", "El mayor freno no era el modelo predictivo, sino la falta de estandarización en la entrada de datos entre las áreas comercial y de suministros.") },
      ],
    },
    decisions: {
      title: L("Validar o valor antes de integrar sistemas.", "Validate value before integrating systems.", "Validar el valor antes de integrar sistemas."),
      parts: [
        { dt: L("Decisão", "Decision", "Decisión"), dd: L(
          "Automatizar o motor de decisão antes de resolver toda a governança de dados. A POC validaria o valor antes do investimento completo em integração de sistemas.",
          "Automate the decision engine before solving all of data governance. The POC would validate value before the full investment in systems integration.",
          "Automatizar el motor de decisión antes de resolver toda la gobernanza de datos. La POC validaría el valor antes de la inversión completa en integración de sistemas.") },
        { dt: L("Critério de sucesso", "Success criterion", "Criterio de éxito"), dd: L(
          "Reduzir de 2–3 dias para minutos o tempo de reconstrução de cenário.",
          "Cut scenario rebuild time from 2–3 days to minutes.",
          "Reducir de 2–3 días a minutos el tiempo de reconstrucción de escenario.") },
      ],
      tradeoff: L(
        "A governança de dados completa ficou para depois da validação de valor.",
        "Full data governance was left for after value was validated.",
        "La gobernanza de datos completa quedó para después de validar el valor."),
    },
    result: {
      title: L("POC concluída, com escopo medido em user stories.", "A completed POC, with scope measured in user stories.", "POC concluida, con alcance medido en historias de usuario."),
      parts: [
        { dt: L("Resultado", "Result", "Resultado"), dd: L(
          "POC concluída, com 17 de 53 user stories totalmente atendidas e 8 parcialmente. Não é implantação em produção.",
          "Completed POC, with 17 of 53 user stories fully met and 8 partially. It is not a production rollout.",
          "POC concluida, con 17 de 53 historias de usuario cubiertas por completo y 8 parcialmente. No es una implantación en producción.") },
        { dt: L("Critério de sucesso atingido?", "Success criterion met?", "¿Se cumplió el criterio de éxito?"), dd: L("Estimado, não medido em produção: trocar a consolidação manual de planilhas pelo cruzamento automático de dados leva o ciclo de 2–3 dias para minutos.", "Estimated, not measured in production: replacing manual spreadsheet consolidation with automated data matching takes the cycle from 2–3 days to minutes.", "Estimado, no medido en producción: reemplazar la consolidación manual de planillas por el cruce automático de datos lleva el ciclo de 2–3 días a minutos.") },
      ],
      chart: { type: "stackedProgress", spec: {
        kicker: L("AI Sprint · POC concluída, não é implantação em produção", "AI Sprint · completed POC, not a production rollout", "AI Sprint · POC concluida, no es implantación en producción"),
        title: L("17 de 53 user stories totalmente atendidas na POC, e 8 em parte", "17 of 53 user stories fully met in the POC, and 8 partially", "17 de 53 historias de usuario cubiertas por completo en la POC, y 8 en parte"),
        total: 53, unit: "user stories",
        segments: [
          { label: L("atendidas", "fully met", "cubiertas"), value: 17, kind: "focus" },
          { label: L("parciais", "partial", "parciales"), value: 8, kind: "partial" },
          { label: L("não atendidas", "not met", "no cubiertas"), value: 28, kind: "out" },
        ],
        source: SRC,
      } },
    },
    different: { body: L("Teria rodado um piloto menor, com uma só categoria de produto, antes de levar a sprint ao fluxo completo.", "I would have run a smaller pilot, with a single product category, before taking the sprint to the full flow.", "Habría hecho un piloto más pequeño, con una sola categoría de producto, antes de llevar el sprint al flujo completo.") },
  },

  artifacts: [
    {
      type: "pending",
      path: L("cases / ai-sprint-sop / <b>artefatos</b>", "cases / ai-sprint-sop / <b>artifacts</b>", "casos / ai-sprint-sop / <b>artefactos</b>"),
      body: P("artefatos do discovery que puderem ser publicados, sem dados confidenciais", "discovery artifacts that can be published, without confidential data", "artefactos del discovery que puedan publicarse, sin datos confidenciales"),
    },
  ],
};
