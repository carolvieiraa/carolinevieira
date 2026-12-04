#!/usr/bin/env node
/* Valida o contraste das cores do Design System lendo design-system/tokens.css.
   Uso: node scripts/check-contrast.mjs        (sai com código 1 se algo falhar)
   Regras (WCAG 2.2 AA): texto 4,5:1 · contorno de controle e elemento de gráfico 3:1.
   Além disso, as 5 cores de dados de cada tema precisam diferir ≥ 7 pontos de L*
   entre si, para continuarem distintas em escala de cinza. Sem dependências. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(here, "..", "design-system", "tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

// blocos: o primeiro :root { } são os primitivos; os demais são temas
const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => ({ sel: m[1].trim(), body: m[2] }));
const decls = body => Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));
const root = decls(blocks.find(b => b.sel === ":root").body);
const themes = {
  paper: decls(blocks.find(b => b.sel.includes('[data-theme="paper"]')).body),
  navy: decls(blocks.find(b => b.sel === '[data-theme="navy"]').body),
  rose: decls(blocks.find(b => b.sel === '[data-theme="rose"]').body),
};

function resolve(name, theme, depth = 0) {
  const v = theme[name] ?? root[name];
  if (v == null || depth > 10) throw new Error(`Token não encontrado: ${name}`);
  const m = v.match(/^var\((--[\w-]+)\)$/);
  return m ? resolve(m[1], theme, depth + 1) : v;
}
function parse(c) {
  if (c.startsWith("#")) return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).concat(1);
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) throw new Error(`Cor não suportada: ${c}`);
  const p = m[1].split(",").map(s => parseFloat(s));
  return [p[0], p[1], p[2], p[3] ?? 1];
}
const over = (fg, bg) => fg.slice(0, 3).map((v, i) => v * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const lstar = rgb => { const Y = lum(rgb); return Y > 216 / 24389 ? 116 * Math.cbrt(Y) - 16 : Y * 24389 / 27; };

const TEXT = 4.5, UI = 3;
const checks = [
  ["--color-heading", "--color-bg", TEXT], ["--color-text", "--color-bg", TEXT],
  ["--color-text-muted", "--color-bg", TEXT], ["--color-accent", "--color-bg", TEXT],
  ["--color-text", "--color-bg-raised", TEXT], ["--color-text-muted", "--color-bg-raised", TEXT],
  ["--color-accent", "--color-bg-raised", TEXT], ["--color-action-fg", "--color-action-bg", TEXT],
  ["--color-success", "--color-bg", TEXT], ["--color-danger", "--color-bg", TEXT],
  ["--color-border-strong", "--color-bg", UI], ["--color-border-strong", "--color-bg-raised", UI],
  ["--color-focus", "--color-bg", UI], ["--color-focus", "--color-bg-raised", UI],
  ["--chart-label", "--color-bg", TEXT], ["--chart-label", "--color-bg-raised", TEXT],
  ["--chart-axis", "--color-bg", UI], ["--chart-goal", "--color-bg", UI], ["--data-context", "--color-bg", UI],
  ...[1, 2, 3, 4, 5].flatMap(i => [[`--data-${i}`, "--color-bg", UI], [`--data-${i}`, "--color-bg-raised", UI]]),
];

let fails = 0;
for (const [name, theme] of Object.entries(themes)) {
  console.log(`\n■ tema ${name}`);
  for (const [fgN, bgN, min] of checks) {
    const bg = parse(resolve(bgN, theme));
    const fg = over(parse(resolve(fgN, theme)), bg);
    const r = ratio(fg, bg), ok = r >= min;
    if (!ok) fails++;
    console.log(`  ${ok ? "ok  " : "FALHA"} ${r.toFixed(2).padStart(5)}:1  (mín ${min})  ${fgN} sobre ${bgN}`);
  }
  const ls = [1, 2, 3, 4, 5].map(i => [i, lstar(parse(resolve(`--data-${i}`, theme)))]);
  let minGap = Infinity, pair = "";
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) {
    const g = Math.abs(ls[a][1] - ls[b][1]);
    if (g < minGap) { minGap = g; pair = `data-${ls[a][0]} × data-${ls[b][0]}`; }
  }
  const ok = minGap >= 7;
  if (!ok) fails++;
  console.log(`  ${ok ? "ok  " : "FALHA"} escala de cinza: menor diferença de L* = ${minGap.toFixed(1)} (${pair}; mín 7)`);
}
console.log(fails ? `\n${fails} verificação(ões) falharam.` : "\nTodas as verificações passaram.");
process.exit(fails ? 1 : 0);
