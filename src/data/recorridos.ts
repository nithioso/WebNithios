/**
 * Recorridos comerciales: qué servicio va antes, junto o después de otro (venta cruzada y ampliación).
 * FUENTE ÚNICA de esos textos; los slugs están tipados y una página inexistente se omite sin error.
 *  - serviceJourneys → ServicePageContent (bloque «Antes, durante y después»).
 *  - routes          → /servicios/ (ServiceRoutes).
 *  - needs           → home, /contacto/ (NeedsList).
 *  - leadershipServices → /jonathan-osorio/.
 *  - guideOffers     → tarjeta a mitad de cada guía (OfferInline).
 *  - blogOffers      → tarjeta a mitad de cada artículo del blog (OfferInline).
 *  - faqCategoryLinks → lateral de /preguntas-frecuentes/.
 * Regla: cada texto explica POR QUÉ conviene el siguiente paso y no promete resultados, plazos ni precios.
 */
import type { IconName } from '@/lib/icons';
import type { AnyServiceSlug, BlogSlug, GuideSlug, ServicePageSlug } from './mapa-contenido';
import type { FaqCategory } from './faqs';

export type JourneyMoment = 'antes' | 'junto' | 'despues';

export const journeyLabels: Record<JourneyMoment, string> = {
  antes: 'Antes',
  junto: 'Al mismo tiempo',
  despues: 'Después',
};

export interface JourneyStep {
  moment: JourneyMoment;
  service: AnyServiceSlug;
  text: string;
}

export const journeySection = {
  eyebrow: 'Servicios que se complementan',
  title: 'Antes, durante y después',
  intro: 'Puedes contratar este servicio solo. Si tu necesidad es más amplia, así se conecta con los demás.',
  moreLabel: 'También puede interesarte',
} as const;

