/**
 * Visuales de las páginas de servicio: qué imagen, retrato o diagrama muestra cada una.
 *  - `hero`: junto al titular (también en el celular).
 *  - `explain`: diagrama junto a «En pocas palabras».
 *  - `shots`: capturas ampliadas en «Así se ve en la práctica».
 * Tipado por slug: un servicio nuevo sin visual es un error de `npm run check`.
 * REGLAS: las capturas son recortes de las ya publicadas en el portafolio (sin clientes, con datos de ejemplo) y siempre lo dicen;
 * los diagramas solo repiten lo que la página ya explica: sin cifras, plazos ni resultados.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '@/lib/icons';
import type { AnyServiceSlug } from './mapa-contenido';
import panelLogistica from '@/assets/visuales/panel-de-indicadores-logisticos.webp';
import planoCargue from '@/assets/visuales/plano-de-cargue-de-un-camion.webp';
import mapaRutas from '@/assets/visuales/mapa-de-rutas-y-alertas.webp';
import appConductores from '@/assets/visuales/app-de-conductores-en-el-celular.webp';
import contenedores from '@/assets/visuales/lista-de-contenedores-en-transito.webp';
import candidatos from '@/assets/visuales/candidatos-por-servicio.webp';
import juegoFin from '@/assets/portfolio/chelato-toons/chelato-toons-fin-de-partida-y-ranking.webp';
import juegoTabla from '@/assets/portfolio/chelato-toons/chelato-toons-tabla-de-puntajes-movil.webp';
import retratoFrente from '@/assets/ceo/jonathan-osorio-retrato-de-frente.jpg';
import retratoDirecto from '@/assets/ceo/jonathan-osorio-retrato-mirada-directa.jpg';

export interface Shot {
  src: ImageMetadata;
  alt: string;
  /** Título corto bajo la captura: para qué sirve la pantalla. */
  title: string;
  text: string;
  frame: 'browser' | 'phone';
  project: string;
}

const logistica = '/portafolio/plataforma-logistica-acero/';
const comercio = '/portafolio/plataforma-comercio-internacional/';
const transporte = '/portafolio/plataforma-transporte-audiovisual/';
const chelato = '/portafolio/chelato-toons/';

export const shots = {
  panelLogistica: {
    src: panelLogistica,
    alt: 'Panel logístico: pedidos pendientes, carga por despachar, vehículos, mapa de rutas y alertas del día.',
    title: 'La operación en una pantalla',
    text: 'Indicadores, mapa y alertas que piden acción.',
    frame: 'browser',
    project: logistica,
  },
  planoCargue: {
    src: planoCargue,
    alt: 'Plano de cargue de un camión: cinco pedidos ubicados por colores según el orden de entrega y el espacio libre.',
    title: 'El sistema acomoda la carga',
    text: 'Ordena los pedidos en el camión según la entrega.',
    frame: 'browser',
    project: logistica,
  },
  mapaRutas: {
    src: mapaRutas,
    alt: 'Seguimiento de rutas: lista de alertas activas junto a un mapa con la posición y las paradas de cada vehículo.',
    title: 'Avisa cuando algo se sale de la ruta',
    text: 'Cada vehículo en el mapa, con sus alertas.',
    frame: 'browser',
    project: logistica,
  },
  appConductores: {
    src: appConductores,
    alt: 'App de conductores en el celular: ruta asignada con paradas, kilos, kilómetros y el botón «Iniciar recorrido».',
    title: 'App para el equipo en campo',
    text: 'La ruta del día y un botón para empezar.',
    frame: 'phone',
    project: logistica,
  },
  contenedores: {
    src: contenedores,
    alt: 'Lista de contenedores de una plataforma de comercio: estado, ocupación, ruta y fecha estimada de llegada.',
    title: 'Cada carga, con su estado',
    text: 'Ruta, ocupación y llegada sin pedir un reporte.',
    frame: 'browser',
    project: comercio,
  },
  candidatos: {
    src: candidatos,
    alt: 'Torre de control: vehículos candidatos para un servicio, comparados por continuidad, cumplimiento y costo previsto.',
    title: 'Compara antes de asignar',
    text: 'Propone candidatos con cumplimiento y costo.',
    frame: 'browser',
    project: transporte,
  },
  juegoFin: {
    src: juegoFin,
    alt: 'Fin de partida del videojuego Chelato Toons en el celular: puntaje, posición en el ranking, nivel y derribos.',
    title: 'Videojuego para una marca',
    text: 'Se juega desde el navegador del celular.',
    frame: 'phone',
    project: chelato,
  },
  juegoTabla: {
    src: juegoTabla,
    alt: 'Ranking del videojuego Chelato Toons en el celular: jugadores ordenados por puntaje, con medallas a los tres primeros.',
    title: 'Ranking en vivo',
    text: 'La tabla de puntajes, desde el celular.',
    frame: 'phone',
    project: chelato,
  },
} as const satisfies Record<string, Shot>;
export type ShotKey = keyof typeof shots;

