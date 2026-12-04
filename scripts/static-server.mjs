/* Servidor estático mínimo para os scripts locais (PDFs do currículo e auditoria).
   Módulos ES não carregam via file://, então os scripts servem a raiz do repositório em 127.0.0.1.
   Imita o GitHub Pages no que pesa para medir desempenho: gzip nos arquivos de texto e cache de 10 minutos. */
import { createServer } from "node:http";
import { gzipSync } from "node:zlib";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".json": "application/json", ".pdf": "application/pdf" };

/** Sobe o servidor numa porta livre. Devolve { base, close }. */
export async function serve() {
  const server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
    const file = join(ROOT, path || "index.html");
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    let body;
    try { body = await readFile(file); } catch { res.writeHead(404).end(); return; }
    const type = TYPES[extname(file)] || "application/octet-stream";
    const headers = { "content-type": type, "cache-control": "max-age=600" };
    if (/text|javascript|json|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] || "")) { body = gzipSync(body); headers["content-encoding"] = "gzip"; }
    res.writeHead(200, headers).end(body);
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(r => server.close(r)) };
}

/** Chrome instalado na máquina, ou o Edge como alternativa: nenhum navegador é baixado. */
export async function launchBrowser(chromium, opts = {}) {
  for (const channel of ["chrome", "msedge"]) {
    try { return await chromium.launch({ channel, ...opts }); } catch { /* tenta o próximo */ }
  }
  throw new Error("Nem Chrome nem Edge encontrados. Instale um dos dois ou ajuste o canal em scripts/static-server.mjs.");
}