export const serviceJourneys: Record<ServicePageSlug, readonly JourneyStep[]> = {
  'cto-externo': [
    {
      moment: 'antes',
      service: 'consultoria-tecnologica',
      text: 'Si todavía no sabes cómo están tus sistemas, un diagnóstico te muestra qué decisiones necesitan dirección continua y cuáles se resuelven una sola vez.',
    },
    {
      moment: 'junto',
      service: 'desarrollo-de-software-a-medida',
      text: 'Cuando la hoja de ruta incluye construir software, el desarrollo avanza con alguien que cuida la arquitectura, las prioridades y la calidad de cada entrega.',
    },
    {
      moment: 'despues',
      service: 'miembro-de-junta-directiva-tecnologia',
      text: 'Cuando la tecnología pasa a ser tema de gobierno, el mismo criterio puede llegar a la junta directiva para revisar inversiones y riesgos.',
    },
  ],
  'miembro-de-junta-directiva-tecnologia': [
    {
      moment: 'antes',
      service: 'consultoria-tecnologica',
      text: 'Un diagnóstico le da a la junta una base común: qué sistemas sostienen la operación, qué riesgos existen y qué inversiones están pendientes.',
    },
    {
      moment: 'junto',
      service: 'cto-externo',
      text: 'La junta orienta y supervisa. Si la administración no tiene quién lidere la ejecución, un CTO externo puede llevar las decisiones a la práctica.',
    },
    {
      moment: 'despues',
      service: 'inteligencia-artificial-para-empresas',
      text: 'Cuando la junta define su postura frente a la IA, el siguiente paso es probarla en un proceso concreto, con límites y responsables claros.',
    },
  ],
  'asesoria-tecnologica-para-emprendimientos': [
    {
      moment: 'junto',
      service: 'desarrollo-de-aplicaciones-moviles',
      text: 'Si tu usuario necesita el producto en el celular, la primera versión puede construirse como app con el alcance que definiste en la asesoría.',
    },
    {
      moment: 'junto',
      service: 'desarrollo-de-plataformas-web',
      text: 'Si tu producto se usa desde el navegador, una plataforma web te permite empezar por el flujo principal y ampliarla cuando haya uso real.',
    },
    {
      moment: 'despues',
      service: 'cto-externo',
      text: 'Cuando el producto ya tiene usuarios y crecen las decisiones técnicas, un CTO externo te acompaña de forma continua sin sumar un cargo de planta.',
    },
  ],
  'inteligencia-artificial-para-empresas': [
    {
      moment: 'antes',
      service: 'automatizacion-de-procesos',
      text: 'Muchas tareas se resuelven con reglas claras y sistemas conectados. Ordenar el proceso primero muestra dónde hace falta IA y dónde no.',
    },
    {
      moment: 'junto',
      service: 'modernizacion-de-sistemas',
      text: 'La IA depende de los datos que recibe. Si están encerrados en un sistema antiguo, conviene abrirlos y ordenarlos mientras avanza el piloto.',
    },
    {
      moment: 'despues',
      service: 'cto-externo',
      text: 'Cuando la IA entra en varios procesos, alguien debe decidir qué se amplía, qué se detiene y cómo se controlan los datos y los costos.',
    },
  ],
  'automatizacion-de-procesos': [
    {
      moment: 'antes',
      service: 'consultoria-tecnologica',
      text: 'Si hay muchos procesos candidatos, un diagnóstico te ayuda a escoger el primero según el tiempo que consume, los errores que genera y su dificultad.',
    },
    {
      moment: 'junto',
      service: 'desarrollo-de-plataformas-web',
      text: 'Cuando el proceso no tiene un sistema donde vivir, una plataforma web reúne la información, los responsables y los estados en un solo lugar.',
    },
    {
      moment: 'despues',
      service: 'inteligencia-artificial-para-empresas',
      text: 'Con el proceso ordenado y los datos conectados, la IA puede ayudar en lo que las reglas no cubren: leer documentos, clasificar o resumir.',
    },
  ],
  'modernizacion-de-sistemas': [
    {
      moment: 'antes',
      service: 'consultoria-tecnologica',
      text: 'Antes de tocar un sistema crítico conviene saber qué depende de él. El diagnóstico define qué conservar, qué reemplazar y en qué orden.',
    },
    {
      moment: 'junto',
      service: 'automatizacion-de-procesos',
      text: 'Renovar el sistema es buen momento para eliminar pasos manuales que solo existían por sus limitaciones, en vez de copiarlos al nuevo.',
    },
    {
      moment: 'despues',
      service: 'inteligencia-artificial-para-empresas',
      text: 'Con datos accesibles e integraciones al día, puedes evaluar casos de IA que antes no eran viables por la antigüedad del sistema.',
    },
  ],
  'desarrollo-de-aplicaciones-moviles': [
    {
      moment: 'antes',
      service: 'asesoria-tecnologica-para-emprendimientos',
      text: 'Si la app es tu nuevo negocio, define primero qué debes validar. Así la primera versión incluye lo necesario para aprender y nada más.',
    },
    {
      moment: 'junto',
      service: 'desarrollo-de-plataformas-web',
      text: 'La mayoría de las apps de empresa necesitan un panel para administrar usuarios, contenidos y reportes. Conviene diseñar ambos como un solo producto.',
    },
    {
      moment: 'despues',
      service: 'automatizacion-de-procesos',
      text: 'Lo que tu equipo o tus usuarios registran en la app puede iniciar tareas, avisos y actualizaciones en tus demás sistemas.',
    },
  ],
  'desarrollo-de-plataformas-web': [
    {
      moment: 'antes',
      service: 'consultoria-tecnologica',
      text: 'Si dudas entre comprar un software o construirlo, la consultoría compara las opciones con tu operación antes de que inviertas en desarrollo.',
    },
    {
      moment: 'junto',
      service: 'desarrollo-de-aplicaciones-moviles',
      text: 'Si parte de tu equipo trabaja en campo, una app conectada a la plataforma evita que la información se digite dos veces.',
    },
    {
      moment: 'despues',
      service: 'inteligencia-artificial-para-empresas',
      text: 'Con la operación registrada en un solo lugar, puedes probar IA para consultar información, clasificar solicitudes o preparar reportes.',
    },
  ],
};

/* ---------------- Rutas completas (/servicios/) ---------------- */

export interface Route {
  title: string;
  text: string;
  steps: readonly { service: AnyServiceSlug; text: string }[];
}

export const routesSection = {
  eyebrow: 'Rutas combinadas',
  title: 'Servicios que rinden más juntos.',
  intro: 'Cada servicio funciona por separado. Estas rutas muestran cómo se encadenan cuando la necesidad es más amplia, y puedes detenerte en cualquier paso.',
} as const;

