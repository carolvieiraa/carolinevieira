/* Página de case v2 · uma só montagem para os 4 cases:
   topo escuro (abertura em 4 blocos + gráfico principal) · artefatos · diário de decisões (etapas que abrem e fecham).
   O conteúdo vem de assets/js/cases/<slug>.js; os rótulos fixos estão em UI. */
import { init, tabs, artifacts, refreshNav } from "../../design-system/ds.js";
import { t, evidenceStrip, compareBars, goalBullet, stackedProgress, horizonRoadmap, flowDiagram, reasoningThread } from "./charts/index.js";
import { I18N, LINKS, CASES } from "./i18n.js";
import { HTML_LANG, OG_LOCALE, initialLang, persistLang, keepReading, onLangSwitch } from "./lang.js";

const CHARTS = { evidenceStrip, compareBars, goalBullet, stackedProgress, horizonRoadmap, flowDiagram };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Rótulos fixos da página de case ---------- */
const UI = {
  pt: {
    all: "Todos os cases", nav: { summary: "Resumo", diary: "Diário", artifacts: "Artefatos", cases: "Cases" },
    layer1: "Camada 1 · Resumo", layer2: "Diário de decisões", layer3: "Artefatos",
    read1: "30 segundos", read2: "5 minutos", read3: "leitura livre",
    l2title: "Como o problema foi <em>resolvido</em>.", l3title: "O que ficou <em>de prova</em>.",
    problem: "Problema", question: "Pergunta que guiou o trabalho", decision: "Decisão-chave", result: "Resultado",
    step: "Passo",
    sections: { context: "Contexto e meu papel", hypothesis: "Hipóteses iniciais", investigation: "Como investiguei", findings: "O que descobri", decisions: "Decisões e trade-offs", result: "Resultado e fonte da métrica", different: "O que eu faria diferente" },
    thread: { label: "Fio do raciocínio", problem: "Problema", hypothesis: "Hipótese", decision: "Decisão", result: "Resultado" },
    index: "Índice do case", methods: "Métodos", tradeoff: "Trade-off",
    compare: "Hipótese inicial vs. O que descobri", dim: "Dimensão", from: "Hipótese inicial", to: "O que descobri",
    role: { led: "Liderei", conducted: "Conduzi", shared: "Compartilhado", supported: "Apoiei", recommended: "Recomendei" },
    proves: "O que este artefato prova", full: "Abrir em tela cheia", illustrative: "Dados ilustrativos",
    ptOnly: "Versão atual só em português.", rebuild: "Será refeito na nova identidade.", loading: "carregando prévia…",
    staticPending: "imagem estática do dashboard para o celular", close: "Fechar", openDash: "Abrir o dashboard",
    prev: "Case anterior", next: "Próximo case", pendingWord: "PENDENTE",
    myRole: "Meu papel", impact: "Impacto", inDiary: "Ver no diário", openAll: "Abrir todas as etapas", closeAll: "Fechar todas as etapas", l2lead: "Cada etapa abre com um clique.", more: "Ver detalhes",
  },
  en: {
    all: "All cases", nav: { summary: "Summary", diary: "Journal", artifacts: "Artifacts", cases: "Cases" },
    layer1: "Layer 1 · Summary", layer2: "Decision journal", layer3: "Artifacts",
    read1: "30 seconds", read2: "5 minutes", read3: "read at will",
    l2title: "How the problem was <em>solved</em>.", l3title: "What was left <em>as proof</em>.",
    problem: "Problem", question: "Question that guided the work", decision: "Key decision", result: "Result",
    step: "Step",
    sections: { context: "Context and my role", hypothesis: "Initial hypotheses", investigation: "How I investigated", findings: "What I found", decisions: "Decisions and trade-offs", result: "Result and metric source", different: "What I would do differently" },
    thread: { label: "Line of reasoning", problem: "Problem", hypothesis: "Hypothesis", decision: "Decision", result: "Result" },
    index: "Case index", methods: "Methods", tradeoff: "Trade-off",
    compare: "Initial hypothesis vs. What I found", dim: "Dimension", from: "Initial hypothesis", to: "What I found",
    role: { led: "Led", conducted: "Conducted", shared: "Shared", supported: "Supported", recommended: "Recommended" },
    proves: "What this artifact proves", full: "Open full screen", illustrative: "Illustrative data",
    ptOnly: "Current version in Portuguese only.", rebuild: "It will be rebuilt in the new identity.", loading: "loading preview…",
    staticPending: "static dashboard image for mobile", close: "Close", openDash: "Open the dashboard",
    prev: "Previous case", next: "Next case", pendingWord: "PENDING",
    myRole: "My role", impact: "Impact", inDiary: "See it in the journal", openAll: "Open all steps", closeAll: "Close all steps", l2lead: "Each step opens with one click.", more: "See details",
  },
  es: {
    all: "Todos los casos", nav: { summary: "Resumen", diary: "Diario", artifacts: "Artefactos", cases: "Casos" },
    layer1: "Capa 1 · Resumen", layer2: "Diario de decisiones", layer3: "Artefactos",
    read1: "30 segundos", read2: "5 minutos", read3: "lectura libre",
    l2title: "Cómo se <em>resolvió</em> el problema.", l3title: "Lo que quedó <em>como prueba</em>.",
    problem: "Problema", question: "Pregunta que guió el trabajo", decision: "Decisión clave", result: "Resultado",
    step: "Paso",
    sections: { context: "Contexto y mi rol", hypothesis: "Hipótesis iniciales", investigation: "Cómo investigué", findings: "Qué descubrí", decisions: "Decisiones y trade-offs", result: "Resultado y fuente de la métrica", different: "Qué haría diferente" },
    thread: { label: "Hilo del razonamiento", problem: "Problema", hypothesis: "Hipótesis", decision: "Decisión", result: "Resultado" },
    index: "Índice del caso", methods: "Métodos", tradeoff: "Trade-off",
    compare: "Hipótesis inicial vs. Qué descubrí", dim: "Dimensión", from: "Hipótesis inicial", to: "Qué descubrí",
    role: { led: "Lideré", conducted: "Conduje", shared: "Compartido", supported: "Apoyé", recommended: "Recomendé" },
    proves: "Qué prueba este artefacto", full: "Abrir en pantalla completa", illustrative: "Datos ilustrativos",
    ptOnly: "Versión actual solo en portugués.", rebuild: "Se rehará con la nueva identidad.", loading: "cargando vista previa…",
    staticPending: "imagen estática del dashboard para móvil", close: "Cerrar", openDash: "Abrir el dashboard",
    prev: "Caso anterior", next: "Siguiente caso", pendingWord: "PENDIENTE",
    myRole: "Mi rol", impact: "Impacto", inDiary: "Ver en el diario", openAll: "Abrir todas las etapas", closeAll: "Cerrar todas las etapas", l2lead: "Cada etapa se abre con un clic.", more: "Ver detalles",
  },
};
const SECTION_ORDER = ["context", "hypothesis", "investigation", "findings", "decisions", "result", "different"];
const THREAD_TARGET = { problem: "context", hypothesis: "hypothesis", decision: "decisions", result: "result" };

