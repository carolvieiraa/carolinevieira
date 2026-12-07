/* Dashboard v2 · uma só montagem para os dashboards dos cases (Pague Menos, Novo Nordisk)
   e para a página curta da JLL. Vive no tema navy e leva sempre o selo "dados ilustrativos".
   O conteúdo vem de assets/js/dashboards/<slug>.js; os rótulos fixos estão em UI.
   ?embed=1: só o painel, para o iframe do case e para a tela cheia da home. */
import { init, tabs } from "../../design-system/ds.js";
import { t, compareBars } from "./charts/index.js";
import { I18N, LINKS } from "./i18n.js";
import { HTML_LANG, OG_LOCALE, initialLang, persistLang, keepReading, onLangSwitch } from "./lang.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const UI = {
  pt: {
    kicker: "Dashboard", illustrative: "Dados ilustrativos", challenge: "Desafio do projeto", panels: "Painéis do dashboard",
    backCase: "Voltar ao case", backHome: "Voltar aos projetos", official: "Os números oficiais estão no texto do case.",
    officialHome: "Os números reais do projeto estão no topo desta página.", officialCard: "Os números reais do projeto estão no card de “Outros projetos”.", project: "O projeto", results: "Resultados",
    expected: "Resultado esperado", sources: "Fontes", all: "Todos", trend: "Tendência", full: "Abrir em página própria",
    nav: { dash: "Dashboard", case: "Case", cases: "Cases" }, legend: "Legenda", quick: "quadrante de quick wins",
  },
  en: {
    kicker: "Dashboard", illustrative: "Illustrative data", challenge: "Project challenge", panels: "Dashboard panels",
    backCase: "Back to the case", backHome: "Back to projects", official: "The official numbers are in the case text.",
    officialHome: "The project's real numbers are at the top of this page.", officialCard: "The project's real numbers are on the “Other projects” card.", project: "The project", results: "Results",
    expected: "Expected result", sources: "Sources", all: "All", trend: "Trend", full: "Open as a page",
    nav: { dash: "Dashboard", case: "Case", cases: "Cases" }, legend: "Legend", quick: "quick-wins quadrant",
  },
  es: {
    kicker: "Dashboard", illustrative: "Datos ilustrativos", challenge: "Desafío del proyecto", panels: "Paneles del dashboard",
    backCase: "Volver al caso", backHome: "Volver a los proyectos", official: "Los números oficiales están en el texto del caso.",
    officialHome: "Los números reales del proyecto están al inicio de esta página.", officialCard: "Los números reales del proyecto están en la tarjeta de “Otros proyectos”.", project: "El proyecto", results: "Resultados",
    expected: "Resultado esperado", sources: "Fuentes", all: "Todos", trend: "Tendencia", full: "Abrir en página propia",
    nav: { dash: "Dashboard", case: "Caso", cases: "Casos" }, legend: "Leyenda", quick: "cuadrante de quick wins",
  },
};

const EMBED = new URLSearchParams(location.search).get("embed") === "1";
let lang = "pt", U = UI.pt, D = null;
const state = { tab: null, filters: {} };   // aba e filtros sobrevivem à troca de idioma
const tx = v => esc(t(v, lang));

/* ---------- Blocos ---------- */
const head = b => (b.title || b.sub) ? `<header class="dash-head">${b.title ? `<h3 class="ds-panel__title">${tx(b.title)}</h3>` : ""}${b.sub ? `<p class="ds-panel__sub">${tx(b.sub)}</p>` : ""}</header>` : "";
const panel = (b, body, cls = "") => `<section class="ds-panel ${cls}" style="--span:${b.span || 12}">${head(b)}${body}</section>`;
const kpiValue = it => esc(lang === "en" && it.valueEn ? it.valueEn : t(it.value, lang));