/** Aviso obligatorio junto a las capturas de prototipos. */
export const sampleNote = 'Pantallas de prototipos de Nithios, con datos de ejemplo.';
export const gameNote = 'App de un prototipo con datos de ejemplo y videojuego de Nithios en línea.';

export const portraits = {
  frente: {
    src: retratoFrente,
    alt: 'Retrato en blanco y negro de Jonathan Osorio, de frente, con camisa oscura y mirada directa.',
  },
  directo: {
    src: retratoDirecto,
    alt: 'Retrato en blanco y negro de Jonathan Osorio con camiseta negra, iluminado desde un lado.',
  },
} as const;

interface DiagramBase {
  /** Título visible: la idea que deja el diagrama. */
  title: string;
}
export type DiagramData =
  | (DiagramBase & { type: 'flow'; steps: { icon: IconName; title: string; text: string }[]; loop?: string })
  | (DiagramBase & {
      type: 'hub';
      top: { icon: IconName; title: string; text: string };
      center: { icon: IconName; title: string; text: string };
      bottom: { icon: IconName; title: string }[];
    })
  | (DiagramBase & { type: 'compare'; before: string; after: string; rows: { icon: IconName; before: string; after: string }[] })
  | (DiagramBase & {
      type: 'matrix';
      note: string;
      /** Ejes: por defecto impacto (vertical) y esfuerzo (horizontal). */
      yAxis?: string;
      xAxis?: string;
      quadrants: [first: Quadrant, plan: Quadrant, fill: Quadrant, drop: Quadrant];
    })
  | (DiagramBase & { type: 'paths'; question: string; options: { icon: IconName; when: string; then: string; note?: string; main?: boolean }[] })
  | (DiagramBase & { type: 'levels'; levels: { icon: IconName; title: string; text: string; note?: string; main?: boolean }[] })
  | (DiagramBase & { type: 'tiles'; tiles: { icon: IconName; title: string; text: string; main?: boolean }[] })
  | (DiagramBase & { type: 'buckets'; buckets: { tone: 'go' | 'wait' | 'stop'; icon: IconName; title: string; text: string }[] })
  | (DiagramBase & {
      type: 'iceberg';
      aboveLabel: string;
      above: { icon: IconName; title: string };
      belowLabel: string;
      below: { icon: IconName; title: string }[];
    });
export interface Quadrant {
  title: string;
  text: string;
}

export type Visual =
  | { kind: 'shots'; browser: ShotKey; phone?: ShotKey; note: string }
  | { kind: 'phones'; phones: [ShotKey, ShotKey]; note: string }
  | { kind: 'portrait'; portrait: keyof typeof portraits; caption: string }
  | { kind: 'diagram'; diagram: DiagramData };

export interface ServiceVisuals {
  hero: Visual;
  explain?: DiagramData;
  shots?: ShotKey[];
}