export const routes: readonly Route[] = [
  {
    title: 'Ordenar la tecnología de la empresa',
    text: 'Para empresas con varios sistemas, proveedores y decisiones sin dueño.',
    steps: [
      { service: 'consultoria-tecnologica', text: 'Diagnóstico y hoja de ruta' },
      { service: 'cto-externo', text: 'Dirección continua de la ejecución' },
      { service: 'miembro-de-junta-directiva-tecnologia', text: 'Criterio tecnológico en la junta' },
    ],
  },
  {
    title: 'Lanzar un producto digital',
    text: 'Para fundadores y empresas que quieren crear un producto propio.',
    steps: [
      { service: 'asesoria-tecnologica-para-emprendimientos', text: 'Qué construir y validar primero' },
      { service: 'desarrollo-de-aplicaciones-moviles', text: 'Primera versión para el celular' },
      { service: 'desarrollo-de-plataformas-web', text: 'Panel y versión de escritorio' },
    ],
  },
  {
    title: 'Quitarle trabajo manual al equipo',
    text: 'Para operaciones que dependen de hojas de cálculo, correos y chats.',
    steps: [
      { service: 'automatizacion-de-procesos', text: 'Tareas repetitivas y sistemas conectados' },
      { service: 'desarrollo-de-plataformas-web', text: 'Un solo lugar para la operación' },
      { service: 'inteligencia-artificial-para-empresas', text: 'IA donde las reglas no alcanzan' },
    ],
  },
  {
    title: 'Renovar un sistema antiguo',
    text: 'Para empresas que dependen de un software difícil de mantener.',
    steps: [
      { service: 'consultoria-tecnologica', text: 'Qué conservar y qué reemplazar' },
      { service: 'modernizacion-de-sistemas', text: 'Renovación por etapas' },
      { service: 'automatizacion-de-procesos', text: 'Integraciones y menos pasos manuales' },
    ],
  },
];

/* ---------------- Necesidad → servicio (home, contacto) ---------------- */

export const needsSection = {
  title: '¿Qué necesitas resolver?',
  intro: 'Elige la situación que más se parece a la tuya y ve directo al servicio.',
} as const;

export const needs: readonly { need: string; service: ServicePageSlug }[] = [
  { need: 'Nadie lidera la tecnología de mi empresa', service: 'cto-externo' },
  { need: 'La junta decide sobre tecnología sin un experto', service: 'miembro-de-junta-directiva-tecnologia' },
  { need: 'Tengo una idea de negocio y no sé qué construir', service: 'asesoria-tecnologica-para-emprendimientos' },
  { need: 'Quiero usar inteligencia artificial con criterio', service: 'inteligencia-artificial-para-empresas' },
  { need: 'Mi equipo repite tareas manuales todos los días', service: 'automatizacion-de-procesos' },
  { need: 'Dependemos de un sistema viejo que frena todo', service: 'modernizacion-de-sistemas' },
  { need: 'Necesito una app para clientes o equipo en campo', service: 'desarrollo-de-aplicaciones-moviles' },
  { need: 'La operación vive en hojas de cálculo', service: 'desarrollo-de-plataformas-web' },
];

/* ---------------- Formas de trabajar con Nithios (/jonathan-osorio/) ---------------- */

export const leadershipSection = {
  eyebrow: 'Trabajemos juntos',
  title: 'Cómo sumar esta experiencia a tu empresa.',
  intro: 'Nithios, la empresa que dirige Jonathan, ofrece distintas formas de acompañarte según la etapa y la decisión que tienes por delante.',
} as const;

export const leadershipServices: readonly { service: AnyServiceSlug; eyebrow: string; text: string }[] = [
  {
    service: 'miembro-de-junta-directiva-tecnologia',
    eyebrow: 'Para juntas directivas',
    text: 'Jonathan como miembro independiente, asesor permanente, integrante de un comité de tecnología o en sesiones puntuales.',
  },
  {
    service: 'cto-externo',
    eyebrow: 'Para la gerencia',
    text: 'Dirección de tecnología a tiempo parcial para decidir qué construir, con quién y en qué orden, sin un cargo de planta.',
  },
  {
    service: 'consultoria-tecnologica',
    eyebrow: 'Para ordenar decisiones',
    text: 'Diagnóstico de procesos y sistemas, con una hoja de ruta que prioriza qué adoptar, qué construir y qué dejar para después.',
  },
  {
    service: 'asesoria-tecnologica-para-emprendimientos',
    eyebrow: 'Para fundadores',
    text: 'Criterio técnico para definir la primera versión de tu producto antes de comprometer el presupuesto en desarrollo.',
  },
];

/* ---------------- Tarjeta a mitad de guía ---------------- */

export interface GuideOffer {
  service: AnyServiceSlug;
  title: string;
  text: string;
  icon: IconName;
  /** Añade el enlace al cotizador (intención de presupuesto o de construir). */
  quote?: boolean;
}