let lang = "pt", U = UI.pt, C = null;

/* texto localizado; { pending } vira o marcador visível [PENDENTE: ...] */
const pend = v => `<span class="ds-pending">[${esc(U.pendingWord)}: ${esc(t(v.pending, lang))}]</span>`;
const tx = v => (v && v.pending ? pend(v) : esc(t(v, lang)));
const raw = v => t(v, lang);            // HTML confiável do próprio arquivo de conteúdo (ex.: <b> no caminho)
const tagList = tags => `<ul class="ds-tags ds-tags--dot">${tags.map(x => `<li class="ds-tag">${esc(t(x, lang))}</li>`).join("")}</ul>`;

/* o gráfico que abre o case: o do resultado, ou o da decisão, ou o da investigação */
const featureKey = () => ["result", "decisions", "investigation"].find(k => C.diary[k]?.chart);

/* ---------- Topo escuro: título + abertura em 4 blocos + gráfico principal ---------- */
function hero() {
  const s = C.summary, role = C.diary.context?.role, fk = featureKey();
  return `
  <section class="case-hero" id="topo" data-theme="navy" data-hero-dark>
    <div class="ds-container case-hero__inner">
      <a class="case-back ds-mono" href="../index.html?lang=${lang}#cases">← ${esc(U.all)}</a>
      <p class="ds-eyebrow"><b>${C.n}</b> ${tx(C.sector)}</p>
      <h1 class="case-title">${esc(C.name)}</h1>
      ${C.client ? `<p class="case-client">${tx(C.client)}</p>` : ""}
      ${tagList(C.tags)}
      <div class="ds-case-opener" id="resumo">
        <p class="case-question"><span class="ds-sr">${esc(U.question)}: </span>${tx(s.question)}</p>
        <div class="ds-case-opener__impact">
          <span class="ds-eyebrow">${esc(U.impact)}</span>
          <p class="ds-case-opener__impact-value">${tx(s.result)}</p>
          ${s.resultNote ? `<small>${tx(s.resultNote)}</small>` : ""}
        </div>
      </div>
      ${fk ? `
      <figure class="case-feature">
        <div class="case-chart" data-chart-key="${fk}"></div>
        <figcaption class="case-feature__cap"><span class="ds-mono">${esc(U.sections[fk])}</span><a class="ds-link" href="#d-${fk}">${esc(U.inDiary)} ↓</a></figcaption>
      </figure>` : ""}
    </div>
  </section>`;
}

