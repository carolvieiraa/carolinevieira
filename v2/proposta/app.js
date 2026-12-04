(function () {
  "use strict";

  const EMAIL = "ana-vieira@live.com";
  const CASE_URLS = {
    "pague-menos": "https://admirable-manatee-677cab.netlify.app",
    "novo-nordisk": "https://snazzy-druid-5ad5f8.netlify.app",
    "jll": "https://heartfelt-sherbet-262976.netlify.app"
  };
  const LOGOS = [["senac", "Senac"], ["novo-nordisk", "Novo Nordisk"], ["pague-menos", "Pague Menos"], ["jll", "JLL"], ["ale", "ALE"], ["gpa", "GPA"]];
  const PROOF = [0, 1, 4]; // números de impacto do hero: R$ 480 mil (Pague Menos), +60% (Novo Nordisk), +270 mil pedidos (ALE)
  const CASE_ORDER = ["novo-nordisk", "pague-menos", "jll"]; // prioridade do novo posicionamento (dados e produto primeiro)
  // trechos do currículo (cv-data.js) que sustentam o posicionamento em dados e produto: [vaga][índice do bullet]
  const XP_PICK = [[2, 4, 0], [1, 0]];
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const dig = (o, path) => path.split(".").reduce((x, k) => (x ? x[k] : undefined), o);

  let lang = "pt", T, P, activeCase = 0, motion = null;
  const cases = () => CASE_ORDER.map((id) => T.projects.items.find((p) => p.id === id));
  // texto novo da proposta (P) tem prioridade; "p." força a proposta; senão vem do site (T)
  const t = (key) => key.startsWith("p.") ? dig(P, key.slice(2)) : (dig(P, key) ?? dig(T, key));

  function storage(k, v) { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } }
  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    const pick = [q, storage("lang"), (navigator.language || "pt").slice(0, 2)].find((l) => l && PROPOSTA[l]);
    return pick || "pt";
  }

  /* ---------- Idioma ---------- */
  function setLang(next, initial) {
    lang = next; T = I18N[lang]; P = PROPOSTA[lang];
    document.documentElement.lang = HTML_LANG[lang];
    document.title = P.meta.title;
    $$("[data-k]").forEach((el) => { const v = t(el.dataset.k); if (v != null) el.textContent = v; });
    $$("[data-k-html]").forEach((el) => { const v = t(el.dataset.kHtml); if (v != null) el.innerHTML = v; });
    $$("[data-k-rich]").forEach((el) => { const v = t(el.dataset.kRich); if (v != null) el.innerHTML = rich(v); });
    $$("[data-k-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.kAria)));
    $$("#langSwitch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("[data-cv]").forEach((a) => { a.href = "../cv.html?lang=" + lang; });
    $("#fName").placeholder = P.contact.namePh;
    $("#fEmail").placeholder = P.contact.emailPh;
    $("#fMsg").placeholder = P.contact.messagePh;
    $("#menuBtn").textContent = document.body.classList.contains("menu-open") ? P.nav.close : P.nav.menu;
    renderHeroChips(); renderProof(); renderFacts(); renderCaseTabs(); showCase(activeCase); renderSkills(); renderExperience(); renderQuotes();
    if (!initial) {
      storage("lang", lang);
      const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url);
    }
  }

  /* ---------- Renderização ---------- */
  function renderProof() {
    $("#proof").innerHTML = PROOF.map((i) => {
      const it = T.impact.items[i];
      return `<div class="ds-stat"><p class="ds-stat__value">${esc(it.pre)}${it.to}${esc(it.suf)}</p><p class="ds-stat__label">${esc(it.label)}</p><p class="ds-stat__source">${esc(it.client)}</p></div>`;
    }).join("");
  }

  function renderFacts() {
    $("#facts").innerHTML = P.about.facts.map(([k, v]) => `<div><dt class="ds-label">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  }

  function renderLogos() {
    $("#logos").innerHTML = LOGOS.map(([f, n]) => `<li><img src="../assets/img/logos/${f}.png" alt="${n}" loading="lazy"></li>`).join("");
  }

  function renderCaseTabs() {
    $("#caseTabs").setAttribute("aria-label", T.projects.eyebrow);
    $("#caseTabs").innerHTML = cases().map((p, i) => `
      <button class="ds-tab" role="tab" id="case-tab-${i}" aria-controls="casePanel" aria-selected="${i === activeCase}" tabindex="${i === activeCase ? 0 : -1}">${esc(p.client)}</button>`).join("");
  }

  function showCase(i) {
    activeCase = i;
    const p = cases()[i], L = T.projects.labels, meta = P.cases.items[p.id];
    $$("#caseTabs .ds-tab").forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    $("#casePanel").setAttribute("aria-labelledby", "case-tab-" + i);
    if (motion) motion.destroy();
    $("#casePanel").innerHTML = `
      <div class="p-case__media"><div class="ds-phone"><div id="caseMotion"></div></div></div>
      <div class="p-case__body">
        <p class="p-case__meta"><span>${esc(p.client)}</span><span>${esc(p.year)}</span></p>
        <h3 class="ds-h2">${esc(p.title)}</h3>
        <p class="p-case__focus">${esc(meta.focus)}</p>
        <div class="p-case__qa">
          <div><p class="ds-label">${esc(P.cases.question)}</p><p class="ds-statement">${esc(p.challenge)}</p></div>
          <div><p class="ds-label">${esc(P.cases.changed)}</p><ul class="ds-list">${p.results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>
        </div>
        <div class="p-case__stats">${p.stats.map(([v, l]) => `<div class="ds-stat"><p class="ds-stat__value">${esc(v)}</p><p class="ds-stat__label">${esc(l)}</p></div>`).join("")}</div>
        ${meta.tools.length ? `<p class="ds-label">${esc(P.cases.toolsLabel)}</p><ul class="ds-chips">${meta.tools.map((x) => `<li class="ds-chip ds-chip--accent">${esc(x)}</li>`).join("")}</ul>` : ""}
        <p class="ds-label">${esc(P.cases.how)}</p>
        <ul class="ds-chips">${p.contributed.map((c) => `<li class="ds-chip">${esc(c)}</li>`).join("")}</ul>
        <a class="ds-btn p-case__cta" href="${CASE_URLS[p.id]}" target="_blank" rel="noopener" title="${esc(L.note)}"><span>${esc(L.viewCase)}</span> <i class="ds-btn__icon" aria-hidden="true">↗</i></a>
      </div>`;
    motion = CaseMotion($("#caseMotion"), p.motion, p.id);
    if (caseVisible) motion.play();
  }

  function chips(list, hi) {
    return `<ul class="ds-chips">${list.map((x) => `<li class="ds-chip${hi.includes(x) ? " ds-chip--accent" : ""}">${esc(x)}</li>`).join("")}</ul>`;
  }

  function renderHeroChips() {
    const last = P.hero.chips.length - 1; // o último ("SQL & Power BI") fica em destaque
    $("#heroChips").innerHTML = P.hero.chips.map((c, i) => `<li class="ds-chip${i === last ? " ds-chip--accent" : ""}">${esc(c)}</li>`).join("");
  }

  function renderSkills() {
    const S = P.skills;
    const groups = S.groups.map(([title, items], i) => `
      <article class="ds-card"><span class="ds-card__num">0${i + 1}</span><h3 class="ds-card__title">${esc(title)}</h3>${chips(items, S.highlight)}</article>`).join("");
    const tools = `
      <article class="ds-card p-tools"><span class="ds-card__num">0${S.groups.length + 1}</span><h3 class="ds-card__title">${esc(S.toolsTitle)}</h3>
        ${S.tools.map(([cat, items]) => `<div class="p-tools__row"><p class="ds-label">${esc(cat)}</p>${chips(items, S.highlight)}</div>`).join("")}</article>`;
    $("#skills").innerHTML = groups + tools;
  }

  function renderExperience() {
    const C = CV[lang];
    $("#xp").innerHTML = C.experience.jobs.map((j, i) => `
      <article class="p-job">
        <header class="p-job__head"><h3 class="ds-h3">${esc(j.org)} <span class="p-job__role">— ${esc(j.role)}</span></h3><p class="ds-muted">${esc(j.period)} · ${esc(j.place)}</p></header>
        <ul class="ds-list">${(XP_PICK[i] || []).map((k) => `<li>${esc(j.bullets[k])}</li>`).join("")}</ul>
      </article>`).join("");
    $("#edu").innerHTML = C.education.items.map(([name, years]) => `<li><span>${esc(name)}</span><small>${esc(years)}</small></li>`).join("");
  }

  function renderQuotes() {
    $("#quotes").innerHTML = T.testimonials.items.map((q) => `
      <figure class="ds-quote"><span class="ds-quote__mark" aria-hidden="true">“</span><blockquote>${esc(q.quote)}</blockquote>
        <figcaption><span class="ds-avatar" aria-hidden="true">${q.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
        <span><b>${esc(q.name)}</b><small>${esc([q.role, q.company].filter(Boolean).join(" · "))}</small></span></figcaption></figure>`).join("");
  }

  /* ---------- Interações ---------- */
  // abas/etapas: clique + setas, foco itinerante
  function rove(list, item, select) {
    list.addEventListener("click", (e) => { const el = e.target.closest(item); if (el) select($$(item, list).indexOf(el)); });
    list.addEventListener("keydown", (e) => {
      const all = $$(item, list), i = all.indexOf(document.activeElement);
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (i < 0 || next === undefined) return;
      e.preventDefault();
      const n = (next + all.length) % all.length; select(n); $$(item, list)[n].focus();
    });
  }

  let caseVisible = false;
  new IntersectionObserver(([e]) => {
    caseVisible = e.isIntersecting;
    if (motion) caseVisible ? motion.play() : motion.pause();
  }, { threshold: 0.3 }).observe($("#casePanel"));

  function bind() {
    $$("#langSwitch button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    rove($("#caseTabs"), ".ds-tab", showCase);

    // menu mobile
    const btn = $("#menuBtn");
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? P.nav.close : P.nav.menu;
    };
    btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); btn.focus(); } });

    // barra fica opaca ao rolar
    const nav = $("#header .ds-nav");
    const onScroll = () => nav.classList.toggle("ds-nav--scrolled", scrollY > 40);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // contato: valida e abre o app de e-mail com a mensagem pronta
    $("#mailLink").href = "mailto:" + EMAIL;
    const form = $("#contactForm");
    const fields = [["fName", (v) => v.trim()], ["fEmail", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())], ["fMsg", (v) => v.trim()]];
    const check = (id, ok) => {
      const input = $("#" + id), err = $("#" + id + "Err"), empty = !input.value.trim();
      const valid = !!ok(input.value);
      input.setAttribute("aria-invalid", String(!valid));
      err.hidden = valid;
      err.textContent = valid ? "" : (empty ? P.contact.required : P.contact.invalidEmail);
      return valid;
    };
    fields.forEach(([id, ok]) => $("#" + id).addEventListener("blur", () => { if ($("#" + id).value) check(id, ok); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = fields.map(([id, ok]) => check(id, ok));
      const firstBad = fields[results.indexOf(false)];
      const status = $("#formStatus");
      if (firstBad) { $("#" + firstBad[0]).focus(); status.classList.remove("is-success"); return; }
      const body = `${$("#fMsg").value.trim()}\n\n— ${$("#fName").value.trim()} (${$("#fEmail").value.trim()})`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(P.contact.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = P.contact.sent; status.classList.add("is-success");
    });
  }

  $("#year").textContent = new Date().getFullYear();
  renderLogos();
  bind();
  setLang(initialLang(), true);
})();
