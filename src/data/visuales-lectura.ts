/**
 * Diagrama de cada guía y artículo publicado, y la miniatura de su tarjeta (CardArt).
 *  - `at`: id del h2 tras cuyo primer párrafo va el diagrama ('start' = antes del primer h2).
 *  - `replaces`: la tabla o lista que sigue se dibuja como diagrama en vez de repetirse (el Markdown no cambia: /llms-full.txt la conserva).
 *    Úsalo solo si el diagrama contiene la misma información.
 *  - `accent`: tema de software → color de acento; sin él, dorado (criterio y dirección).
 * REGLA: el diagrama solo repite lo que el texto ya dice. Una guía nueva sin entrada es un error de `npm run check`; un artículo publicado sin entrada, de build.
 */
import type { BlogSlug, GuideSlug } from './mapa-contenido';
import type { DiagramData } from './visuales';

export interface ReadingVisual {
  at: string;
  replaces?: 'table' | 'ul' | 'ol';
  accent?: boolean;
  diagram: DiagramData;
}

export const guideVisuals: Record<GuideSlug, ReadingVisual> = {
  'cuanto-cuesta-desarrollar-software-a-medida-en-colombia': {
    at: 'costos-que-no-aparecen-en-la-primera-cotización',
    accent: true,
    diagram: {
      type: 'iceberg',
      title: 'La cotización es solo la punta',
      aboveLabel: 'Lo que suele verse',
      above: { icon: 'code', title: 'Construcción del software' },
      belowLabel: 'Lo que viene después',
      below: [
        { icon: 'globe', title: 'Infraestructura' },
        { icon: 'plug', title: 'Servicios de terceros' },
        { icon: 'phone', title: 'Tiendas de aplicaciones' },
        { icon: 'shield', title: 'Mantenimiento' },
        { icon: 'sparkle', title: 'Evolución' },
      ],
    },
  },
  'software-a-medida-vs-software-empaquetado': {
    at: 'qué-diferencia-hay-entre-software-a-medida-y-empaquetado',
    accent: true,
    diagram: {
      type: 'paths',
      title: 'Tres situaciones, tres caminos',
      question: '¿Cómo es el proceso que quieres resolver?',
      options: [
        { icon: 'grid', when: 'Es estándar', then: 'Software empaquetado' },
        { icon: 'target', when: 'Es lo que te diferencia', then: 'Software a medida' },
        { icon: 'plug', when: 'Tiene de los dos', then: 'Combinar e integrar' },
      ],
    },
  },
  'que-es-un-cto-externo': {
    at: 'cto-externo-cto-de-planta-consultor-y-proveedor-en-qué-se-diferencian',
    diagram: {
      type: 'paths',
      title: 'A quién llamar según lo que te falta',
      question: '¿Qué necesita hoy tu empresa?',
      options: [
        { icon: 'compass', when: 'Dirección, con dedicación parcial', then: 'CTO externo', main: true },
        { icon: 'briefcase', when: 'Dirección de tiempo completo', then: 'CTO de planta' },
        { icon: 'search', when: 'Un diagnóstico puntual', then: 'Consultor' },
        { icon: 'code', when: 'Alguien que construya', then: 'Proveedor de desarrollo' },
      ],
    },
  },
  'como-empezar-con-inteligencia-artificial-en-tu-empresa': {
    at: 'por-dónde-empezar-con-inteligencia-artificial',
    accent: true,
    diagram: {
      type: 'flow',
      title: 'El recorrido completo, en cinco pasos',
      steps: [
        { icon: 'clipboard', title: 'Inventario y reglas', text: 'Qué se usa hoy y una política sencilla' },
        { icon: 'target', title: 'Un caso de uso', text: 'Con la situación actual medida' },
        { icon: 'users', title: 'Piloto acotado', text: 'Datos reales y revisión humana' },
        { icon: 'chart', title: 'Decisión con evidencia', text: 'Seguir, ajustar o descartar' },
        { icon: 'plug', title: 'Integración y seguimiento', text: 'Conectada a tus sistemas' },
      ],
    },
  },
  'como-elegir-una-empresa-de-desarrollo-de-software-en-colombia': {
    at: 'criterios-verificables-no-promesas',
    accent: true,
    diagram: {
      type: 'compare',
      title: 'Cambia cada promesa por una prueba',
      before: 'Te dicen',
      after: 'Pide ver',
      rows: [
        { icon: 'award', before: '«Somos expertos»', after: 'Trabajos que puedas ver y probar' },
        { icon: 'cpu', before: '«Usamos las mejores tecnologías»', after: 'Etapas, entregas y revisiones explicadas' },
        { icon: 'shield', before: '«Calidad garantizada»', after: 'Soporte con condiciones claras' },
      ],
    },
  },
  'transformacion-digital-para-pymes-por-donde-empezar': {
    at: 'qué-es-la-transformación-digital-para-una-pyme',
    diagram: {
      type: 'levels',
      title: 'Tres niveles. Empieza por hacer bien el segundo.',
      levels: [
        { icon: 'folder', title: 'Digitalizar información', text: 'Del papel a archivos' },
        { icon: 'workflow', title: 'Digitalizar procesos', text: 'Una tarea completa, con menos pasos a mano', main: true },
        { icon: 'sparkle', title: 'Transformar el negocio', text: 'Ofrecer algo nuevo o decidir mejor' },
      ],
    },
  },
  'que-es-un-cto': {
    at: 'qué-es-un-cto-y-qué-significa-la-sigla',
    diagram: {
      type: 'tiles',
      title: 'Cuatro cargos, cuatro preguntas',
      tiles: [
        { icon: 'compass', title: 'CTO', text: '¿Qué tecnología necesitamos para crecer?', main: true },
        { icon: 'briefcase', title: 'CEO', text: '¿Hacia dónde va el negocio?' },
        { icon: 'database', title: 'CIO', text: '¿Cómo operamos mejor con nuestros sistemas?' },
        { icon: 'plug', title: 'Gerente de TI', text: '¿Funciona todo hoy?' },
      ],
    },
  },
  'cuanto-cuesta-desarrollar-una-app-en-colombia': {
    at: 'qué-hay-detrás-de-la-app-y-cuánto-pesa-en-el-costo',
    accent: true,
    diagram: {
      type: 'hub',
      title: 'Lo que ves es la app. El trabajo está detrás.',
      top: { icon: 'phone', title: 'La app', text: 'Las pantallas en el celular' },
      center: { icon: 'database', title: 'Backend', text: 'Guarda los datos y valida permisos' },
      bottom: [
        { icon: 'browser', title: 'Panel web' },
        { icon: 'plug', title: 'Otros sistemas' },
        { icon: 'lock', title: 'Seguridad' },
        { icon: 'id', title: 'Datos personales' },
      ],
    },
  },
  'como-publicar-y-distribuir-una-app-movil': {
    at: 'cuáles-son-las-formas-de-distribuir-una-app-móvil',
    accent: true,
    diagram: {
      type: 'paths',
      title: 'El canal depende de quién la instala',
      question: '¿Quién va a usar la app?',
      options: [
        { icon: 'globe', when: 'Cualquier persona', then: 'App Store y Google Play' },
        { icon: 'users', when: 'Un grupo invitado', then: 'Pruebas beta' },
        { icon: 'lock', when: 'Solo tus empleados', then: 'Distribución privada' },
        { icon: 'browser', when: 'Quien abra el enlace', then: 'Aplicación web progresiva' },
      ],
    },
  },
  'producto-minimo-viable-que-construir-primero': {
    at: 'cómo-recortar-funciones-hasta-lo-mínimo',
    accent: true,
    diagram: {
      type: 'buckets',
      title: 'Cada función va en una de tres listas',
      buckets: [
        { tone: 'go', icon: 'check', title: 'Primera versión', text: 'Los pasos para completar la tarea principal, accesos seguros y copias de seguridad.' },
        { tone: 'wait', icon: 'clock', title: 'Después', text: 'Reportes, referidos, personalización y segunda plataforma.' },
        { tone: 'stop', icon: 'close', title: 'Quizá nunca', text: 'Lo que no está en el camino del usuario.' },
      ],
    },
  },
  'como-evaluar-la-tecnologia-de-tu-empresa': {
    at: 'qué-significa-evaluar-la-tecnología-de-una-empresa',
    diagram: {
      type: 'tiles',
      title: 'Los seis frentes que vas a revisar',
      tiles: [
        { icon: 'target', title: 'Negocio', text: '¿Cada sistema apoya un proceso?' },
        { icon: 'database', title: 'Datos', text: '¿Se registran una sola vez?' },
        { icon: 'lock', title: 'Seguridad', text: '¿Cada quien entra con su usuario?' },
        { icon: 'shield', title: 'Continuidad', text: '¿Probaste restaurar una copia?' },
        { icon: 'key', title: 'Proveedores', text: '¿Las cuentas están a tu nombre?' },
        { icon: 'users', title: 'Personas', text: '¿Más de una sabe operar lo crítico?' },
      ],
    },
  },
  'preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva': {
    at: 'qué-le-corresponde-a-la-junta-y-qué-a-la-gerencia',
    diagram: {
      type: 'hub',
      title: 'La junta verifica. La gerencia maneja.',
      top: { icon: 'briefcase', title: 'Junta directiva', text: 'Decide cuánto riesgo acepta y verifica' },
      center: { icon: 'compass', title: 'Gerencia', text: 'Maneja el riesgo y muestra evidencia' },
      bottom: [
        { icon: 'shield', title: 'Riesgos' },
        { icon: 'target', title: 'Estrategia' },
        { icon: 'users', title: 'Personas' },
        { icon: 'bolt', title: 'Incidentes' },
      ],
    },
  },
};

