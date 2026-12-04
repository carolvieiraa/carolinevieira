/* Lighthouse mobile (perfil padrão: Moto G Power, 4G lento simulado) nas páginas principais:  npm run lighthouse
   Critério do brief (seção 12): Performance e Acessibilidade acima de 90.
   Cada página roda 3 vezes e vale a mediana: uma rodada isolada oscila muito
   (é o que a própria documentação do Lighthouse recomenda).
   Usa o Chrome instalado. Relatório HTML da rodada mediana em lighthouse/ (ignorado pelo git).
   O servidor local imita o GitHub Pages (gzip e cache), ver scripts/static-server.mjs.
   Uso: node scripts/lighthouse.mjs [página ...]   ex.: node scripts/lighthouse.mjs cv.html */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { ROOT, serve } from "./static-server.mjs";

const RUNS = 3;
const PAGES = process.argv.slice(2).length ? process.argv.slice(2)
  : ["index.html", "cases/pague-menos.html", "cases/novo-nordisk.html", "cases/ai-sprint-sop.html", "cases/digital-twin-shop.html", "dashboards/jll.html", "cv.html"];
const OUT = join(ROOT, "lighthouse");
const { base, close } = await serve();
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new"] });
await mkdir(OUT, { recursive: true });
let failed = false;
try {
  for (const path of PAGES) {
    const runs = [];
    for (let i = 0; i < RUNS; i++) {
      runs.push(await lighthouse(`${base}/${path}?lang=pt`,
        { port: chrome.port, output: "html", onlyCategories: ["performance", "accessibility", "best-practices", "seo"], logLevel: "error" }));
    }
    runs.sort((a, b) => a.lhr.categories.performance.score - b.lhr.categories.performance.score);
    const { lhr, report } = runs[Math.floor(RUNS / 2)];
    const s = Object.fromEntries(Object.entries(lhr.categories).map(([k, c]) => [k, Math.round(c.score * 100)]));
    const m = id => lhr.audits[id]?.displayValue || "–";
    const range = runs.map(r => Math.round(r.lhr.categories.performance.score * 100)).join("/");
    console.log(`${path.padEnd(28)} perf ${s.performance} (${range}) · a11y ${s.accessibility} · bp ${s["best-practices"]} · seo ${s.seo}   LCP ${m("largest-contentful-paint")} · CLS ${m("cumulative-layout-shift")} · TBT ${m("total-blocking-time")}`);
    if (s.performance < 90 || s.accessibility < 90) failed = true;
    await writeFile(join(OUT, path.replace(/[/.]/g, "_") + ".html"), report);
  }
} finally {
  await chrome.kill();
  await close();
}
process.exit(failed ? 1 : 0);
