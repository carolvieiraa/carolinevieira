/* Mapa de priorização geográfica (Novo Nordisk · Hemofilia Adquirida), refeito no Design System.
   Substitui os 4 mapas do folium. Uma página, 4 cenários (?c=1..4), 3 idiomas; sem rede (nem tiles, nem bibliotecas).
   Cada cidade é um marcador com o número da onda dentro (a cor não é o único código) e uma lista
   ao lado, com o mesmo conteúdo, para teclado e leitor de tela. O contorno do Brasil é esquemático. */
import { init } from "../../design-system/ds.js";
import { s, h, t, fmt } from "./charts/core.js";
import { HTML_LANG, initialLang, persistLang } from "./lang.js";
import { BRAZIL, SCENARIOS } from "./mapas/hemofilia.js";

const $ = (sel, r = document) => r.querySelector(sel);
const EMBED = new URLSearchParams(location.search).get("embed") === "1";
const W = 560, H = 580, PAD = 14;
const LNG = [-74.2, -33.6], LAT = [-34.2, 5.6], K = Math.cos(17 * Math.PI / 180);
const X = lng => PAD + (lng - LNG[0]) * K * ((W - 2 * PAD) / ((LNG[1] - LNG[0]) * K));
const Y = lat => PAD + (LAT[1] - lat) * ((H - 2 * PAD) / (LAT[1] - LAT[0]));
const wave = w => (w <= 5 ? `var(--seq-${6 - w})` : "var(--data-context)");     // onda 1 = tom mais forte
const ink = w => (w <= 3 ? "var(--color-bg)" : "var(--color-heading)");         // número legível sobre o tom

const UI = {
  pt: { title: "Cenários de priorização geográfica", kicker: "Novo Nordisk · Hemofilia Adquirida",
    scenario: "Cenário", wave: "Onda", cities: "cidades", map: "Mapa esquemático do Brasil com as cidades de cada onda de priorização",
    scheme: "Contorno esquemático do Brasil, sem escala. Distâncias em linha reta.", back: "Voltar ao case", km: "km em linha reta",
    nearest: "Mais próximas", lead: "Cada onda reúne as cidades que entram juntas no roadmap. A onda 1 vem primeiro.",
    sc: { 1: "3 ondas, 12 cidades", 2: "por região: Sudeste, Sul e Nordeste/Norte/Centro-Oeste", 3: "por faixa: ≥ 3,3 · 2,7–3,29 · < 2,7", 4: "6 ondas, por polos regionais" },
    group: { "Nordeste/Norte/CO": "Nordeste/Norte/Centro-Oeste", "CO/Norte": "Centro-Oeste/Norte", "MG cluster": "polo de Minas Gerais", "SP cluster": "polo de São Paulo", "Sudeste Leste": "Sudeste Leste" } },
  en: { title: "Geographic prioritization scenarios", kicker: "Novo Nordisk · Acquired Hemophilia",
    scenario: "Scenario", wave: "Wave", cities: "cities", map: "Schematic map of Brazil with the cities in each prioritization wave",
    scheme: "Schematic outline of Brazil, not to scale. Straight-line distances.", back: "Back to the case", km: "km, straight line",
    nearest: "Nearest", lead: "Each wave groups the cities that enter the roadmap together. Wave 1 comes first.",
    sc: { 1: "3 waves, 12 cities", 2: "by region: Southeast, South and Northeast/North/Center-West", 3: "by band: ≥ 3.3 · 2.7–3.29 · < 2.7", 4: "6 waves, by regional hubs" },
    group: { "Nordeste/Norte/CO": "Northeast/North/Center-West", "CO/Norte": "Center-West/North", "MG cluster": "Minas Gerais hub", "SP cluster": "São Paulo hub", "Sudeste Leste": "East Southeast", "Sudeste": "Southeast", "Sul": "South", "Nordeste": "Northeast" } },
  es: { title: "Escenarios de priorización geográfica", kicker: "Novo Nordisk · Hemofilia Adquirida",
    scenario: "Escenario", wave: "Ola", cities: "ciudades", map: "Mapa esquemático de Brasil con las ciudades de cada ola de priorización",
    scheme: "Contorno esquemático de Brasil, sin escala. Distancias en línea recta.", back: "Volver al caso", km: "km en línea recta",
    nearest: "Más cercanas", lead: "Cada ola reúne las ciudades que entran juntas en el roadmap. La ola 1 va primero.",
    sc: { 1: "3 olas, 12 ciudades", 2: "por región: Sudeste, Sur y Nordeste/Norte/Centro-Oeste", 3: "por franja: ≥ 3,3 · 2,7–3,29 · < 2,7", 4: "6 olas, por polos regionales" },
    group: { "Nordeste/Norte/CO": "Nordeste/Norte/Centro-Oeste", "CO/Norte": "Centro-Oeste/Norte", "MG cluster": "polo de Minas Gerais", "SP cluster": "polo de São Paulo", "Sudeste Leste": "Sudeste Este", "Sudeste": "Sudeste", "Sul": "Sur", "Nordeste": "Nordeste" } },
};
const CITY = { en: { "São Paulo": "São Paulo", "Brasília": "Brasília" } };   // nomes de cidade ficam em português nos 3 idiomas

