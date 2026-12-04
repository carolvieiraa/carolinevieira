/* Núcleo da biblioteca de gráficos (DS v1.0). Sem dependências.
   Convenções:
   - todo texto aceita string ou { pt, en, es }; t() escolhe o idioma;
   - números passam por Intl.NumberFormat no idioma da página;
   - o SVG é desenhado na largura real do contêiner (texto sempre nítido)
     e redesenhado quando a largura muda; abaixo de 480 px, variante simples;
   - a animação dispara uma vez, quando 40% do gráfico está visível;
     com movimento reduzido, o gráfico já nasce desenhado;
   - cada gráfico tem role="img" + aria-label com o achado e uma tabela
     com os dados, visualmente oculta. */

export const SVGNS = "http://www.w3.org/2000/svg";
export const NARROW = 480;
const LOCALES = { pt: "pt-BR", en: "en-US", es: "es-ES" };
export const locale = lang => LOCALES[lang] || LOCALES.pt;

/** Texto no idioma: aceita string, número ou { pt, en, es }. */
export function t(v, lang) {
  if (v == null) return "";
  if (typeof v === "object" && !Array.isArray(v)) return v[lang] ?? v.pt ?? "";
  return String(v);
}

/** Formata número no idioma. opts: Intl.NumberFormat + prefix/suffix/sign. */
export function fmt(n, lang, opts = {}) {
  const { prefix = "", suffix = "", sign = false, ...intl } = opts;
  const s = new Intl.NumberFormat(locale(lang), intl).format(Math.abs(n));
  const signStr = n < 0 ? "−" : sign && n > 0 ? "+" : "";
  return `${signStr}${prefix}${s}${t(suffix, lang)}`;
}

/** Cria elemento HTML. attrs: class, style (objeto ou string), dataset via data-*, on* = listener. */
export function h(tag, attrs = {}, ...children) { return build(document.createElement(tag), attrs, children); }
/** Cria elemento SVG. */
export function s(tag, attrs = {}, ...children) { return build(document.createElementNS(SVGNS, tag), attrs, children); }
function build(node, attrs, children) {
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (k === "style" && typeof v === "object") for (const [p, val] of Object.entries(v)) node.style.setProperty(p, val);
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat(Infinity)) if (c != null && c !== false) node.append(c.nodeType ? c : document.createTextNode(c));
  return node;
}

export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Chama cb uma vez quando `ratio` do nó estiver visível. */
export function onVisible(node, cb, ratio = 0.4) {
  if (!("IntersectionObserver" in window)) return cb();
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); cb(); }
  }, { threshold: ratio });
  io.observe(node);
}

/** Anima a entrada (classes .is-pending → .is-drawn de motion.css), uma vez. */
export function animateIn(root, ratio = 0.4) {
  if (reduced() || root.dataset.drawn) { root.dataset.drawn = "1"; return; }
  root.classList.add("is-pending");
  onVisible(root, () => {
    root.dataset.drawn = "1";
    root.classList.add("is-drawn");
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("is-pending")));
  }, ratio);
}

/** Mede a largura de um texto (px), para decidir rótulo direto vs. lista. */
let ctx;
export function textWidth(str, font = "500 13px 'Inter Tight', sans-serif") {
  ctx ||= document.createElement("canvas").getContext("2d");
  ctx.font = font;
  return ctx.measureText(str).width;
}

/** Moldura do gráfico: título-conclusão, área do desenho, fonte, selo e tabela acessível. */
export function figure(spec, lang, kind) {
  const id = `c-${Math.random().toString(36).slice(2, 8)}`;
  const plot = h("div", { class: "ds-chart__plot" });
  const head = h("div", { class: "ds-chart__head" },
    spec.kicker && h("p", { class: "ds-chart__kicker", text: t(spec.kicker, lang) }),
    h("h4", { class: "ds-chart__title", id, text: t(spec.title, lang) }));
  const foot = (spec.source || spec.illustrative || spec.note) && h("div", { class: "ds-chart__foot" },
    h("span", { class: "ds-chart__source" },
      spec.source && h("b", { text: L.source[lang] || L.source.pt }), t(spec.source, lang),
      spec.note && h("span", { class: "ds-chart__note", text: (spec.source ? " · " : "") + t(spec.note, lang) })),
    spec.illustrative && h("span", { class: "ds-seal", text: L.illustrative[lang] || L.illustrative.pt }));
  const fig = h("figure", { class: "ds-chart", "data-chart": kind, "aria-labelledby": id }, head, plot, foot);
  return { fig, plot, id };
}

/** Tabela com os dados, visualmente oculta (o gráfico nunca é o único lugar do dado). */
export function dataTable(caption, headers, rows) {
  // o wrapper é que fica oculto: tabelas ignoram width: 1px e vazariam a página
  return h("div", { class: "ds-sr" }, h("table", {},
    h("caption", { text: caption }),
    h("thead", {}, h("tr", {}, headers.map(x => h("th", { scope: "col", text: x })))),
    h("tbody", {}, rows.map(r => h("tr", {}, r.map((c, i) => i === 0 ? h("th", { scope: "row", text: c }) : h("td", { text: c })))))));
}