/* ---------- Telas da história: uma ideia por tela (título-conclusão, 1 frase, visual, detalhes recolhidos) ---------- */
const SCREENS = [["context"], ["hypothesis"], ["investigation", "findings"], ["decisions"], ["result", "different"]];
const SHORT = 200;   // frase de apoio só aparece aberta se for curta; o resto vai para "Ver detalhes"

function partsHtml(d, skipFirst) {
  const ps = (d.parts || []).slice(skipFirst ? 1 : 0).map(p => `<div><dt>${tx(p.dt)}</dt><dd>${tx(p.dd)}</dd></div>`);
  if (d.methods) ps.push(`<div><dt>${esc(U.methods)}</dt><dd>${tagList(d.methods)}</dd></div>`);
  if (d.tradeoff) ps.push(`<div class="ds-decision__tradeoff"><dt>${esc(U.tradeoff)}</dt><dd>${tx(d.tradeoff)}</dd></div>`);
  return ps.join("");
}
function compareHtml(d) {
  return d.compare ? `
    <table class="ds-compare">
      <caption>${esc(U.compare)}</caption>
      <thead><tr><th scope="col">${esc(U.dim)}</th><th scope="col">${esc(U.from)}</th><th scope="col">${esc(U.to)}</th></tr></thead>
      <tbody>${d.compare.map(r => `<tr><th scope="row">${tx(r.dim)}</th><td data-label="${esc(U.from)}">${tx(r.from)}</td><td data-label="${esc(U.to)}">${tx(r.to)}</td></tr>`).join("")}</tbody>
    </table>` : "";
}