let lang = "pt", U = UI.pt, sc = 1;
const groupName = g => (g == null ? "" : U.group[g] || g);

function data() {
  const S = SCENARIOS[sc], waves = [...new Set(S.cities.map(c => c.w))].sort((a, b) => a - b);
  return { S, waves, byWave: waves.map(w => ({ w, group: S.cities.find(c => c.w === w).g, cities: S.cities.map((c, i) => ({ ...c, i })).filter(c => c.w === w) })) };
}
const nearest = (S, i) => S.links.filter(l => l[0] === i || l[1] === i).map(l => ({ to: S.cities[l[0] === i ? l[1] : l[0]].n, km: l[2] })).sort((a, b) => a.km - b.km).slice(0, 3);

function drawMap(S) {
  const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "mapa__svg", role: "group", "aria-label": U.map, focusable: "false" });
  svg.append(s("path", { class: "mapa__country", d: "M" + BRAZIL.map(([lng, lat]) => `${X(lng).toFixed(1)} ${Y(lat).toFixed(1)}`).join("L") + "Z" }));
  const links = S.links.map(([a, b, km], k) => {
    const A = S.cities[a], B = S.cities[b];
    const l = s("line", { class: "mapa__link", x1: X(A.lng), y1: Y(A.lat), x2: X(B.lng), y2: Y(B.lat), "data-a": a, "data-b": b });
    svg.append(l); return l;
  });
  S.cities.forEach((c, i) => {
    const g = s("g", { class: "mapa__pin", tabindex: 0, "data-i": i, role: "img", "aria-label": `${c.n}, ${U.wave} ${c.w}`, transform: `translate(${X(c.lng).toFixed(1)} ${Y(c.lat).toFixed(1)})` },
      s("circle", { r: 11, fill: wave(c.w) }), s("text", { y: 4, "text-anchor": "middle", fill: ink(c.w), text: String(c.w) }));
    svg.append(g);
  });
  svg.links = links;
  return svg;
}

