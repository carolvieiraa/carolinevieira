/* Vitrine do DS v1.0: monta os exemplos. Não faz parte do DS (o DS é ds.js + assets/js/charts). */
import { init } from "./ds.js";
import {
  bigNumber, goalBullet, stackedProgress, compareBars, rankedBars, evidenceStrip, horizonRoadmap,
  flowDiagram, erDiagram, reasoningThread, sparkline, fmt,
} from "../assets/js/charts/index.js";

const $ = (s, r = document) => r.querySelector(s);
let lang = "pt";

/* ---------------- Dados de exemplo (fatos confirmados no brief) ---------------- */
const SRC = {
  pm: { pt: "Case Pague Menos", en: "Pague Menos case", es: "Caso Pague Menos" },
  nn: { pt: "Case Novo Nordisk · Hemofilia Adquirida", en: "Novo Nordisk case · Acquired Hemophilia", es: "Caso Novo Nordisk · Hemofilia Adquirida" },
  ai: { pt: "Case AI Sprint · indústria nacional de fertilizantes", en: "AI Sprint case · Brazilian fertilizer manufacturer", es: "Caso AI Sprint · industria nacional de fertilizantes" },
  dts: { pt: "Case Digital Twin Shop", en: "Digital Twin Shop case", es: "Caso Digital Twin Shop" },
};
const PENDING_SOURCE = { pt: "[PENDENTE: fonte e contexto da medição]", en: "[PENDING: measurement source and context]", es: "[PENDIENTE: fuente y contexto de la medición]" };