function screen(keys, i) {
  keys = keys.filter(k => C.diary[k]);
  if (!keys.length) return "";
  const [k0] = keys, d0 = C.diary[k0];
  const first = d0.parts?.[0];
  const lead = d0.body ? d0.body : (first && !first.dd.pending && t(first.dd, lang).length <= SHORT ? first.dd : null);
  const leadIsPart = !d0.body && lead;
  const charts = keys.filter(k => C.diary[k].chart && k !== featureKey());
  const more = keys.map((k, j) => {
    const d = C.diary[k];
    return `${j ? `<h3 class="case-more__h">${esc(U.sections[k])}</h3>` : ""}
      ${d.body && j ? `<p class="case-body">${tx(d.body)}</p>` : ""}
      ${partsHtml(d, j === 0 && leadIsPart) ? `<dl class="ds-decision__parts">${partsHtml(d, j === 0 && leadIsPart)}</dl>` : ""}
      ${compareHtml(d)}`;
  }).join("").trim();
  const hasMore = more.replace(/<[^>]+>|\s/g, "").length > 0;
  return `
    <section class="case-screen" id="d-${k0}" aria-labelledby="s-${k0}">
      <p class="case-screen__n">0${i + 1} · ${esc(U.sections[k0])}</p>
      <h2 class="case-screen__t" id="s-${k0}">${d0.title ? tx(d0.title) : esc(U.sections[k0])}</h2>
      ${d0.role ? `<p class="ds-role"><b>${esc(U.role[d0.role.kind])}</b> <span>${tx(d0.role.text)}</span></p>` : ""}
      ${lead ? `<p class="case-screen__lead">${tx(lead)}</p>` : ""}
      ${charts.map(k => `<div class="case-chart case-chart--glass" data-chart-key="${k}"></div>`).join("")}
      ${hasMore ? `<details class="case-more ds-disclosure"><summary><span>${esc(U.more)}</span><span class="ds-disclosure__icon" aria-hidden="true">+</span></summary><div class="ds-disclosure__body">${more}</div></details>` : ""}
    </section>`;
}

function layer2() {
  return `
  <section class="case-story" id="diario" aria-label="${esc(U.layer2)}">
    <div class="ds-container">
      <div class="ds-case-layout">
        <nav class="ds-case-nav case-nav" aria-label="${esc(U.thread.label)}">
          <div id="thread-scroll"></div>
        </nav>
        <div class="case-screens">${SCREENS.map(screen).join("")}</div>
      </div>
    </div>
  </section>`;
}

