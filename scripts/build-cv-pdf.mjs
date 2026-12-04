/* Gera os 3 PDFs do currículo a partir de cv.html (a mesma página do site):
     cv/Caroline-Vieira-CV-PT.pdf · cv/Caroline-Vieira-CV-EN.pdf · cv/Caroline-Vieira-CV-ES.pdf
   Uso (local, uma vez: npm install):  npm run cv:pdf   ou   node scripts/build-cv-pdf.mjs
   Rode de novo sempre que assets/js/cv-data.js (ou o layout do currículo) mudar, e commite os PDFs.
   Usa o Chrome (ou o Edge) instalado na máquina via playwright-core: nada de navegador baixado.
   Precisa de internet só para as fontes do Google Fonts, que ficam embutidas no PDF. */
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { extname, join, normalize, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "cv");
const LANGS = { pt: "PT", en: "EN", es: "ES" };
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".json": "application/json", ".pdf": "application/pdf" };

/* servidor estático mínimo: módulos ES não carregam via file:// */
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
  const file = join(ROOT, path || "index.html");
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try { res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }).end(await readFile(file)); }
  catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

async function launch() {
  for (const channel of ["chrome", "msedge"]) {
    try { return await chromium.launch({ channel }); } catch { /* tenta o próximo */ }
  }
  throw new Error("Nem Chrome nem Edge encontrados. Instale um dos dois ou ajuste o canal em scripts/build-cv-pdf.mjs.");
}

const browser = await launch();
await mkdir(OUT, { recursive: true });
let failed = false;
try {
  for (const [lang, suffix] of Object.entries(LANGS)) {
    const page = await browser.newPage();
    await page.goto(`${base}/cv.html?lang=${lang}`, { waitUntil: "networkidle" });
    await page.waitForSelector("html[data-cv-ready]");
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
    const file = join(OUT, `Caroline-Vieira-CV-${suffix}.pdf`);
    await writeFile(file, pdf);
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;
    const pending = await page.locator(".ds-cv .ds-pending").count();
    console.log(`${suffix}: ${pages} página(s), ${Math.round(pdf.length / 1024)} KB${pending ? `, ${pending} marcador(es) [PENDENTE]` : ""} → cv/Caroline-Vieira-CV-${suffix}.pdf`);
    if (pages > 2) { failed = true; console.error(`  ✗ ${suffix} passou de 2 páginas (o máximo do brief).`); }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
