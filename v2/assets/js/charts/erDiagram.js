import { h, s, t, figure, animateIn } from "./core.js";
import { edgeLayer, rel, pathD } from "./diagram.js";

/** Diagrama de banco de dados (entidade-relacionamento, notação pé-de-galinha).
 *  spec: {
 *    title, kicker?, source?, illustrative?, cols?,
 *    entities: [{ id, name, kind?, desc?, col?, row?, fields: [{ name, type?, key?: pk|fk|pk,fk }] }],
 *    relations: [{ from: "entidade.campo", to: "entidade.campo", card: "N:1" | "1:1" | "0N:1" | "1:01", label? }]
 *  }
 *  Cardinalidade: 1 = exatamente um · 01 = zero ou um · N = um ou muitos · 0N = zero ou muitos.
 *  Passar o mouse ou focar (Tab) uma tabela destaca as relações dela. */
export function erDiagram(container, spec, lang = "pt") {
  const cols = spec.cols || 3;
  const { fig, plot } = figure(spec, lang, "erDiagram");
  const wrap = h("div", { class: "ds-diagram ds-erd", style: { "--cols": cols } });
  const ents = {}, rows = {};
  spec.entities.forEach((en, i) => {
    const fields = h("ul", { class: "ds-entity__fields" }, en.fields.map(f => {
      const keys = (f.key || "").split(",").filter(Boolean);
      return rows[`${en.id}.${f.name}`] = h("li", { class: `ds-erow${keys.includes("pk") ? " is-pk" : ""}${keys.includes("fk") ? " is-fk" : ""}` },
        h("span", { class: "ds-erow__key", text: keys.map(k => k.toUpperCase()).join(" ") }),
        h("span", { class: "ds-erow__name", text: f.name }),
        h("span", { class: "ds-erow__type", text: f.type || "" }));
    }));
    ents[en.id] = h("article", {
      class: "ds-entity", tabindex: 0, "aria-label": `${L.table[lang]} ${en.name}`,
      style: { "grid-column": en.col || "auto", "grid-row": en.row || "auto", "--i": i },
    },
      h("header", { class: "ds-entity__head" }, h("span", { class: "ds-entity__name", text: en.name }), h("span", { class: "ds-entity__kind", text: t(en.kind, lang) || L.table[lang] })),
      en.desc && h("p", { class: "ds-entity__desc", text: t(en.desc, lang) }),
      fields);
    wrap.append(ents[en.id]);
  });
  const ent = ref => ref.split(".")[0];
  wrap.append(h("ul", { class: "ds-diagram__links" }, spec.relations.map(r => {
    const [cf, ct] = r.card.split(":");
    return h("li", { text: `${r.from} → ${r.to}: ${CARD[cf][lang]} ${L.to[lang]} ${CARD[ct][lang]}${r.label ? ` (${t(r.label, lang)})` : ""}` });
  })));
  plot.append(wrap, legend(lang));

  const layer = edgeLayer(wrap);
  const paths = [];
  layer.redraw(() => {
    const W = wrap.offsetWidth, H = wrap.offsetHeight;
    if (!W) return;
    layer.svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    layer.svg.replaceChildren();
    paths.length = 0;
    spec.relations.forEach((r, i) => {
      const ea = rel(ents[ent(r.from)], wrap), eb = rel(ents[ent(r.to)], wrap);
      const ra = rel(rows[r.from], wrap), rb = rel(rows[r.to], wrap);
      let pts, da, db;
      if (eb.l >= ea.r - 1) { da = 1; db = -1; const mx = ea.r + (eb.l - ea.r) / 2; pts = [[ea.r, ra.cy], [mx, ra.cy], [mx, rb.cy], [eb.l, rb.cy]]; }
      else if (eb.r <= ea.l + 1) { da = -1; db = 1; const mx = eb.r + (ea.l - eb.r) / 2; pts = [[ea.l, ra.cy], [mx, ra.cy], [mx, rb.cy], [eb.r, rb.cy]]; }
      else { da = db = 1; const x = Math.max(ea.r, eb.r) + 22 + (i % 3) * 7; pts = [[ea.r, ra.cy], [x, ra.cy], [x, rb.cy], [eb.r, rb.cy]]; }
      const [cf, ct] = r.card.split(":");
      const g = s("g", { "data-a": ent(r.from), "data-b": ent(r.to), "data-ra": r.from, "data-rb": r.to },
        s("path", { class: "e-path", d: pathD(pts) }),
        end(pts[0][0], pts[0][1], da, cf),
        end(pts.at(-1)[0], pts.at(-1)[1], db, ct));
      layer.svg.append(g);
      paths.push(g);
    });
  });

  // destaque: tabela em foco/hover → as relações dela; o resto esmaece
  const focus = id => {
    const linked = new Set([id]);
    paths.forEach(g => {
      const on = g.dataset.a === id || g.dataset.b === id;
      g.querySelectorAll(".e-path, .e-marker").forEach(p => { p.classList.toggle("is-hl", on); p.classList.toggle("is-dim", !on); });
      if (on) { linked.add(g.dataset.a); linked.add(g.dataset.b); rows[g.dataset.ra]?.classList.add("is-hl"); rows[g.dataset.rb]?.classList.add("is-hl"); }
    });
    Object.entries(ents).forEach(([k, el]) => el.classList.toggle("is-dim", !linked.has(k)));
  };
  const clear = () => {
    paths.forEach(g => g.querySelectorAll(".is-hl, .is-dim").forEach(p => p.classList.remove("is-hl", "is-dim")));
    Object.values(ents).forEach(el => el.classList.remove("is-dim"));
    Object.values(rows).forEach(el => el.classList.remove("is-hl"));
  };
  Object.entries(ents).forEach(([id, el]) => {
    el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") focus(id); });
    el.addEventListener("pointerleave", clear);
    el.addEventListener("focus", () => focus(id));
    el.addEventListener("blur", clear);
  });

  container.replaceChildren(fig);
  animateIn(fig, 0.2);
  return fig;
}

