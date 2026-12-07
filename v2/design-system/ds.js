/* Design System v1.0 · comportamentos dos componentes (ES module, sem dependências).
   import { init, toast } from "/design-system/ds.js"; init();
   Cada comportamento é ativado por atributo, e nada depende de hover para funcionar. */

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

export function init(root = document) {
  document.documentElement.classList.add("js");
  reveal(root); nav(); tabs(root); slider(root); modal(root); copy(root); segmented(root); artifacts(root); disclosure(); progressFallback(); pointer();
}

/* ---------- Seção que abre e fecha (details.ds-disclosure) ----------
   O <details> já cuida de teclado e leitor de tela. Aqui só:
   1. um link interno (#id) abre a seção fechada onde o destino está, antes de rolar;
   2. [data-disclosure-all="<seletor>"] abre ou fecha todas as seções do escopo.
   Delegação no documento: vale também para conteúdo remontado depois. */
let disclosureBound = false;
export function disclosure() {
  if (disclosureBound) return;
  disclosureBound = true;
  const openFor = id => {
    const el = id && document.getElementById(id);
    const d = el && (el.matches("details") ? el : el.closest("details"));
    if (d && !d.open) d.open = true;
  };
  const sync = () => document.querySelectorAll("[data-disclosure-all]").forEach(b => {
    const all = [...(document.querySelector(b.dataset.disclosureAll)?.querySelectorAll("details.ds-disclosure") || [])];
    const open = all.length > 0 && all.every(d => d.open);
    b.setAttribute("aria-expanded", String(open));
    if (b.dataset.labelOpen) b.textContent = open ? b.dataset.labelClose : b.dataset.labelOpen;
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']");
    if (a) openFor(decodeURIComponent(a.getAttribute("href").slice(1)));
    const b = e.target.closest("[data-disclosure-all]");
    if (!b) return;
    const all = [...document.querySelector(b.dataset.disclosureAll).querySelectorAll("details.ds-disclosure")];
    const open = !all.every(d => d.open);
    all.forEach(d => { d.open = open; });
    sync();
  }, true);
  document.addEventListener("toggle", e => { if (e.target.matches?.("details.ds-disclosure")) sync(); }, true);
  addEventListener("hashchange", () => openFor(decodeURIComponent(location.hash.slice(1))));
  openFor(decodeURIComponent(location.hash.slice(1)));
}

/* ---------- Revelação: uma vez só ---------- */
export function reveal(root = document) {
  root.querySelectorAll("[data-reveal-group]").forEach(g => [...g.children].forEach((c, i) => { c.style.setProperty("--i", i); if (!c.hasAttribute("data-reveal")) c.setAttribute("data-reveal", ""); }));
  const els = root.querySelectorAll("[data-reveal]:not(.is-in)");
  if (reduced() || !("IntersectionObserver" in window)) return els.forEach(e => e.classList.add("is-in"));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}