const BLOCKS = {
  kpis(b) {
    const span = Math.max(3, Math.floor(12 / b.items.length));
    return `${(b.title || b.sub) ? `<div class="dash-group" style="--span:12">${head(b)}</div>` : ""}
      ${b.items.map(it => `<div class="ds-kpi" style="--span:${span}"><span class="ds-kpi__label">${tx(it.label)}</span><span class="ds-kpi__value">${kpiValue(it)}</span></div>`).join("")}`;
  },
  zones(b) {
    return panel(b, `<dl class="dash-zones">${b.groups.map(g => `
      <div class="dash-zones__row" data-tone="${g.tone}"><dt><span class="dash-dot" aria-hidden="true"></span>${tx(g.label)}</dt>
      <dd><ul class="dash-chips">${g.items.map(x => `<li class="ds-chip">${tx(x)}</li>`).join("")}</ul></dd></div>`).join("")}</dl>`);
  },
  bars(b, k) { return panel(b, `<div data-bars="${k}"></div>`); },
  accordion(b) {
    return panel(b, `<div class="dash-acc">${b.items.map((it, i) => `
      <details class="dash-acc__item"${i === 0 ? " open" : ""}>
        <summary>${b.numbered ? `<span class="dash-n">${String(i + 1).padStart(2, "0")}</span>` : ""}<span class="dash-acc__title">${tx(it.title)}</span>${it.tag ? `<span class="dash-acc__tag">${tx(it.tag)}</span>` : ""}</summary>
        <div class="dash-acc__body">
          ${it.text ? `<p class="dash-text">${tx(it.text)}</p>` : ""}
          ${it.chips ? `<ul class="dash-chips">${it.chips.map(c => `<li class="ds-chip">${tx(c)}</li>`).join("")}</ul>` : ""}
          ${it.bullets ? `<ul class="dash-bullets">${it.bullets.map(x => `<li>${tx(x)}</li>`).join("")}</ul>` : ""}
          ${it.list ? `<ol class="dash-list">${it.list.map(x => `<li><b>${tx(x.h)}</b><span>${tx(x.p)}</span></li>`).join("")}</ol>` : ""}
          ${it.points ? `<div class="dash-points">${it.points.map(p => `
            <div class="dash-point"><p class="dash-point__h">${tx(p.h)}${p.meta ? ` <span class="ds-mono">${tx(p.meta)}</span>` : ""}</p><p class="dash-text">${tx(p.p)}</p>
            ${p.q ? `<blockquote class="dash-quote"><p>“${tx(p.q)}”</p>${p.s ? `<footer>${tx(p.s)}</footer>` : ""}</blockquote>` : ""}</div>`).join("")}</div>` : ""}
          ${it.quotes ? it.quotes.map(q => `<blockquote class="dash-quote"><p>“${tx(q.q)}”</p><footer>${tx(q.s)}</footer></blockquote>`).join("") : ""}
          ${it.result ? `<p class="dash-result"><span class="ds-mono">${esc(U.expected)}</span>${tx(it.result)}</p>` : ""}
          ${it.sources ? `<p class="dash-sources"><span class="ds-mono">${esc(U.sources)}</span> ${tx(it.sources)}</p>` : ""}
        </div>
      </details>`).join("")}</div>`);
  },
  cards(b) {
    const cols = b.cols || Math.min(3, b.items.length);
    return panel(b, `<ol class="dash-cards" style="--cols:${cols}">${b.items.map((it, i) => `
      <li class="dash-card">${b.numbered ? `<span class="dash-n">${String(i + 1).padStart(2, "0")}</span>` : ""}<b class="dash-card__title">${tx(it.title)}</b><span class="dash-text">${tx(it.text)}</span></li>`).join("")}</ol>`);
  },
  timeline(b) {
    return panel(b, `<ol class="dash-timeline" style="--n:${b.items.length}">${b.items.map(it => `<li><span class="dash-dot" aria-hidden="true"></span><b>${tx(it.label)}</b><span class="ds-mono">${tx(it.meta)}</span></li>`).join("")}</ol>`);
  },
  table(b) {
    const cell = (c, j) => j === b.status ? `<td><span class="ds-badge" data-done="${t(c, "pt") === "Realizada"}"><span class="ds-badge__dot" aria-hidden="true"></span>${tx(c)}</span></td>` : j === 0 ? `<th scope="row">${tx(c)}</th>` : `<td>${tx(c)}</td>`;
    return panel(b, `<div class="ds-panel__scroll"><table class="ds-datatable dash-table">
      <thead><tr>${b.head.map(h => `<th scope="col">${tx(h)}</th>`).join("")}</tr></thead>
      <tbody>${b.rows.map(r => `<tr>${r.map(cell).join("")}</tr>`).join("")}</tbody></table></div>`);
  },
  callout(b) { return panel(b, `<p class="dash-text">${tx(b.text)}</p>`, "dash-callout"); },
  heat(b, k) {
    const groups = [...new Map(b.items.map(i => [t(i.g, "pt"), i.g])).values()];
    const cur = state.filters[k] ?? "";
    const btn = (v, label) => `<button type="button" class="ds-filter" data-filter="${k}" value="${esc(v)}" aria-pressed="${cur === v}">${esc(label)}</button>`;
    const list = b.items.filter(i => !cur || t(i.g, "pt") === cur);
    return panel(b, `
      <div class="ds-filters" role="group" aria-label="${tx(b.filterLabel)}"><span class="ds-filters__label" aria-hidden="true">${tx(b.filterLabel)}</span>${btn("", U.all)}${groups.map(g => btn(t(g, "pt"), t(g, lang))).join("")}</div>
      <ul class="dash-heat" aria-live="polite">${list.map(i => `
        <li data-level="${i.level}"><span class="ds-mono">${tx(i.g)}</span><span class="dash-heat__text">${tx(i.text)}</span><span class="dash-heat__level">${tx(b.levels[i.level])}</span></li>`).join("")}</ul>`);
  },
  scenarios(b, k) {
    const cur = Number(state.filters[k] ?? 0), o = b.options[cur];
    return panel(b, `
      <div class="ds-filters" role="group" aria-label="${tx(b.filterLabel)}"><span class="ds-filters__label" aria-hidden="true">${tx(b.filterLabel)}</span>${b.options.map((op, i) => `<button type="button" class="ds-filter" data-filter="${k}" value="${i}" aria-pressed="${i === cur}">${tx(op.name)}</button>`).join("")}</div>
      <div class="dash-scen" aria-live="polite"><p class="dash-text">${tx(o.obj)}</p>
        <ol class="dash-cards" style="--cols:${o.waves.length}">${o.waves.map(w => `<li class="dash-card"><b class="dash-card__title">${tx(w.t)}</b><span class="dash-text">${tx(w.c)}</span></li>`).join("")}</ol></div>`);
  },
  matrix(b) {
    const W = 400, H = 300, pad = 28, px = x => pad + (x / 100) * (W - pad * 2), py = y => H - pad - (y / 100) * (H - pad * 2);
    const label = `${t(b.title, lang)}: ${b.points.length} · ${U.quick}`;
    return panel(b, `<svg class="dash-matrix" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
      <rect class="dash-matrix__quick" x="${pad}" y="${pad}" width="${(W - pad * 2) / 2}" height="${(H - pad * 2) / 2}"/>
      <text class="dash-matrix__qlabel" x="${pad + 8}" y="${pad + 18}">${tx(b.quick)}</text>
      <line class="dash-matrix__axis" x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}"/><line class="dash-matrix__axis" x1="${pad}" y1="${pad}" x2="${pad}" y2="${H - pad}"/>
      <line class="dash-matrix__mid" x1="${W / 2}" y1="${pad}" x2="${W / 2}" y2="${H - pad}"/><line class="dash-matrix__mid" x1="${pad}" y1="${H / 2}" x2="${W - pad}" y2="${H / 2}"/>
      <text class="dash-matrix__label" x="${W - pad}" y="${H - 8}" text-anchor="end">${tx(b.x)} →</text>
      <text class="dash-matrix__label" x="12" y="${pad}" transform="rotate(-90 12 ${pad})" text-anchor="end">${tx(b.y)} →</text>
      ${b.points.map(([x, y]) => `<circle class="dash-matrix__pt${x < 50 && y > 50 ? " is-quick" : ""}" cx="${px(x)}" cy="${py(y)}" r="7"/>`).join("")}
    </svg>`);
  },
};

