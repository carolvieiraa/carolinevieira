/* Auditoria de qualidade (seção 12 do brief), rodada localmente:  npm run audit
   1. Overflow horizontal: cada página × 3 idiomas × 6 larguras (360 a 1440 px; até 768 px como aparelho de toque).
   2. WCAG 2.2 AA com axe-core: cada página × 3 idiomas, em 390 px e 1366 px,
      com movimento reduzido (o conteúdo aparece já no estado final, sem falso alarme de contraste).
   Sai com código 1 se encontrar overflow ou violação. Relatório completo em audit-report.json (ignorado pelo git). */
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { ROOT, serve, launchBrowser } from "./static-server.mjs";

const require = createRequire(import.meta.url);
const AXE = require.resolve("axe-core/axe.min.js");
const PAGES = ["index.html", "cases/pague-menos.html", "cases/novo-nordisk.html", "cases/ai-sprint-sop.html", "cases/digital-twin-shop.html",
  "dashboards/pague-menos.html", "dashboards/novo-nordisk.html", "dashboards/jll.html", "cv.html"];
const LANGS = ["pt", "en", "es"];
/* larguras de celular e tablet rodam como aparelho de toque (pointer: coarse, alvos de 44 px); as de desktop, com mouse */
const DEVICES = [{ touch: true, widths: [360, 390, 768] }, { touch: false, widths: [1024, 1366, 1440] }];
const AXE_WIDTHS = [390, 1366];
const only = process.argv[2];   // opcional: filtra páginas, ex. node scripts/audit.mjs cases/

const { base, close } = await serve();
const browser = await launchBrowser(chromium);
const report = { overflow: [], axe: [], errors: [] };

/* rola até o fim e volta, para disparar o que carrega sob demanda */
async function settle(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await page.waitForTimeout(250);
}

try {
  for (const path of PAGES.filter(p => !only || p.includes(only))) {
    for (const lang of LANGS) for (const { touch, widths } of DEVICES) {
      const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: widths[0], height: 900 }, isMobile: touch, hasTouch: touch });
      const page = await ctx.newPage();
      page.on("pageerror", e => report.errors.push({ path, lang, error: e.message }));
      page.on("console", m => { if (m.type() === "error") report.errors.push({ path, lang, error: m.text() }); });
      await page.goto(`${base}/${path}?lang=${lang}`, { waitUntil: "networkidle" });
      await settle(page);

      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(200);
        const o = await page.evaluate(() => {
          const de = document.documentElement, extra = de.scrollWidth - de.clientWidth;
          if (extra <= 0) return null;
          const vw = de.clientWidth;
          const sel = el => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : "") + [...el.classList].slice(0, 2).map(c => `.${c}`).join("");
          const culprits = [...document.body.querySelectorAll("*")]
            .filter(el => { const r = el.getBoundingClientRect(); return r.width && r.right > vw + 1; })
            .filter(el => !el.parentElement || el.parentElement.getBoundingClientRect().right <= vw + 1)
            .slice(0, 5).map(el => `${sel(el)} → ${Math.round(el.getBoundingClientRect().right)}px`);
          return { extra, culprits };
        });
        if (o) report.overflow.push({ path, lang, width, ...o });

        if (AXE_WIDTHS.includes(width)) {
          await page.addScriptTag({ path: AXE });
          const res = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } }));
          for (const v of res.violations) {
            report.axe.push({ path, lang, width, id: v.id, impact: v.impact, help: v.help,
              nodes: v.nodes.slice(0, 6).map(n => ({ target: n.target.join(" "), summary: n.failureSummary.split("\n").slice(1, 3).join(" ").trim() })) });
          }
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  await close();
}

await writeFile(join(ROOT, "audit-report.json"), JSON.stringify(report, null, 2));

/* resumo: agrupa a mesma regra no mesmo seletor entre idiomas e larguras */
const byRule = new Map();
for (const v of report.axe) for (const n of v.nodes) {
  const k = `${v.path} · ${v.id} · ${n.target}`;
  const e = byRule.get(k) || { impact: v.impact, help: v.help, summary: n.summary, where: new Set() };
  e.where.add(`${v.lang}@${v.width}`); byRule.set(k, e);
}
console.log(`\nOverflow: ${report.overflow.length} caso(s)`);
for (const o of report.overflow) console.log(`  ${o.path} ${o.lang}@${o.width}: +${o.extra}px  ${o.culprits.join(" | ")}`);
console.log(`\nAxe (WCAG 2.2 AA): ${byRule.size} ocorrência(s) distintas`);
for (const [k, e] of byRule) console.log(`  [${e.impact}] ${k}\n      ${e.help} — ${e.summary} (${[...e.where].join(", ")})`);
const errs = [...new Set(report.errors.map(e => `${e.path}: ${e.error}`))];
console.log(`\nErros de console: ${errs.length}`);
errs.forEach(e => console.log(`  ${e}`));
process.exit(report.overflow.length || byRule.size || errs.length ? 1 : 0);