const SPECS = {
  goal: {
    kicker: { pt: "Novo Nordisk · resultado", en: "Novo Nordisk · outcome", es: "Novo Nordisk · resultado" },
    title: { pt: "5 diagnósticos confirmados contra uma meta de 3", en: "5 confirmed diagnoses against a goal of 3", es: "5 diagnósticos confirmados frente a una meta de 3" },
    value: 5, goal: 3, max: 6,
    unit: { pt: "diagnósticos", en: "diagnoses", es: "diagnósticos" },
    valueLabel: { pt: "diagnósticos confirmados", en: "confirmed diagnoses", es: "diagnósticos confirmados" },
    source: SRC.nn,
  },
  compare: {
    kicker: { pt: "Pague Menos · metas projetadas (não medidas)", en: "Pague Menos · projected targets (not measured)", es: "Pague Menos · metas proyectadas (no medidas)" },
    title: { pt: "Metas de retenção e conversão definidas com a diretoria", en: "Retention and conversion targets set with the leadership", es: "Metas de retención y conversión definidas con la dirección" },
    items: [
      { label: { pt: "Retenção", en: "Retention", es: "Retención" }, value: 27 },
      { label: { pt: "Conversão", en: "Conversion", es: "Conversión" }, value: 18 },
    ],
    format: { sign: true, suffix: "%" }, max: 32,
    source: SRC.pm, note: PENDING_SOURCE,
  },
  stack: {
    kicker: { pt: "AI Sprint · POC concluída, não é implantação em produção", en: "AI Sprint · completed POC, not a production rollout", es: "AI Sprint · POC concluida, no es implantación en producción" },
    title: { pt: "17 de 53 user stories totalmente atendidas na POC, e 8 em parte", en: "17 of 53 user stories fully met in the POC, and 8 partially", es: "17 de 53 historias de usuario cubiertas por completo en la POC, y 8 en parte" },
    total: 53, unit: "user stories",
    segments: [
      { label: { pt: "atendidas", en: "fully met", es: "cubiertas" }, value: 17, kind: "focus" },
      { label: { pt: "parciais", en: "partial", es: "parciales" }, value: 8, kind: "partial" },
      { label: { pt: "fora da POC", en: "outside the POC", es: "fuera de la POC" }, value: 28, kind: "out" },
    ],
    source: SRC.ai,
  },
  ev1: {
    kicker: { pt: "Pague Menos · como investiguei", en: "Pague Menos · how I investigated", es: "Pague Menos · cómo investigué" },
    title: { pt: "O diagnóstico cruzou três fontes de evidência", en: "The diagnosis crossed three sources of evidence", es: "El diagnóstico cruzó tres fuentes de evidencia" },
    items: [
      { value: 14000, compact: true, label: { pt: "avaliações analisadas", en: "app reviews analyzed", es: "reseñas analizadas" }, method: { pt: "Análise de reviews", en: "Review analysis", es: "Análisis de reseñas" } },
      { value: 32, label: { pt: "entrevistas com stakeholders", en: "stakeholder interviews", es: "entrevistas con stakeholders" }, method: { pt: "Entrevistas", en: "Interviews", es: "Entrevistas" } },
      { value: 23, label: { pt: "marcas no benchmarking", en: "brands benchmarked", es: "marcas en el benchmarking" }, method: "Benchmarking" },
    ],
    source: SRC.pm,
  },
  ev2: {
    kicker: { pt: "AI Sprint · discovery", en: "AI Sprint · discovery", es: "AI Sprint · discovery" },
    title: { pt: "Quatro frentes de escuta antes de definir a POC", en: "Four listening fronts before scoping the POC", es: "Cuatro frentes de escucha antes de definir la POC" },
    items: [
      { value: 7, label: { pt: "áreas mapeadas", en: "areas mapped", es: "áreas mapeadas" } },
      { value: 15, label: { pt: "stakeholders entrevistados", en: "stakeholders interviewed", es: "stakeholders entrevistados" } },
      { value: 16, suffix: "+", label: { pt: "ciclos de conversa", en: "conversation cycles", es: "ciclos de conversación" } },
      { value: 12.5, decimals: 1, suffix: " h", label: { pt: "de áudio analisadas", en: "of audio analyzed", es: "de audio analizadas" } },
    ],
    source: SRC.ai,
  },
  ev3: {
    kicker: { pt: "Novo Nordisk · pesquisa", en: "Novo Nordisk · research", es: "Novo Nordisk · investigación" },
    title: { pt: "Pesquisa qualitativa e desk research sustentaram 4 cenários", en: "Qualitative and desk research supported 4 scenarios", es: "La investigación cualitativa y de escritorio sostuvo 4 escenarios" },
    items: [
      { value: 7, label: { pt: "entrevistas em profundidade", en: "in-depth interviews", es: "entrevistas en profundidad" } },
      { value: 15, suffix: "+", label: { pt: "fontes de desk research", en: "desk research sources", es: "fuentes de investigación de escritorio" } },
      { value: 4, label: { pt: "cenários geográficos comparados", en: "geographic scenarios compared", es: "escenarios geográficos comparados" } },
    ],
    source: SRC.nn,
  },
  roadmap: {
    kicker: { pt: "Pague Menos · roadmap", en: "Pague Menos · roadmap", es: "Pague Menos · roadmap" },
    title: { pt: "Estabilizar primeiro, depois evoluir a proposta de valor", en: "Stabilize first, then evolve the value proposition", es: "Estabilizar primero, luego evolucionar la propuesta de valor" },
    horizons: [
      { key: "now", label: { pt: "Agora", en: "Now", es: "Ahora" }, items: [{ pt: "Estabilização técnica: causa raiz de R$ 480 mil em perdas", en: "Technical stabilization: root cause of BRL 480k in losses", es: "Estabilización técnica: causa raíz de R$ 480 mil en pérdidas" }] },
      { key: "next", label: { pt: "Próximo", en: "Next", es: "Siguiente" }, items: [{ pending: { pt: "[PENDENTE: iniciativas]", en: "[PENDING: initiatives]", es: "[PENDIENTE: iniciativas]" } }] },
      { key: "later", label: { pt: "Depois", en: "Later", es: "Después" }, items: [{ pending: { pt: "[PENDENTE: iniciativas]", en: "[PENDING: initiatives]", es: "[PENDIENTE: iniciativas]" } }] },
    ],
    source: SRC.pm,
  },
  flow: {
    kicker: { pt: "Digital Twin Shop · MVP em 2 meses", en: "Digital Twin Shop · MVP in 2 months", es: "Digital Twin Shop · MVP en 2 meses" },
    title: { pt: "Do catálogo ao checkout: o fluxo de compra B2B validado no MVP", en: "From catalog to checkout: the B2B purchase flow validated in the MVP", es: "Del catálogo al checkout: el flujo de compra B2B validado en el MVP" },
    lanes: [
      { id: "buyer", label: { pt: "Comprador · P&D", en: "Buyer · R&D", es: "Comprador · I+D" } },
      { id: "supplier", label: { pt: "Fornecedor", en: "Supplier", es: "Proveedor" } },
    ],
    cols: 4,
    nodes: [
      { id: "cat", col: 1, lane: "buyer", kicker: "01", label: { pt: "Catálogo técnico", en: "Technical catalog", es: "Catálogo técnico" }, meta: { pt: "digital twins de alta densidade", en: "high-density digital twins", es: "digital twins de alta densidad" } },
      { id: "rfq", col: 2, lane: "buyer", kicker: "02", label: { pt: "RFQ · pedido de cotação", en: "RFQ · request for quote", es: "RFQ · solicitud de cotización" } },
      { id: "quote", col: 3, lane: "supplier", kicker: "03", label: { pt: "Cotação", en: "Quote", es: "Cotización" } },
      { id: "pay", col: 4, lane: "buyer", kicker: "04", type: "system", label: { pt: "Checkout", en: "Checkout", es: "Checkout" }, meta: "Stripe" },
    ],
    edges: [{ from: "cat", to: "rfq", kind: "focus" }, { from: "rfq", to: "quote", kind: "focus" }, { from: "quote", to: "pay", kind: "focus" }],
    source: SRC.dts, note: { pt: "Protótipo validado com dados simulados", en: "Prototype validated with simulated data", es: "Prototipo validado con datos simulados" },
  },
  flow2: {
    kicker: { pt: "Exemplo do DS · tipos de nó", en: "DS example · node types", es: "Ejemplo del DS · tipos de nodo" },
    title: { pt: "Uma POC só avança quando bate o critério de sucesso", en: "A POC only moves forward when it meets the success criterion", es: "Una POC solo avanza cuando cumple el criterio de éxito" },
    cols: 5,
    nodes: [
      { id: "s", col: 1, type: "start", label: { pt: "Caso de uso priorizado", en: "Prioritized use case", es: "Caso de uso priorizado" } },
      { id: "c", col: 2, label: { pt: "Critério de sucesso definido", en: "Success criterion defined", es: "Criterio de éxito definido" } },
      { id: "p", col: 3, label: { pt: "POC com usuários reais", en: "POC with real users", es: "POC con usuarios reales" } },
      { id: "d", col: 4, type: "decision", kicker: { pt: "Decisão", en: "Decision", es: "Decisión" }, label: { pt: "Bateu o critério?", en: "Met the criterion?", es: "¿Cumplió el criterio?" } },
      { id: "m", col: 5, type: "milestone", kicker: { pt: "Marco", en: "Milestone", es: "Hito" }, label: { pt: "Business case", en: "Business case", es: "Business case" } },
    ],
    edges: [
      { from: "s", to: "c", kind: "focus" }, { from: "c", to: "p", kind: "focus" }, { from: "p", to: "d", kind: "focus" },
      { from: "d", to: "m", kind: "focus", label: { pt: "sim", en: "yes", es: "sí" } },
      { from: "d", to: "c", kind: "alt", label: { pt: "não · revisar", en: "no · revise", es: "no · revisar" } },
    ],
    illustrative: true,
  },
  erd: {
    kicker: { pt: "Exemplo do DS · modelo genérico", en: "DS example · generic model", es: "Ejemplo del DS · modelo genérico" },
    title: { pt: "Como trechos de entrevista viram oportunidades rastreáveis", en: "How interview excerpts become traceable opportunities", es: "Cómo los fragmentos de entrevista se vuelven oportunidades trazables" },
    cols: 3,
    entities: [
      { id: "participante", name: "participante", col: 1, row: 1, desc: { pt: "Quem foi ouvido", en: "Who was heard", es: "Quién fue escuchado" }, fields: [{ name: "id", type: "uuid", key: "pk" }, { name: "perfil", type: "text" }, { name: "segmento", type: "text" }] },
      { id: "entrevista", name: "entrevista", col: 2, row: 1, desc: { pt: "Uma sessão gravada", en: "A recorded session", es: "Una sesión grabada" }, fields: [{ name: "id", type: "uuid", key: "pk" }, { name: "participante_id", type: "uuid", key: "fk" }, { name: "data", type: "date" }, { name: "duracao_min", type: "int" }] },
      { id: "trecho", name: "trecho", col: 3, row: 1, desc: { pt: "Evidência citável", en: "Quotable evidence", es: "Evidencia citable" }, fields: [{ name: "id", type: "uuid", key: "pk" }, { name: "entrevista_id", type: "uuid", key: "fk" }, { name: "texto", type: "text" }, { name: "minuto", type: "int" }] },
      { id: "oportunidade", name: "oportunidade", col: 1, row: 2, desc: { pt: "O que vale resolver", en: "What is worth solving", es: "Lo que vale resolver" }, fields: [{ name: "id", type: "uuid", key: "pk" }, { name: "tema_id", type: "uuid", key: "fk" }, { name: "hipotese", type: "text" }, { name: "impacto", type: "int" }, { name: "esforco", type: "int" }] },
      { id: "tema", name: "tema", col: 2, row: 2, desc: { pt: "Padrão recorrente", en: "Recurring pattern", es: "Patrón recurrente" }, fields: [{ name: "id", type: "uuid", key: "pk" }, { name: "nome", type: "text" }] },
      { id: "trecho_tema", name: "trecho_tema", col: 3, row: 2, kind: { pt: "associação", en: "join table", es: "asociación" }, fields: [{ name: "trecho_id", type: "uuid", key: "pk,fk" }, { name: "tema_id", type: "uuid", key: "pk,fk" }] },
    ],
    relations: [
      { from: "entrevista.participante_id", to: "participante.id", card: "N:1" },
      { from: "trecho.entrevista_id", to: "entrevista.id", card: "0N:1" },
      { from: "trecho_tema.trecho_id", to: "trecho.id", card: "0N:1" },
      { from: "trecho_tema.tema_id", to: "tema.id", card: "0N:1" },
      { from: "oportunidade.tema_id", to: "tema.id", card: "0N:1" },
    ],
    illustrative: true,
  },
};