/* ---------- Página ---------- */
function intro() {
  if (!D.intro) return "";
  const o = I18N[lang].cases.others.find(x => x.id === D.intro);
  if (!o) return "";
  return `
    <div class="dash-intro">
      <p class="dash-intro__text">${esc(o.text)}</p>
      <dl class="dash-intro__stats">${o.stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <div class="dash-intro__results"><p class="ds-eyebrow">${esc(U.results)}</p><ul>${o.results.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>
    </div>`;
}

function hero() {
  if (EMBED) return "";
  const back = D.case ? `../cases/${D.case}.html?lang=${lang}` : `../index.html?lang=${lang}#${D.home}`;
  const o = D.intro && I18N[lang].cases.others.find(x => x.id === D.intro);
  return `
  <section class="case-hero dash-hero" data-theme="navy" data-hero-dark>
    <div class="ds-container">
      <a class="case-back" href="${back}">← ${esc(D.case ? U.backCase : U.backHome)}</a>
      <p class="ds-eyebrow">${esc(D.case ? U.kicker : (o ? o.sector : U.kicker))}</p>
      <h1 class="case-title">${esc(D.client)}</h1>
      ${o ? `<p class="case-client">${esc(o.title)}</p>` : ""}
      ${intro()}
    </div>
  </section>`;
}

