# Analítica: Google Tag Manager + GA4 con Consent Mode v2

Contenedor: **`GTM-TQBGPNW3`** (`src/data/site.ts › gtmId`). Vacío ⇒ no se carga nada, no hay banner ni enlace «Preferencias de cookies».
Fuentes oficiales consultadas (nov 2026): instalación de Tag Manager (support.google.com/tagmanager/answer/14847097),
modo de consentimiento (developers.google.com/tag-platform/security/guides/consent), CSP de Tag Manager
(developers.google.com/tag-platform/security/guides/csp) y SPA con GTM (developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm).

## Cómo llegan los eventos a GA4 (desde el 2 ene 2027)
El contenedor publicado solo trae la etiqueta básica de Google (`G-JF8YP2TR0V`), sin etiquetas de evento, y **no hace falta añadirlas**:
el sitio envía sus eventos con `gtag('event', nombre, {…, send_to: site.ga4Id})` (`analytics.ts › track`) y esa etiqueta los procesa.
- **NO crear en GTM** etiquetas de evento para `whatsapp_click`, `outbound_click`, `contact_form_submit`, `quote_step` o `quote_submit`: contarían doble.
- `page_view` y `consent_update` siguen siendo solo del dataLayer; las vistas de página las cuenta la etiqueta de Google (carga + historial).
- **Privacidad:** la medición mejorada registra cada clic en un enlace externo con su URL COMPLETA. El formulario y el cotizador ponían el texto del visitante en el
  `href` de wa.me, así que nombre, empresa y mensaje iban a Google (corregido el 2 ene 2027). El texto personal se abre SIEMPRE con `src/lib/open-whatsapp.ts`, nunca en un `href`; lo vigila `verify:analytics`.
- Probado con el gtm.js real y `dist/` servido como nithios.com, interceptando `/g/collect`: todos los eventos salen una vez, con y sin consentimiento, sin texto personal.
  Script: `/mnt/project-files/contenido-web/medicion/prueba.cjs` (fuera del repo; requiere permitir www.googletagmanager.com). Un evento se da por hecho solo cuando se ve en GA4 › Tiempo real.

## Arquitectura
| Pieza | Qué hace |
|---|---|
| `src/scripts/analytics.ts` | Módulo externo importado desde un `<script>` de `BaseLayout` (sin `<script>` en línea: la CSP no cambia de hash). Se evalúa **una vez por documento** (ClientRouter no lo reejecuta; además hay guarda `window.__nithiosAnalytics`). |
| `src/components/ConsentBanner.astro` | Banner propio (region no modal, `transition:persist`), textos en `src/data/privacy.ts › cookieBanner`. |
| Footer | Enlace permanente «Preferencias de cookies» (`[data-consent-open]`): con JS reabre el banner; sin JS lleva a `/politica-de-privacidad/#cookies`. |
| `public/.htaccess` | CSP ampliada con los dominios de Google (tabla abajo). |
| `scripts/verify-analytics.mjs` | `npm run verify:analytics` (ver «Verificación»). |

**Orden en `window.dataLayer`** (lo comprueba `verify:analytics` ejecutando el módulo publicado):
1. `gtag('consent','default',{ad_storage, ad_user_data, ad_personalization, analytics_storage: 'denied', wait_for_update: 500})` + `gtag('set','ads_data_redaction',true)`.
2. Si hay decisión guardada (`localStorage['nithios-consent']` = `{v:1, analytics:'granted'|'denied', ts}`, leído con try/catch): `gtag('consent','update', …)`.
3. `{ 'gtm.start', event: 'gtm.js' }` (lo mismo que empuja el snippet oficial).
4. `page_view` de la carga inicial.
5. **Después** de `load` + `requestIdleCallback` (máx. 3 s) se inyecta `https://www.googletagmanager.com/gtm.js?id=GTM-TQBGPNW3` (async). No compite con el LCP.

**Consentimiento:** «Aceptar» ⇒ `analytics_storage: 'granted'`. Los tres parámetros publicitarios (`ad_storage`, `ad_user_data`,
`ad_personalization`) quedan **siempre `denied`**: el sitio no hace publicidad. «Rechazar» (o retirar desde el footer) ⇒ `denied` y se
borran las cookies `_ga`, `_ga_<ID>` del dominio. El módulo empuja además `{event:'consent_update', consent_analytics}`.
Es Consent Mode **avanzado**: GTM carga siempre y, sin consentimiento, GA4 envía avisos sin cookies (`gcs=G100`); la política de privacidad
lo explica. Si prefieres el modo **básico** (nada antes de aceptar), en cada etiqueta de GA de GTM: Configuración avanzada → Configuración de
consentimiento → «Requerir consentimiento adicional para que se active la etiqueta» → `analytics_storage`, y ajusta la sección 4 de la política.

