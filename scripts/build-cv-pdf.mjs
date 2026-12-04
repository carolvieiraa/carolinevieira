/* Gera os 3 PDFs do currículo a partir de cv.html (a mesma página do site):
     cv/Caroline-Vieira-CV-PT.pdf · cv/Caroline-Vieira-CV-EN.pdf · cv/Caroline-Vieira-CV-ES.pdf
   Uso (local, uma vez: npm install):  npm run cv:pdf   ou   node scripts/build-cv-pdf.mjs
   Rode de novo sempre que assets/js/cv-data.js (ou o layout do currículo) mudar, e commite os PDFs.
   Usa o Chrome (ou o Edge) instalado na máquina via playwright-core: nada de navegador baixado.
   Precisa de internet só para as fontes do Google Fonts, que ficam embutidas no PDF. */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { ROOT, serve, launchBrowser } from "./static-server.mjs";

const OUT = join(ROOT, "cv");
const LANGS = { pt: "PT", en: "EN", es: "ES" };
const { base, close } = await serve();

const browser = await launchBrowser(chromium);
await mkdir(OUT, { recursive: true });
let failed = false;
try {
  for (const [lang, suffix] of Object.entries(LANGS)) {
    const page = await browser.newPage();
    await page.goto(`${base}/cv.html?lang=${lang}`, { waitUntil: "networkidle" });
    await page.waitForSelector("html[data-cv-ready]");
    /* as fontes entram sem bloquear a página: espera a folha do Google Fonts e carrega cada face usada no PDF */
    await page.waitForFunction(() => [...document.styleSheets].some(s => s.href?.includes("fonts.googleapis.com")));
    await page.evaluate(async () => {
      await Promise.all(["400 10pt 'Inter Tight'", "500 10pt 'Inter Tight'", "600 10pt 'Inter Tight'", "10pt 'Instrument Serif'", "italic 10pt 'Instrument Serif'", "400 10pt 'JetBrains Mono'", "500 10pt 'JetBrains Mono'"].map(f => document.fonts.load(f)));
      await document.fonts.ready;
    });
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
  await close();
}
process.exit(failed ? 1 : 0);
