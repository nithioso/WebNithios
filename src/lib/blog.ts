/**
 * Utilidades de la colección `blog` (src/content/blog/*.md · esquema en src/content.config.ts).
 * Minutos, fechas y mejora de tablas se reutilizan de src/lib/guias.ts.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { blogSlugs, type BlogCategory } from '@/data/mapa-contenido';
import { wordCount } from '@/lib/guias';

export type Post = CollectionEntry<'blog'>;

export interface PostLink {
  slug: string;
  title: string;
  path: string;
  summary: string;
  minutes: number;
  category: BlogCategory;
}

export const postPath = (slug: string) => `/blog/${slug}/`;
export const postMinutes = (p: Post) => Math.max(1, Math.ceil(wordCount(p.body) / 200));

const order = (id: string) => (blogSlugs as readonly string[]).indexOf(id);
let cache: Promise<Post[]> | undefined;

/** Artículos publicados (sin `draft`), del más reciente al más antiguo (a igual fecha, en el orden de blogSlugs). */
export function getPosts(): Promise<Post[]> {
  cache ??= getCollection('blog').then((all) => {
    for (const p of all) {
      if (order(p.id) < 0)
        throw new Error(`[blog] src/content/blog/${p.id}.md: slug no registrado en src/data/mapa-contenido.ts (blogSlugs).`);
    }
    return all.filter((p) => !p.data.draft).sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || order(a.id) - order(b.id));
  });
  return cache;
}

export const toPostLink = (p: Post): PostLink => ({
  slug: p.id,
  title: p.data.title,
  path: postPath(p.id),
  summary: p.data.summary,
  minutes: postMinutes(p),
  category: p.data.category,
});

/** Artículos por slug, como enlaces (los no publicados se omiten). Úsalo desde servicios o guías para enlazar al blog. */
export async function postLinks(slugs: readonly string[] = []): Promise<PostLink[]> {
  const posts = await getPosts();
  return [...new Set(slugs)].flatMap((s) => posts.filter((p) => p.id === s).map(toPostLink));
}

/** Artículos publicados que declaran este servicio en `relatedServices` (los que lo ponen primero, antes). */
export async function postsForService(slug: string, limit = 2): Promise<PostLink[]> {
  const rank = (p: { data: { relatedServices: readonly string[] } }) => p.data.relatedServices.indexOf(slug);
  return (await getPosts())
    .filter((p) => rank(p) >= 0)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit)
    .map(toPostLink);
}