const STATS = [
  { value: 480, prefix: "R$ ", suffix: { pt: " mil", en: "k", es: " mil" }, label: { pt: "em perdas com causa raiz identificada [PENDENTE: rótulo]", en: "in losses with root cause identified [PENDING: label]", es: "en pérdidas con causa raíz identificada [PENDIENTE: rótulo]" }, source: "Pague Menos", href: "#cases" },
  { value: 60, prefix: "+", suffix: "%", label: { pt: "[PENDENTE] Acima da meta nacional de vendas", en: "[PENDING] Above the national sales goal", es: "[PENDIENTE] Por encima de la meta nacional de ventas" }, source: "Novo Nordisk", href: "#cases" },
  { value: 33, prefix: "R$ ", suffix: { pt: " mil", en: "k", es: " mil" }, label: { pt: "Receita adicional gerada para a consultoria", en: "Additional revenue generated for the consultancy", es: "Ingresos adicionales generados para la consultora" }, source: "Novo Nordisk", href: "#cases" },
  { value: 14, prefix: "+", suffix: { pt: " mil", en: "k", es: " mil" }, label: { pt: "Avaliações de usuários analisadas", en: "User reviews analyzed", es: "Reseñas de usuarios analizadas" }, source: "Pague Menos", href: "#cases" },
  { value: 270, prefix: "+", suffix: { pt: " mil", en: "k", es: " mil" }, label: { pt: "Pedidos processados", en: "Orders processed", es: "Pedidos procesados" }, source: "Ale Combustíveis" },
];

