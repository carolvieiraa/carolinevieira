/* Home v2 · monta as listas a partir de i18n.js e troca de idioma sem recarregar.
   O texto fixo já nasce em português no HTML; as listas (impacto, cases, etapas,
   habilidades, depoimentos) são montadas aqui, na mesma estrutura nos 3 idiomas. */
import { init, tabs, slider } from "../../design-system/ds.js";
import { bigNumber } from "./charts/bigNumber.js";
import { I18N, LINKS, DASHBOARDS, CASES, LOGOS, HTML_LANG, OG_LOCALE } from "./i18n.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const get = (o, path) => path.split(".").reduce((x, k) => (x == null ? x : x[k]), o);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let lang = "pt";
let T = I18N.pt;
const pending = text => `<span class="ds-pending">[${esc(T.pendingWord)}: ${esc(text)}]</span>`;

/* ---------- Idioma: ?lang= → última escolha → navegador → PT ---------- */
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem storage */ } } };
function initialLang() {
  const p = new URLSearchParams(location.search).get("lang");
  if (p && I18N[p]) return p;
  const saved = store.get("lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : "pt";
}

/* ---------- Textos fixos e cabeçalho ---------- */
function applyStatic() {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = T.meta.title;
  $('meta[name="description"]').content = T.meta.description;
  $('meta[property="og:title"]').content = T.meta.title;
  $('meta[property="og:description"]').content = T.meta.description;
  $('meta[property="og:locale"]').content = OG_LOCALE[lang];

  $$("[data-i18n]").forEach(el => { const v = get(T, el.dataset.i18n); if (v != null) el.textContent = v; });
  $$("[data-i18n-html]").forEach(el => { const v = get(T, el.dataset.i18nHtml); if (v != null) el.innerHTML = v; });
  $$("[data-i18n-aria]").forEach(el => { const v = get(T, el.dataset.i18nAria); if (v != null) el.setAttribute("aria-label", v); });
  $$("[data-pending]").forEach(el => { el.textContent = `[${T.pendingWord}: ${get(T, el.dataset.pending)}]`; });
  $$("[data-only-lang]").forEach(el => { el.hidden = el.dataset.onlyLang !== lang; });

  $$('[data-link="cv"]').forEach(a => { a.href = `${LINKS.cv}?lang=${lang}`; });
  $$("[data-copy]").forEach(b => { b.dataset.copied = T.contact.copied; });
  $$("[data-lang-switch] button").forEach(b => b.setAttribute("aria-pressed", String(b.value === lang)));
}

/* ---------- 01 Impacto ---------- */
function renderImpact(animate) {
  const list = $("#impact-list");
  list.replaceChildren(...T.impact.items.map(it => {
    const box = document.createElement("div");
    const node = bigNumber(box, { ...it, animate }, lang);
    if (it.pending) node.querySelector(".ds-stat__label").insertAdjacentHTML("beforeend", ` ${pending(it.pending)}`);
    return node;
  }));
}

/* ---------- 02 Cases (índice) + outros projetos ---------- */
const PREVIEW = {
  flow: `<svg viewBox="0 0 220 138"><g fill="none" stroke="#7D8BA0"><rect x="14" y="54" width="40" height="28" rx="4"/><rect x="66" y="54" width="40" height="28" rx="4"/><rect x="118" y="90" width="40" height="28" rx="4"/><rect x="170" y="54" width="40" height="28" rx="4" stroke-dasharray="3 3"/></g><path d="M54 68H66M106 68h6v36h6M158 104h6V68h6" stroke="#BCE2FD" stroke-width="2" fill="none"/></svg>`,
  bars: `<svg viewBox="0 0 220 138"><rect x="20" y="40" width="160" height="16" rx="2" fill="#BCE2FD"/><rect x="20" y="80" width="107" height="16" rx="2" fill="#BCE2FD"/><text x="186" y="53" fill="#F6F4F0" font-size="12" font-family="monospace">+27%</text><text x="133" y="93" fill="#F6F4F0" font-size="12" font-family="monospace">+18%</text></svg>`,
  stack: `<svg viewBox="0 0 220 138"><rect x="16" y="56" width="60" height="26" fill="#BCE2FD"/><rect x="77" y="56" width="28" height="26" fill="#EDC071"/><rect x="106" y="56" width="98" height="26" fill="none" stroke="#7D8BA0" stroke-dasharray="3 3"/><text x="16" y="104" fill="#C3CAD4" font-size="11" font-family="monospace">17 · 8 · 28 / 53</text></svg>`,
  goal: `<svg viewBox="0 0 220 138"><rect x="16" y="58" width="188" height="22" fill="rgba(246,244,240,.09)"/><rect x="16" y="58" width="156" height="22" fill="#BCE2FD"/><line x1="110" x2="110" y1="48" y2="88" stroke="#D9B77E" stroke-width="2"/><text x="110" y="42" fill="#D9B77E" font-size="11" text-anchor="middle" font-family="monospace">3</text><text x="162" y="74" fill="#0E243C" font-size="13" font-weight="600" text-anchor="end" font-family="sans-serif">5</text></svg>`,
};
const tagList = tags => `<ul class="ds-tags ds-tags--dot">${tags.map(t => `<li class="ds-tag">${esc(t)}</li>`).join("")}</ul>`;

function renderCases() {
  $("#case-index").innerHTML = CASES.map(c => {
    const it = T.cases.items[c.slug];
    const q = it.q ? esc(it.q) : pending(it.pending);
    return `<li data-reveal><a class="ds-case-row" href="cases/${c.slug}.html?lang=${lang}">
      <span class="ds-case-row__n">${c.n}</span>
      <div><h3 class="ds-case-row__name">${esc(c.name)}</h3>${it.client ? `<p class="case-client">${esc(it.client)}</p>` : ""}${tagList(it.tags)}</div>
      <p class="ds-case-row__q" data-label="${esc(T.cases.qLabel)}">${q}</p>
      <span class="ds-case-row__arrow" aria-hidden="true">→</span>
      <span class="ds-case-row__preview" aria-hidden="true">${PREVIEW[c.preview]}</span>
    </a></li>`;
  }).join("");

  $("#others-list").innerHTML = T.cases.others.map(o => `
    <article class="ds-card other" id="outro-${o.id}" data-reveal>
      <p class="other__client"><span class="ds-mono">${esc(o.sector)}</span></p>
      <h4 class="other__name">${esc(o.client)}</h4>
      ${o.title ? `<p class="other__title">${esc(o.title)}</p>` : ""}
      ${o.tags ? tagList(o.tags) : ""}
      ${o.text ? `<p class="other__text">${esc(o.text)}</p>` : ""}
      ${o.pending ? `<p>${pending(o.pending)}</p>` : ""}
      <dl class="other__stats">${o.stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${o.results ? `<ul class="other__results">${o.results.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
      ${o.dashboard ? `<div class="other__foot"><button class="ds-btn ds-btn--secondary ds-btn--sm" type="button" data-dash="${o.dashboard}">${esc(T.cases.openDashboard)} <span aria-hidden="true">⤢</span></button><span class="ds-small">${esc(T.cases.dashboardNote)}</span></div>` : ""}
    </article>`).join("");
}

/* ---------- 03 Como trabalho: etapas navegáveis (tablist) ---------- */
function renderProcess() {
  const steps = T.process.steps;
  const active = Math.max(0, $$("#process .ds-step").findIndex(b => b.getAttribute("aria-selected") === "true"));
  $("#process").innerHTML = `
    <div class="ds-steps" role="tablist" aria-label="${esc(T.process.eyebrow)}" style="--n:${steps.length}">
      <span class="ds-steps__track" aria-hidden="true"><span class="ds-steps__fill"></span></span>
      ${steps.map((s, i) => `<button class="ds-step" role="tab" id="step-${i}" aria-controls="step-p-${i}" aria-selected="${i === active}"><span class="ds-step__n">0${i + 1}</span>${esc(s.name)}</button>`).join("")}
      <span class="ds-steps__loop" aria-hidden="true">${esc(T.process.loop)}</span>
    </div>
    ${steps.map((s, i) => `<div class="ds-tabpanel process__panel" role="tabpanel" id="step-p-${i}" aria-labelledby="step-${i}" tabindex="0"${i === active ? "" : " hidden"}>
      <p class="process__desc">${esc(s.desc)}</p>${s.tags ? tagList(s.tags) : ""}
    </div>`).join("")}`;
}

/* ---------- 04 Habilidades ---------- */
function renderSkills() {
  $("#skills-list").innerHTML = T.skills.items.map((s, i) => `
    <article class="ds-card skill">
      <span class="ds-mono skill__n">0${i + 1} · ${esc(s.title)}</span>
      <h3 class="ds-card__title">${esc(s.statement)}</h3>
      ${tagList(s.tags)}
    </article>`).join("");
}

/* ---------- 05 Sobre ---------- */
function renderAbout() {
  $("#about-body").innerHTML = T.about.p.map(p => `<p>${esc(p)}</p>`).join("");
  $("#about-chips").innerHTML = T.about.chips.map(([l, m]) => `<li class="ds-chip">${esc(l)}${m ? ` <span class="ds-chip__meta">${esc(m)}</span>` : ""}</li>`).join("");
  $("#about-diff").textContent = T.about.diff.join(" · ");
}

/* ---------- 06 Depoimentos (slider) ---------- */
function renderTestimonials() {
  const tt = T.testimonials, n = tt.items.length;
  const initials = name => name.split(" ").map(w => w[0]).slice(0, 2).join("");
  $("#testimonials-slot").innerHTML = `
    <div class="ds-slider" data-slider>
      <div class="ds-slider__viewport" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(tt.region)}">
        ${tt.items.map(q => `<figure class="ds-quote"><blockquote>“${esc(q.quote)}”</blockquote><figcaption><span class="ds-avatar" aria-hidden="true">${esc(initials(q.name))}</span><span>${esc(q.name)}<span class="ds-quote__role">${esc([q.role, q.company].filter(Boolean).join(" · "))}</span></span></figcaption></figure>`).join("")}
      </div>
      <div class="ds-slider__controls">
        <button class="ds-btn ds-btn--secondary ds-btn--sm" type="button" data-prev aria-label="${esc(tt.prev)}">←</button>
        <button class="ds-btn ds-btn--secondary ds-btn--sm" type="button" data-next aria-label="${esc(tt.next)}">→</button>
        <span class="ds-slider__bar" aria-hidden="true"><i></i></span>
        <span class="ds-slider__pos">01 / ${String(n).padStart(2, "0")}</span>
      </div>
    </div>`;
}

/* ---------- Logos (uma vez; não dependem do idioma) ---------- */
function renderLogos() {
  const one = LOGOS.map(([f, n]) => `<img src="assets/img/logos/${f}.png" alt="${esc(n)}" height="28" loading="lazy" decoding="async">`).join("");
  $("#logos-track").innerHTML = one + one.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
}

/* ---------- Dashboard em tela cheia (delegação: os botões são remontados) ---------- */
function dashboards() {
  const dlg = $("#modal"), frame = dlg.querySelector("iframe");
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-dash]"); if (!b) return;
    const src = DASHBOARDS[b.dataset.dash];
    if (frame.getAttribute("src") !== src) frame.src = src;
    $("[data-modal-title]", dlg).textContent = T.cases.dashboardTitle;
    dlg.showModal();
    dlg.addEventListener("close", () => { const again = $(`[data-dash="${b.dataset.dash}"]`); (again || b).focus(); }, { once: true });
  });
  // fechar (botão, Esc, clique fora) já vem do ds.js
}

/* ---------- Render e troca de idioma (mantém a posição de leitura) ---------- */
function render(first) {
  applyStatic();
  renderImpact(first);
  renderCases();
  renderProcess();
  renderSkills();
  renderAbout();
  renderTestimonials();
  if (first) return;          // na primeira vez, init() liga abas, slider e revelação
  tabs($("#process"));
  slider($("#testimonials-slot"));
  // conteúdo remontado não repete a animação de entrada
  $$("[data-reveal]:not(.is-in)").forEach(el => el.classList.add("is-in"));
}

function setLang(next) {
  if (next === lang || !I18N[next]) return;
  // âncora de leitura: a seção no topo da tela e o quanto ela já rolou
  const anchor = $$("main > section, footer").find(s => s.getBoundingClientRect().bottom > 140);
  const offset = anchor ? anchor.getBoundingClientRect().top : 0;
  lang = next; T = I18N[lang];
  render(false);
  if (anchor) scrollTo({ top: scrollY + anchor.getBoundingClientRect().top - offset, behavior: "instant" });
  store.set("lang", lang);
  const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url);
}

/* ---------- Início ---------- */
lang = initialLang(); T = I18N[lang];
renderLogos();
render(true);
init();                // revelação, menu, abas, copiar, segmentado, ponteiro fino
dashboards();
document.addEventListener("click", e => {
  const b = e.target.closest("[data-lang-switch] button"); if (b) setLang(b.value);
});
