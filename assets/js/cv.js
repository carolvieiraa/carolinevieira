/* Currículo v2 · monta cv.html a partir de cv-data.js, nos 3 idiomas.
   Ordem do DOM = ordem de leitura do PDF (ATS): cabeçalho → resumo → experiência → formação
   → competências e ferramentas → idiomas e certificações. A lateral só existe na tela.
   Os PDFs são gerados por scripts/build-cv-pdf.mjs a partir desta mesma página. */
import { CV, LINKS, PDF, PHOTO } from "./cv-data.js";
import { HTML_LANG, initialLang, persistLang, onLangSwitch } from "./lang.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* **destaque** e [PENDENTE: …] são a única marcação aceita nos textos */
const rich = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\[(PENDENTE|PENDING|PENDIENTE): ([^\]]+)\]/g, '<span class="ds-pending">[$1: $2]</span>');

let lang = "pt";

const section = (title, body, cls = "") => `<section class="ds-cv__section ${cls}"><h2 class="ds-cv__title">${esc(title)}</h2>${body}</section>`;
const list = (items, cls = "ds-cv-list") => `<ul class="${cls}">${items.map(x => `<li>${rich(x)}</li>`).join("")}</ul>`;

function render() {
  const c = CV[lang];
  const [first, ...rest] = c.name.split(" ");
  const portfolio = `${LINKS.portfolio}?lang=${lang}`;
  const photo = PHOTO[lang];

  document.documentElement.lang = HTML_LANG[lang];
  document.title = c.meta.title;
  $('meta[name="description"]').content = c.meta.description;
  $$("[data-ui]").forEach(el => { const v = c.ui[el.dataset.ui]; if (v) el.textContent = v; });
  $(".cv-bar__back").href = `index.html?lang=${lang}`;
  $("[data-lang-switch]").setAttribute("aria-label", c.ui.lang);
  $$("[data-lang-switch] button").forEach(b => b.setAttribute("aria-pressed", String(b.value === lang)));
  const pdf = $("[data-pdf]");
  pdf.href = PDF[lang];
  pdf.setAttribute("download", PDF[lang].split("/").pop());

  const jobs = c.experience.jobs.map(j => `
    <div class="ds-cv-job">
      <div class="ds-cv-job__head"><h3 class="ds-cv-job__role">${esc(j.role)} <span class="ds-cv-job__org">· ${esc(j.org)}</span></h3><span class="cv-job__meta"><span class="ds-cv-job__place">${esc(j.place)}</span> · <span class="ds-cv-date">${rich(j.period)}</span></span></div>
      ${list(j.bullets, "")}
    </div>`).join("");

  $("#cv").innerHTML = `
    <header class="ds-cv__head${photo ? "" : " ds-cv__head--nophoto"}">
      ${photo ? `<img class="ds-cv__photo" src="assets/img/caroline.jpg" alt="${esc(c.name)}" width="76" height="76">` : ""}
      <div>
        <h1 class="ds-cv__name">${esc(first)} <em>${esc(rest.join(" "))}</em></h1>
        <p class="ds-cv__headline">${esc(c.headline)}</p>
        <ul class="ds-cv__contact">
          <li>${esc(c.location)}</li>
          <li><a href="mailto:${LINKS.email}">${esc(LINKS.email)}</a></li>
          <li><a href="${LINKS.phoneHref}">${esc(LINKS.phone)}</a></li>
          <li><a href="${LINKS.linkedin}">${esc(LINKS.linkedinLabel)}</a></li>
          <li><a href="${portfolio}">${esc(LINKS.portfolioLabel)}</a></li>
        </ul>
      </div>
    </header>
    <div class="ds-cv__body">
      <div class="ds-cv__main">
        ${section(c.summary.title, `<p>${rich(c.summary.text)}</p>`)}
        ${section(c.experience.title, jobs)}
        ${section(c.education.title, `<ul class="ds-cv-list cv-edu">${c.education.items.map(([k, v]) => `<li><span>${esc(k)}</span><small class="ds-cv-date">${esc(v)}</small></li>`).join("")}</ul>`)}
      </div>
      <div class="ds-cv__side">
        ${section(c.expertise.title, `${list(c.expertise.items, "ds-cv-list cv-side-list")}<p class="ds-cv-tag cv-tools-title">${esc(c.tools.title)}</p>${list(c.tools.items, "ds-cv-list ds-cv-list--inline")}`)}
        ${section(c.languages.title, list(c.languages.items, "ds-cv-list cv-side-list"))}
        ${section(c.certifications.title, list(c.certifications.items, "ds-cv-list cv-side-list"))}
      </div>
    </div>`;
}

lang = initialLang();
render();
document.addEventListener("click", e => { if (e.target.closest("[data-print]")) window.print(); });
onLangSwitch(next => { if (next === lang) return; lang = next; render(); persistLang(lang); });
document.documentElement.dataset.cvReady = "true";   // sinal para o gerador de PDF