const THREAD = [
  { key: "problem", label: { pt: "Problema", en: "Problem", es: "Problema" }, text: { pt: "Avaliação do app em queda", en: "App rating dropping", es: "Calificación de la app en caída" }, target: "#d1" },
  { key: "hypothesis", label: { pt: "Hipótese", en: "Hypothesis", es: "Hipótesis" }, text: { pt: "Problema de propósito, não de performance", en: "A purpose problem, not a performance one", es: "Problema de propósito, no de rendimiento" }, target: "#d2" },
  { key: "decision", label: { pt: "Decisão", en: "Decision", es: "Decisión" }, text: { pt: "Estabilizar antes de lançar", en: "Stabilize before launching", es: "Estabilizar antes de lanzar" }, target: "#d3" },
  { key: "result", label: { pt: "Resultado", en: "Result", es: "Resultado" }, text: { pt: "R$ 480 mil diagnosticados e mitigados", en: "BRL 480k diagnosed and mitigated", es: "R$ 480 mil diagnosticados y mitigados" }, target: "#d4" },
];

const CASES = [
  { n: "01", name: "Digital Twin Shop", tags: ["Product management", "MVP", "Marketplace B2B"], q: "[PENDENTE: pergunta-chave]", prev: "flow" },
  { n: "02", name: "Pague Menos", tags: ["Customer analytics", "Product discovery", "Product strategy"], q: "Consertar bugs ou redesenhar a proposta de valor?", prev: "horizons" },
  { n: "03", name: "AI Sprint · S&OP", tags: ["AI product discovery", "S&OP", "POC"], q: "[PENDENTE: pergunta-chave]", prev: "stack" },
  { n: "04", name: "Novo Nordisk", tags: ["Data-driven strategy", "Research", "Healthcare"], q: "O gargalo era o acesso ao tratamento ou o diagnóstico?", prev: "goal" },
];