/* ---------- Camada 3 · Artefatos ---------- */
function artifact(a, i) {
  const bar = extra => `<div class="ds-artifact__bar"><span class="ds-artifact__path">${raw(a.path)}</span>${a.illustrative ? `<span class="ds-seal">${esc(U.illustrative)}</span>` : ""}${extra || ""}</div>`;
  const notes = [a.ptOnly && U.ptOnly, a.rebuild && U.rebuild].filter(Boolean).map(esc).join(" ");
  const titleText = t(a.path, lang).replace(/<[^>]+>/g, "");
  const fullBtn = (src, idx = "") => `<button class="ds-btn ds-btn--sm" type="button" data-full="${esc(src)}" data-full-title="${esc(titleText)}"${idx !== "" ? ` data-full-tab="${idx}"` : ""}>${esc(U.full)} <span aria-hidden="true">⤢</span></button>`;
  const foot = (btn = "") => `<figcaption class="ds-artifact__foot">${a.caption ? `<p class="ds-artifact__caption" data-label="${esc(U.proves)}">${tx(a.caption)}</p>` : ""}<div class="ds-row">${notes ? `<span class="ds-artifact__note">${notes}</span>` : ""}${btn}</div></figcaption>`;

  if (a.type === "iframe") {
    // dashboard do próprio site: painel embutido no desktop, cartão que leva à página no celular
    const src = a.dash ? `../dashboards/${a.dash}.html?embed=1&lang=${lang}` : a.src;
    const mobile = a.dash
      ? `<div class="ds-artifact__static case-dash-mobile"><p>${tx(a.title)}</p><a class="ds-btn" href="../dashboards/${a.dash}.html?lang=${lang}">${esc(U.openDash)} <span class="ds-btn__icon" aria-hidden="true">→</span></a></div>`
      : `<div class="ds-artifact__static ds-empty"><span class="ds-pending">[${esc(U.pendingWord)}: ${esc(U.staticPending)}]</span></div>`;
    return `
    <figure class="ds-artifact${a.live ? " ds-artifact--live" : ""}" data-theme="navy">
      ${bar()}
      <div class="ds-artifact__body">
        <div class="ds-artifact__loading">${esc(U.loading)}</div>
        <iframe title="${esc(t(a.title, lang))}" data-src="${esc(src)}" loading="lazy"></iframe>
        ${mobile}
      </div>
      ${foot(fullBtn(src))}
    </figure>`;
  }

  if (a.type === "tabs") return `
    <figure class="ds-artifact case-tabs" data-theme="navy">
      ${bar()}
      <div class="ds-tabs case-tabs__list" role="tablist" aria-label="${esc(titleText)}">
        ${a.tabs.map((tb, k) => `<button class="ds-tab" role="tab" id="art${i}-t${k}" aria-controls="art${i}-p${k}" aria-selected="${k === 0}">${tx(tb.label)}</button>`).join("")}
      </div>
      ${a.tabs.map((tb, k) => `
        <div class="ds-artifact__body" role="tabpanel" id="art${i}-p${k}" aria-labelledby="art${i}-t${k}"${k ? " hidden" : ""}>
          <div class="ds-artifact__loading">${esc(U.loading)}</div>
          <iframe title="${esc(`${t(a.title, lang)} · ${t(tb.label, lang)}`)}" data-src="${esc(tb.src)}" loading="lazy"></iframe>
        </div>`).join("")}
      ${foot(`<button class="ds-btn ds-btn--sm" type="button" data-full-tabs="${i}" data-full-title="${esc(titleText)}">${esc(U.full)} <span aria-hidden="true">⤢</span></button>`)}
    </figure>`;

  if (a.type === "link") return `
    <figure class="ds-artifact case-link">
      ${bar()}
      <div class="case-link__body">
        <span class="case-link__url ds-mono">${esc(a.label)}</span>
        <a class="ds-btn" href="${esc(a.href)}" target="_blank" rel="noopener">${tx(a.cta)} <span class="ds-btn__icon" aria-hidden="true">↗</span></a>
      </div>
      ${foot()}
    </figure>`;

  return `<figure class="ds-artifact">${bar()}<div class="ds-empty case-pending-art">${tx(a.body)}</div></figure>`;
}

function layer3() {
  return `
  <section class="case-layer band" id="artefatos" data-theme="paper" aria-labelledby="artefatos-t">
    <div class="ds-container">
      <header class="case-layer__head">
        <p class="ds-eyebrow">${esc(U.layer3)} <span class="ds-readtime">· ${esc(U.read3)}</span></p>
        <h2 class="ds-display" id="artefatos-t">${U.l3title}</h2>
      </header>
      <div class="case-artifacts">${C.artifacts.map(artifact).join("")}</div>
    </div>
  </section>`;
}

/* ---------- Próximo / anterior ---------- */
function pager() {
  const i = CASES.findIndex(c => c.slug === C.slug);
  const prev = CASES[(i - 1 + CASES.length) % CASES.length], next = CASES[(i + 1) % CASES.length];
  const link = (c, label, cls) => `<a class="case-pager__link ${cls}" href="${c.slug}.html?lang=${lang}"><span class="ds-mono">${esc(label)} · ${c.n}</span><span class="case-pager__name">${esc(c.name)}</span></a>`;
  return `<nav class="case-pager ds-container" aria-label="Cases">${link(prev, U.prev, "is-prev")}${link(next, U.next, "is-next")}</nav>`;
}

