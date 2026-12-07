/* Case 04 · Novo Nordisk. Fontes: brief (Apêndice B, seção 13) e site atual (i18n.js da v1).
   O valor do NovoSeven (~R$ 1,5 milhão por paciente) foi confirmado pela Caroline.
   EN e ES: tradução fiel ao PT, a revisar. */
import { L } from "./_text.js";

const SRC = L("Case Novo Nordisk · Hemofilia Adquirida", "Novo Nordisk case · Acquired Hemophilia", "Caso Novo Nordisk · Hemofilia Adquirida");
const SCENARIO = n => L(`Cenário ${n}`, `Scenario ${n}`, `Escenario ${n}`);

export default {
  slug: "novo-nordisk",
  n: "04",
  name: "Novo Nordisk",
  sector: L("Saúde · doença ultrarrara", "Healthcare · ultra-rare disease", "Salud · enfermedad ultrarrara"),
  tags: ["Data-driven strategy", "Research", "Healthcare"],
  meta: {
    title: L("Novo Nordisk: encontrar quem ainda não foi diagnosticado — Caroline Vieira", "Novo Nordisk: finding the undiagnosed — Caroline Vieira", "Novo Nordisk: encontrar a quienes aún no fueron diagnosticados — Caroline Vieira"),
    description: L(
      "Pesquisa e priorização geográfica para encontrar casos não diagnosticados de Hemofilia Adquirida: 5 diagnósticos confirmados contra uma meta de 3.",
      "Research and geographic prioritization to find undiagnosed cases of Acquired Hemophilia: 5 confirmed diagnoses against a goal of 3.",
      "Investigación y priorización geográfica para encontrar casos no diagnosticados de Hemofilia Adquirida: 5 diagnósticos confirmados frente a una meta de 3."),
  },

  summary: {
    problem: L(
      "Encontrar, em escala nacional, os casos não diagnosticados de uma condição ultrarrara (Hemofilia Adquirida), tratada com um medicamento de cerca de R$ 1,5 milhão por paciente.",
      "Finding, at national scale, the undiagnosed cases of an ultra-rare condition (Acquired Hemophilia), treated with a drug that costs about BRL 1.5 million per patient.",
      "Encontrar, a escala nacional, los casos no diagnosticados de una condición ultrarrara (Hemofilia Adquirida), tratada con un medicamento de cerca de R$ 1,5 millones por paciente."),
    question: L("O gargalo era o acesso ao tratamento ou o diagnóstico?", "Was the bottleneck access to treatment, or diagnosis?", "¿El cuello de botella era el acceso al tratamiento o el diagnóstico?"),
    decision: L("Priorizar as regiões em 3 ondas, começando pelo Sudeste.", "Prioritize regions in 3 waves, starting with the Southeast.", "Priorizar las regiones en 3 olas, empezando por el Sudeste."),
    result: L("5 diagnósticos confirmados contra uma meta de 3", "5 confirmed diagnoses against a goal of 3", "5 diagnósticos confirmados frente a una meta de 3"),
  },

  thread: {
    problem: L("Casos ultrarraros sem diagnóstico", "Ultra-rare cases left undiagnosed", "Casos ultrarraros sin diagnóstico"),
    hypothesis: L("O gargalo era o diagnóstico, não o acesso", "The bottleneck was diagnosis, not access", "El cuello de botella era el diagnóstico, no el acceso"),
    decision: L("Priorizar regiões com critério", "Prioritize regions with criteria", "Priorizar regiones con criterio"),
    result: L("5 diagnósticos · meta de 3", "5 diagnoses · goal of 3", "5 diagnósticos · meta de 3"),
  },

  diary: {
    context: {
      title: L("Uma doença tão rara que ninguém sabia por onde procurar.", "A disease so rare that no one knew where to look.", "Una enfermedad tan rara que nadie sabía por dónde buscar."),
      role: { kind: "led", text: L(
        "a pesquisa qualitativa e quantitativa e desenhei a lógica de priorização geográfica para direcionar o esforço comercial e médico.",
        "the qualitative and quantitative research and designed the geographic prioritization logic to direct the commercial and medical effort.",
        "la investigación cualitativa y cuantitativa y diseñé la lógica de priorización geográfica para dirigir el esfuerzo comercial y médico.") },
      parts: [
        { dt: L("Contexto", "Context", "Contexto"), dd: L(
          "Hemofilia Adquirida é uma condição ultrarrara. O tratamento com NovoSeven custa cerca de R$ 1,5 milhão por paciente: cada caso não diagnosticado é um paciente sem acesso a ele.",
          "Acquired Hemophilia is an ultra-rare condition. Treatment with NovoSeven costs about BRL 1.5 million per patient: every undiagnosed case is a patient without access to it.",
          "La Hemofilia Adquirida es una condición ultrarrara. El tratamiento con NovoSeven cuesta cerca de R$ 1,5 millones por paciente: cada caso no diagnosticado es un paciente sin acceso a él.") },
        { dt: L("Desafio do cliente", "Client challenge", "Desafío del cliente"), dd: L(
          "Como reduzir o tempo entre o diagnóstico e o tratamento de uma doença ultrarrara em escala nacional?",
          "How do we reduce the time between diagnosis and treatment of an ultra-rare disease at national scale?",
          "¿Cómo reducir el tiempo entre el diagnóstico y el tratamiento de una enfermedad ultrarrara a escala nacional?") },
      ],
    },
    hypothesis: {
      title: L("Faltava gente fazendo a pergunta certa.", "Not enough people were asking the right question.", "Faltaba gente haciendo la pregunta correcta."),
      parts: [
        { dt: L("Hipótese", "Hypothesis", "Hipótesis"), dd: L(
          "O problema não era acesso ao tratamento, era falta de gente fazendo a pergunta certa no diagnóstico.",
          "The problem wasn't access to treatment; it was that not enough people were asking the right question at diagnosis.",
          "El problema no era el acceso al tratamiento, era la falta de gente haciendo la pregunta correcta en el diagnóstico.") },
      ],
    },
    investigation: {
      title: L("Do sinal difuso ao caso confirmado.", "From a diffuse signal to a confirmed case.", "De la señal difusa al caso confirmado."),
      parts: [
        { dt: L("O que fiz", "What I did", "Qué hice"), dd: L(
          "Conduzi 7 entrevistas em profundidade, reuni mais de 15 fontes de desk research, desenhei um Service Blueprint (front e backstage) e construí e comparei 4 cenários de priorização geográfica, com dashboards de segmentação.",
          "I ran 7 in-depth interviews, gathered more than 15 desk research sources, designed a Service Blueprint (front and backstage) and built and compared 4 geographic prioritization scenarios, with segmentation dashboards.",
          "Conduje 7 entrevistas en profundidad, reuní más de 15 fuentes de investigación de escritorio, diseñé un Service Blueprint (front y backstage) y construí y comparé 4 escenarios de priorización geográfica, con dashboards de segmentación.") },
      ],
      methods: [L("Entrevistas em profundidade", "In-depth interviews", "Entrevistas en profundidad"), "Desk research", "Service Blueprint", L("Segmentação", "Segmentation", "Segmentación")],
      chart: { type: "evidenceStrip", spec: {
        kicker: L("Novo Nordisk · pesquisa", "Novo Nordisk · research", "Novo Nordisk · investigación"),
        title: L("Pesquisa qualitativa e desk research sustentaram 4 cenários", "Qualitative and desk research supported 4 scenarios", "La investigación cualitativa y de escritorio sostuvo 4 escenarios"),
        items: [
          { value: 7, label: L("entrevistas em profundidade", "in-depth interviews", "entrevistas en profundidad") },
          { value: 15, suffix: "+", label: L("fontes de desk research", "desk research sources", "fuentes de investigación de escritorio") },
          { value: 4, label: L("cenários geográficos comparados", "geographic scenarios compared", "escenarios geográficos comparados") },
        ],
        source: SRC,
      } },
    },
    findings: {
      title: L("O gargalo estava no diagnóstico.", "The bottleneck was in diagnosis.", "El cuello de botella estaba en el diagnóstico."),
      parts: [
        { dt: L("O que descobri", "What I found", "Qué descubrí"), dd: L(
          "O problema não era falta de tratamento. Era falta de gente fazendo a pergunta certa: o esforço precisava ir para a velocidade do diagnóstico.",
          "The problem wasn't a lack of treatment. It was a lack of people asking the right question: the effort had to go into diagnosis speed.",
          "El problema no era la falta de tratamiento. Era la falta de gente haciendo la pregunta correcta: el esfuerzo tenía que ir a la velocidad del diagnóstico.") },
      ],
      compare: [
        { dim: L("Onde estava o gargalo", "Where the bottleneck was", "Dónde estaba el cuello de botella"),
          from: L("Acesso ao remédio", "Access to the drug", "Acceso al medicamento"),
          to: L("Velocidade do diagnóstico", "Diagnosis speed", "Velocidad del diagnóstico") },
      ],
    },
    decisions: {
      title: L("Não dá para cobrir o Brasil todo ao mesmo tempo.", "You can't cover all of Brazil at once.", "No se puede cubrir todo Brasil al mismo tiempo."),
      parts: [
        { dt: L("Decisão", "Decision", "Decisión"), dd: L(
          "Escolher por onde começar com critério: um roadmap de ondas de priorização geográfica, comparando 4 cenários de implementação interativos.",
          "Choose where to start with criteria: a roadmap of geographic prioritization waves, comparing 4 interactive implementation scenarios.",
          "Elegir por dónde empezar con criterio: un roadmap de olas de priorización geográfica, comparando 4 escenarios de implementación interactivos.") },
        { dt: L("Cenário escolhido", "Scenario chosen", "Escenario elegido"), dd: L("3 ondas prioritárias. A onda 1 começa no Sudeste, onde há mais hospitais de alta complexidade e laboratórios estruturados.", "3 priority waves. Wave 1 starts in the Southeast, which has the most high-complexity hospitals and well-structured labs.", "3 olas prioritarias. La ola 1 empieza en el Sudeste, donde hay más hospitales de alta complejidad y laboratorios estructurados.") },
      ],
      tradeoff: L("Ficaram para depois a cobertura direta na rede pública (SUS e WebCoagulopatias) e as regiões com menos dados (Norte e Nordeste).", "Direct coverage of the public network (SUS and WebCoagulopatias) and regions with less data (North and Northeast) were left for later.", "Quedaron para después la cobertura directa en la red pública (SUS y WebCoagulopatias) y las regiones con menos datos (Norte y Nordeste)."),
    },
    result: {
      title: L("5 diagnósticos confirmados contra uma meta de 3.", "5 confirmed diagnoses against a goal of 3.", "5 diagnósticos confirmados frente a una meta de 3."),
      parts: [
        { dt: L("Resultado", "Result", "Resultado"), dd: L(
          "5 diagnósticos confirmados contra uma meta de 3. Cada diagnóstico adicional representa, no limite, um paciente a mais com acesso ao tratamento.",
          "5 confirmed diagnoses against a goal of 3. Each additional diagnosis means, at the limit, one more patient with access to treatment.",
          "5 diagnósticos confirmados frente a una meta de 3. Cada diagnóstico adicional representa, en el límite, un paciente más con acceso al tratamiento.") },
        { dt: L("Para a consultoria", "For the consultancy", "Para la consultora"), dd: L(
          "Cerca de R$ 30 mil de receita adicional gerada para a consultoria por meio do projeto.",
          "About BRL 30k in additional revenue generated for the consultancy through the project.",
          "Cerca de R$ 30 mil de ingresos adicionales generados para la consultora a través del proyecto.") },
      ],
      chart: { type: "goalBullet", spec: {
        kicker: L("Novo Nordisk · resultado", "Novo Nordisk · outcome", "Novo Nordisk · resultado"),
        title: L("5 diagnósticos confirmados contra uma meta de 3", "5 confirmed diagnoses against a goal of 3", "5 diagnósticos confirmados frente a una meta de 3"),
        value: 5, goal: 3, max: 6,
        unit: L("diagnósticos", "diagnoses", "diagnósticos"),
        valueLabel: L("diagnósticos confirmados", "confirmed diagnoses", "diagnósticos confirmados"),
        source: SRC,
      } },
    },
    different: { body: L("Teria incluído os gestores de laboratórios privados desde as primeiras sessões de ideação, para encurtar a implementação dos alertas de TTPa.", "I would have included private lab managers from the first ideation sessions, to shorten the rollout of the aPTT alerts.", "Habría incluido a los gestores de laboratorios privados desde las primeras sesiones de ideación, para acortar la implementación de las alertas de TTPa.") },
  },

  artifacts: [
    {
      type: "tabs",
      path: L("cases / novo-nordisk / <b>cenários de priorização</b>", "cases / novo-nordisk / <b>prioritization scenarios</b>", "casos / novo-nordisk / <b>escenarios de priorización</b>"),
      caption: L("Os 4 cenários de priorização geográfica construídos e comparados.", "The 4 geographic prioritization scenarios built and compared.", "Los 4 escenarios de priorización geográfica construidos y comparados."),
      tabs: [1, 2, 3, 4].map(n => ({ label: SCENARIO(n), src: `../mapas/hemofilia.html?c=${n}&embed=1` })),
      title: L("Mapa do cenário de priorização", "Prioritization scenario map", "Mapa del escenario de priorización"),
    },
    {
      type: "iframe", live: true,
      path: L("cases / novo-nordisk / <b>dashboard</b>", "cases / novo-nordisk / <b>dashboard</b>", "casos / novo-nordisk / <b>dashboard</b>"),
      dash: "novo-nordisk",
      title: L("Dashboard do case Novo Nordisk (dados ilustrativos)", "Novo Nordisk case dashboard (illustrative data)", "Dashboard del caso Novo Nordisk (datos ilustrativos)"),
      caption: L("Segmentação e indicadores que sustentaram a priorização.", "Segmentation and indicators behind the prioritization.", "Segmentación e indicadores que sostuvieron la priorización."),
      illustrative: true,
    },
  ],
};