/** Desenha a ponta de cardinalidade. dir = sentido em que a linha sai da tabela (+1 direita, −1 esquerda). */
function end(x, y, dir, card) {
  const g = s("g", { class: "e-end" });
  const bar = o => s("path", { class: "e-marker", d: `M${x + dir * o},${y - 6} V${y + 6}` });
  const circle = o => s("circle", { class: "e-marker e-marker--hollow", cx: x + dir * o, cy: y, r: 3.5 });
  const crow = () => s("path", { class: "e-marker", d: `M${x + dir * 12},${y} L${x},${y - 6} M${x + dir * 12},${y} L${x},${y + 6}` });
  if (card === "1") g.append(bar(6), bar(10));
  else if (card === "01") g.append(bar(6), circle(15));
  else if (card === "N") g.append(crow(), bar(16));
  else if (card === "0N") g.append(crow(), circle(19));
  return g;
}

function legend(lang) {
  return h("ul", { class: "ds-card-legend", "aria-hidden": "true" }, ["1", "01", "N", "0N"].map(c => {
    const svg = s("svg", { viewBox: "0 0 36 14", class: "ds-diagram__edges", style: { position: "static" } },
      s("path", { class: "e-path", d: "M4,7 H34" }), end(34, 7, -1, c));
    return h("li", {}, svg, CARD[c][lang]);
  }));
}

const CARD = {
  "1": { pt: "exatamente um", en: "exactly one", es: "exactamente uno" },
  "01": { pt: "zero ou um", en: "zero or one", es: "cero o uno" },
  "N": { pt: "um ou muitos", en: "one or many", es: "uno o muchos" },
  "0N": { pt: "zero ou muitos", en: "zero or many", es: "cero o muchos" },
};
const L = {
  table: { pt: "tabela", en: "table", es: "tabla" },
  to: { pt: "para", en: "to", es: "a" },
};