/* ---------- Navegação: estado ao rolar, seção ativa, menu mobile ---------- */
export let refreshNav = () => {};
function nav() {
  const navEl = document.querySelector(".ds-nav");
  if (!navEl) return;
  // sobre um topo escuro ([data-hero-dark]) o menu usa o tema navy; ao sair dele, volta ao tema da página
  const onScroll = () => {
    navEl.classList.toggle("ds-nav--scrolled", scrollY > 8);
    const hero = document.querySelector("[data-hero-dark]");
    if (hero && hero.getBoundingClientRect().bottom > navEl.offsetHeight) navEl.dataset.theme = "navy";
    else delete navEl.dataset.theme;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // seção ativa + indicador deslizante
  const links = [...navEl.querySelectorAll(".ds-nav__links a[href^='#']")];
  const ind = navEl.querySelector(".ds-nav__indicator");
  const mark = a => {
    links.forEach(l => l === a ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
    if (ind && a) { ind.style.setProperty("--ind-x", `${a.offsetLeft}px`); ind.style.setProperty("--ind-w", a.offsetWidth); }
    if (ind && !a) ind.style.setProperty("--ind-w", 0);
  };
  let io;
  const watch = () => {          // religável: páginas que remontam o conteúdo chamam refreshNav()
    io?.disconnect();
    const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!sections.length) return;
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(links.find(a => a.getAttribute("href") === `#${e.target.id}`)); }), { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
  };
  watch(); refreshNav = () => { watch(); onScroll(); };

  // menu mobile: foco preso, Esc fecha, foco volta ao botão
  const btn = navEl.querySelector(".ds-nav__toggle"), menu = navEl.querySelector(".ds-nav__menu");
  if (!btn || !menu) return;
  const focusables = () => [...navEl.querySelectorAll("a, button")].filter(el => el.offsetParent !== null);
  const close = () => { navEl.removeAttribute("data-open"); btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  btn.addEventListener("click", () => {
    const open = !navEl.hasAttribute("data-open");
    navEl.toggleAttribute("data-open", open); btn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    // o painel só fica visível no próximo quadro; focar antes disso não funciona
    if (open) requestAnimationFrame(() => requestAnimationFrame(() => menu.querySelector("a, button")?.focus()));
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) close(); });
  navEl.addEventListener("keydown", e => {
    if (!navEl.hasAttribute("data-open")) return;
    if (e.key === "Escape") { close(); btn.focus(); }
    if (e.key === "Tab") {
      const f = focusables(), first = f[0], last = f.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  matchMedia("(min-width: 768px)").addEventListener("change", close);
}

/* ---------- Abas e etapas: ← → Home End, foco itinerante ---------- */
export function tabs(root = document) {
  root.querySelectorAll("[role='tablist']").forEach(list => {
    const tabsEls = [...list.querySelectorAll("[role='tab']")];
    const select = (tab, focus = true) => {
      tabsEls.forEach((tb, i) => {
        const on = tb === tab;
        tb.setAttribute("aria-selected", String(on)); tb.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tb.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
        if (list.classList.contains("ds-steps")) tb.toggleAttribute("data-done", i < tabsEls.indexOf(tab));
      });
      if (list.classList.contains("ds-steps")) list.style.setProperty("--p", tabsEls.indexOf(tab) / Math.max(1, tabsEls.length - 1));
      if (focus) tab.focus();
    };
    tabsEls.forEach(tb => tb.addEventListener("click", () => select(tb)));
    list.addEventListener("keydown", e => {
      const i = tabsEls.indexOf(document.activeElement); if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabsEls.length - 1 }[e.key];
      if (next == null) return;
      e.preventDefault(); select(tabsEls[(next + tabsEls.length) % tabsEls.length]);
    });
    select(tabsEls.find(tb => tb.getAttribute("aria-selected") === "true") || tabsEls[0], false);
  });
}

/* ---------- Slider (depoimentos): arrastar/swipe nativo + botões + posição ---------- */
export function slider(root = document) {
  root.querySelectorAll("[data-slider]").forEach(sl => {
    const vp = sl.querySelector(".ds-slider__viewport"), slides = [...vp.children];
    const pos = sl.querySelector(".ds-slider__pos"), bar = sl.querySelector(".ds-slider__bar");
    const prev = sl.querySelector("[data-prev]"), next = sl.querySelector("[data-next]");
    const idx = () => Math.round(vp.scrollLeft / vp.clientWidth);
    const update = () => {
      const i = idx();
      if (pos) pos.textContent = `${String(i + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      bar?.style.setProperty("--p", (i + 1) / slides.length);
      if (prev) prev.disabled = i === 0; if (next) next.disabled = i === slides.length - 1;
      slides.forEach((s, k) => s.setAttribute("aria-hidden", String(k !== i)));
    };
    const go = d => vp.scrollTo({ left: (idx() + d) * vp.clientWidth, behavior: reduced() ? "auto" : "smooth" });
    prev?.addEventListener("click", () => go(-1)); next?.addEventListener("click", () => go(1));
    // preventDefault: com scroll-snap, a seta nativa já pula um slide, e somada ao go() pulava dois
    vp.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); go(d); }
    });
    vp.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });
}

/* ---------- Modal (tela cheia) com <dialog>: foco preso, Esc, foco volta à origem ---------- */
function modal(root) {
  root.querySelectorAll("[data-modal-open]").forEach(btn => btn.addEventListener("click", () => {
    const dlg = document.getElementById(btn.dataset.modalOpen);
    if (!dlg) return;
    const src = btn.dataset.src, frame = dlg.querySelector("iframe");
    if (src && frame && frame.src !== src) frame.src = src;
    const title = btn.dataset.title, tEl = dlg.querySelector("[data-modal-title]");
    if (title && tEl) tEl.textContent = title;
    dlg.showModal();
    dlg.addEventListener("close", () => btn.focus(), { once: true });
  }));
  root.querySelectorAll("dialog.ds-modal").forEach(dlg => {
    dlg.querySelectorAll("[data-modal-close]").forEach(b => b.addEventListener("click", () => dlg.close()));
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  });
  frameEscape();
}

/* Esc dentro de um iframe (ex.: dashboard embutido no modal) vai para o documento do iframe,
   não para o <dialog> da página que o contém. A página embutida avisa a de fora, e a de fora
   fecha o modal aberto. Só entre páginas do mesmo site (mesma origem). */
let frameEscapeOn = false;
function frameEscape() {
  if (frameEscapeOn) return; frameEscapeOn = true;
  if (window.parent !== window) {
    addEventListener("keydown", e => { if (e.key === "Escape") window.parent.postMessage({ ds: "close-modal" }, location.origin); });
  }
  addEventListener("message", e => {
    if (e.origin !== location.origin || e.data?.ds !== "close-modal") return;
    document.querySelector("dialog.ds-modal[open]")?.close();
  });
}

/* ---------- Toast (role="status") ---------- */
let region;
export function toast(message, { icon = "✓", ms = 2400 } = {}) {
  if (!region) { region = Object.assign(document.createElement("div"), { className: "ds-toast-region" }); region.setAttribute("role", "status"); region.setAttribute("aria-live", "polite"); document.body.append(region); }
  const el = document.createElement("div");
  el.className = "ds-toast";
  el.innerHTML = `<span class="ds-toast__icon" aria-hidden="true">${icon}</span><span></span>`;
  el.lastChild.textContent = message;
  region.replaceChildren(el);
  requestAnimationFrame(() => el.classList.add("is-in"));
  setTimeout(() => { el.classList.remove("is-in"); setTimeout(() => el.remove(), 400); }, ms);
}

/* ---------- Copiar (e-mail) ---------- */
function copy(root) {
  root.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast(b.dataset.copied || "Copiado"); }
    catch { toast(b.dataset.copy, { icon: "@" }); }
  }));
}

/* ---------- Segmentado: aria-pressed + evento "ds:change" ---------- */
function segmented(root) {
  root.querySelectorAll(".ds-segmented").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    g.dispatchEvent(new CustomEvent("ds:change", { bubbles: true, detail: { value: b.value } }));
  }));
}

/* ---------- Artefato: o iframe só carrega quando o leitor chega perto ---------- */
export function artifacts(root = document) {
  const frames = root.querySelectorAll(".ds-artifact iframe[data-src]");
  const load = f => { f.src = f.dataset.src; f.removeAttribute("data-src"); f.addEventListener("load", () => f.parentElement.querySelector(".ds-artifact__loading")?.remove(), { once: true }); };
  if (!("IntersectionObserver" in window)) return frames.forEach(load);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && getComputedStyle(e.target).display !== "none") { load(e.target); io.unobserve(e.target); } }), { rootMargin: "300px 0px" });
  frames.forEach(f => io.observe(f));
}

/* ---------- Barra de progresso: fallback sem CSS scroll-driven ---------- */
function progressFallback() {
  const bar = document.querySelector(".ds-progress");
  if (!bar || CSS.supports("animation-timeline: scroll()")) return;
  const upd = () => bar.style.setProperty("--progress", scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true }); upd();
}

/* ---------- Ponteiro fino: cursor, magnético, tilt (sutis) ---------- */
function pointer() {
  if (!fine() || reduced()) return;
  document.documentElement.classList.add("has-fine-pointer");
  const cur = document.querySelector(".ds-cursor");
  if (cur) addEventListener("pointermove", e => {
    cur.style.setProperty("--cx", `${e.clientX}px`); cur.style.setProperty("--cy", `${e.clientY}px`);
    cur.style.setProperty("--cs", e.target.closest("a, button, [role='tab'], [tabindex='0']") ? 3 : 1);
  }, { passive: true });
  document.querySelectorAll("[data-magnetic]").forEach(el => {
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.15}px`); el.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.25}px`); });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--mx", "0px"); el.style.setProperty("--my", "0px"); });
  });
  document.querySelectorAll(".ds-portrait[data-tilt]").forEach(fig => {
    const img = fig.querySelector("img");
    fig.addEventListener("pointermove", e => { const r = fig.getBoundingClientRect(); img.style.setProperty("--rx", `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`); img.style.setProperty("--ry", `${-((e.clientY - r.top) / r.height - 0.5) * 6}deg`); });
    fig.addEventListener("pointerleave", () => { img.style.setProperty("--rx", "0deg"); img.style.setProperty("--ry", "0deg"); });
  });
}