/** Los borradores no llevan entrada: se añade al publicarlos (el build lo exige). */
export const blogVisuals: Partial<Record<BlogSlug, ReadingVisual>> = {
  'politica-de-uso-de-ia-en-la-empresa': {
    at: 'clasifica-los-datos-en-tres-colores',
    replaces: 'ul',
    diagram: {
      type: 'buckets',
      title: '¿Puedo pegar esto en la IA?',
      buckets: [
        { tone: 'go', icon: 'check', title: 'Verde', text: 'Información pública o genérica: textos del sitio web, ideas para una presentación, un correo sin nombres. En cualquier herramienta aprobada.' },
        { tone: 'wait', icon: 'lock', title: 'Amarillo', text: 'Información interna: procesos, actas, informes sin datos personales. Solo en la herramienta contratada y con la cuenta de la empresa.' },
        { tone: 'stop', icon: 'close', title: 'Rojo', text: 'Datos personales, salud, contraseñas, información financiera no publicada, contratos y código confidencial. No se ingresa, salvo en un caso de uso aprobado por escrito.' },
      ],
    },
  },
  'agentes-de-ia-en-la-empresa': {
    at: 'agente-automatización-o-asistente-cuál-necesitas',
    replaces: 'table',
    accent: true,
    diagram: {
      type: 'paths',
      title: 'Lo razonable según la tarea',
      question: '¿Cómo es la tarea?',
      options: [
        { icon: 'workflow', when: 'Sigue siempre los mismos pasos', then: 'Automatización', note: 'Pasar un pedido aprobado al sistema contable' },
        { icon: 'search', when: 'Es buscar, resumir o redactar', then: 'Asistente', note: 'Encontrar una cláusula en los contratos' },
        { icon: 'spark', when: 'Cambia según el caso y exige criterio', then: 'Agente con supervisión', note: 'Clasificar y resolver reclamos variados' },
        { icon: 'users', when: 'Tiene consecuencias graves o irreversibles', then: 'Persona, con apoyo de IA', note: 'Aprobar un pago grande o un despido' },
      ],
    },
  },
  'fraude-del-ceo-y-deepfakes': {
    at: 'los-controles-que-lo-frenan',
    diagram: {
      type: 'flow',
      title: 'Dónde se corta el engaño',
      steps: [
        { icon: 'message', title: 'Llega el mensaje', text: 'Autoridad, urgencia y secreto, juntos' },
        { icon: 'clock', title: 'Frena', text: 'La urgencia obliga a confirmar' },
        { icon: 'phone', title: 'Llama tú', text: 'A un número que ya tenías, no al del correo' },
        { icon: 'users', title: 'Dos personas', text: 'Una prepara el pago, otra lo aprueba' },
      ],
    },
  },
  'por-que-sube-la-factura-de-la-nube': {
    at: 'el-orden-correcto-para-bajar-la-factura',
    accent: true,
    diagram: {
      type: 'flow',
      title: 'Limpia primero, comprométete al final',
      steps: [
        { icon: 'id', title: 'Ponle nombre a cada gasto', text: 'De qué área es y quién responde' },
        { icon: 'bolt', title: 'Apaga lo que sobra', text: 'Espera un par de semanas y borra' },
        { icon: 'chart', title: 'Ajusta el tamaño', text: 'Con datos y revisando los picos' },
        { icon: 'clipboard', title: 'Firma compromisos', text: 'Solo por lo que vas a usar' },
      ],
    },
  },
  'cuando-dejar-excel': {
    at: 'a-qué-pasar-tres-caminos',
    replaces: 'table',
    accent: true,
    diagram: {
      type: 'levels',
      title: 'De menor a mayor inversión',
      levels: [
        { icon: 'check-circle', title: 'Usar mejor lo que ya pagas', text: 'El ERP o el CRM ya tiene ese módulo', note: 'Cuidado con que el equipo no lo use por falta de capacitación.' },
        { icon: 'grid', title: 'Software existente', text: 'El proceso es parecido al de cualquier empresa', note: 'Cuidado con adaptar tu operación a la herramienta.' },
        { icon: 'code', title: 'Sistema a la medida', text: 'El proceso es parte de lo que te hace distinto', note: 'Cuidado con querer reproducir el Excel tal cual.' },
      ],
    },
  },
  'deuda-tecnica-explicada-para-gerentes': {
    at: 'qué-deuda-pagar-y-cuál-dejar-quieta',
    replaces: 'table',
    accent: true,
    diagram: {
      type: 'matrix',
      title: 'Qué hacer con cada parte del software',
      note: 'Arriba, lo que está en peor estado. A la izquierda, lo que cambia seguido.',
      yAxis: 'Peor estado →',
      xAxis: 'Cambia menos →',
      quadrants: [
        { title: 'Pagar primero', text: 'Mal estado, cambia seguido' },
        { title: 'Dejar quieto y vigilar', text: 'Mal estado, casi nunca cambia' },
        { title: 'Cuidar', text: 'Buen estado, cambia seguido' },
        { title: 'No tocar', text: 'Buen estado, casi nunca cambia' },
      ],
    },
  },
  'indicadores-de-tecnologia-para-la-gerencia': {
    at: 'start',
    diagram: {
      type: 'tiles',
      title: 'Cinco preguntas, ocho indicadores',
      tiles: [
        { icon: 'bolt', title: '¿Podemos operar?', text: 'Horas afectadas y última restauración probada', main: true },
        { icon: 'clock', title: '¿Entregamos a tiempo?', text: 'Tiempo de un cambio y arreglos de urgencia' },
        { icon: 'chart', title: '¿Gastamos bien?', text: 'Costo por unidad y licencias sin uso' },
        { icon: 'lock', title: '¿Estamos expuestos?', text: 'Accesos críticos sin protección' },
        { icon: 'users', title: '¿La gente lo usa?', text: 'Adopción real' },
      ],
    },
  },
  'due-diligence-tecnologica': {
    at: 'qué-se-busca-y-qué-no',
    replaces: 'ol',
    diagram: {
      type: 'tiles',
      title: 'Cuatro preguntas antes de comprar',
      tiles: [
        { icon: 'key', title: 'Propiedad', text: '¿Lo que compro es de quien me lo vende?' },
        { icon: 'chart', title: 'Crecimiento', text: '¿Soporta el plan que justifica el precio?' },
        { icon: 'shield', title: 'Riesgo', text: '¿Qué puede salir mal, y cuánto costaría?' },
        { icon: 'target', title: 'Inversión', text: '¿Cuánto voy a invertir el primer año, además del precio?' },
      ],
    },
  },
};