**Dónde NO se carga:** cualquier host distinto de `nithios.com` / `www.nithios.com` (`site.analyticsHosts`): localhost, `npm run preview`,
la vista previa de GitHub Pages… Allí no existe `dataLayer` ni se pide gtm.js. En `npm run dev` el banner se muestra (para diseñarlo) pero no se mide.

## Eventos
| Evento | Cuándo | Parámetros |
|---|---|---|
| `page_view` | Carga inicial y cada navegación del ClientRouter (`astro:page-load` tras `astro:after-swap`; nunca dos veces la carga inicial; atrás/adelante cuenta) | `page_location` (URL absoluta), `page_path`, `page_title` |
| `whatsapp_click` | Clic (o clic central) en cualquier enlace a `https://wa.me/573053027559…`, más el envío del formulario (sin enlace: se envía junto a `contact_form_submit`) | `page_path`, `link_location` |
| `outbound_click` | Clic en enlace `http(s)` a otro dominio que NO sea WhatsApp (p. ej. LinkedIn, Chelato Toons) | `page_path`, `link_url` (sin query), `link_domain`, `link_location` |
| `contact_form_submit` | Envío VÁLIDO del formulario de `/contacto/` (evento `nithios:contact-form-submit` de `ContactForm`) | `page_path`, `form_id` (`contact-form`), `service` (servicio elegido o `(sin especificar)`). Nunca nombre, empresa ni mensaje. |
| `quote_step` | Cada paso mostrado del cotizador (`/cotizador-de-software/`, evento `nithios:quote-step` de `QuoteWizard`), desde la primera interacción; atrás y «Editar» también cuentan | `page_path`, `quote_step` (1–7), `quote_step_name` (id fijo: `solucion`, `usuarios`, `funciones`, `plataformas`, `punto-de-partida`, `plazo-y-presupuesto`, `brief`) |
| `quote_submit` | Clic en «Enviar mi brief por WhatsApp» (evento `nithios:quote-submit`) | `page_path`, `quote_solution` (id del tipo de solución, p. ej. `app-movil`), `quote_platforms` (ids separados por coma, p. ej. `web,android`). NUNCA texto libre, nombre, empresa, monto ni el resumen. |
| `consent_update` | Al aceptar o rechazar en el banner | `consent_analytics` (`granted`/`denied`) |

`link_location` sale de `data-wa-location` (prop `location` de `WhatsAppButton`): `header`, `menu-movil`, `hero`, `cta-band`, `footer`,
`footer-telefono`, `fab`, `formulario` (envío y enlace «Abre WhatsApp aquí»), `formulario-respaldo`, `contacto-canal`, `cotizador` (envío del brief),
`cotizador-respaldo` (WhatsApp directo bajo la versión sin JS); el formulario sin JS del cotizador va a wa.me por GET y no genera `whatsapp_click`. Sin atributo se usa el
`id` de la `<section>` contenedora (p. ej. `perfil`, `hablemos`) o el landmark (`header`/`footer`/`contenido`).
Redes: `outbound_click` con `link_location` = `redes` (franja), `footer` o `header` (menú móvil). Compartir una guía usa `api.whatsapp.com`, así que cuenta como
`outbound_click` (`link_domain`) y NO como `whatsapp_click`: compartir no es un contacto.
Un envío del formulario produce `contact_form_submit` **y** `whatsapp_click` (`link_location=formulario`). Un envío del cotizador produce `quote_submit` **y** `whatsapp_click` (`link_location=cotizador`).

## CSP (`public/.htaccess`)
Variante oficial «GA4 sin funciones de Ads» + «modo de vista previa». Sin nonce ni `'unsafe-inline'`/`'unsafe-eval'` en `script-src`
porque el contenedor lo inyecta un módulo propio.
| Directiva | Dominio añadido | Por qué |
|---|---|---|
| `script-src` | `https://www.googletagmanager.com` | gtm.js (y gtag/js si una etiqueta lo pide) |
| `script-src` | `https://tagmanager.google.com` | Vista previa / Tag Assistant |
| `img-src` | `https://www.googletagmanager.com`, `https://*.google-analytics.com` | píxeles de GTM y de GA4 |
| `img-src` | `https://ssl.gstatic.com`, `https://www.gstatic.com` | Vista previa |
| `connect-src` | `https://www.googletagmanager.com`, `https://*.google-analytics.com` (`region1.google-analytics.com/g/collect`…), `https://*.google.com` (`www.google.com/g/collect`, `analytics.google.com`) | envío de hits de GA4 (verificado: GA4 usa `www.google.com/g/collect`) |
| `style-src` | `https://www.googletagmanager.com`, `https://tagmanager.google.com`, `https://fonts.googleapis.com` | insignia de la vista previa |
| `font-src` | `https://fonts.gstatic.com` | Vista previa |

