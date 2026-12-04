import { s, t, fmt, figure, dataTable, svgRoot, responsive, animateIn, tooltip, L } from "./core.js";

/** Duas ou mais medidas lado a lado, ou antes e depois.
 *  spec: { title, items: [{ label, value, before?, note? }], format: { sign?, suffix?, prefix?, decimals?, fixed? (sempre mostra as casas) },
 *          max?, focus?: índice da série protagonista (as outras ficam em cinza), rank?: ordena desc. }
 *  Rótulo sempre acima da barra: funciona igual em 360 px e em 1440 px. */
export function compareBars(container, spec, lang = "pt") {
  const f = spec.format || {};
  const nf = v => fmt(v, lang, { sign: f.sign, suffix: f.suffix, prefix: t(f.prefix, lang), maximumFractionDigits: f.decimals ?? 0, minimumFractionDigits: f.fixed ? f.decimals : 0 });
  const items = spec.rank ? [...spec.items].sort((a, b) => b.value - a.value) : spec.items;
  const max = spec.max ?? Math.max(...items.flatMap(i => [i.value, i.before ?? 0])) * 1.08;
  const aria = items.map(i => `${t(i.label, lang)}: ${i.before != null ? `${nf(i.before)} → ` : ""}${nf(i.value)}`).join("; ");

  const { fig, plot } = figure(spec, lang, spec.rank ? "rankedBars" : "compareBars");
  const hasBefore = items.some(i => i.before != null);
  plot.append(dataTable(t(spec.title, lang),
    hasBefore ? [L.item[lang], t(spec.beforeLabel, lang) || L.before[lang], t(spec.afterLabel, lang) || L.after[lang]] : [L.item[lang], L.value[lang]],
    items.map(i => hasBefore ? [t(i.label, lang), nf(i.before), nf(i.value)] : [t(i.label, lang), nf(i.value)])));
  tooltip(plot);

  responsive(plot, w => {
    const rowH = hasBefore ? 64 : 52, barH = spec.compact ? 10 : 16, valW = 72;
    const H = items.length * rowH;
    const x = v => (v / max) * (w - valW);
    const svg = svgRoot(w, H, aria);
    items.forEach((it, i) => {
      const y = i * rowH, by = y + 26;
      const isFocus = spec.focus == null ? !spec.rank || i === 0 : spec.focus === i;
      svg.append(s("text", { class: `c-label ${isFocus ? "c-label--strong" : ""}`, x: 0, y: y + 15, text: t(it.label, lang) }));
      if (it.before != null) {
        svg.append(s("rect", { class: "c-context ds-anim-bar", x: 0, y: by, width: x(it.before), height: 6, rx: 1, style: { "--i": i } }),
          s("text", { class: "c-axis ds-anim-fade", x: x(it.before) + 6, y: by + 6, text: nf(it.before), style: { "--i": i } }));
      }
      const vy = it.before != null ? by + 12 : by;
      svg.append(
        s("rect", { class: `${isFocus ? "c-focus" : "c-context"} ds-anim-bar`, x: 0, y: vy, width: Math.max(2, x(it.value)), height: barH, rx: 2,
          style: { "--i": i }, tabindex: 0, "data-tip": `${nf(it.value)}|${t(it.label, lang)}${it.note ? " · " + t(it.note, lang) : ""}` }),
        s("text", { class: "c-value ds-anim-fade", x: x(it.value) + 8, y: vy + barH / 2 + 5, style: { "--i": i }, text: nf(it.value) }));
    });
    return svg;
  });
  container.replaceChildren(fig);
  animateIn(fig);
  return fig;
}

/** Ranking: barras ordenadas, a primeira em destaque e as demais em cinza. */
export const rankedBars = (container, spec, lang) => compareBars(container, { ...spec, rank: true, compact: true }, lang);
