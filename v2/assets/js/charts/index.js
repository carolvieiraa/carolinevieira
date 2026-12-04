/* Biblioteca de gráficos do DS v1.0 (JS próprio, SVG, sem dependências).
   Uso:
     import { goalBullet } from "/assets/js/charts/index.js";
     goalBullet(document.querySelector("#meta"), spec, "pt");
   Ou declarativo: <div data-chart="goalBullet" data-spec="spec-id"></div> + <script type="application/json" id="spec-id">
   e mountAll(document, lang). Os dados dos cases vivem em data/cases/<slug>.json. */
export { bigNumber } from "./bigNumber.js";
export { goalBullet } from "./goalBullet.js";
export { stackedProgress } from "./stackedProgress.js";
export { compareBars, rankedBars } from "./compareBars.js";
export { evidenceStrip } from "./evidenceStrip.js";
export { horizonRoadmap } from "./horizonRoadmap.js";
export { flowDiagram } from "./flowDiagram.js";
export { erDiagram } from "./erDiagram.js";
export { reasoningThread } from "./reasoningThread.js";
export { sparkline } from "./sparkline.js";
export { fmt, t, locale } from "./core.js";

import * as all from "./index.js";

/** Monta todo [data-chart] dentro de `root`. A spec vem de um <script type="application/json">
    (data-spec="id") ou de um objeto em `specs[id]`. Chamar de novo troca o idioma. */
export function mountAll(root, lang = "pt", specs = {}) {
  root.querySelectorAll("[data-chart]").forEach(el => {
    const fn = all[el.dataset.chart];
    const id = el.dataset.spec;
    const spec = specs[id] ?? JSON.parse(document.getElementById(id)?.textContent || "null");
    if (fn && spec) fn(el, spec, lang);
  });
}
