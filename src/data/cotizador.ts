/**
 * Contenido de /cotizador-de-software/ (herramienta + página). Componentes: QuoteWizard y QuoteOptionCard.
 * REGLA (CLAUDE.md, docs/CONTENIDO.md): el cotizador NO calcula precios ni muestra cifras, rangos ni plazos típicos.
 * Arma el brief del proyecto en el navegador y el visitante lo envía por WhatsApp. Nada se guarda en servidores.
 * Analítica: solo números de paso, el `value` del tipo de solución y de las plataformas (ids fijos de este archivo);
 * nunca texto libre (docs/ANALITICA.md).
 */
import type { IconName } from '@/lib/icons';

export interface QuoteOption {
  /** Id fijo (también es lo único que se envía a la analítica en tipo de solución y plataformas). */
  value: string;
  label: string;
  hint?: string;
  icon?: IconName;
  /** Checkbox excluyente («Ninguna», «No lo sé»): al marcarla se desmarcan las demás. */
  exclusive?: boolean;
}

export interface QuoteQuestion {
  /** name del grupo de inputs (único en la página). */
  id: string;
  legend: string;
  help?: string;
  type: 'radio' | 'checkbox';
  options: QuoteOption[];
  /** Mensaje si es obligatoria y no se responde. */
  required?: string;
  /** Etiqueta en el resumen y en el mensaje de WhatsApp. */
  summaryLabel: string;
  /** Qué parámetro de analítica alimenta (solo ids fijos). */
  analytics?: 'solution' | 'platforms';
  /** Columnas en escritorio (tarjetas con ícono: 3; opciones cortas: 2 o 4). */
  columns?: 2 | 3 | 4;
}

export interface QuoteField {
  id: string;
  label: string;
  placeholder?: string;
  maxlength: number;
  multiline?: boolean;
  autocomplete?: string;
  /** Etiqueta en el resumen. Los campos de contacto no la llevan: forman el saludo del mensaje. */
  summaryLabel?: string;
  /** Campo de contacto (saludo del mensaje): nombre, empresa o ciudad. */
  contact?: 'nombre' | 'empresa' | 'ciudad';
}

export interface QuoteStep {
  id: string;
  /** Nombre corto en la barra de progreso. */
  short: string;
  title: string;
  intro: string;
  questions: QuoteQuestion[];
  fields?: QuoteField[];
}