/* Dashboard fictício: três períodos para os filtros funcionarem de verdade */
const DASH = {
  30: { kpi: [[1284, 1192, 1210, 1236, 1251, 1270, 1284], [42, 38, 39, 40, 41, 41, 42], [38, 35, 36, 36, 37, 38, 38]], d: [2.1, 1.4, 0.6], churn: [34, 27, 19, 12, 8] },
  90: { kpi: [[1284, 1020, 1075, 1110, 1160, 1205, 1240, 1284], [42, 31, 33, 35, 37, 39, 40, 42], [38, 30, 31, 33, 34, 35, 37, 38]], d: [12.4, 8.2, 4.1], churn: [36, 25, 20, 11, 8] },
  365: { kpi: [[1284, 640, 720, 810, 900, 1010, 1120, 1210, 1284], [42, 22, 25, 28, 31, 34, 37, 40, 42], [38, 21, 24, 27, 29, 32, 34, 36, 38]], d: [100.6, 90.9, 81.0], churn: [41, 22, 18, 12, 7] },
};
const KPI_LABELS = [
  { pt: "Contas ativas", en: "Active accounts", es: "Cuentas activas" },
  { pt: "Ativação em 7 dias", en: "7-day activation", es: "Activación en 7 días" },
  { pt: "NPS", en: "NPS", es: "NPS" },
];

/* ---------------- Montagem ---------------- */
function renderCharts() {
  goalBullet($("#ch-goal"), SPECS.goal, lang);
  compareBars($("#ch-compare"), SPECS.compare, lang);
  stackedProgress($("#ch-stack"), SPECS.stack, lang);
  evidenceStrip($("#ch-ev1"), SPECS.ev1, lang);
  evidenceStrip($("#ch-ev2"), SPECS.ev2, lang);
  evidenceStrip($("#ch-ev3"), SPECS.ev3, lang);
  horizonRoadmap($("#ch-roadmap"), SPECS.roadmap, lang);
  flowDiagram($("#ch-flow"), SPECS.flow, lang);
  flowDiagram($("#ch-flow2"), SPECS.flow2, lang);
  erDiagram($("#ch-erd"), SPECS.erd, lang);
  const stats = $("#stats");
  stats.replaceChildren(...STATS.map(sp => { const d = document.createElement("div"); bigNumber(d, sp, lang); return d.firstChild; }));
  stats.querySelectorAll(".ds-stat__label").forEach(el => { if (/\[(PENDENTE|PENDING|PENDIENTE)/.test(el.textContent)) el.innerHTML = el.textContent.replace(/(\[[^\]]+\])/, '<span class="ds-pending">$1</span>'); });
  reasoningThread($("#thread-entry"), { steps: THREAD.map(({ target, ...s }) => s), orientation: "h", mode: "entry", label: "Fio do raciocínio" }, lang);
  reasoningThread($("#thread-scroll"), { steps: THREAD, orientation: matchMedia("(min-width: 1024px)").matches ? "v" : "h", mode: "scroll", label: "Fio do raciocínio" }, lang);
  renderDash();
  document.querySelectorAll("[data-charts]").forEach(s => s.setAttribute("lang", { pt: "pt-BR", en: "en", es: "es" }[lang]));
}