function draw() {
  const { S, byWave } = data();
  const root = $("#mapa");
  const mapBox = h("div", { class: "mapa__map" });
  const svg = drawMap(S);
  const tip = h("div", { class: "mapa__tip ds-tooltip", role: "tooltip", "aria-hidden": "true" });
  mapBox.append(svg, tip, h("p", { class: "mapa__scheme", text: U.scheme }));

  const list = h("div", { class: "mapa__legend" },
    byWave.map(b => h("section", { class: "mapa__wave" },
      h("h3", {}, h("span", { class: "mapa__badge", style: { background: wave(b.w), color: ink(b.w) }, text: String(b.w), "aria-hidden": "true" }),
        h("span", { text: `${U.wave} ${b.w}` }), b.group && h("small", { text: groupName(b.group) }), h("small", { class: "mapa__count", text: `${b.cities.length} ${U.cities}` })),
      h("ul", {}, b.cities.map(c => h("li", {}, h("button", { type: "button", class: "mapa__city", "data-i": c.i, text: c.n })))))));

  const hint = h("p", { class: "mapa__lead", text: U.lead });
  root.replaceChildren(h("div", { class: "mapa__grid" }, mapBox, h("div", {}, hint, list)));

  // destaque cruzado (mapa ↔ lista) e dica com as vizinhas mais próximas
  const pins = [...svg.querySelectorAll(".mapa__pin")], btns = [...root.querySelectorAll(".mapa__city")];
  const on = i => {
    const c = S.cities[i], n = nearest(S, i);
    pins.forEach(p => p.classList.toggle("is-on", +p.dataset.i === i));
    btns.forEach(b => b.classList.toggle("is-on", +b.dataset.i === i));
    svg.links.forEach(l => l.classList.toggle("is-on", +l.dataset.a === i || +l.dataset.b === i));
    const p = pins[i].getBoundingClientRect(), box = mapBox.getBoundingClientRect();
    tip.innerHTML = `<b>${c.n}</b> · ${U.wave} ${c.w}${n.length ? `<br><small>${U.nearest}: ${n.map(x => `${x.to} (${fmt(x.km, lang)} ${U.km.split(",")[0].split(" ")[0]})`).join(", ")}</small>` : ""}`;
    tip.style.left = `${Math.min(Math.max(p.left - box.left + p.width / 2, 110), box.width - 110)}px`;
    tip.style.top = `${p.top - box.top - 8}px`;
    tip.classList.add("is-on"); tip.setAttribute("aria-hidden", "false");
  };
  const off = () => { [...pins, ...btns, ...svg.links].forEach(e => e.classList.remove("is-on")); tip.classList.remove("is-on"); tip.setAttribute("aria-hidden", "true"); };
  [...pins, ...btns].forEach(e => {
    const i = +e.dataset.i;
    e.addEventListener("mouseenter", () => on(i)); e.addEventListener("focus", () => on(i));
    e.addEventListener("mouseleave", off); e.addEventListener("blur", off);
  });
  addEventListener("keydown", e => { if (e.key === "Escape") off(); });
}

function chrome() {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = `${U.title} · Novo Nordisk — Caroline Vieira`;
  $("#mapa-kicker").textContent = U.kicker;
  $("#mapa-title").textContent = `${U.title}`;
  $("#mapa-sub").textContent = `${U.scenario} ${sc} · ${U.sc[sc]}`;
  $("#mapa-back").textContent = `← ${U.back}`;
  document.querySelectorAll("[data-lang-switch] button").forEach(b => b.setAttribute("aria-pressed", String(b.value === lang)));
  document.querySelectorAll("[data-sc]").forEach(b => { b.textContent = `${U.scenario} ${b.dataset.sc}`; b.setAttribute("aria-pressed", String(+b.dataset.sc === sc)); });
}

export function mountMapa() {
  lang = initialLang(); U = UI[lang];
  const q = +new URLSearchParams(location.search).get("c"); if (SCENARIOS[q]) sc = q;
  document.body.classList.toggle("is-embed", EMBED);
  document.querySelectorAll("[data-sc]").forEach(b => b.addEventListener("click", () => { sc = +b.dataset.sc; chrome(); draw(); history.replaceState(null, "", `?c=${sc}${EMBED ? "&embed=1" : ""}&lang=${lang}`); }));
  document.querySelectorAll("[data-lang-switch] button").forEach(b => b.addEventListener("click", () => { lang = b.value; U = UI[lang]; if (!EMBED) persistLang(lang); chrome(); draw(); }));
  chrome(); draw(); init();
}
