/**
 * IndexNow: avisa a Bing y demás buscadores participantes qué URL cambiaron. Google no participa (usa el sitemap).
 *   npm run indexnow -- /ruta/ /otra/        solo rutas nuevas o cambiadas (lo normal tras cada despliegue)
 *   npm run indexnow -- --all                todo el sitemap (solo la primera vez o tras un rediseño)
 *   añade --dry-run para comprobar sin enviar
 * Ejecutar DESPUÉS de desplegar: comprueba en producción la clave y cada URL (200 y sin noindex) antes de enviar.
 * La clave es pública por diseño (public/<clave>.txt). Protocolo: https://www.indexnow.org/documentation
 * También se ejecuta desde GitHub: Actions › «Avisar a buscadores (IndexNow)».
 */
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HOST = 'nithios.com';
const SITE = `https://${HOST}`;
const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
const args = process.argv.slice(2).flatMap((a) => a.split(/[\s,]+/)).filter(Boolean);
const all = args.includes('--all');
const dry = args.includes('--dry-run');
const routes = args.filter((a) => !a.startsWith('--'));

const die = (m) => {
  console.error(`✗ IndexNow: ${m}`);
  process.exit(1);
};
const get = async (url) => {
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'site-indexnow' } });
  return { status: res.status, robots: res.headers.get('x-robots-tag') ?? '', text: await res.text() };
};

if (all === routes.length > 0) die('indica rutas (/servicios/ /guias/x/) o --all, no ambas cosas');
for (const r of routes) if (!/^\/(?:[a-z0-9-]+\/)*$/.test(r)) die(`ruta no válida «${r}» (usa /ruta/ con slash final)`);

const keyFiles = (await readdir(pub)).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) die(`debe haber un solo archivo de clave en public/ (hay ${keyFiles.length})`);
const key = keyFiles[0].slice(0, -4);
if ((await readFile(path.join(pub, keyFiles[0]), 'utf8')).trim() !== key) die('el archivo de clave no contiene su propio nombre');
const live = await get(`${SITE}/${key}.txt`);
if (live.status !== 200 || live.text.trim() !== key) die(`la clave aún no está publicada en ${SITE} (estado ${live.status}): despliega primero`);

let urls = routes.map((r) => SITE + r);
if (all) {
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const sm of locs((await get(`${SITE}/sitemap-index.xml`)).text)) urls.push(...locs((await get(sm)).text));
}
urls = [...new Set(urls)];
if (!urls.length) die('no hay URL para enviar');
const bad = [];
for (const u of urls) {
  const p = await get(u);
  if (p.status !== 200 || /noindex/i.test(p.robots) || /<meta name="robots" content="[^"]*noindex/i.test(p.text)) bad.push(`${u} (${p.status})`);
}
if (bad.length) die(`URL que no responden 200 o tienen noindex:\n  - ${bad.join('\n  - ')}`);
if (dry) {
  console.log(`Prueba sin envío: ${urls.length} URL listas\n${urls.join('\n')}`);
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  signal: AbortSignal.timeout(30_000),
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, urlList: urls }),
});
// 200 = recibido · 202 = recibido, clave en validación. Ninguno garantiza la indexación.
if (![200, 202].includes(res.status)) die(`respuesta ${res.status} ${await res.text()}`);
console.log(`✓ IndexNow recibió ${urls.length} URL (estado ${res.status}).`);
