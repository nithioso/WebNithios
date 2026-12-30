# Arquitectura

## Estructura
```
astro.config.mjs        site https://nithios.com · trailingSlash 'always' · sitemap (excluye 404; serialize añade <image:image> por página desde dist/) · tailwind vite · assetsInlineLimit 0
public/                 .htaccess, robots.txt, llms.txt (resumen a mano), site.webmanifest, favicon.*, apple-touch-icon.png, icon-192/512.png, icon-maskable-512.png, og-default.png
scripts/generate-brand-assets.mjs   genera favicon/íconos (sharp) y encadena las OG
scripts/generate-og-images.mjs      npm run og: OG 1200×630 por página (Playwright) → public/og-default.png + src/assets/og/*-og.png
                                    (+ automáticas para cada servicio específico y cada guía; `npm run og -- --only=auto`)
scripts/verify-images.mjs           npm run verify:images: auditoría de og:image, alt, nombres de imagen y sitemap de imágenes sobre dist/
scripts/verify-links.mjs            npm run verify:links: enlaces internos (existencia, slash final, anclas) sobre dist/
scripts/verify-seo.mjs              npm run verify:seo: metadatos, OG (og:description ≤ 125), JSON-LD, sitemap, robots, llms y enlazado (dist/ o --remote=URL)
scripts/verify-analytics.mjs        npm run verify:analytics: GTM + Consent Mode (orden del dataLayer ejecutando el módulo publicado, carga diferida, hosts, CSP, sin «sin cookies»)
scripts/clean-drafts.mjs postbuild: retira de dist las imágenes OG de los artículos en borrador
scripts/csp-hashes.mjs   postbuild: verifica los hashes sha256 de los <script is:inline> contra la CSP de public/.htaccess; falla el build si falta alguno
design/logo/            exploración y logo oficial K «NTOS en sello» (DECISION.md, v3/ntos-sello/ → final/*.svg → npm run brand; v2/, v3/ y monograma/ = archivo)
design/brand-kit/       kit gráfico descargable (npm run kit, LEEME.md)
src/
  data/                 contenido tipado (fuente única) · data/servicios/ un archivo por servicio específico
  content/guias/        guías en Markdown (colección de contenido; esquema en src/content.config.ts)
  lib/schema.ts         JSON-LD builders · lib/images.ts imágenes OG/JSON-LD optimizadas · lib/icons.ts íconos
  layouts/BaseLayout.astro
  scripts/analytics.ts  GTM + Consent Mode v2 + eventos del dataLayer (docs/ANALITICA.md)
  components/           UI (docs/DISENO.md)
  styles/global.css     tokens @theme + utilidades
  pages/                rutas (ver mapa)
```

