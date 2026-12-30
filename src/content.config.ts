/**
 * Colecciones de contenido (Astro 7, Content Layer).
 * guias: src/content/guias/<slug>.md → /guias/<slug>/ (el id es el nombre del archivo).
 * blog:  src/content/blog/<slug>.md  → /blog/<slug>/ (un artículo = una pregunta concreta, con fuentes enlazadas).
 * El esquema zod es el contrato del frontmatter: si algo no cumple, el build falla con el campo exacto.
 * Contrato completo (longitudes, tono, veracidad, enlazado): docs/CONTENIDO.md.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { anyServiceSlugs, blogCategories, blogSlugs, guideSlugs, projectSlugs } from './data/mapa-contenido';

const SUFFIX = ' | Nithios';

const guias = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/guias' }),
  schema: ({ image }) => z
    .object({
      /**
       * Video de YouTube de la guía (opcional; solo videos propios, ya publicados y con subtítulos). Se carga al tocarlo (VideoLite).
       * `poster`: imagen local 16:9 (≥ 1280 px), ruta relativa al .md: ../../assets/videos/<slug>.webp
       */
      video: z
        .object({
          youtubeId: z.string().regex(/^[\w-]{11}$/, 'youtubeId: 11 caracteres'),
          title: z.string().min(10).max(100),
          description: z.string().min(40).max(300),
          publishedAt: z.coerce.date(),
          /** Duración ISO 8601, p. ej. PT4M30S. */
          duration: z.string().regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/),
          poster: image(),
        })
        .optional(),
      /** <h1> y titular del artículo (≤ 90 car.). Puede ser una pregunta. */
      title: z.string().min(10).max(90),
      /** <title>: ≤ 60 car. contando « | Nithios» si no lo incluye. */
      seoTitle: z
        .string()
        .refine((t) => (t.includes('Nithios') ? t : t + SUFFIX).length <= 60, 'seoTitle > 60 car. contando « | Nithios»'),
      /** Meta description: 140–160 car. */
      description: z.string().min(140, 'description < 140 car.').max(160, 'description > 160 car.'),
      /** og:description (vistas previas sociales): ≤ 125 car., frase completa. */
      ogDescription: z.string().min(60).max(125, 'ogDescription > 125 car.'),
      /** «Respuesta corta» destacada al inicio: 2–4 frases que responden la pregunta del título por sí solas (≤ 450 car.). */
      summary: z.string().min(120).max(450),
      /** Fechas ISO (AAAA-MM-DD). updatedAt solo si hubo un cambio real de contenido. */
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      /** Minutos de lectura. Si se omite se calcula (palabras / 200, redondeado hacia arriba). */
      readingMinutes: z.number().int().min(1).max(30).optional(),
      /** 4–8 keywords objetivo (no se imprimen como meta). */
      keywords: z.array(z.string()).min(3).max(10),
      /** 1–3 servicios (líneas o específicos) a los que lleva la guía. */
      relatedServices: z.array(z.enum(anyServiceSlugs)).min(1).max(4),
      /** 0–3 guías relacionadas. */
      relatedGuides: z.array(z.enum(guideSlugs)).max(3).default([]),
      /** 0–2 casos del portafolio pertinentes. */
      relatedProjects: z.array(z.enum(projectSlugs)).max(2).default([]),
      /** 3–6 preguntas propias (no repetir las de faqs.ts, servicios u otras guías). */
      faqs: z
        .array(z.object({ question: z.string().min(10), answer: z.string().min(80) }))
        .min(3)
        .max(6),
      /** Mensaje prellenado de WhatsApp contextual (opcional). */
      whatsappMessage: z.string().optional(),
      /** Alt de la OG (opcional, ≤ 140 car.; por defecto se genera del título). */
      ogAlt: z.string().max(140).optional(),
    })
    .refine((g) => !g.updatedAt || g.updatedAt >= g.publishedAt, { message: 'updatedAt anterior a publishedAt', path: ['updatedAt'] }),
});

const blog = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/blog' }),
  schema: z
    .object({
      /** <h1> (≤ 90 car.). */
      title: z.string().min(10).max(90),
      seoTitle: z
        .string()
        .refine((t) => (t.includes('Nithios') ? t : t + SUFFIX).length <= 60, 'seoTitle > 60 car. contando « | Nithios»'),
      description: z.string().min(140, 'description < 140 car.').max(160, 'description > 160 car.'),
      ogDescription: z.string().min(60).max(125, 'ogDescription > 125 car.'),
      /** «En breve»: la idea central en 2–4 frases que se entienden solas. También es el texto de la tarjeta. */
      summary: z.string().min(120).max(450),
      /** true = en revisión: no genera página ni aparece en índice, RSS, sitemap o llms-full.txt. */
      draft: z.boolean().default(false),
      category: z.enum(blogCategories),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      keywords: z.array(z.string()).min(3).max(10),
      /** 1–3 servicios a los que lleva el artículo (el primero es el principal). */
      relatedServices: z.array(z.enum(anyServiceSlugs)).min(1).max(3),
      relatedGuides: z.array(z.enum(guideSlugs)).max(3).default([]),
      /** 2–3 artículos para seguir leyendo. */
      relatedPosts: z.array(z.enum(blogSlugs)).min(2).max(3),
      /** Fuentes consultadas y leídas (mínimo 1). Se listan al final y van en `citation` del JSON-LD. */
      sources: z.array(z.object({ title: z.string().min(5), url: z.url({ protocol: /^https$/ }) })).min(1),
      /** Aviso visible para temas legales o tributarios. */
      disclaimer: z.string().optional(),
      whatsappMessage: z.string().optional(),
      ogAlt: z.string().max(140).optional(),
    })
    .refine((p) => !p.updatedAt || p.updatedAt >= p.publishedAt, { message: 'updatedAt anterior a publishedAt', path: ['updatedAt'] }),
});

export const collections = { guias, blog };
