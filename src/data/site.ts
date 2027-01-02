/**
 * Datos globales del sitio. Fuente única de verdad para nombre, URL,
 * contacto (WhatsApp), navegación y cobertura.
 * REGLA: no agregar correos, direcciones, redes ni cifras que no estén confirmados.
 */

export const site = {
  name: 'Nithios',
  url: 'https://nithios.com',
  domain: 'nithios.com',
  lang: 'es-CO',
  locale: 'es_CO',
  country: 'Colombia',
  countryCode: 'CO',
  tagline: 'Consultoría tecnológica y desarrollo de software a medida en Colombia',
  description:
    'Nithios es una empresa de tecnología colombiana: consultoría tecnológica para adoptar tecnología y mejorar procesos, y desarrollo de software a medida con nuevas tecnologías.',
  /** Imagen Open Graph por defecto (1200×630) en /public. */
  defaultOgImage: '/og-default.png',
  /** Texto alternativo de og-default.png (qué muestra la imagen). */
  defaultOgImageAlt:
    'Logo de Nithios, «Consultoría tecnológica y software a medida» en dorado sobre negro y el botón Hablemos por WhatsApp',
  themeColor: '#000000',
  /**
   * Contenedor de Google Tag Manager (docs/ANALITICA.md). Vacío ⇒ no se carga GTM, no hay banner de cookies
   * ni enlace «Preferencias de cookies». Solo se carga en los hosts de `analyticsHosts` (nunca en localhost ni vistas previas).
   */
  gtmId: 'GTM-TQBGPNW3',
  /** ID de medición de GA4 que carga ese contenedor: destino de los eventos propios (src/scripts/analytics.ts › track). */
  ga4Id: 'G-JF8YP2TR0V',
  analyticsHosts: ['nithios.com', 'www.nithios.com'],
  founder: 'Jonathan Osorio',
  whatsapp: {
    /** Formato E.164 sin '+', usado por wa.me */
    number: '573053027559',
    e164: '+573053027559',
    display: '+57 305 302 7559',
    defaultMessage: 'Hola Nithios, quiero hablar sobre un proyecto de tecnología para mi empresa.',
  },
  /**
   * Correo público de @nithios.com y enlace https de la agenda. Vacíos ⇒ no se muestran en ninguna parte.
   * Al llenarlos aparecen en /contacto/, footer, política, JSON-LD y llms-full.txt; public/llms.txt se edita a mano
   * (`verify:seo` avisa). Nunca un correo personal ni de otro dominio.
   */
  email: '' as string,
  bookingUrl: '' as string,
} as const;

/**
 * Perfiles oficiales de la marca, abiertos por el usuario (dic 2026). Alimentan el footer, `organization().sameAs` y /llms-full.txt.
 * Solo URL confirmadas. Facebook aún no tiene nombre de usuario: si lo crea, cambiar aquí y en public/llms.txt.
 */
export const socialProfiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nithios' },
  { label: 'Instagram', href: 'https://www.instagram.com/somosnithios/' },
  { label: 'Facebook', href: 'https://www.facebook.com/people/Nithios/61597985982227/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@Nithios' },
] as const;

/** Textos por defecto de la franja de redes (SocialLinks variant="band"). */
export const socialBand = {
  title: 'Sigue a Nithios',
  text: 'Encuéntranos en nuestras redes oficiales. Para hablar de tu proyecto, el canal directo es WhatsApp.',
} as const;

/** Canales de contacto publicados, en orden. Correo y agenda solo si tienen dato en `site`. */
export const contactChannels: { id: 'whatsapp' | 'email' | 'booking'; label: string; text: string; href: string }[] = [
  { id: 'whatsapp', label: 'WhatsApp', text: site.whatsapp.display, href: `https://wa.me/${site.whatsapp.number}` },
  ...(site.email ? [{ id: 'email' as const, label: 'Correo', text: site.email, href: `mailto:${site.email}` }] : []),
  ...(site.bookingUrl ? [{ id: 'booking' as const, label: 'Agenda', text: 'Agendar una reunión', href: site.bookingUrl }] : []),
];

/**
 * Genera un enlace de WhatsApp con mensaje prellenado y codificado.
 * @example waLink('Hola, quiero una consultoría tecnológica')
 */
export function waLink(message: string = site.whatsapp.defaultMessage): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Construye la URL absoluta canónica de una ruta interna ('/servicios/' → 'https://nithios.com/servicios/'). */
export function absoluteUrl(path: string = '/'): string {
  return new URL(path, site.url).toString();
}

export interface NavItem {
  label: string;
  href: string;
  /** Texto descriptivo opcional para lectores de pantalla o menús enriquecidos. */
  description?: string;
}

/** Navegación principal (Header y menú móvil). */
/** Botón secundario hacia el cotizador (CtaBand de home, /servicios/, /contacto/, desarrollo y guías de costo). */
export const quoteToolLink = { label: 'Usar el cotizador', href: '/cotizador-de-software/' } as const;

export const nav: NavItem[] = [
  { label: 'Servicios', href: '/servicios/', description: 'Consultoría tecnológica y desarrollo a medida' },
  { label: 'Portafolio', href: '/portafolio/', description: 'Plataformas y aplicaciones desarrolladas' },
  { label: 'Guías', href: '/guias/', description: 'Guías para decidir mejor sobre tecnología' },
  { label: 'Blog', href: '/blog/', description: 'Respuestas concretas sobre IA, seguridad, costos y software' },
  { label: 'Fundador', href: '/jonathan-osorio/', description: 'Jonathan Osorio, CEO y Fundador' },
  { label: 'Preguntas', href: '/preguntas-frecuentes/', description: 'Respuestas claras antes de empezar' },
  { label: 'Contacto', href: '/contacto/', description: 'Hablemos por WhatsApp' },
];

/** Enlaces legales / secundarios (Footer). */
export const legalNav: NavItem[] = [
  { label: 'Política de privacidad', href: '/politica-de-privacidad/' },
];

/** Ciudades que se mencionan de forma natural. Cobertura: toda Colombia, atención remota. */
export const cities = [
  'Bogotá',
  'Medellín',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Cartagena',
  'Pereira',
] as const;

export type City = (typeof cities)[number];

/** Texto estándar de cobertura (dirección desde Medellín, cobertura nacional remota). */
export const coverage = {
  short: 'Atención remota en toda Colombia',
  long: `Trabajamos desde Medellín y atendemos de forma remota a empresas de toda Colombia: ${cities.join(', ')} y cualquier otra ciudad.`,
} as const;
