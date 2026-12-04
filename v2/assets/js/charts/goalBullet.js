import { s, t, fmt, figure, dataTable, svgRoot, responsive, animateIn, tooltip, textWidth, L } from "./core.js";

/** Resultado contra meta (ex.: 5 diagnósticos contra meta de 3).
 *  spec: { title, kicker?, value, goal, max?, unit, valueLabel, goalLabel?, source, illustrative? }
 *  O percentual acima da meta é arredondado PARA BAIXO (regra de números confiáveis). */
export function goalBullet(container, spec, lang = "pt") {
  const { value, goal } = spec;
  const max = spec.max ?? Math.ceil(Math.max(value, goal) * 1.2);
  const unit = t(spec.unit, lang);
  const excess = value - goal;
  const pct = Math.floor((excess / goal) * 100);
  const goalTxt = `${t(spec.goalLabel, lang) || L.goal[lang]}: ${fmt(goal, lang)}`;
  const excessTxt = excess > 0 ? `+${fmt(excess, lang)} · +${fmt(pct, lang)}% ${L.aboveGoal[lang]}` : "";
  const aria = `${fmt(value, lang)} ${unit}. ${goalTxt}. ${excessTxt}`;

  const { fig, plot } = figure(spec, lang, "goalBullet");
  plot.append(dataTable(t(spec.title, lang), [L.item[lang], L.value[lang]], [
    [t(spec.valueLabel, lang) || unit, fmt(value, lang)], [t(spec.goalLabel, lang) || L.goal[lang], fmt(goal, lang)]]));
  tooltip(plot);

  responsive(plot, w => {
    const barY = 24, barH = 28, H = barY + barH + 40;
    const x = v => (v / max) * w;
    const svg = svgRoot(w, H, aria);
    svg.append(
      s("rect", { class: "c-track", x: 0, y: barY, width: w, height: barH, rx: 2 }),
      s("rect", { class: "c-focus ds-anim-bar", x: 0, y: barY, width: x(value), height: barH, rx: 2, tabindex: 0,
        "data-tip": `${fmt(value, lang)} ${unit}|${t(spec.valueLabel, lang)}` }),
      s("text", { class: "c-value c-on-mark ds-anim-fade", x: x(value) - 10, y: barY + 19, "text-anchor": "end", text: fmt(value, lang) }),
      // meta: linha que atravessa a barra + rótulo acima
      s("line", { class: "c-goal ds-anim-fade", x1: x(goal), x2: x(goal), y1: barY - 8, y2: barY + barH + 4 }),
      s("text", { class: "c-goal-label ds-anim-fade", x: x(goal), y: barY - 12, "text-anchor": "middle", text: goalTxt }),
    );
    if (excess > 0) {
      const y = barY + barH + 9, mid = (x(goal) + x(value)) / 2;
      const tw = textWidth(excessTxt, "400 11px 'JetBrains Mono', monospace");
      const tx = Math.min(w - tw / 2, Math.max(tw / 2, mid));
      svg.append(
        s("path", { class: "c-annot ds-anim-fade", d: `M${x(goal)},${y - 4} V${y} H${x(value) - 1} V${y - 4}` }),
        s("text", { class: "c-axis ds-anim-fade", x: tx, y: y + 17, "text-anchor": "middle", style: { "--i": 2 }, text: excessTxt }));
    }
    return svg;
  });
  container.replaceChildren(fig);
  animateIn(fig);
  return fig;
}