/** SVG raiz com role="img" e aria-label = o achado. */
export function svgRoot(w, hgt, label) {
  return s("svg", { viewBox: `0 0 ${w} ${hgt}`, width: w, height: hgt, role: "img", "aria-label": label, focusable: "false" });
}

/** Desenha na largura real e redesenha quando ela muda (sem reanimar).
    draw(largura, estreito) devolve o nó a mostrar; o tooltip fica fora do palco. */
export function responsive(plot, draw) {
  let last = -1;
  const stage = h("div", { class: "ds-chart__stage" });
  plot.prepend(stage);
  const run = () => {
    const w = Math.round(plot.clientWidth);
    if (!w || Math.abs(w - last) < 2) return;
    last = w;
    stage.replaceChildren(draw(w, w < NARROW));
  };
  if ("ResizeObserver" in window) new ResizeObserver(() => requestAnimationFrame(run)).observe(plot);
  requestAnimationFrame(run);
}

/** Tooltip: hover, foco e toque (toque fora fecha). Complemento, nunca o único lugar do dado. */
export function tooltip(plot) {
  const tip = h("div", { class: "ds-tooltip", role: "tooltip", "aria-hidden": "true" });
  plot.append(tip);
  let current = null;
  const show = target => {
    current = target;
    const [value, label] = (target.getAttribute("data-tip") || "").split("|");
    tip.replaceChildren(h("b", { text: value }), label || "");
    const pr = plot.getBoundingClientRect(), r = target.getBoundingClientRect();
    let x = r.left - pr.left + r.width / 2, y = r.top - pr.top;
    tip.classList.add("is-in");
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    x = Math.max(0, Math.min(pr.width - tw, x - tw / 2));
    y = y - th - 8 < -pr.top ? r.bottom - pr.top + 8 : y - th - 8;
    tip.style.setProperty("--tx", `${x}px`); tip.style.setProperty("--ty", `${y}px`);
  };
  const hide = () => { current = null; tip.classList.remove("is-in"); };
  plot.addEventListener("pointerover", e => { const tg = e.target.closest("[data-tip]"); if (tg && e.pointerType === "mouse") show(tg); });
  plot.addEventListener("pointerout", e => { if (e.pointerType === "mouse" && e.target.closest("[data-tip]")) hide(); });
  plot.addEventListener("focusin", e => { const tg = e.target.closest("[data-tip]"); if (tg) show(tg); });
  plot.addEventListener("focusout", hide);
  plot.addEventListener("click", e => { const tg = e.target.closest("[data-tip]"); if (!tg) return; current === tg ? hide() : show(tg); });
  document.addEventListener("pointerdown", e => { if (current && !plot.contains(e.target)) hide(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
  return tip;
}

/** Caminho ortogonal com cantos arredondados, a partir de uma lista de pontos. */
export function roundedPath(points, r = 8) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i], [x2, y2] = points[i + 1];
    const d1 = Math.hypot(x1 - x0, y1 - y0), d2 = Math.hypot(x2 - x1, y2 - y1);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    const ax = x1 - ((x1 - x0) / d1) * rr, ay = y1 - ((y1 - y0) / d1) * rr;
    const bx = x1 + ((x2 - x1) / d2) * rr, by = y1 + ((y2 - y1) / d2) * rr;
    d += ` L${ax},${ay} Q${x1},${y1} ${bx},${by}`;
  }
  const [xl, yl] = points[points.length - 1];
  return d + ` L${xl},${yl}`;
}

/** Textos de interface da biblioteca, nos 3 idiomas. */
export const L = {
  source: { pt: "Fonte", en: "Source", es: "Fuente" },
  illustrative: { pt: "Dados ilustrativos", en: "Illustrative data", es: "Datos ilustrativos" },
  goal: { pt: "meta", en: "goal", es: "meta" },
  aboveGoal: { pt: "acima da meta", en: "above goal", es: "por encima de la meta" },
  value: { pt: "Valor", en: "Value", es: "Valor" },
  item: { pt: "Item", en: "Item", es: "Ítem" },
  share: { pt: "Parcela", en: "Share", es: "Proporción" },
  of: { pt: "de", en: "of", es: "de" },
  noCommonAxis: { pt: "Unidades diferentes, sem eixo comum.", en: "Different units, no shared axis.", es: "Unidades distintas, sin eje común." },
  certainty: {
    now: { pt: "Comprometido", en: "Committed", es: "Comprometido" },
    next: { pt: "Provável", en: "Likely", es: "Probable" },
    later: { pt: "Exploratório", en: "Exploratory", es: "Exploratorio" },
  },
  before: { pt: "Antes", en: "Before", es: "Antes" },
  after: { pt: "Depois", en: "After", es: "Después" },
  to: { pt: "para", en: "to", es: "a" },
};
