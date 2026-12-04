import { s, svgRoot, animateIn } from "./core.js";

/** Minigráfico de linha para KPI. Decorativo (aria-hidden): o valor e a variação
 *  já aparecem em texto no cartão. spec: { values: number[], area?: boolean } */
export function sparkline(container, spec) {
  const draw = () => {
    const w = Math.round(container.clientWidth) || 160, H = Math.round(container.clientHeight) || 36, pad = 3;
    const vs = spec.values, min = Math.min(...vs), max = Math.max(...vs);
    const x = i => pad + (i / (vs.length - 1)) * (w - pad * 2);
    const y = v => H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2);
    const pts = vs.map((v, i) => [x(i), y(v)]);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const svg = svgRoot(w, H, "");
    svg.removeAttribute("role"); svg.setAttribute("aria-hidden", "true");
    svg.classList.add("ds-chart");
    if (spec.area) svg.append(s("path", { class: "c-area ds-anim-fade", d: `${d} L${x(vs.length - 1)},${H} L${x(0)},${H} Z` }));
    const line = s("path", { class: "c-line ds-anim-line", d });
    svg.append(line, s("circle", { class: "c-dot ds-anim-pop", cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 3.5 }));
    container.replaceChildren(svg);
    line.style.setProperty("--len", Math.ceil(line.getTotalLength()));
  };
  draw();
  let lastW = container.clientWidth;
  if ("ResizeObserver" in window) new ResizeObserver(() => { if (Math.abs(container.clientWidth - lastW) > 2) { lastW = container.clientWidth; draw(); } }).observe(container);
  animateIn(container);
}
