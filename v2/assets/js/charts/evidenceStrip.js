import { h, t, fmt, figure, animateIn, L } from "./core.js";

/** Faixa de evidências: medidas com unidades diferentes, lado a lado, SEM eixo comum.
 *  Nunca vira funil (14 mil avaliações, 32 entrevistas e 23 marcas não são etapas).
 *  spec: { title, items: [{ value, label, method?, suffix?, decimals?, compact? }], source, note? }
 *  É texto de verdade (lista), não imagem: o leitor de tela lê na ordem. */
export function evidenceStrip(container, spec, lang = "pt") {
  const { fig, plot } = figure({ note: L.noCommonAxis, ...spec }, lang, "evidenceStrip");
  plot.append(h("ul", { class: "ds-evidence" },
    spec.items.map((it, i) => h("li", { style: { "--i": i } },
      h("span", { class: "ds-evidence__value" }, fmt(it.value, lang, {
        suffix: it.suffix, prefix: t(it.prefix, lang),
        minimumFractionDigits: it.decimals || 0, maximumFractionDigits: it.decimals || 0,
        ...(it.compact ? { notation: "compact" } : {}),
      })),
      h("span", { class: "ds-evidence__unit", text: t(it.label, lang) }),
      it.method && h("span", { class: "ds-evidence__method", text: t(it.method, lang) })))));
  container.replaceChildren(fig);
  animateIn(fig);
  return fig;
}