## Mapa de rutas (todas con slash final)
| Ruta | Archivo | Estado |
|---|---|---|
| `/` | `pages/index.astro` + `components/HomeHero.astro` | hecha |
| `/servicios/` | `pages/servicios/index.astro` (contenido en `servicesHub`) | hecha |
| `/servicios/consultoria-tecnologica/` · `/servicios/desarrollo-de-software-a-medida/` | archivos sueltos en `pages/servicios/` → `components/ServiceDetailContent.astro` + `data/service-details.ts` | hechas |
| `/servicios/<slug>/` (servicios específicos) | `pages/servicios/[slug].astro` → `components/ServicePageContent.astro`; datos: un archivo por página en `data/servicios/<slug>.ts` (tipo `ServicePage`, `data/servicios/types.ts`), reunidos por `data/servicios/index.ts` (import.meta.glob + validación) | hechas (8): cto-externo, asesoria-tecnologica-para-emprendimientos, miembro-de-junta-directiva-tecnologia (Jonathan Osorio como candidato a junta; sección `profile`), inteligencia-artificial-para-empresas, automatizacion-de-procesos, desarrollo-de-aplicaciones-moviles, desarrollo-de-plataformas-web, modernizacion-de-sistemas |
| `/guias/` · `/guias/<slug>/` | `pages/guias/index.astro` + `pages/guias/[slug].astro`; colección `guias` (`src/content/guias/*.md`, esquema zod en `src/content.config.ts`) | hechas (índice + 12 guías: las 6 del mapa inicial + `que-es-un-cto`, `cuanto-cuesta-desarrollar-una-app-en-colombia` `como-publicar-y-distribuir-una-app-movil`, `producto-minimo-viable-que-construir-primero`, `como-evaluar-la-tecnologia-de-tu-empresa` y `preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva`, dic 2026) |
| `/blog/` · `/blog/<slug>/` · `/blog/rss.xml` | `pages/blog/`; colección `blog` (`src/content/blog/*.md`), textos en `src/data/blog.ts`, utilidades en `src/lib/blog.ts` (`getPosts`, `postLinks`), tarjeta `PostCard`. JSON-LD BlogPosting con `citation` |
| `/portafolio/` | `pages/portafolio/index.astro` | hecha |
| `/portafolio/<slug>/` | `pages/portafolio/[slug].astro` (getStaticPaths desde `projects`) | hechas (chelato-toons [en línea], software-itsm-mesa-de-servicio, plataforma-comercio-internacional, plataforma-logistica-acero, plataforma-transporte-audiovisual, krystal; comercio internacional, logística, transporte y software ITSM están anonimizados, ver docs/PENDIENTES.md; ITSM y Krystal usan ilustración conceptual: `ItsmMockup`/`KrystalMockup` vía `illustration`) |
| `/jonathan-osorio/` | `pages/jonathan-osorio.astro` + `components/CeoPortrait.astro` | hecha |
| `/cotizador-de-software/` | `pages/cotizador-de-software.astro` + `components/QuoteWizard.astro` (+ `QuoteOptionCard.astro`); contenido en `data/cotizador.ts` (`quotePage`). Herramienta que arma el brief (6 pasos + resumen) y lo envía por WhatsApp; NO calcula precios. Sin JS: formulario GET a wa.me con plantilla. Eventos `quote_step`/`quote_submit` (docs/ANALITICA.md) | hecha |
| `/contacto/` · `/preguntas-frecuentes/` · `/politica-de-privacidad/` | `pages/*.astro` (+ `components/ContactForm.astro`) | hechas |
| 404 | `pages/404.astro` | hecha |
| `/llms-full.txt` | `pages/llms-full.txt.ts` (endpoint estático): contenido completo en Markdown generado en el build desde `src/data` y las guías | hecha |

### Enlazado interno (automático)
- Home: tarjetas de línea + lista «Servicios específicos» (`servicePages`) + bloque de guías (`GuidesBlock set="home"`).
- Venta cruzada y recorridos: `src/data/recorridos.ts` alimenta home, `/servicios/`, servicios específicos, guías, FAQ, contacto y `/jonathan-osorio/`.
- `/servicios/` y páginas de línea: servicios específicos de la línea + `GuidesBlock` (slugs en `src/data/guias.ts › featuredGuides`).
- Caso de portafolio: sección «Servicios relacionados» desde `projects.ts › relatedServicePages`.
- Servicio específico ↔ guía: `related` del `.ts` y `relatedServices`/`relatedGuides` del frontmatter. Footer: todos los servicios + Guías + Cotizador de software + redes (`site.ts › socialProfiles`).
- Cotizador: botón secundario «Usar el cotizador» (`site.ts › quoteToolLink`) en la CtaBand de home, `/servicios/`, `/contacto/`, línea de desarrollo, servicios de apps y plataformas web (`cta.secondary`) y guías de `guias.ts › quoteCtaGuides`; enlaces en el texto de las dos guías de costo y en la FAQ de costo.
- Peso del HTML: el logo dorado (sm/md) y los íconos repetidos viven una vez por página en el sprite (`IconSprite.astro`, ids `#nl-*` e `#i-*`);
  los atributos de trazo de los íconos salen de `.ico`/`.ico-f` (global.css); Person completo en JSON-LD solo en `/jonathan-osorio/`
  (`personRef()` en el resto).

