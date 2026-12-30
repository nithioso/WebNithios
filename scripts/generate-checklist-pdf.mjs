/**
 * Genera el PDF público de la lista imprimible desde dist/:  npm run build && npm run lista-pdf && npm run build
 * Imprime la propia página (sus estilos @media print) y anota la huella del contenido en scripts/lista-pdf.json,
 * que verify:links compara para detectar un PDF desactualizado.
 */
import http from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ROUTE = '/guias/como-evaluar-la-tecnologia-de-tu-empresa/lista-para-imprimir/';
const OUT = path.join(root, 'public/descargas/lista-evaluacion-tecnologica-nithios.pdf');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = http.createServer(async (req, res) => {
  let p = path.join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(p)).isDirectory()) p = path.join(p, 'index.html');
    res.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' }).end(await readFile(p));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const res = await page.goto(`http://127.0.0.1:${server.address().port}${ROUTE}`, { waitUntil: 'networkidle' });
  if (!res?.ok()) throw new Error('La página de la lista no está en dist/: ejecuta `npm run build` primero.');
  await page.evaluate(() => document.fonts.ready);
  const hash = await page.getAttribute('[data-checklist-hash]', 'data-checklist-hash');
  await mkdir(path.dirname(OUT), { recursive: true });
  const pdf = await page.pdf({ path: OUT, preferCSSPageSize: true, tagged: true });
  await writeFile(path.join(root, 'scripts/lista-pdf.json'), JSON.stringify({ hash }) + '\n');
  console.log(`PDF ${path.relative(root, OUT)} (${Math.round(pdf.length / 1024)} KB)`);
} finally {
  await browser.close();
  server.close();
}
