import { h, t, figure, L } from "./core.js";

/** Roadmap em horizontes (Agora · Próximo · Depois). A borda codifica a certeza:
 *  sólida = comprometido, tracejada = provável, pontilhada = exploratório (e o texto diz isso).
 *  spec: { title, horizons: [{ key: now|next|later, label, items: [texto] }], source } */
export function horizonRoadmap(container, spec, lang = "pt") {
  const { fig, plot } = figure(spec, lang, "horizonRoadmap");
  plot.append(h("ol", { class: "ds-horizons", "data-reveal-group": "" },
    spec.horizons.map((hz, i) => h("li", { class: `ds-horizon ds-horizon--${hz.key}`, "data-reveal": "", style: { "--i": i } },
      h("div", { class: "ds-horizon__head" },
        h("h5", { class: "ds-horizon__name", text: t(hz.label, lang) }),
        h("span", { class: "ds-horizon__certainty", text: t(hz.certainty, lang) || t(L.certainty[hz.key], lang) })),
      h("ul", {}, hz.items.map(it => h("li", {}, typeof it === "object" && it.pending ? h("span", { class: "ds-pending", text: t(it.pending, lang) }) : t(it, lang))))))));
  container.replaceChildren(fig);
  return fig;
}
