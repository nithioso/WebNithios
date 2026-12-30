/**
 * postbuild: quita de dist/_astro las imágenes OG de los artículos con `draft: true`.
 * og.ts las importa con import.meta.glob y Vite las copia aunque la página no exista: su nombre revelaría el tema antes de publicarlo.
 * Falla si alguna página publicada las usa (sería un enlace a un borrador).
 */
import { readFileSync, readdirSync, rmSync } from 'node:fs';

const posts = 'src/content/blog';
const drafts = readdirSync(posts)
  .filter((f) => f.endsWith('.md') && /^draft:\s*true\s*$/m.test(readFileSync(`${posts}/${f}`, 'utf8').split(/^---\s*$/m)[1] ?? ''))
  .map((f) => f.slice(0, -3));
const files = readdirSync('dist/_astro').filter((f) => drafts.some((d) => f.startsWith(`${d}-blog-nithios-og.`)));
const texts = readdirSync('dist', { recursive: true }).filter((f) => /\.(html|xml|txt|js|css)$/.test(f));

for (const t of files.length ? texts : []) {
  const body = readFileSync(`dist/${t}`, 'utf8');
  const used = files.find((f) => body.includes(f));
  if (used) {
    console.error(`FALTA: dist/${t} usa ${used}, imagen de un borrador.`);
    process.exit(1);
  }
}
for (const f of files) rmSync(`dist/_astro/${f}`);
console.log(`OK      ${drafts.length} borradores, ${files.length} imágenes OG retiradas de dist`);