export const serviceVisuals: Record<AnyServiceSlug, ServiceVisuals> = {
  'consultoria-tecnologica': {
    hero: {
      kind: 'diagram',
      diagram: {
        type: 'matrix',
        title: 'Qué hacer primero',
        note: 'Así se ordenan las iniciativas: por impacto y por esfuerzo.',
        quadrants: [
          { title: 'Empezar ya', text: 'Mucho impacto, poco esfuerzo' },
          { title: 'Planear por etapas', text: 'Mucho impacto, mucho esfuerzo' },
          { title: 'Si queda tiempo', text: 'Poco impacto, poco esfuerzo' },
          { title: 'Descartar', text: 'Poco impacto, mucho esfuerzo' },
        ],
      },
    },
    explain: {
      type: 'flow',
      title: 'De la duda a la decisión',
      steps: [
        { icon: 'search', title: 'Entender', text: 'Cómo opera tu empresa hoy' },
        { icon: 'target', title: 'Priorizar', text: 'Qué duele más y qué va primero' },
        { icon: 'route', title: 'Trazar la ruta', text: 'Etapas, dependencias y criterios' },
        { icon: 'users', title: 'Adoptar', text: 'Que el equipo la use de verdad' },
      ],
    },
  },
  'desarrollo-de-software-a-medida': {
    hero: { kind: 'shots', browser: 'panelLogistica', phone: 'appConductores', note: sampleNote },
    explain: {
      type: 'compare',
      title: 'Quién se adapta a quién',
      before: 'Programa genérico',
      after: 'Software a medida',
      rows: [
        { icon: 'workflow', before: 'Cambias tu proceso para encajar', after: 'El software sigue tu proceso' },
        { icon: 'plug', before: 'Varias herramientas desconectadas', after: 'Integrado con lo que ya usas' },
        { icon: 'chart', before: 'Exportas a hojas de cálculo', after: 'Reportes a tu manera' },
      ],
    },
    shots: ['contenedores', 'candidatos', 'planoCargue'],
  },
  'cto-externo': {
    hero: { kind: 'portrait', portrait: 'directo', caption: 'CTO y líder de innovación y tecnología' },
    explain: {
      type: 'hub',
      title: 'Un responsable entre la gerencia y la tecnología',
      top: { icon: 'briefcase', title: 'Gerencia', text: 'Define los objetivos del negocio' },
      center: { icon: 'compass', title: 'CTO externo', text: 'Decide, prioriza y responde' },
      bottom: [
        { icon: 'users', title: 'Equipo' },
        { icon: 'clipboard', title: 'Proveedores' },
        { icon: 'layers', title: 'Sistemas' },
        { icon: 'shield', title: 'Seguridad' },
      ],
    },
  },
  'inteligencia-artificial-para-empresas': {
    hero: {
      kind: 'diagram',
      diagram: {
        type: 'flow',
        title: 'La IA propone. Una persona decide.',
        steps: [
          { icon: 'message', title: 'Llega una solicitud', text: 'Un correo, un formulario, un documento' },
          { icon: 'spark', title: 'La IA la lee y clasifica', text: 'Con tus datos y tus reglas' },
          { icon: 'users', title: 'Una persona revisa', text: 'Aprueba o corrige' },
          { icon: 'check-circle', title: 'Queda el registro', text: 'Para medir y mejorar' },
        ],
        loop: 'Cada corrección ayuda a ajustar el sistema',
      },
    },
    explain: {
      type: 'compare',
      title: 'Una herramienta suelta o un proceso que cambia',
      before: 'IA suelta',
      after: 'IA en el proceso',
      rows: [
        { icon: 'users', before: 'Cada quien la usa a su modo', after: 'Con un objetivo medible' },
        { icon: 'database', before: 'Se copian y pegan datos', after: 'Conectada, con permisos' },
        { icon: 'shield', before: 'Nadie responde por los errores', after: 'Un responsable revisa' },
      ],
    },
  },
  'automatizacion-de-procesos': {
    hero: { kind: 'shots', browser: 'planoCargue', note: sampleNote },
    explain: {
      type: 'compare',
      title: 'El dato se escribe una sola vez',
      before: 'A mano',
      after: 'Automatizado',
      rows: [
        { icon: 'cart', before: 'Copiar el pedido al inventario', after: 'El pedido aparece solo' },
        { icon: 'clipboard', before: 'Perseguir la aprobación', after: 'Aprobada, pasa a contabilidad' },
        { icon: 'truck', before: 'Responder «¿dónde va?»', after: 'El cliente recibe el aviso' },
      ],
    },
    shots: ['mapaRutas', 'candidatos'],
  },
  'desarrollo-de-aplicaciones-moviles': {
    hero: { kind: 'phones', phones: ['appConductores', 'juegoFin'], note: gameNote },
    explain: {
      type: 'flow',
      title: 'De la idea a la tienda de aplicaciones',
      steps: [
        { icon: 'target', title: 'Definir', text: 'Para quién es y qué resuelve' },
        { icon: 'phone', title: 'Diseñar', text: 'Pantallas que se prueban antes' },
        { icon: 'code', title: 'Construir', text: 'Por entregas que revisas' },
        { icon: 'globe', title: 'Publicar', text: 'En las tiendas o dentro de tu empresa' },
      ],
    },
    shots: ['appConductores', 'juegoFin', 'juegoTabla'],
  },
  'desarrollo-de-plataformas-web': {
    hero: { kind: 'shots', browser: 'contenedores', note: sampleNote },
    explain: {
      type: 'hub',
      title: 'Todos ven lo mismo, cada uno con su permiso',
      top: { icon: 'users', title: 'Tu equipo', text: 'Entra desde cualquier navegador' },
      center: { icon: 'browser', title: 'Plataforma web', text: 'Una sola versión de la información' },
      bottom: [
        { icon: 'lock', title: 'Roles' },
        { icon: 'workflow', title: 'Flujos' },
        { icon: 'chart', title: 'Reportes' },
        { icon: 'plug', title: 'Integraciones' },
      ],
    },
    shots: ['panelLogistica', 'candidatos', 'mapaRutas'],
  },
  'modernizacion-de-sistemas': {
    hero: {
      kind: 'diagram',
      diagram: {
        type: 'flow',
        title: 'Por etapas, sin apagar la operación',
        steps: [
          { icon: 'search', title: 'Diagnosticar', text: 'Qué hace y qué reglas guarda' },
          { icon: 'layers', title: 'Renovar una parte', text: 'Con plan para volver atrás' },
          { icon: 'workflow', title: 'Convivir y comparar', text: 'El nuevo y el anterior, a la vez' },
          { icon: 'check-circle', title: 'Retirar lo anterior', text: 'Cuando la parte nueva ya opera' },
        ],
        loop: 'Se repite con la siguiente parte',
      },
    },
    explain: {
      type: 'compare',
      title: 'Lo que cambia para tu empresa',
      before: 'Sistema heredado',
      after: 'Sistema renovado',
      rows: [
        { icon: 'key', before: 'Depende de una persona', after: 'Documentado para cualquiera' },
        { icon: 'plug', before: 'No se conecta con nada', after: 'Se integra con otros sistemas' },
        { icon: 'code', before: 'Cada cambio da miedo', after: 'Los cambios se prueban antes' },
      ],
    },
  },
  'miembro-de-junta-directiva-tecnologia': {
    hero: { kind: 'portrait', portrait: 'frente', caption: 'Candidato de Nithios para tu junta directiva' },
    explain: {
      type: 'hub',
      title: 'Criterio tecnológico dentro de la junta',
      top: { icon: 'briefcase', title: 'Junta directiva', text: 'Aprueba y supervisa' },
      center: { icon: 'award', title: 'Miembro con enfoque tecnológico', text: 'Pregunta, alerta y verifica' },
      bottom: [
        { icon: 'chart', title: 'Inversión' },
        { icon: 'shield', title: 'Riesgo' },
        { icon: 'spark', title: 'IA' },
        { icon: 'clipboard', title: 'Proyectos' },
      ],
    },
  },
  'asesoria-tecnologica-para-emprendimientos': {
    hero: {
      kind: 'diagram',
      diagram: {
        type: 'flow',
        title: 'Construye lo mínimo que necesitas comprobar',
        steps: [
          { icon: 'sparkle', title: 'Idea', text: 'Qué problema resuelve y para quién' },
          { icon: 'search', title: 'Supuestos', text: 'Qué hay que comprobar primero' },
          { icon: 'target', title: 'Primer producto', text: 'Solo lo esencial' },
          { icon: 'chart', title: 'Uso real', text: 'Lo que aprendes decide qué sigue' },
        ],
        loop: 'Y vuelves a decidir con información',
      },
    },
    explain: {
      type: 'compare',
      title: 'Dónde se va el presupuesto',
      before: 'Todo de una vez',
      after: 'Por etapas',
      rows: [
        { icon: 'layers', before: 'Muchas funciones que nadie pidió', after: 'Lo esencial, bien hecho' },
        { icon: 'clipboard', before: 'Cotizaciones que no se comparan', after: 'Un mismo brief para todos' },
        { icon: 'key', before: 'Sin control de lo que pagaste', after: 'Código y cuentas a tu nombre' },
      ],
    },
  },
};