export const guideOffers: Record<GuideSlug, GuideOffer> = {
  'cuanto-cuesta-desarrollar-software-a-medida-en-colombia': {
    service: 'desarrollo-de-software-a-medida',
    icon: 'clipboard',
    title: 'Describe tu proyecto antes de pedir precio',
    text: 'El cotizador te guía con preguntas y arma un resumen claro. Lo envías por WhatsApp y la conversación empieza con contexto.',
    quote: true,
  },
  'software-a-medida-vs-software-empaquetado': {
    service: 'consultoria-tecnologica',
    icon: 'compass',
    title: '¿Comprar o construir? Compáralo con tu operación',
    text: 'En la consultoría revisamos tus procesos y tus sistemas actuales para que la decisión parta de tu caso y no de una lista genérica.',
  },
  'que-es-un-cto-externo': {
    service: 'cto-externo',
    icon: 'briefcase',
    title: 'Dirección de tecnología, a la medida de tu etapa',
    text: 'Conoce qué decisiones asume un CTO externo, qué entregables recibes y en qué casos no te conviene contratarlo.',
  },
  'como-empezar-con-inteligencia-artificial-en-tu-empresa': {
    service: 'inteligencia-artificial-para-empresas',
    icon: 'sparkle',
    title: 'Elige un primer caso de IA que valga la pena',
    text: 'Te ayudamos a encontrar un proceso apto, probarlo con tus datos y decidir con evidencia si conviene ampliarlo.',
  },
  'como-elegir-una-empresa-de-desarrollo-de-software-en-colombia': {
    service: 'desarrollo-de-software-a-medida',
    icon: 'clipboard',
    title: 'Pide propuestas que puedas comparar',
    text: 'Un mismo resumen para todos los proveedores hace comparables las respuestas. El cotizador te ayuda a redactarlo.',
    quote: true,
  },
  'transformacion-digital-para-pymes-por-donde-empezar': {
    service: 'automatizacion-de-procesos',
    icon: 'workflow',
    title: 'Empieza por un proceso que duela',
    text: 'Automatizar una tarea repetitiva suele ser un primer paso acotado: se entiende, se prueba y deja aprendizajes para el siguiente.',
  },
  'que-es-un-cto': {
    service: 'cto-externo',
    icon: 'briefcase',
    title: '¿Necesitas un CTO, pero no de planta?',
    text: 'Con un CTO externo cuentas con dirección de tecnología a tiempo parcial, enfocada en las decisiones que tu empresa tiene pendientes.',
  },
  'cuanto-cuesta-desarrollar-una-app-en-colombia': {
    service: 'desarrollo-de-aplicaciones-moviles',
    icon: 'clipboard',
    title: 'Aterriza tu app en un resumen',
    text: 'Responde unas preguntas sobre usuarios, funciones e integraciones y envía el resumen por WhatsApp para conversar sobre tu caso.',
    quote: true,
  },
  'como-publicar-y-distribuir-una-app-movil': {
    service: 'desarrollo-de-aplicaciones-moviles',
    icon: 'phone',
    title: 'De la idea a las tiendas, con un solo equipo',
    text: 'Diseñamos y desarrollamos la app, preparamos su publicación en las tiendas y acompañamos su evolución.',
  },
  'producto-minimo-viable-que-construir-primero': {
    service: 'asesoria-tecnologica-para-emprendimientos',
    icon: 'target',
    title: 'Define tu primera versión con criterio técnico',
    text: 'Revisamos tu idea contigo para decidir qué construir, qué validar sin código y qué dejar para después.',
  },
  'como-evaluar-la-tecnologia-de-tu-empresa': {
    service: 'consultoria-tecnologica',
    icon: 'search',
    title: '¿Prefieres una mirada externa?',
    text: 'En la consultoría revisamos procesos, sistemas y riesgos contigo, y ordenamos los hallazgos en una hoja de ruta.',
  },
  'preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva': {
    service: 'miembro-de-junta-directiva-tecnologia',
    icon: 'shield',
    title: 'Lleva criterio tecnológico a tu junta',
    text: 'Jonathan Osorio puede acompañarla como miembro independiente, asesor permanente, en un comité de tecnología o en sesiones puntuales.',
  },
};

/* ---------------- Lateral de preguntas frecuentes ---------------- */