## Datos (`src/data`)
- **site.ts** (`coverage.long`: «Trabajamos desde Medellín…»; no afirmar que Nithios nació o se fundó allí): `site` (name, url, lang `es-CO`, locale, tagline, description, defaultOgImage, whatsapp{number,e164,display,defaultMessage}),
  `waLink(msg?)`, `absoluteUrl(path)`, `nav: NavItem[]`, `legalNav`, `cities` (7), `coverage{short,long}`.
- **services.ts**: `Service` {slug, path, name, shortName, icon, headline, summary, seoTitle, seoDescription, intro[], idealFor[],
  capabilities[{title,text,icon}], benefits[{title,text,icon}], process[{title,text}], deliverables[], technologies?, keywords[], whatsappMessage}.
  `services`, `getService(slug)`.
- **projects.ts**: `Project` {slug, path, name, tagline, category, summary, seoTitle, seoDescription, description[], status, statusLabel,
  features[{title,text,icon}], highlights[], platforms[], languages[], stack[], security[], serviceSlug, cover?, coverAlt?, monogram,
  h1Subtitle (2.ª línea del h1, alineada con seoTitle), ogImage?/ogImageAlt? (OG 1200×630 sin cover), coverPhone?/coverPhoneAlt? (móvil superpuesto al cover),
  liveUrl?/liveLabel? (producto en línea: enlace al dominio confirmado), galleryIntro?, featured, order, whatsappMessage}. `projects`, `sortedProjects`, `getProject(slug)`.
  `ProjectImage.frame?: 'browser'|'phone'` (por defecto según proporción).
  Status `'sin-especificar'` = no confirmado (no mostrar badge de estado como hecho).
- **ceo.ts**: `ceo` {name, fullName 'Jonathan Osorio Correa', givenName, familyName, familyNames, professionalHeadline, location{locality,region,country,countryCode},
  languages[], jobTitle 'CEO y Fundador', company, path, experienceSummary, headline, summary, bio[], quote (''), focusAreas[], sectors[], experience[],
  education[{degree?, institution, period?}], certifications[{name, issuer, date?, isoDate?}], achievements[], sameAs[], linkedin?, photo?, photoAlt, seoTitle,
  seoDescription, whatsappMessage}. Arrays vacíos/strings vacíos ⇒ la página OCULTA la sección. Sin `degree` se muestra solo institución y periodo.
  Fuente de ubicación, idiomas, formación, certificaciones y LinkedIn: vista pública de su LinkedIn.
- **service-details.ts**: `serviceDetails`, `getServiceDetail(slug)` (contenido largo de cada servicio: qué es, problemas, incluye,
  bloque destacado, proceso 6 pasos, entregables, sectores, FAQ propias, CTA) y `servicesHub` (página `/servicios/`).
- **contact.ts**: `contactPage`, `faqPageContent` (textos de /contacto/ y /preguntas-frecuentes/).
- **privacy.ts**: política Ley 1581 de 2012; razón social, NIT y `lastUpdated` vacíos ⇒ no se muestran (ver PENDIENTES).
- **ceo.ts** también exporta `ceoPage` (textos de /jonathan-osorio/) y los tipos `CeoBlock`, `CeoQa`.
- **projects.ts** también: `headline`, `challenge`, `solution[]`, `value[]`, `statusNote`, `images[]` (`ProjectImage`), `illustration?`,
  `faqs[]` por proyecto y `portfolioFaqs`. Capturas en `src/assets/portfolio/<slug>/<slug>-<pantalla>.webp`; OG en `src/assets/og/` (páginas: `src/data/og.ts`).
- **faqs.ts**: `Faq` {question, answer, category}; `faqs` (16), `faqCategories`, `faqsByCategory(cat)`.

- **mapa-contenido.ts**: registro de slugs (`lineSlugs`, `servicePageSlugs`, `guideSlugs`, `projectSlugs`), `ServiceLine`, `lineSlugByParent`, `lineLabels`.
  Tipa el enlazado interno; los slugs planificados que aún no existen se omiten solos.
