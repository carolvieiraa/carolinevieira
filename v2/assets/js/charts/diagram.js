import { s, roundedPath } from "./core.js";

/* Base dos diagramas (fluxo e banco de dados): os nós são HTML; as ligações,
   um SVG sobreposto que é redesenhado quando o layout muda (largura, fontes, idioma). */

let uid = 0;

/** Cria a camada de ligações e devolve { svg, prefix, redraw(fn) }. */
export function edgeLayer(wrap) {
  const prefix = `dg${++uid}`;
  const svg = s("svg", { class: "ds-diagram__edges", "aria-hidden": "true", focusable: "false" });
  wrap.prepend(svg);
  let fn = () => {};
  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fn()); };
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(wrap);
  document.fonts?.ready.then(schedule);
  return { svg, prefix, redraw(f) { fn = f; schedule(); } };
}

/** Marcadores de seta (normal e foco) com ids únicos por diagrama. */
export function arrowDefs(prefix) {
  const mk = (id, cls) => s("marker", { id: `${prefix}-${id}`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" },
    s("path", { d: "M1,1.5 L9,5 L1,8.5 Z", class: cls }));
  return s("defs", {}, mk("arrow", "e-marker--fill"), mk("arrow-focus", "e-marker--focus"));
}

/** Retângulo de um elemento relativo ao contêiner (posicionado). Usa offset*,
    que ignora transform: as setas não herdam o deslocamento da animação de entrada. */
export function rel(el, wrap) {
  let l = 0, tp = 0, n = el;
  while (n && n !== wrap) { l += n.offsetLeft; tp += n.offsetTop; n = n.offsetParent; }
  const w = el.offsetWidth, hh = el.offsetHeight;
  return { l, r: l + w, t: tp, b: tp + hh, cx: l + w / 2, cy: tp + hh / 2, w, h: hh };
}

/** O segmento cruza algum retângulo (exceto os ignorados)? */
function hits(pts, rects) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2), minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
    for (const r of rects) if (maxX > r.l + 2 && minX < r.r - 2 && maxY > r.t + 2 && minY < r.b - 2) return true;
  }
  return false;
}

/** Rota ortogonal entre dois nós, desviando dos outros nós. `lane` separa rotas paralelas. */
export function route(a, b, others = [], lane = 0) {
  let pts;
  if (b.l >= a.r - 1) {                       // à direita
    if (Math.abs(a.cy - b.cy) < 3) pts = [[a.r, a.cy], [b.l, a.cy]];
    else { const mx = a.r + (b.l - a.r) / 2; pts = [[a.r, a.cy], [mx, a.cy], [mx, b.cy], [b.l, b.cy]]; }
  } else if (b.t >= a.b - 1) {                // abaixo
    if (Math.abs(a.cx - b.cx) < 3) pts = [[a.cx, a.b], [a.cx, b.t]];
    else { const my = a.b + (b.t - a.b) / 2; pts = [[a.cx, a.b], [a.cx, my], [b.cx, my], [b.cx, b.t]]; }
  } else if (b.b <= a.t + 1) {                // acima (retorno)
    const my = b.b + (a.t - b.b) / 2; pts = [[a.cx, a.t], [a.cx, my], [b.cx, my], [b.cx, b.b]];
  } else {                                    // à esquerda, mesma faixa: passa por baixo
    const y = Math.max(a.b, b.b) + 18 + lane * 8; pts = [[a.cx, a.b], [a.cx, y], [b.cx, y], [b.cx, b.b]];
  }
  if (hits(pts, others)) {                    // desvia pela direita
    const x = Math.max(a.r, b.r, ...others.filter(o => o.t < Math.max(a.b, b.b) && o.b > Math.min(a.t, b.t)).map(o => o.r)) + 18 + lane * 8;
    pts = [[a.r, a.cy], [x, a.cy], [x, b.cy], [b.r, b.cy]];
  }
  return pts;
}

/** Ponto e posição para o rótulo: meio do segmento mais longo. */
export function labelPoint(pts) {
  let best = 0, at = [0, 0], horiz = true;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], len = Math.hypot(x2 - x1, y2 - y1);
    if (len > best) { best = len; at = [(x1 + x2) / 2, (y1 + y2) / 2]; horiz = Math.abs(y2 - y1) < 1; }
  }
  return { x: at[0], y: at[1], horiz };
}

export const pathD = pts => roundedPath(pts, 8);