function renderDash(period = $("#dash .ds-filter[aria-pressed='true']").value) {
  const d = DASH[period], grid = $("#dash-grid");
  $("#dash .ds-dash__title").textContent = { pt: "Ativação melhora, e preço segue como o maior motivo de saída.", en: "Activation is improving, and price is still the top reason for leaving.", es: "La activación mejora y el precio sigue siendo el principal motivo de salida." }[lang];
  const fmtK = [v => fmt(v, lang), v => fmt(v, lang, { suffix: "%" }), v => fmt(v, lang)];
  const unit = ["%", " p.p.", ""];
  grid.replaceChildren();
  d.kpi.forEach((series, i) => {
    const k = document.createElement("div");
    k.className = "ds-kpi"; k.style.setProperty("--span", 4);
    const dir = d.d[i] >= 0 ? "up" : "down";
    k.innerHTML = `<span class="ds-kpi__label"></span><span class="ds-kpi__value"></span><span class="ds-kpi__delta" data-dir="${dir}"></span><div class="ds-kpi__spark"></div>`;
    k.children[0].textContent = KPI_LABELS[i][lang];
    k.children[1].textContent = fmtK[i](series[0]);
    k.children[2].textContent = fmt(d.d[i], lang, { sign: true, maximumFractionDigits: 1, suffix: i === 2 ? "" : unit[i === 0 ? 0 : 1] });
    grid.append(k);
    sparkline(k.querySelector(".ds-kpi__spark"), { values: series.slice(1), area: true });
  });
  const p1 = document.createElement("div"); p1.className = "ds-panel"; p1.style.setProperty("--span", 7); grid.append(p1);
  rankedBars(p1, {
    title: { pt: "Preço lidera os motivos de cancelamento", en: "Price leads cancellation reasons", es: "El precio lidera los motivos de cancelación" },
    items: [["Preço", "Price", "Precio"], ["Onboarding", "Onboarding", "Onboarding"], ["Integrações", "Integrations", "Integraciones"], ["Suporte", "Support", "Soporte"], ["Outros", "Other", "Otros"]]
      .map((l, i) => ({ label: { pt: l[0], en: l[1], es: l[2] }, value: d.churn[i] })),
    format: { suffix: "%" }, max: 45,
  }, lang);
  const p2 = document.createElement("div"); p2.className = "ds-panel"; p2.style.setProperty("--span", 5); grid.append(p2);
  const rows = [["Enterprise", 212, 51, 44], ["Mid-market", 498, 43, 39], ["SMB", 574, 37, 33]];
  p2.innerHTML = `<h4 class="ds-panel__title"></h4><div class="ds-panel__scroll"><table class="ds-datatable"><thead><tr><th></th><th class="is-num"></th><th class="is-num"></th><th class="is-num">NPS</th></tr></thead><tbody></tbody></table></div>`;
  p2.querySelector("h4").textContent = { pt: "Enterprise ativa mais e recomenda mais", en: "Enterprise activates and recommends more", es: "Enterprise activa más y recomienda más" }[lang];
  const th = p2.querySelectorAll("thead th");
  th[0].textContent = { pt: "Segmento", en: "Segment", es: "Segmento" }[lang];
  th[1].textContent = { pt: "Contas", en: "Accounts", es: "Cuentas" }[lang];
  th[2].textContent = { pt: "Ativação", en: "Activation", es: "Activación" }[lang];
  p2.querySelector("tbody").append(...rows.map(r => { const tr = document.createElement("tr"); tr.innerHTML = `<th scope="row"></th><td class="is-num"></td><td class="is-num"></td><td class="is-num"></td>`; tr.children[0].textContent = r[0]; tr.children[1].textContent = fmt(r[1], lang); tr.children[2].textContent = fmt(r[2], lang, { suffix: "%" }); tr.children[3].textContent = r[3]; return tr; }));
}