export const quotePage = {
  path: '/cotizador-de-software/',
  /** ≤ 60 car. con « | Nithios». */
  seoTitle: 'Cotizador de desarrollo de software en Colombia | Nithios',
  /** 140–160 car. */
  seoDescription:
    'Cotizador de desarrollo de software: en siete pasos armas el brief de tu proyecto y lo envías por WhatsApp a Nithios para recibir una cotización real.',
  /** ≤ 125 car. */
  ogDescription: 'Arma en siete pasos el brief de tu software y envíalo por WhatsApp: recibes una propuesta con alcance, plazos y valor.',
  breadcrumb: 'Cotizador de software',
  heroEyebrow: 'Cotizador de software',
  heroTitle: 'Cotizador de software: arma el brief de tu proyecto',
  heroTitleHtml: 'Cotizador de software: <span class="text-gold">arma el brief de tu proyecto</span>',
  intro:
    'Este cotizador de desarrollo de software no inventa un precio: en siete pasos arma el brief de tu proyecto y tú lo envías por WhatsApp a Nithios para recibir una cotización real, con alcance, plazos y valor. Atendemos de forma remota a empresas de toda Colombia.',
  heroSecondary: { label: 'Empezar mi brief', href: '#cotizador', variant: 'gold' as const },
  heroChips: ['Siete pasos', 'Sin registro', 'Lo envías tú por WhatsApp'],
  whatsappMessage: 'Hola Nithios, quiero cotizar un proyecto de software para mi empresa.',

  tool: {
    eyebrow: 'Cotizador',
    title: 'Seis preguntas y un resumen, sin registro',
    intro:
      'Elige las opciones que más se parezcan a tu caso. Solo el tipo de solución es obligatorio: lo que no tengas claro lo resolvemos juntos en la conversación.',
    noJsNote:
      'Tu navegador tiene JavaScript desactivado, así que verás todas las preguntas juntas. Úsalas como guía y escribe tus respuestas en el mensaje del final: se envía por WhatsApp.',
    progressLabel: 'Progreso del cotizador',
    prevLabel: 'Atrás',
    nextLabel: 'Siguiente',
    /** Tras «Editar» en el resumen: vuelve directo al resumen sin recorrer los pasos intermedios. */
    reviewLabel: 'Volver al resumen',
    noJsJump: 'Ir al mensaje para WhatsApp',
    optional: '(opcional)',
    multiHint: 'Puedes marcar varias.',
    /** Texto de las filas sin respuesta en el resumen. */
    empty: 'Por definir',
    summary: {
      title: 'Tu brief, listo para enviar',
      /** Nombre corto en la barra de progreso. */
      short: 'Tu brief',
      intro:
        'Revisa el resumen. Si algo no cuadra, edítalo antes de enviarlo. Al pulsar el botón se abre WhatsApp con el mensaje escrito: lo revisas y lo envías tú.',
      contactLegend: '¿Cómo te llamamos?',
      listLabel: 'Resumen del brief',
      editLabel: 'Editar',
      sendLabel: 'Enviar por WhatsApp',
      copyLabel: 'Copiar resumen',
      copied: 'Resumen copiado. Puedes pegarlo en WhatsApp o en un correo.',
      copyError: 'No pudimos copiar automáticamente. Selecciona el texto del resumen y cópialo.',
      sent: 'Abrimos WhatsApp con tu brief. Solo revísalo y presiona enviar.',
      privacy:
        'El cotizador no guarda tus respuestas ni las envía a ningún servidor: el resumen se arma en tu navegador y solo nos llega si lo envías por WhatsApp. No incluyas contraseñas ni datos sensibles.',
    },
    /** Encabezado y cierre del mensaje de WhatsApp. */
    message: {
      greeting: 'Hola Nithios',
      intro: 'Quiero cotizar un proyecto de software. Este es mi brief, armado en su cotizador:',
      outro: 'Quedo pendiente de sus preguntas para avanzar.',
    },
    noJs: {
      title: 'Envía tus respuestas por WhatsApp',
      text: 'Completa el mensaje con tus respuestas (deja en blanco lo que no sepas) y envíalo. Se abre WhatsApp en una pestaña nueva.',
      label: 'Mensaje para Nithios',
      submit: 'Enviar por WhatsApp',
    },
    stepEvent: 'nithios:quote-step',
    submitEvent: 'nithios:quote-submit',
  },

  steps: [
    {
      id: 'solucion',
      short: 'Solución',
      title: '¿Qué quieres construir?',
      intro: 'Elige la opción que más se parezca. Si dudas, marca «Aún no lo tengo claro»: también nos sirve.',
      questions: [
        {
          id: 'tipo',
          legend: 'Tipo de solución',
          type: 'radio',
          required: 'Elige el tipo de solución que más se parezca a tu idea. Si no lo sabes, marca «Aún no lo tengo claro».',
          summaryLabel: 'Tipo de solución',
          analytics: 'solution',
          columns: 3,
          options: [
            { value: 'app-movil', label: 'App móvil', hint: 'Para Android, iPhone o ambos', icon: 'phone' },
            { value: 'plataforma-web', label: 'Plataforma o sistema web', hint: 'Portal, sistema interno o herramienta en el navegador', icon: 'browser' },
            { value: 'automatizacion', label: 'Automatización de procesos', hint: 'Quitar tareas manuales y repetitivas', icon: 'workflow' },
            { value: 'inteligencia-artificial', label: 'Solución con inteligencia artificial', hint: 'Clasificar, resumir, responder o buscar información', icon: 'spark' },
            { value: 'modernizacion', label: 'Modernizar un sistema', hint: 'Mejorar o reemplazar software que ya usas', icon: 'layers' },
            { value: 'integracion', label: 'Conectar sistemas', hint: 'Que tus herramientas compartan datos', icon: 'plug' },
            { value: 'no-claro', label: 'Aún no lo tengo claro', hint: 'Partimos de tu problema, no de la solución', icon: 'compass' },
          ],
        },
      ],
      fields: [
        {
          id: 'objetivo',
          label: '¿Qué problema quieres resolver?',
          placeholder: 'Ej.: Los pedidos llegan por WhatsApp y los pasamos a mano a una hoja de cálculo.',
          maxlength: 300,
          multiline: true,
          summaryLabel: 'Problema a resolver',
        },
      ],
    },
    {
      id: 'usuarios',
      short: 'Usuarios',
      title: '¿Quién lo va a usar?',
      intro: 'Saber quién lo usa cambia el diseño, la seguridad y el soporte que necesita la solución.',
      questions: [
        {
          id: 'publico',
          legend: 'Usuarios principales',
          type: 'radio',
          summaryLabel: 'Usuarios',
          columns: 2,
          options: [
            { value: 'equipo-interno', label: 'Mi equipo interno', hint: 'Personas de la empresa', icon: 'users' },
            { value: 'clientes', label: 'Mis clientes', hint: 'Quienes compran o reciben tu servicio', icon: 'heart' },
            { value: 'aliados', label: 'Aliados o proveedores', hint: 'Empresas con las que trabajas', icon: 'briefcase' },
            { value: 'mixto', label: 'Una mezcla', hint: 'Equipo interno y usuarios externos', icon: 'grid' },
          ],
        },
        {
          id: 'alcance',
          legend: '¿Qué tan amplio es el uso?',
          type: 'radio',
          summaryLabel: 'Alcance del uso',
          columns: 4,
          options: [
            { value: 'un-area', label: 'Una sola área o proceso' },
            { value: 'varias-areas', label: 'Varias áreas o sedes' },
            { value: 'publico-abierto', label: 'Abierto al público' },
            { value: 'no-se', label: 'Aún no lo sé' },
          ],
        },
      ],
    },
    {
      id: 'funciones',
      short: 'Funciones',
      title: '¿Qué debe hacer?',
      intro: 'Marca lo que aplique. Es un punto de partida: en la conversación definimos qué entra en la primera versión.',
      questions: [
        {
          id: 'funciones',
          legend: 'Funciones clave',
          help: 'Puedes marcar varias.',
          type: 'checkbox',
          summaryLabel: 'Funciones clave',
          columns: 3,
          options: [
            { value: 'usuarios-roles', label: 'Inicio de sesión y roles', hint: 'Usuarios con permisos distintos' },
            { value: 'pagos', label: 'Pagos en línea', hint: 'Cobros desde la app o la web' },
            { value: 'notificaciones', label: 'Notificaciones', hint: 'Avisos por correo, push o mensaje' },
            { value: 'reportes', label: 'Reportes y tableros', hint: 'Indicadores para decidir' },
            { value: 'pedidos-inventario', label: 'Pedidos o inventario', hint: 'Seguimiento de pedidos, existencias o despachos' },
            { value: 'agenda', label: 'Agenda y reservas', hint: 'Citas, turnos o disponibilidad' },
            { value: 'documentos', label: 'Formularios y documentos', hint: 'Cargar fotos, archivos o firmas' },
            { value: 'mapas', label: 'Mapas y ubicación', hint: 'Rutas, cobertura o geolocalización' },
            { value: 'mensajeria', label: 'Chat o mensajería', hint: 'Conversaciones dentro de la solución' },
            { value: 'ia', label: 'Funciones con IA', hint: 'Resumir, clasificar o asistentes' },
            { value: 'sin-conexion', label: 'Funcionar sin conexión', hint: 'Trabajo en campo sin internet estable' },
            { value: 'otra', label: 'Otra función', hint: 'Cuéntala en el campo de abajo' },
          ],
        },
      ],
      fields: [
        {
          id: 'funciones-detalle',
          label: 'Funciones que no están en la lista',
          placeholder: 'Ej.: Que el vendedor vea el estado de cartera del cliente antes de tomar el pedido.',
          maxlength: 300,
          multiline: true,
          summaryLabel: 'Otras funciones',
        },
      ],
    },
    {
      id: 'plataformas',
      short: 'Plataformas',
      title: '¿Dónde debe funcionar y con qué se conecta?',
      intro: 'Las plataformas y las integraciones son de los factores que más cambian el esfuerzo de un proyecto.',
      questions: [
        {
          id: 'plataformas',
          legend: 'Plataformas',
          help: 'Puedes marcar varias.',
          type: 'checkbox',
          summaryLabel: 'Plataformas',
          analytics: 'platforms',
          columns: 3,
          options: [
            { value: 'web', label: 'Web', hint: 'Desde el navegador, en computador o celular', icon: 'browser' },
            { value: 'android', label: 'Android', hint: 'App publicada en Google Play', icon: 'phone' },
            { value: 'ios', label: 'iPhone (iOS)', hint: 'App publicada en la App Store', icon: 'phone' },
            { value: 'escritorio', label: 'Escritorio', hint: 'Programa instalado en el computador', icon: 'cpu' },
            { value: 'no-se', label: 'Aún no lo sé', hint: 'Te ayudamos a decidirlo', icon: 'compass', exclusive: true },
          ],
        },
        {
          id: 'integraciones',
          legend: 'Integraciones con otros sistemas',
          help: 'Puedes marcar varias.',
          type: 'checkbox',
          summaryLabel: 'Integraciones',
          columns: 3,
          options: [
            { value: 'erp-contable', label: 'ERP o software contable' },
            { value: 'crm', label: 'CRM o base de clientes' },
            { value: 'facturacion', label: 'Facturación electrónica' },
            { value: 'pasarela', label: 'Pasarela de pagos' },
            { value: 'whatsapp', label: 'WhatsApp u otra mensajería' },
            { value: 'hojas-de-calculo', label: 'Hojas de cálculo' },
            { value: 'sistema-propio', label: 'Un sistema propio que ya usamos' },
            { value: 'ninguna', label: 'Ninguna por ahora', exclusive: true },
            { value: 'no-se', label: 'No lo sé', exclusive: true },
          ],
        },
      ],
    },
    {
      id: 'punto-de-partida',
      short: 'Punto de partida',
      title: '¿Desde dónde partimos?',
      intro: 'No es lo mismo empezar de cero que continuar o reemplazar algo que ya existe. Las dos son válidas.',
      questions: [
        {
          id: 'estado',
          legend: 'Estado actual del proyecto',
          type: 'radio',
          summaryLabel: 'Punto de partida',
          columns: 3,
          options: [
            { value: 'idea', label: 'Solo la idea', hint: 'Aún no hay nada construido ni documentado', icon: 'sparkle' },
            { value: 'manual', label: 'Lo hacemos a mano', hint: 'Papel, hojas de cálculo o mensajes', icon: 'clipboard' },
            { value: 'diseno', label: 'Hay bocetos o diseños', hint: 'Pantallas, prototipo o referencias', icon: 'grid' },
            { value: 'requisitos', label: 'Hay un documento de requisitos', hint: 'Lista de funciones o especificación', icon: 'folder' },
            { value: 'sistema-existente', label: 'Ya existe un sistema', hint: 'Hay que mejorarlo, continuarlo o reemplazarlo', icon: 'database' },
          ],
        },
      ],
    },
    {
      id: 'plazo-y-presupuesto',
      short: 'Plazo y presupuesto',
      title: '¿Para cuándo y con qué presupuesto?',
      intro: 'Ambas respuestas son opcionales. Nos ayudan a proponerte un alcance realista, por ejemplo una primera versión con lo esencial.',
      questions: [
        {
          id: 'plazo',
          legend: 'Plazo deseado',
          type: 'radio',
          summaryLabel: 'Plazo',
          columns: 4,
          options: [
            { value: 'fecha-limite', label: 'Hay una fecha límite', hint: 'Un lanzamiento, evento o compromiso' },
            { value: 'pronto', label: 'Lo antes posible' },
            { value: 'flexible', label: 'Sin fecha definida' },
            { value: 'explorando', label: 'Solo estoy explorando' },
          ],
        },
        {
          id: 'presupuesto',
          legend: 'Presupuesto',
          type: 'radio',
          summaryLabel: 'Presupuesto',
          columns: 2,
          options: [
            { value: 'definido', label: 'Tengo un presupuesto definido', hint: 'Si quieres, escribe el monto o rango abajo' },
            { value: 'tope', label: 'Tengo un tope', hint: 'Quiero ver qué alcance cabe en él' },
            { value: 'por-definir', label: 'Aún no lo he definido', hint: 'Necesito la propuesta para decidir' },
            { value: 'en-conversacion', label: 'Prefiero hablarlo en la conversación' },
          ],
        },
      ],
      fields: [
        {
          id: 'fecha',
          label: '¿Cuál es la fecha o el hito?',
          placeholder: 'Ej.: antes de la temporada de fin de año',
          maxlength: 100,
          summaryLabel: 'Fecha o hito',
        },
        {
          id: 'monto',
          label: 'Monto o rango que tienes previsto',
          placeholder: 'Escríbelo como prefieras, en pesos colombianos',
          maxlength: 80,
          summaryLabel: 'Monto o rango previsto',
        },
      ],
    },
  ] satisfies QuoteStep[],

  /** Campos del último paso (saludo del mensaje). */
  contactFields: [
    { id: 'nombre', label: 'Tu nombre', maxlength: 80, autocomplete: 'name', contact: 'nombre' },
    { id: 'empresa', label: 'Empresa', maxlength: 100, autocomplete: 'organization', contact: 'empresa' },
    { id: 'ciudad', label: 'Ciudad', placeholder: 'Ej.: Medellín', maxlength: 60, autocomplete: 'address-level2', contact: 'ciudad' },
  ] satisfies QuoteField[],

  /* ---------------- Contenido bajo la herramienta ---------------- */

  why: {
    eyebrow: 'Con honestidad',
    title: '¿Por qué un cotizador automático no puede darte un precio serio?',
    answer:
      'Porque el precio de un software a medida no sale de una lista de funciones, sino de cómo deben funcionar esas funciones en tu operación, y eso no cabe en un formulario.',
    paragraphs: [
      'Dos proyectos con las mismas casillas marcadas pueden tener esfuerzos muy distintos. «Pagos en línea» puede ser un botón conectado a una pasarela o un flujo con abonos, devoluciones y conciliación contable. Un cotizador que entrega una cifra al instante promedia proyectos que no se parecen al tuyo.',
      'El resultado suele ser una cifra demasiado baja, que luego se convierte en sobrecostos, o demasiado alta, que te hace descartar un proyecto viable. Por eso preferimos que este cotizador haga bien lo que sí puede hacer: ordenar la información para que la cotización real parta de tu caso.',
    ],
    listTitle: 'Lo que un formulario no puede saber',
    list: [
      'Las reglas de negocio y las excepciones de tu operación.',
      'El estado real de los sistemas con los que hay que integrarse.',
      'La calidad y el volumen de los datos que hay que migrar.',
      'El nivel de diseño, seguridad y soporte que necesita tu caso.',
      'Las dependencias de terceros: tiendas de apps, pasarelas o proveedores.',
    ],
  },

  factors: {
    eyebrow: 'Qué mueve el costo',
    title: '¿Qué factores mueven el costo de un software?',
    intro:
      'El costo de un software depende sobre todo del alcance, las integraciones, las plataformas, los datos, la seguridad y la operación posterior. Estos son los factores que revisamos con tu brief.',
    items: [
      {
        icon: 'target',
        title: 'Alcance y reglas de negocio',
        text: 'No pesa tanto el número de pantallas como lo que pasa detrás: validaciones, cálculos, aprobaciones y excepciones de tu operación.',
      },
      {
        icon: 'plug',
        title: 'Integraciones',
        text: 'Conectar con un ERP, una pasarela de pagos o la facturación electrónica exige entender otro sistema, sus límites y su documentación.',
      },
      {
        icon: 'phone',
        title: 'Plataformas',
        text: 'Web, Android, iPhone o varias a la vez cambian el esfuerzo de construcción, de pruebas y de publicación en tiendas.',
      },
      {
        icon: 'database',
        title: 'Datos y migración',
        text: 'Traer información de hojas de cálculo o de un sistema anterior implica limpiarla, transformarla y validarla antes de usarla.',
      },
      {
        icon: 'shield',
        title: 'Seguridad y roles',
        text: 'Usuarios con permisos distintos, datos personales y trazabilidad de cambios suman trabajo de diseño y de pruebas.',
      },
      {
        icon: 'route',
        title: 'Operación después del lanzamiento',
        text: 'Alojamiento, soporte, actualizaciones y mejoras forman parte del costo total del software, no son un extra que aparece al final.',
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
    /** Enlaces a las guías de costo (rutas existentes). */
    links: [
      {
        label: 'Cuánto cuesta desarrollar software a medida en Colombia',
        href: '/guias/cuanto-cuesta-desarrollar-software-a-medida-en-colombia/',
      },
      {
        label: 'Cuánto cuesta desarrollar una app en Colombia',
        href: '/guias/cuanto-cuesta-desarrollar-una-app-en-colombia/',
      },
      {
        label: 'Cómo elegir una empresa de desarrollo de software en Colombia',
        href: '/guias/como-elegir-una-empresa-de-desarrollo-de-software-en-colombia/',
      },
    ],
    linksTitle: 'Profundiza en las guías',
  },

  next: {
    eyebrow: 'Después del brief',
    title: '¿Qué recibes después de enviar tu brief?',
    intro:
      'Recibes una propuesta con alcance, etapas, plazos y valor ajustados a tu caso, después de una conversación para entenderlo. Así es el camino.',
    steps: [
      {
        icon: 'whatsapp',
        title: 'Envías tu brief por WhatsApp',
        text: 'Se abre WhatsApp con el resumen escrito. Lo revisas, lo ajustas si quieres y lo envías desde tu teléfono o tu computador.',
      },
      {
        icon: 'message',
        title: 'Te respondemos por WhatsApp',
        text: 'Leemos tu brief y te escribimos por el mismo chat con las preguntas necesarias para aclarar alcance, usuarios e integraciones.',
      },
      {
        icon: 'compass',
        title: 'Conversamos sobre tu caso',
        text: 'Coordinamos una conversación para entender tu operación, tus prioridades y tus restricciones. Si conviene empezar por una etapa de definición, te lo decimos.',
      },
      {
        icon: 'clipboard',
        title: 'Recibes una propuesta clara',
        text: 'Con alcance, etapas, plazos y valor, para que decidas con la información completa y puedas compararla con otras cotizaciones.',
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
    note: 'No hay compromiso al enviar el brief: decides después de revisar la propuesta.',
  },

  faqTitle: 'Preguntas frecuentes sobre el cotizador de software',
  faqs: [
    {
      question: '¿Existe un cotizador de desarrollo de software que dé un precio exacto en línea?',
      answer:
        'No de forma seria: un formulario no conoce las reglas de negocio, las integraciones ni el estado de tus datos, que son los factores que más mueven el costo. Los cotizadores que entregan una cifra al instante promedian proyectos que no se parecen al tuyo. Por eso el cotizador de Nithios arma un brief ordenado, y la cotización real llega después de conversar contigo por WhatsApp.',
    },
    {
      question: '¿Qué es un brief de software y para qué sirve al pedir una cotización?',
      answer:
        'Un brief de software es un resumen corto del proyecto: qué quieres construir, para quién, qué debe hacer, dónde debe funcionar, con qué se conecta y para cuándo lo necesitas. Sirve para que el proveedor entienda tu caso desde el primer mensaje y para pedir cotizaciones comparables: si envías el mismo brief a varias empresas, todas parten de la misma información.',
    },
    {
      question: '¿Qué pasa con la información que escribo en el cotizador?',
      answer:
        'El cotizador no guarda tus respuestas ni las envía a ningún servidor: el resumen se arma en tu navegador y solo nos llega si tú lo envías por WhatsApp. Si aceptas la analítica, registramos de forma agregada el paso en el que vas, el tipo de solución y las plataformas elegidas, nunca lo que escribes. Detalles en la [política de privacidad](/politica-de-privacidad/).',
    },
    {
      question: '¿Necesito saber de tecnología para usar el cotizador de software?',
      answer:
        'No. Las preguntas están escritas en términos de tu negocio y casi todas tienen una opción como «Aún no lo sé». Solo es obligatorio elegir el tipo de solución; lo demás lo completamos juntos en la conversación. Un brief incompleto pero honesto es más útil que uno lleno de suposiciones.',
    },
    {
      question: '¿Es obligatorio indicar un presupuesto para recibir una cotización de software?',
      answer:
        'No, el presupuesto es opcional. Si lo compartes, nos ayuda a proponerte un alcance que quepa en lo que tienes previsto, por ejemplo una primera versión con lo esencial. Si prefieres no decirlo, elige «Prefiero hablarlo en la conversación» y te presentamos la propuesta según el alcance que definamos juntos.',
    },
    {
      question: '¿Enviar el brief me compromete a contratar con Nithios?',
      answer:
        'No. Enviar el brief solo abre la conversación: decides si avanzas después de revisar la propuesta. También puedes usar el mismo brief para pedir cotizaciones a otras empresas y compararlas con criterio; para eso te sirve la guía [cómo elegir una empresa de desarrollo de software en Colombia](/guias/como-elegir-una-empresa-de-desarrollo-de-software-en-colombia/).',
    },
  ],

  cta: {
    title: '¿Prefieres contárnoslo con tus palabras?',
    text: 'Si no quieres llenar el cotizador, escríbenos directamente por WhatsApp y cuéntanos qué necesitas. Atendemos de forma remota a empresas de toda Colombia.',
    secondary: { label: 'Ver servicios', href: '/servicios/' },
  },

  ogAlt: 'Cotizador de software de Nithios: arma el brief de tu proyecto en siete pasos y envíalo por WhatsApp',
  keywords: [
    'cotizador desarrollo de software',
    'cotizador de software',
    'cotizar desarrollo de software',
    'cotización de software a medida',
    'cotizar una app en Colombia',
    'brief de software',
  ],
};

/** Total de pasos del asistente (preguntas + resumen). */
export const quoteTotalSteps = quotePage.steps.length + 1;

/** Plantilla del mensaje sin JavaScript: una línea por pregunta para que el visitante escriba sus respuestas. */
export function quoteNoJsTemplate(): string {
  const labels: string[] = [];
  for (const step of quotePage.steps) {
    for (const q of step.questions) labels.push(q.summaryLabel);
    for (const f of step.fields ?? []) if (f.summaryLabel) labels.push(f.summaryLabel);
  }
  const t = quotePage.tool.message;
  return [`${t.greeting}. ${t.intro}`, '', 'Nombre y empresa: ', ...labels.map((l) => `${l}: `)].join('\n');
}