- **servicios/**: `types.ts` (`ServicePage`), `<slug>.ts` (export default … satisfies ServicePage), `index.ts` (`servicePages`, `getServicePage`,
  `servicePagePath`, `servicePagesByParent`, `servicePagesForLine`, `servicePageGroups`; el build falla si un archivo no cumple longitudes/estructura).
- **guias.ts**: textos de `/guias/` (`guidesHub`). Las guías: `src/content/guias/*.md` + `src/lib/guias.ts` (`getGuides`, `getGuide`, `guidePath`,
  `readingMinutes`, `formatDate`, `isoDate`, `enhanceGuideHtml`). Enlaces cruzados: `src/lib/enlaces.ts` (`serviceLink(s)`, `guideLinks`, `projectLinks`).
- Contrato de redacción de ambos: **docs/CONTENIDO.md**.

## JSON-LD (`src/lib/schema.ts`)
BaseLayout siempre emite un `@graph` con `organization()` (Organization+ProfessionalService, areaServed Colombia + ciudades,
contactPoint WhatsApp, sin address), `website()`, `person()` (Person con fullName, homeLocation Medellín, knowsLanguage, alumniOf, hasCredential, sameAs LinkedIn) y `webPage({...})`; más `breadcrumbList()` si recibe `breadcrumbs`,
más los nodos de la prop `jsonLd`.
Builders: `service(s)`, `servicePageNode(p)` (Service de un servicio específico, `isRelatedTo` → línea), `article(input)` (Article con author/publisher = Organization),
`allServices()`, `projectWork(p, image?)` (CreativeWork), `person(image?)`, `itemList(items, name?)`, `faqPage(faqs, path?)`,
`breadcrumbList(crumbs, path)` ("Inicio" se antepone), `webPage(input)`, `graph(nodes)`, `ids` (`ids.service(path)`, `ids.project(path)`, `ids.person`…).

## Plantilla de página
```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import PageHero from '@/components/PageHero.astro';
import CtaBand from '@/components/CtaBand.astro';
import { getService } from '@/data/services';
import { service, ids } from '@/lib/schema';
const s = getService('consultoria-tecnologica')!;
const crumbs = [{ name: 'Servicios', path: '/servicios/' }, { name: s.shortName, path: s.path }];
---
<BaseLayout title={s.seoTitle} description={s.seoDescription} path={s.path} breadcrumbs={crumbs}
  jsonLd={[service(s)]} mainEntityId={ids.service(s.path)} whatsappMessage={s.whatsappMessage}>
  <PageHero eyebrow="Servicios" title={s.name} intro={s.intro[0]} breadcrumbs={crumbs} whatsappMessage={s.whatsappMessage} />
  …secciones…
  <CtaBand message={s.whatsappMessage} />
</BaseLayout>
```

## Metadatos sociales
- `og:description` ≤ 125 car. (≠ meta description 140–160): `ogDescription` en servicios específicos, guías y casos; páginas fijas en
  `src/data/og.ts › pageSocial` (BaseLayout lo toma por `path`); si falta, `socialDescription()` la deriva. `og:title` corto: `socialTitle()`.
- OG v2 con botón de llamada a la acción: `scripts/generate-og-images.mjs` (`card()`), ver docs/SEO-GEO.md › Imágenes.

## JS en cliente
- `BaseLayout`: observador de scroll-reveal (`[data-reveal]` → `.is-visible`, añade `.reveal-ready` a `<html>`), en `astro:page-load`. Incluye `IconSprite`.
- `WhatsAppFab`: en móvil se oculta mientras el hero está visible (IntersectionObserver). `Header`: menú móvil modal (`inert` en main/footer/FAB).
- `Header`: menú móvil + estado `is-scrolled`, con AbortController por navegación.
- Inline en `<head>`: añade clase `js` a `<html>` (sin JS el contenido no se oculta).
- `src/scripts/analytics.ts` (importado por BaseLayout y ConsentBanner): GTM `GTM-TQBGPNW3` con Consent Mode v2, carga diferida tras `load`,
  solo en nithios.com; `page_view` por navegación del ClientRouter y delegación de clics (`whatsapp_click`, `outbound_click`) + `contact_form_submit`. Ver docs/ANALITICA.md.