/* ---------- Montagem ---------- */
function applyStatic() {
  const H = I18N[lang];
  document.documentElement.lang = HTML_LANG[lang];
  document.title = t(C.meta.title, lang);
  $('meta[name="description"]').content = t(C.meta.description, lang);
  $('meta[property="og:title"]').content = t(C.meta.title, lang);
  $('meta[property="og:description"]').content = t(C.meta.description, lang);
  $('meta[property="og:locale"]').content = OG_LOCALE[lang];
  $$("[data-ui]").forEach(el => { el.textContent = el.dataset.ui.split(".").reduce((o, k) => o?.[k], U) ?? el.textContent; });
  $$("[data-home]").forEach(el => { const v = el.dataset.home.split(".").reduce((o, k) => o?.[k], H); if (v != null) el[el.dataset.homeHtml != null ? "innerHTML" : "textContent"] = v; });
  $$("[data-home-aria]").forEach(el => { el.setAttribute("aria-label", el.dataset.homeAria.split(".").reduce((o, k) => o?.[k], H)); });
  $$('[data-link="cv"]').forEach(a => { a.href = `../${LINKS.cv}?lang=${lang}`; });
  $$('[data-link="home"]').forEach(a => { a.href = `../index.html?lang=${lang}${a.dataset.hash || ""}`; });
  $$("[data-lang-switch] button").forEach(b => b.setAttribute("aria-pressed", String(b.value === lang)));
}

function render(first) {
  applyStatic();
  $("#conteudo").innerHTML = hero() + layer2() + layer3() + pager();
  // gráficos do diário
  $$("[data-chart-key]").forEach(el => { const ch = C.diary[el.dataset.chartKey].chart; CHARTS[ch.type](el, ch.spec, lang); });
  // o gráfico do topo vem logo depois do h1: o título dele é h2 (sem pular nível de título)
  const retag = (sel, tag) => $$(sel).forEach(old => { const n = document.createElement(tag); n.className = old.className; n.id = old.id; n.innerHTML = old.innerHTML; old.replaceWith(n); });
  retag(".case-feature .ds-chart__title", "h2"); retag(".case-feature h5", "h3");
  // fio do raciocínio: o único menu do case, ligado ao scroll do diário
  const steps = Object.keys(THREAD_TARGET).map(k => ({ key: k, label: U.thread[k], text: t(C.thread[k], lang), target: `#d-${THREAD_TARGET[k]}` }));
  const wide = matchMedia("(min-width: 1024px)").matches;
  reasoningThread($("#thread-scroll"), { steps, orientation: wide ? "v" : "h", mode: "scroll", label: U.thread.label }, lang);
  if (first) return;           // na primeira vez, init() cuida de abas, iframes e revelação
  tabs($("#conteudo"));
  artifacts($("#conteudo"));
  refreshNav();
}

/* tela cheia: delegação, porque o conteúdo é remontado ao trocar o idioma */
function fullscreen() {
  const dlg = $("#modal"), frame = dlg.querySelector("iframe");
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-full], [data-full-tabs]"); if (!b) return;
    let src = b.dataset.full;
    if (b.dataset.fullTabs != null) {
      const fig = b.closest(".case-tabs"), panel = [...fig.querySelectorAll("[role=tabpanel]")].find(p => !p.hidden);
      src = panel.querySelector("iframe").dataset.src || panel.querySelector("iframe").getAttribute("src");
    }
    if (frame.getAttribute("src") !== src) frame.src = src;
    $("[data-modal-title]", dlg).textContent = b.dataset.fullTitle;
    dlg.showModal();
    dlg.addEventListener("close", () => b.isConnected && b.focus(), { once: true });
  });
}

export async function mountCase(slug) {
  C = (await import(`./cases/${slug}.js`)).default;
  lang = initialLang(); U = UI[lang];
  render(true);
  init();
  fullscreen();
  onLangSwitch(next => {
    if (next === lang) return;
    keepReading("#conteudo > section, .ds-decision", () => { lang = next; U = UI[lang]; render(false); });
    persistLang(lang);
  });
}
