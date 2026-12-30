/** /blog/rss.xml — RSS 2.0 del blog, generado en el build. Sirve para lectores de noticias y herramientas de difusión. */
import type { APIRoute } from 'astro';
import { site, absoluteUrl } from '@/data/site';
import { blogHub, blogCategoryInfo } from '@/data/blog';
import { getPosts, postPath } from '@/lib/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const items = (await getPosts()).map((p) => {
    const url = absoluteUrl(postPath(p.id));
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${p.data.publishedAt.toUTCString()}</pubDate><category>${esc(blogCategoryInfo[p.data.category].name)}</category><description>${esc(p.data.summary)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Blog de ${esc(site.name)}</title><link>${absoluteUrl('/blog/')}</link><description>${esc(blogHub.seoDescription)}</description><language>${site.lang}</language><atom:link href="${absoluteUrl('/blog/rss.xml')}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