function dash() {
  const active = state.tab && D.tabs.some(x => x.id === state.tab) ? state.tab : D.tabs[0].id;
  let k = 0; const keyed = [];
  const tabPanels = D.tabs.map(tb => `
    <div class="dash-panel" role="tabpanel" id="p-${tb.id}" aria-labelledby="t-${tb.id}" tabindex="0"${tb.id === active ? "" : " hidden"}>
      <div class="ds-dash__grid">${tb.blocks.map(b => { const key = k++; keyed[key] = b; return BLOCKS[b.type](b, key); }).join("")}</div>
    </div>`).join("");
  dash.keyed = keyed;
  const fullHref = `${D.slug}.html?lang=${lang}`;
  return `
  <section class="dash-wrap${EMBED ? "" : " band"}" id="dashboard" aria-labelledby="dash-t">
    <div class="${EMBED ? "" : "ds-container"}">
      <div class="ds-dash" data-theme="navy">
        <div class="ds-dash__head">
          <div class="ds-stack" style="--stack-gap:4px"><span class="ds-dash__updated">${esc(D.client)} · ${esc(U.kicker)}</span><h2 class="ds-dash__title" id="dash-t">${tx(D.title)}</h2></div>
          <div class="ds-dash__meta"><span class="ds-seal">${esc(U.illustrative)}</span>${EMBED ? `<a class="ds-btn ds-btn--secondary ds-btn--sm" href="${fullHref}" target="_top">${esc(U.full)} <span class="ds-btn__icon" aria-hidden="true">↗</span></a>` : ""}</div>
        </div>
        <div class="dash-challenge"><p class="ds-mono">${esc(U.challenge)}</p><p>${tx(D.challenge)}</p></div>
        <div class="ds-tabs dash-tabs" role="tablist" aria-label="${esc(U.panels)}">
          ${D.tabs.map(tb => `<button class="ds-tab" role="tab" id="t-${tb.id}" data-tab="${tb.id}" aria-controls="p-${tb.id}" aria-selected="${tb.id === active}">${tx(tb.label)}</button>`).join("")}
        </div>
        ${tabPanels}
        <div class="ds-dash__foot"><span>${tx(D.footnote)}</span><span>${esc(D.case ? U.official : EMBED ? U.officialCard : U.officialHome)}</span></div>
      </div>
    </div>
  </section>`;
}

function applyStatic() {
  const H = I18N[lang];
  document.documentElement.lang = HTML_LANG[lang];
  document.title = t(D.meta.title, lang);
  $('meta[name="description"]').content = t(D.meta.description, lang);
  $('meta[property="og:title"]').content = t(D.meta.title, lang);
  $('meta[property="og:description"]').content = t(D.meta.description, lang);
  $('meta[property="og:locale"]').content = OG_LOCALE[lang];
  $$("[data-ui]").forEach(el => { el.textContent = el.dataset.ui.split(".").reduce((o, k) => o?.[k], U) ?? el.textContent; });
  $$("[data-home]").forEach(el => { const v = el.dataset.home.split(".").reduce((o, k) => o?.[k], H); if (v != null) el[el.dataset.homeHtml != null ? "innerHTML" : "textContent"] = v; });
  $$("[data-home-aria]").forEach(el => { el.setAttribute("aria-label", el.dataset.homeAria.split(".").reduce((o, k) => o?.[k], H)); });
  $$('[data-link="cv"]').forEach(a => { a.href = `../${LINKS.cv}?lang=${lang}`; });
  $$('[data-link="home"]').forEach(a => { a.href = `../index.html?lang=${lang}${a.dataset.hash || ""}`; });
  $$('[data-link="case"]').forEach(a => { a.href = D.case ? `../cases/${D.case}.html?lang=${lang}` : `../index.html?lang=${lang}#${D.home}`; });
  $$("[data-lang-switch] button").forEach(b => b.setAttribute("aria-pressed", String(b.value === lang)));
}

function render(first) {
  if (!first) state.tab = $("[role=tab][aria-selected=true]")?.dataset.tab ?? state.tab;
  applyStatic();
  $("#conteudo").innerHTML = hero() + dash();
  $$("[data-bars]").forEach(el => compareBars(el, dash.keyed[el.dataset.bars].spec, lang));
  if (!first) tabs($("#conteudo"));
}

/* filtros: delegação, porque o painel é remontado a cada troca */
function filters() {
  document.addEventListener("click", e => {
    const b = e.target.closest(".ds-filter[data-filter]"); if (!b) return;
    const k = Number(b.dataset.filter), block = dash.keyed[k];
    state.filters[k] = b.value;
    const host = b.closest(".ds-panel");
    const tmp = document.createElement("div"); tmp.innerHTML = BLOCKS[block.type](block, k);
    host.replaceWith(tmp.firstElementChild);
    $(`.ds-filter[data-filter="${k}"][value="${CSS.escape(b.value)}"]`)?.focus();
  });
}

export async function mountDashboard(slug) {
  D = (await import(`./dashboards/${slug}.js`)).default;
  lang = initialLang(); U = UI[lang];
  if (EMBED) { document.body.classList.add("is-embed"); document.body.dataset.theme = "navy"; }
  render(true);
  init();
  filters();
  onLangSwitch(next => {
    if (next === lang) return;
    keepReading("#conteudo > section, [role=tabpanel]:not([hidden])", () => { lang = next; U = UI[lang]; render(false); });
    if (!EMBED) persistLang(lang);
  });
}