function renderCaseIndex() {
  const prev = {
    flow: `<svg viewBox="0 0 220 138"><g fill="none" stroke="#7D8BA0"><rect x="14" y="54" width="40" height="28" rx="4"/><rect x="66" y="54" width="40" height="28" rx="4"/><rect x="118" y="90" width="40" height="28" rx="4"/><rect x="170" y="54" width="40" height="28" rx="4" stroke-dasharray="3 3"/></g><path d="M54 68H66M106 68h6v36h6M158 104h6V68h6" stroke="#BCE2FD" stroke-width="2" fill="none"/></svg>`,
    horizons: `<svg viewBox="0 0 220 138"><rect x="16" y="38" width="86" height="18" rx="2" fill="#BCE2FD"/><rect x="62" y="64" width="90" height="18" rx="2" fill="none" stroke="#7D8BA0"/><rect x="118" y="90" width="86" height="18" rx="2" fill="none" stroke="#7D8BA0" stroke-dasharray="3 3"/><text x="20" y="51" fill="#0E243C" font-size="11" font-weight="600" font-family="monospace">H1</text><text x="66" y="77" fill="#C3CAD4" font-size="11" font-family="monospace">H2</text><text x="122" y="103" fill="#C3CAD4" font-size="11" font-family="monospace">H3</text></svg>`,
    stack: `<svg viewBox="0 0 220 138"><rect x="16" y="56" width="60" height="26" fill="#BCE2FD"/><rect x="77" y="56" width="28" height="26" fill="#EDC071"/><rect x="106" y="56" width="98" height="26" fill="none" stroke="#7D8BA0" stroke-dasharray="3 3"/><text x="16" y="104" fill="#C3CAD4" font-size="11" font-family="monospace">17 · 8 · 28 / 53</text></svg>`,
    goal: `<svg viewBox="0 0 220 138"><rect x="16" y="58" width="188" height="22" fill="rgba(246,244,240,.09)"/><rect x="16" y="58" width="156" height="22" fill="#BCE2FD"/><line x1="110" x2="110" y1="48" y2="88" stroke="#D9B77E" stroke-width="2"/><text x="110" y="42" fill="#D9B77E" font-size="11" text-anchor="middle" font-family="monospace">meta 3</text><text x="162" y="74" fill="#0E243C" font-size="13" font-weight="600" text-anchor="end" font-family="sans-serif">5</text></svg>`,
  };
  $("#case-index").innerHTML = CASES.map(c => `
    <li><a class="ds-case-row" href="#cases">
      <span class="ds-case-row__n">${c.n}</span>
      <div><h3 class="ds-case-row__name">${c.name}</h3><ul class="ds-tags ds-tags--dot">${c.tags.map(t => `<li class="ds-tag">${t}</li>`).join("")}</ul></div>
      <p class="ds-case-row__q" data-label="Pergunta-chave">${c.q.startsWith("[") ? `<span class="ds-pending">${c.q}</span>` : c.q}</p>
      <span class="ds-case-row__arrow" aria-hidden="true">→</span>
      <span class="ds-case-row__preview" aria-hidden="true">${prev[c.prev]}</span>
    </a></li>`).join("");
}

function renderSwatches() {
  const brand = [["navy-900", "#0E243C", "base, títulos"], ["paper-50", "#F6F4F0", "fundo de leitura"], ["card-0", "#FCFBF9", "cards"], ["ink-700", "#4A5160", "texto corrido"], ["muted-600", "#636978", "secundário"], ["gold-700", "#8A6331", "acento no claro"], ["gold-300", "#D9B77E", "acento no navy"], ["rose-300", "#D8BEAF", "superfícies"], ["rose-100", "#EFE4DC", "seção alternativa"], ["line-200", "#D9D4CC", "divisórias"]];
  $("#brand-swatches").innerHTML = brand.map(([n, v, u]) => `<div class="sc-swatch"><i style="--c:${v}"></i><div><b>--${n}</b><span>${v} · ${u}</span></div></div>`).join("");
  const data = [["--data-1", "azul"], ["--data-2", "ouro"], ["--data-3", "verde-água"], ["--data-4", "terracota"], ["--data-5", "ameixa"], ["--data-focus", "série em foco"], ["--data-context", "contexto"]];
  document.querySelectorAll("[data-swatches='data']").forEach(el => {
    el.innerHTML = data.map(([n, u]) => `<div class="sc-swatch"><i style="--c:var(${n})"></i><div><b>${n}</b><span data-hex="${n}">${u}</span></div></div>`).join("") +
      `<div class="sc-swatch" style="grid-column:1/-1"><i style="background:linear-gradient(90deg,var(--seq-1) 0 20%,var(--seq-2) 0 40%,var(--seq-3) 0 60%,var(--seq-4) 0 80%,var(--seq-5) 0)"></i><div><b>--seq-1…5</b><span>sequencial (mapa de calor, coroplético); 1 = menor</span></div></div>`;
    el.querySelectorAll("[data-hex]").forEach(sp => { sp.textContent = `${getComputedStyle(el).getPropertyValue(sp.dataset.hex).trim().toUpperCase()} · ${sp.textContent}`; });
  });
}