No se añadieron `*.g.doubleclick.net`, `pagead2.googlesyndication.com`, `google.<TLD>` regionales (p. ej. `www.google.com.co`) ni `frame-src` de Google (el único `frame-src` es `www.youtube-nocookie.com`, para los videos de las guías):
solo hacen falta con funciones de Ads / Google Signals, que están desactivados. Si algún día se activan, hay que añadirlos uno por uno.
**Por diseño NO funcionan:** etiquetas «HTML personalizado» (scripts en línea) y variables «JavaScript personalizado» (necesitan
`'unsafe-eval'`). Usa plantillas de la Galería de plantillas de la comunidad o etiquetas nativas. Cualquier etiqueta de otro proveedor exige
ampliar la CSP a propósito (y actualizar la política de privacidad).
La política (`privacy.ts`, sección 4) enumera lo que se mide, incluido el cotizador (`quote_step`/`quote_submit`: paso, tipo de solución y plataformas; nunca texto libre ni monto): todo evento nuevo debe añadirse allí.

## Configuración paso a paso (el usuario, en las interfaces de Google)
### A. Google Analytics 4 (analytics.google.com → Administrar)
1. **Propiedad y flujo.** Si `G-JF8YP2TR0V` es tuya: Administrar → Recopilación y modificación de datos → Flujos de datos → el flujo web de
   `https://nithios.com`. Si no existe: Administrar → Crear → Propiedad (zona horaria Colombia, moneda COP) → flujo **Web** `https://nithios.com`
   → copia el **ID de medición `G-…`** y úsalo en todos los pasos de GTM.
2. **Medición mejorada** (en el flujo → ícono ⚙): deja **activas** las vistas de página, incluidos los «Cambios de página basados en eventos del
   historial» (son las que cuentan la navegación interna). Opcional: desactivar «Clics salientes» e «Interacciones con formularios» (ya los cubren
   los eventos propios); así tampoco depende del código que una URL con texto llegue a Google.
3. **Recopilación de datos proporcionados por el usuario** (Administrar → Recopilación de datos): **desactívala**. El sitio no hace publicidad,
   `ad_user_data` siempre va en `denied` y la política no la contempla. **Google Signals**: déjalo desactivado.
4. **Retención de datos** (Administrar → Recopilación de datos → Retención): elige 2 o 14 meses (decisión tuya; anótala en la política si cambias).
5. **Dimensiones personalizadas** (Administrar → Definiciones personalizadas → Crear dimensiones personalizadas, alcance **Evento**):
   `link_location` («Ubicación del enlace»), `service` («Servicio del formulario»), `quote_step_name` («Paso del cotizador»), `quote_solution` («Solución cotizada»), `quote_platforms` («Plataformas cotizadas»); métrica personalizada opcional `quote_step` (estándar). (`link_url` y `link_domain` ya existen como dimensiones predefinidas.)
6. **Evento clave (conversión):** solo `whatsapp_click`. Todo contacto termina en WhatsApp y el formulario y el cotizador ya lo generan:
   marcar también `contact_form_submit` o `quote_submit` contaría dos veces el mismo contacto. Se distinguen por `link_location`.

### B. Google Tag Manager
Nada que configurar. No crear etiquetas de evento (contarían doble) ni «HTML personalizado» o «JavaScript personalizado» (la CSP los bloquea).

## Verificación
- `npm run verify:analytics` (tras el build): módulo presente en todas las páginas, banner y enlace en todas, sin snippet en línea ni
  `<noscript>`; EJECUTA el módulo publicado con un DOM simulado y comprueba el orden (consent default → [update] → gtm.js → page_view →
  inyección tras `load`), el ID, que no carga en localhost/vistas previas, la CSP y que no queden frases «sin cookies/analítica».
  También dispara `nithios:quote-step`/`nithios:quote-submit`/`nithios:contact-form-submit` y comprueba los eventos empujados (solo ids
  fijos en `quote_submit`), y que `/cotizador-de-software/` declare esos eventos y `data-wa-location="cotizador"`.
- Pruebas manuales/Playwright realizadas (nov 2026): banner, aceptar/rechazar persistentes, borrado de `_ga`, `page_view` por navegación,
  `whatsapp_click`/`outbound_click`/`contact_form_submit`, foco y teclado, 0 violaciones de CSP y 0 errores de consola con el contenedor real.
- Rendimiento: gtm.js pesa ~180 KB transferidos y se carga tras `load`; Lighthouse móvil de la home 98–99 antes y 99 después (TBT 0 → ~100 ms, LCP y CLS sin cambio).
