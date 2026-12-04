import { h, s, t, fmt, figure, dataTable, svgRoot, responsive, animateIn, tooltip, textWidth, L } from "./core.js";

const KIND = { focus: "c-focus", partial: "c-s2", out: "c-track", context: "c-context" };

/** Parte de um total (ex.: 53 user stories: 17 atendidas, 8 parciais, 28 fora da POC).
 *  spec: { title, total?, unit, segments: [{ label, value, kind: focus|partial|out|context }], source }
 *  Rótulo direto abaixo de cada parte; se não couber (ou < 480 px), vira lista com amostra. */
export function stackedProgress(container, spec, lang = "pt") {
  const total = spec.total ?? spec.segments.reduce((a, b) => a + b.value, 0);
  const unit = t(spec.unit, lang);
  const pct = v => Math.floor((v / total) * 100);
  const aria = `${fmt(total, lang)} ${unit}: ` + spec.segments.map(sg => `${fmt(sg.value, lang)} ${t(sg.label, lang)}`).join(", ");

  const { fig, plot } = figure(spec, lang, "stackedProgress");
  plot.append(dataTable(t(spec.title, lang), [L.item[lang], L.value[lang], L.share[lang]],
    spec.segments.map(sg => [t(sg.label, lang), fmt(sg.value, lang), `${pct(sg.value)}%`])));
  tooltip(plot);

  responsive(plot, (w, narrow) => {
    const barH = 32;
    let x = 0;
    const segs = spec.segments.map((sg, i) => { const width = (sg.value / total) * w; const o = { ...sg, i, x, width }; x += width; return o; });
    // cabem os rótulos diretos?
    const fits = !narrow && segs.every(sg => Math.max(textWidth(t(sg.label, lang)), 40) + 12 <= sg.width);
    const H = fits ? barH + 58 : barH + 4;
    const svg = svgRoot(w, H, aria);
    for (const sg of segs) {
      const cls = KIND[sg.kind] || "c-focus";
      svg.append(s("rect", { class: `${cls} ds-anim-bar`, x: sg.x + (sg.i ? 1 : 0), y: 0, width: Math.max(0, sg.width - (sg.i ? 1 : 0)), height: barH,
        style: { "--i": sg.i }, tabindex: 0, "data-tip": `${fmt(sg.value, lang)} (${pct(sg.value)}%)|${t(sg.label, lang)}` }));
      if (sg.kind === "out") svg.append(s("rect", { class: "c-outline", x: sg.x + 1.5, y: 0.5, width: sg.width - 2, height: barH - 1 }));
      if (sg.width > 34) svg.append(s("text", { class: `c-value ds-anim-fade ${sg.kind === "out" ? "" : "c-on-mark"}`, x: sg.x + 10, y: 21, style: { "--i": sg.i }, text: fmt(sg.value, lang) }));
      if (fits) svg.append(
        s("line", { class: "c-annot ds-anim-fade", x1: sg.x + 0.5, x2: sg.x + 0.5, y1: barH, y2: barH + 10, style: { "--i": sg.i } }),
        s("text", { class: "c-label c-label--strong ds-anim-fade", x: sg.x + 6, y: barH + 26, style: { "--i": sg.i }, text: t(sg.label, lang) }),
        s("text", { class: "c-axis ds-anim-fade", x: sg.x + 6, y: barH + 44, style: { "--i": sg.i }, text: `${fmt(sg.value, lang)} ${L.of[lang]} ${fmt(total, lang)} · ${pct(sg.value)}%` }));
    }
    if (fits) return svg;
    const legend = h("ul", { class: "ds-legend", style: { "margin-top": "12px", "flex-direction": "column" } },
      segs.map(sg => h("li", {},
        h("i", { class: sg.kind === "out" ? "is-hatch" : "", style: { "--sw": sg.kind === "partial" ? "var(--data-2)" : sg.kind === "context" ? "var(--data-context)" : "var(--data-focus)" } }),
        h("span", {}, h("strong", { text: `${fmt(sg.value, lang)} ` }), t(sg.label, lang), h("span", { class: "ds-small", text: ` · ${pct(sg.value)}%` })))));
    return h("div", {}, svg, legend);
  });
  container.replaceChildren(fig);
  animateIn(fig);
  return fig;
}