function renderLogos() {
  const logos = [["senac", "Senac"], ["novo-nordisk", "Novo Nordisk"], ["pague-menos", "Pague Menos"], ["jll", "JLL"], ["ale", "ALE"], ["gpa", "GPA"]];
  const one = logos.map(([f, n]) => `<img src="../assets/img/logos/${f}.png" alt="${n}" height="28" style="height:28px;width:auto;filter:brightness(0);opacity:.6">`).join("");
  $("#logos").innerHTML = one + one.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
}

/* contraste ao vivo: lê as cores renderizadas do tema atual */
function renderContrast() {
  const cs = getComputedStyle(document.body);
  const rgb = v => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = v.trim(); const hx = c.fillStyle; if (hx.startsWith("#")) return [1, 3, 5].map(i => parseInt(hx.slice(i, i + 2), 16)); return hx.match(/[\d.]+/g).slice(0, 3).map(Number); };
  const lum = ([r, g, b]) => [r, g, b].map(x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }).reduce((a, x, i) => a + x * [.2126, .7152, .0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(rgb(a)), lum(rgb(b))].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const pairs = [["--color-text", "--color-bg", 4.5], ["--color-text-muted", "--color-bg", 4.5], ["--color-accent", "--color-bg", 4.5], ["--color-action-fg", "--color-action-bg", 4.5], ["--color-border-strong", "--color-bg", 3], ["--chart-label", "--color-bg-raised", 4.5], ...[1, 2, 3, 4, 5].map(i => [`--data-${i}`, "--color-bg", 3])];
  $("#contrast tbody").innerHTML = pairs.map(([a, b, min]) => { const r = ratio(cs.getPropertyValue(a), cs.getPropertyValue(b)); return `<tr class="${r < min ? "is-fail" : ""}"><td><code class="sc-code">${a}</code> sobre <code class="sc-code">${b}</code></td><td class="is-num">${min}:1</td><td class="is-num">${r.toFixed(2)}:1 ${r < min ? "✕" : "✓"}</td></tr>`; }).join("");
}

/* ---------------- Interações da vitrine ---------------- */
init();
renderSwatches(); renderLogos(); renderCaseIndex(); renderCharts(); renderContrast();

$("#lang").addEventListener("ds:change", e => { lang = e.detail.value; renderCharts(); });
$("#theme").addEventListener("ds:change", e => { document.body.dataset.theme = e.detail.value; renderContrast(); });
$("#grayscale").addEventListener("change", e => { document.documentElement.style.filter = e.target.checked ? "grayscale(1)" : ""; });
$("#cv-variant").addEventListener("ds:change", e => { $("#cv-head").classList.toggle("ds-cv__head--nophoto", e.detail.value === "nophoto"); $("#cv-head img").hidden = e.detail.value === "nophoto"; });
document.querySelectorAll(".sc-motion button").forEach(b => b.addEventListener("click", () => { b.classList.remove("is-run"); void b.offsetWidth; b.classList.add("is-run"); }));
$("#dash .ds-filters").addEventListener("click", e => {
  const b = e.target.closest(".ds-filter"); if (!b) return;
  $("#dash").querySelectorAll(".ds-filter").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  renderDash(b.value);
});
