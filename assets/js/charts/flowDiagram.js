import { h, s, t, figure, animateIn } from "./core.js";
import { edgeLayer, arrowDefs, rel, route, labelPoint, pathD } from "./diagram.js";

/** Fluxo de processo (ex.: catálogo → RFQ → cotação → checkout).
 *  spec: {
 *    title, kicker?, source?, illustrative?,
 *    lanes?: [{ id, label }],                      // raias = quem faz (linhas)
 *    cols?: number,
 *    nodes: [{ id, col, lane? | row?, type?: step|start|end|decision|system|milestone,
 *              kicker?, label, meta?, focus? }],
 *    edges: [{ from, to, label?, kind?: focus|alt }]  // focus = caminho feliz; alt = retorno/opcional
 *  }
 *  Os nós são uma lista ordenada (<ol>) na ordem de leitura; as ligações também
 *  existem como texto oculto para leitor de tela. Abaixo de 640 px, vira uma coluna. */
export function flowDiagram(container, spec, lang = "pt") {
  const lanes = spec.lanes || [];
  const rowOf = n => n.lane ? lanes.findIndex(l => l.id === n.lane) + 1 : (n.row || 1);
  const cols = spec.cols || Math.max(...spec.nodes.map(n => n.col || 1));
  const rows = lanes.length || Math.max(...spec.nodes.map(rowOf));
  const byId = Object.fromEntries(spec.nodes.map(n => [n.id, n]));

  const { fig, plot } = figure(spec, lang, "flowDiagram");
  const wrap = h("div", { class: `ds-diagram ds-flow${lanes.length ? " ds-flow--lanes" : ""}`, style: { "--cols": cols, "--rows": rows, "--n": spec.nodes.length } });
  const laneLayer = lanes.length ? h("div", { class: "ds-flow__lanes", "aria-hidden": "true" },
    lanes.map(l => h("div", { class: "ds-flow__lane" }, h("span", { text: t(l.label, lang) })))) : null;
  const els = {};
  const list = h("ol", { class: "ds-flow__nodes" }, spec.nodes.map((n, i) => {
    const row = rowOf(n), laneLabel = n.lane ? t(lanes[row - 1].label, lang) : "";
    return els[n.id] = h("li", {
      class: `ds-node ds-node--${n.type || "step"}${n.focus ? " ds-node--focus" : ""}`,
      style: { "grid-column": n.col || i + 1, "grid-row": row, "--i": i },
    },
      (n.kicker || laneLabel) && h("span", { class: "ds-node__kicker" }, t(n.kicker, lang),
        laneLabel && h("span", { class: "ds-node__lane-m", text: `${n.kicker ? " · " : ""}${laneLabel}` })),
      h("span", { class: "ds-node__label", text: t(n.label, lang) }),
      n.meta && h("span", { class: "ds-node__meta", text: t(n.meta, lang) }));
  }));
  const links = h("ul", { class: "ds-diagram__links" }, spec.edges.map(e =>
    h("li", { text: `${t(byId[e.from].label, lang)} → ${t(byId[e.to].label, lang)}${e.label ? ` (${t(e.label, lang)})` : ""}` })));
  wrap.append(...[laneLayer, list, links].filter(Boolean));
  plot.append(wrap);

  const layer = edgeLayer(wrap);
  layer.redraw(() => {
    const box = { width: wrap.offsetWidth, height: wrap.offsetHeight };
    if (!box.width) return;
    const R = Object.fromEntries(Object.entries(els).map(([id, el]) => [id, rel(el, wrap)]));
    // raias: cada faixa cobre as linhas de nós dela, dividindo o espaço entre linhas
    if (laneLayer && getComputedStyle(laneLayer).display !== "none") {
      const bounds = lanes.map((_, i) => {
        const rs = spec.nodes.filter(n => rowOf(n) === i + 1).map(n => R[n.id]);
        return rs.length ? { t: Math.min(...rs.map(r => r.t)), b: Math.max(...rs.map(r => r.b)) } : null;
      });
      [...laneLayer.children].forEach((laneEl, i) => {
        const cur = bounds[i]; if (!cur) return;
        const prev = bounds[i - 1], next = bounds[i + 1];
        const top = prev ? (prev.b + cur.t) / 2 : 0, bottom = next ? (cur.b + next.t) / 2 : box.height;
        laneEl.style.top = `${top}px`; laneEl.style.height = `${bottom - top}px`;
      });
    }
    layer.svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    layer.svg.replaceChildren(arrowDefs(layer.prefix));
    spec.edges.forEach((e, i) => {
      const a = R[e.from], b = R[e.to];
      const others = Object.entries(R).filter(([id]) => id !== e.from && id !== e.to).map(([, r]) => r);
      const pts = route(a, b, others, i % 3);
      layer.svg.append(s("path", {
        class: `e-path${e.kind ? ` e-path--${e.kind}` : ""}`, d: pathD(pts),
        "marker-end": `url(#${layer.prefix}-${e.kind === "focus" ? "arrow-focus" : "arrow"})`,
      }));
      if (e.label) {
        const p = labelPoint(pts);
        // em segmento vertical, o rótulo fica à direita; se não couber, gira ao longo da seta
        const txt = t(e.label, lang), turn = !p.horiz && p.x + 6 + txt.length * 6.5 > box.width;
        layer.svg.append(s("text", {
          class: "e-label", x: p.horiz ? p.x : turn ? p.x + 10 : p.x + 6, y: p.horiz ? p.y - 6 : p.y + (turn ? 0 : 4),
          "text-anchor": p.horiz || turn ? "middle" : "start", text: txt,
          transform: turn ? `rotate(90 ${p.x + 10} ${p.y})` : null,
        }));
      }
    });
  });

  container.replaceChildren(fig);
  animateIn(fig, 0.25);
  return fig;
}
