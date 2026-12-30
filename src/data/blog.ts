/**
 * Textos del índice /blog/ y de sus categorías. Los artículos viven en src/content/blog/*.md (docs/CONTENIDO.md › Blog).
 */
import type { IconName } from '@/lib/icons';
import type { BlogCategory } from './mapa-contenido';

export const blogHub = {
  seoTitle: 'Blog de tecnología para empresas en Colombia',
  seoDescription:
    'Blog de Nithios para quienes dirigen empresas: inteligencia artificial, ciberseguridad, costos de la nube y software, explicados con fuentes y sin jerga.',
  eyebrow: 'Blog',
  title: 'Tecnología explicada para quien decide',
  titleHighlight: 'quien decide',
  intro:
    'Cada artículo responde una pregunta concreta de quienes dirigen empresas y enlaza las fuentes que consultamos, para que puedas comprobar lo que lees.',
  whatsappMessage: 'Hola Nithios, leí su blog y quiero hablar sobre la tecnología de mi empresa.',
  cta: {
    title: '¿Tienes una pregunta que no está aquí?',
    text: 'Escríbenos por WhatsApp y cuéntanos qué estás tratando de decidir. Te ayudamos a ordenar las opciones.',
  },
} as const;

export const blogCategoryInfo: Record<BlogCategory, { name: string; intro: string; icon: IconName }> = {
  ia: { name: 'Inteligencia artificial', intro: 'Cómo usarla con reglas claras y sin comprar promesas.', icon: 'spark' },
  seguridad: { name: 'Seguridad y datos', intro: 'Qué hacer antes, durante y después de un problema.', icon: 'shield' },
  operacion: { name: 'Costos y operación', intro: 'Gastar mejor y quitar trabajo repetido.', icon: 'chart' },
  direccion: { name: 'Dirección de tecnología', intro: 'Decisiones que le tocan a la gerencia, no solo a sistemas.', icon: 'briefcase' },
};