export const faqCategoryLinks: Record<FaqCategory, readonly { label: string; href: string }[]> = {
  general: [
    { label: 'Conoce a Jonathan Osorio, CEO y Fundador', href: '/jonathan-osorio/' },
    { label: 'Ver todos los servicios', href: '/servicios/' },
    { label: 'Explorar el portafolio', href: '/portafolio/' },
  ],
  consultoria: [
    { label: 'Consultoría tecnológica', href: '/servicios/consultoria-tecnologica/' },
    { label: 'CTO externo', href: '/servicios/cto-externo/' },
    { label: 'Guía: cómo evaluar la tecnología de tu empresa', href: '/guias/como-evaluar-la-tecnologia-de-tu-empresa/' },
  ],
  desarrollo: [
    { label: 'Desarrollo de software a medida', href: '/servicios/desarrollo-de-software-a-medida/' },
    { label: 'Plataformas web a medida', href: '/servicios/desarrollo-de-plataformas-web/' },
    { label: 'Aplicaciones móviles', href: '/servicios/desarrollo-de-aplicaciones-moviles/' },
  ],
  proceso: [
    { label: 'Usar el cotizador de software', href: '/cotizador-de-software/' },
    { label: 'Guía: cómo elegir una empresa de desarrollo', href: '/guias/como-elegir-una-empresa-de-desarrollo-de-software-en-colombia/' },
    { label: 'Ir a la página de contacto', href: '/contacto/' },
  ],
};

/**
 * Tarjeta a mitad de cada artículo del blog. Parcial a propósito: «qué hacer si hackean tu empresa» no lleva,
 * porque quien lo lee puede estar en plena emergencia.
 */
export const blogOffers: Partial<Record<BlogSlug, GuideOffer>> = {
  'politica-de-uso-de-ia-en-la-empresa': {
    service: 'inteligencia-artificial-para-empresas',
    icon: 'spark',
    title: '¿Ya sabes qué usos vale la pena aprobar?',
    text: 'Te ayudamos a elegir los casos de uso con más sentido para tu operación y a definir con qué datos y qué controles se usan.',
  },
  'agentes-de-ia-en-la-empresa': {
    service: 'automatizacion-de-procesos',
    icon: 'workflow',
    title: 'Quizá no necesitas un agente',
    text: 'Si tu proceso sigue siempre los mismos pasos, una automatización suele ser más simple y predecible. Revisamos contigo cuál de los dos caminos encaja.',
  },
  'fraude-del-ceo-y-deepfakes': {
    service: 'consultoria-tecnologica',
    icon: 'shield',
    title: 'Revisa los controles antes de necesitarlos',
    text: 'Miramos accesos, correo, continuidad y responsables, y te decimos qué corregir primero.',
  },
  'proteccion-de-datos-en-tu-software': {
    service: 'modernizacion-de-sistemas',
    icon: 'layers',
    title: '¿Tu sistema no puede cumplir lo que promete tu política?',
    text: 'Muchas veces no hay que cambiarlo todo: se interviene la parte que guarda y muestra los datos personales, y se avanza por etapas.',
  },
  'por-que-sube-la-factura-de-la-nube': {
    service: 'consultoria-tecnologica',
    icon: 'chart',
    title: '¿Nadie puede explicar tu factura?',
    text: 'Revisamos qué estás pagando, quién lo usa y qué se puede ajustar sin poner en riesgo la operación.',
  },
  'cuando-dejar-excel': {
    service: 'desarrollo-de-plataformas-web',
    icon: 'browser',
    title: 'Tu archivo ya es medio proyecto',
    text: 'Una hoja que el equipo usa a diario muestra qué necesita el sistema. Partimos de ahí para definir una primera versión.',
    quote: true,
  },
  'integrar-facturacion-electronica-con-tu-software': {
    service: 'automatizacion-de-procesos',
    icon: 'plug',
    title: 'Que nadie vuelva a digitar una factura',
    text: 'Conectamos tu sistema de ventas con el resto de la operación, incluido qué pasa cuando una conexión falla.',
  },
  'deuda-tecnica-explicada-para-gerentes': {
    service: 'modernizacion-de-sistemas',
    icon: 'layers',
    title: 'Renovar por partes, sin detener la operación',
    text: 'Identificamos qué partes del sistema te frenan de verdad y proponemos un orden para reemplazarlas.',
  },
  'indicadores-de-tecnologia-para-la-gerencia': {
    service: 'cto-externo',
    icon: 'target',
    title: '¿Quién responde por estos números?',
    text: 'Un CTO externo define los indicadores, los mide y los traduce en decisiones para la gerencia, sin una contratación de planta.',
  },
  'due-diligence-tecnologica': {
    service: 'consultoria-tecnologica',
    icon: 'search',
    title: 'Una mirada independiente antes de firmar',
    text: 'Evaluamos los sistemas, los riesgos y los costos por venir, y te lo explicamos en lenguaje de negocio.',
  },
  'de-quien-es-el-software-y-como-registrarlo': {
    service: 'desarrollo-de-software-a-medida',
    icon: 'code',
    title: '¿Vas a contratar un desarrollo?',
    text: 'Ordena primero qué necesitas. Con un resumen claro puedes pedir propuestas comparables, a nosotros o a cualquier otro proveedor.',
    quote: true,
  },
};
