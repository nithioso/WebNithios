/**
 * /servicios/asesoria-tecnologica-para-emprendimientos/ — asesoría para fundadores que construyen un producto digital.
 * Contrato: docs/CONTENIDO.md. Sin cifras, precios, plazos, clientes ni resultados inventados.
 * Frontera con /servicios/cto-externo/: aquí se decide QUÉ construir, cómo validarlo y con quién (etapa temprana);
 * el CTO externo dirige de forma continua la tecnología de una empresa que ya opera.
 * Pendiente de confirmar con el usuario (docs/PENDIENTES.md): formato de contratación y si la presta Jonathan en persona.
 */
import type { ServicePage } from './types';

export default {
  slug: 'asesoria-tecnologica-para-emprendimientos',
  parent: 'consultoria',
  order: 3,
  name: 'Asesoría para emprendimientos',
  icon: 'bolt',
  eyebrow: 'Emprendimientos · Consultoría',
  h1: 'Asesoría tecnológica para emprendimientos y startups en Colombia',
  h1Highlight: 'emprendimientos y startups',
  summary:
    'Criterio técnico para fundadores: qué construir primero, cómo validarlo, con quién hacerlo y qué dejar para después, antes de gastar el presupuesto en desarrollo.',
  seoTitle: 'Asesoría tecnológica para emprendimientos',
  seoDescription:
    'Asesoría tecnológica para emprendimientos y startups en Colombia: define qué construir primero, valida tu idea y elige con quién desarrollarla. Hablemos.',
  ogDescription: 'Antes de pagar por desarrollar tu idea, define qué construir primero, cómo validarlo y con quién hacerlo.',
  ogTagline: 'Qué construir primero, y con quién',
  ogCta: 'Cuéntanos tu idea',
  intro:
    'La asesoría tecnológica para emprendimientos es un acompañamiento que ayuda a un fundador a decidir qué construir primero, cómo validarlo y con quién desarrollarlo. En Nithios la ofrecemos a emprendimientos y empresas de toda Colombia, de forma remota, para que llegues al desarrollo con un alcance claro y no con una lista de deseos.',

  sections: {
    whatIs: {
      title: '¿Qué es la asesoría tecnológica para emprendimientos?',
      answer:
        'Es el criterio técnico que le falta a un fundador que no viene de tecnología, o que no quiere decidir solo: convierte una idea de negocio en un primer producto acotado, con prioridades, riesgos y un camino para construirlo.',
      paragraphs: [
        'Un emprendimiento tiene poco margen para equivocarse. Si el presupuesto se va en una aplicación llena de funciones que nadie pidió, no queda con qué corregir. Por eso la asesoría empieza antes del código: qué problema resuelve el producto, para quién, qué hay que comprobar y qué es lo mínimo que hay que construir para comprobarlo. A veces la respuesta es una primera versión de software; otras, una prueba sin programar nada.',
        'También ayuda a tomar las decisiones que después cuesta deshacer: aplicación web o móvil, herramientas existentes o desarrollo propio, proveedor o equipo interno, y a nombre de quién quedan el código, los dominios y las cuentas. Si quieres entender el método antes de escribirnos, lee [qué construir primero en un producto digital](/guias/producto-minimo-viable-que-construir-primero/).',
        'No es lo mismo que contratar un [CTO externo](/servicios/cto-externo/). El CTO externo dirige de manera continua la tecnología de una empresa que ya opera, con sistemas, proveedores y equipo. La asesoría para emprendimientos se concentra en las primeras decisiones del producto. Cuando el negocio crece y hace falta dirección permanente, un servicio puede dar paso al otro.',
        'Nithios está dirigida por [Jonathan Osorio Correa](/jonathan-osorio/), CEO y Fundador, un CTO y líder de innovación con más de 15 años de experiencia en retail, educación y servicios. Además de asesorar, desarrollamos software, así que hablamos de lo que implica construir y mantener un producto, no solo de cómo se ve en una presentación.',
      ],
    },

    audience: {
      title: '¿Para qué emprendimientos sirve esta asesoría?',
      intro: 'Encaja cuando la tecnología es parte central de la idea, pero nadie en el equipo fundador puede evaluarla con experiencia.',
      items: [
        'Fundadores sin perfil técnico que tienen una idea de producto digital y no saben qué pedir ni a quién.',
        'Emprendimientos que ya recibieron cotizaciones muy distintas para la misma idea y no tienen cómo compararlas.',
        'Equipos con una primera versión en marcha que deben decidir qué mejorar, qué quitar y qué dejar igual.',
        'Negocios tradicionales que quieren lanzar una línea digital como si fuera un emprendimiento dentro de la empresa.',
        'Fundadores técnicos que saben programar, pero quieren contrastar arquitectura, prioridades y riesgos con alguien externo.',
        'Emprendimientos que se preparan para explicar su producto y su plan técnico a socios, aliados o inversionistas.',
      ],
    },

    problems: {
      title: 'Problemas que resuelve la asesoría a tiempo',
      intro: 'Casi todos se originan antes de escribir la primera línea de código, y ahí es donde sale más barato corregirlos.',
      items: [
        {
          icon: 'layers',
          title: 'Querer construirlo todo de una vez',
          text: 'La primera versión incluye pagos, chat, reportes, referidos y dos aplicaciones. El proyecto se alarga, el presupuesto se agota y todavía no se sabe si alguien quiere usar el producto.',
        },
        {
          icon: 'target',
          title: 'Construir sin haber validado',
          text: 'La idea convence a los fundadores y a sus conocidos, pero ningún usuario real la ha probado. La asesoría define qué supuesto es el más riesgoso y cuál es la forma más simple de comprobarlo.',
        },
        {
          icon: 'chart',
          title: 'Cotizaciones imposibles de comparar',
          text: 'Cada proveedor entendió algo distinto y propuso algo distinto. Sin un alcance escrito, elegir por precio es una apuesta. Con un documento común, las propuestas por fin hablan de lo mismo.',
        },
        {
          icon: 'key',
          title: 'No tener el control de lo que pagaste',
          text: 'El código, el dominio, el servidor o las cuentas de las tiendas quedan a nombre de un tercero. Mientras todo va bien nadie lo nota; cuando hay que cambiar de proveedor, el negocio queda atrapado.',
        },
        {
          icon: 'cpu',
          title: 'Elegir la tecnología por moda',
          text: 'Se escoge una herramienta porque está de moda o porque es la única que conoce el proveedor. Conviene elegirla por lo que el producto necesita y por lo fácil que será encontrar quién lo mantenga.',
        },
        {
          icon: 'shield',
          title: 'Dejar la seguridad para después',
          text: 'El producto empieza a guardar datos de personas sin accesos controlados, copias de seguridad ni una política de tratamiento. Unas pocas decisiones tempranas evitan rehacer partes enteras más adelante.',
        },
      ],
    },

    includes: {
      title: '¿Qué incluye la asesoría para emprendimientos?',
      intro: 'El alcance se ajusta a tu etapa: no necesita lo mismo una idea en papel que un producto con usuarios.',
      items: [
        {
          icon: 'compass',
          title: 'Definición del primer producto',
          text: 'Aterrizamos la idea en un producto mínimo viable: la versión más pequeña que resuelve el problema principal y te permite aprender de usuarios reales.',
          points: ['Usuario y problema principal', 'Funciones que entran y funciones que esperan', 'Qué se debe comprobar con esta versión'],
        },
        {
          icon: 'search',
          title: 'Plan de validación',
          text: 'Identificamos los supuestos más riesgosos de la idea y cómo probarlos con el menor esfuerzo, incluso antes de desarrollar.',
        },
        {
          icon: 'cpu',
          title: 'Decisiones de tecnología',
          text: 'Web, móvil o ambas; herramientas existentes, plataformas sin código o desarrollo propio. Te explicamos qué ganas y qué sacrificas con cada camino.',
        },
        {
          icon: 'briefcase',
          title: 'Con quién construir',
          text: 'Revisamos contigo las opciones: proveedor, desarrollador independiente, socio técnico o equipo propio, y qué preguntarle a cada uno antes de comprometerte.',
        },
        {
          icon: 'lock',
          title: 'Seguridad y propiedad desde el inicio',
          text: 'Definimos lo básico que debe quedar bien desde el primer día: cuentas a tu nombre, propiedad del código, accesos, respaldos y cuidado de los datos personales.',
        },
        {
          icon: 'route',
          title: 'Ruta después del lanzamiento',
          text: 'Qué medir cuando el producto esté en uso, qué señales justifican seguir invirtiendo y en qué orden conviene hacer crecer la plataforma.',
        },
      ],
    },

    process: {
      title: '¿Cómo trabajamos con un emprendimiento?',
      intro: 'Primero entendemos el negocio y después hablamos de tecnología.',
      items: [
        {
          title: 'Conversación inicial',
          text: 'Nos cuentas la idea por WhatsApp: a quién le sirve, en qué punto vas y qué decisión tienes por delante. Con eso te decimos si la asesoría tiene sentido o si te conviene otro camino.',
        },
        {
          title: 'Entender la idea y sus supuestos',
          text: 'Revisamos el problema, el usuario, el modelo de negocio y lo que ya hayas probado o construido. De ahí sale la lista de lo que se da por cierto y todavía nadie ha comprobado.',
        },
        {
          title: 'Recortar hasta lo esencial',
          text: 'Separamos lo indispensable de lo deseable y definimos el primer producto. Es la parte más incómoda y la que más dinero ahorra: decidir qué no se construye todavía.',
        },
        {
          title: 'Definir el camino técnico',
          text: 'Elegimos contigo la forma de construirlo, los riesgos por cuidar y el perfil de quien lo va a desarrollar. Todo queda explicado en lenguaje de negocio.',
        },
        {
          title: 'Acompañar la ejecución, si lo necesitas',
          text: 'Podemos ayudarte a comparar propuestas y a revisar entregas, o plantearte el desarrollo con Nithios como una decisión aparte. El documento es tuyo y sirve para trabajar con cualquier proveedor.',
        },
      ],
    },

    deliverables: {
      title: '¿Qué entregables recibes?',
      intro: 'Documentos cortos y utilizables, que te sirven aunque no desarrolles con nosotros.',
      items: [
        { title: 'Definición del producto mínimo', text: 'Qué hace la primera versión, para quién, qué queda por fuera y por qué.' },
        { title: 'Mapa de supuestos y riesgos', text: 'Lo que debe ser cierto para que la idea funcione, ordenado por riesgo, y cómo comprobarlo.' },
        { title: 'Recomendación técnica', text: 'Tipo de solución, tecnologías sugeridas y alternativas descartadas, con sus razones.' },
        { title: 'Brief para cotizar', text: 'El alcance escrito de forma que varios proveedores puedan cotizar lo mismo y tú puedas comparar.' },
        { title: 'Lista de control de propiedad', text: 'Cuentas, dominios, código y accesos que deben quedar a nombre de tu emprendimiento.' },
        { title: 'Ruta por etapas', text: 'Qué sigue después de la primera versión y qué resultado debería justificar cada paso.' },
      ],
    },

    signals: {
      title: 'Señales de que tu emprendimiento necesita asesoría tecnológica',
      intro: 'Si te oyes diciendo varias de estas frases, conviene parar un momento antes de firmar un contrato de desarrollo.',
      items: [
        'Tengo la idea clara, pero no sé cómo explicársela a un desarrollador.',
        'Me cotizaron la misma aplicación a precios muy distintos y no entiendo por qué.',
        'Ya invertimos en una primera versión y casi nadie la usa.',
        'No sé si necesito una app, una página web o algo que ya existe.',
        'Dependemos por completo de la persona que nos programó el producto.',
        'Un posible socio me preguntó por la tecnología y no supe qué responder.',
      ],
    },

    notAFit: {
      title: '¿Cuándo NO te conviene esta asesoría?',
      intro: 'Un emprendimiento debe cuidar cada peso. En estos casos hay opciones mejores.',
      items: [
        {
          title: 'Si todavía no has hablado con posibles usuarios',
          text: 'Antes de pagar por asesoría o por desarrollo, conversa con personas que tengan el problema. Es gratis y puede cambiar la idea por completo. Nuestra guía sobre qué construir primero te da un punto de partida.',
        },
        {
          title: 'Si una herramienta existente ya resuelve tu caso',
          text: 'Para vender en línea, agendar citas o cobrar suele haber productos listos. Úsalos mientras compruebas que hay demanda y deja el desarrollo propio para lo que de verdad te diferencia.',
        },
        {
          title: 'Si ya tienes el alcance definido y validado',
          text: 'Entonces lo que sigue es construir. Pasa directo a un equipo de desarrollo de software a medida, de plataformas web o de aplicaciones móviles.',
        },
        {
          title: 'Si lo que buscas es capital o acompañamiento legal',
          text: 'No conseguimos inversión ni constituimos empresas. Para eso están las cámaras de comercio, los programas de emprendimiento y los abogados especializados. Nosotros cuidamos la parte tecnológica.',
        },
      ],
    },
  },

  faqs: [
    {
      question: '¿Necesito un socio técnico para lanzar mi emprendimiento?',
      answer:
        'No siempre. Un socio técnico tiene sentido cuando la tecnología es el corazón del negocio y habrá que evolucionarla todos los días. Si primero necesitas comprobar que la idea interesa, puedes avanzar con asesoría, herramientas existentes o un proveedor. Buscar socio después, con usuarios y aprendizajes en la mano, suele ser más fácil que hacerlo solo con una idea.',
    },
    {
      question: '¿Cómo protejo mi idea al contársela a un desarrollador o asesor?',
      answer:
        'Lo recomendable es firmar un acuerdo de confidencialidad antes de compartir información sensible y contar solo lo necesario en la primera conversación. Más importante aún es que el contrato de desarrollo diga por escrito a quién pertenecen el código, los diseños y los datos. Para definir la protección legal de una marca o una creación, consulta a un abogado especializado.',
    },
    {
      question: '¿Pueden revisar una cotización de desarrollo que ya recibí?',
      answer:
        'Sí, es un buen punto para empezar. Revisamos si el alcance está claro, qué quedó por fuera, qué supuestos hace el proveedor, cómo se aprueban las entregas y quién se queda con el código y las cuentas. Con eso sabrás qué preguntar antes de firmar. Si Nithios también va a cotizar ese desarrollo, lo decimos desde el inicio.',
    },
    {
      question: '¿Puedo lanzar mi emprendimiento con herramientas sin código?',
      answer:
        'Sí, y muchas veces es la decisión más sensata para empezar. Las herramientas sin código permiten armar formularios, tiendas, catálogos o flujos sencillos y comprobar si alguien los usa. Sus límites aparecen con reglas de negocio complejas, integraciones particulares o mucho volumen. Conviene saber desde el inicio cómo sacar tus datos si más adelante necesitas un desarrollo propio.',
    },
    {
      question: '¿La asesoría sirve si mi emprendimiento ya tiene una aplicación funcionando?',
      answer:
        'Sí. En ese caso el trabajo cambia: revisamos qué usan de verdad las personas, qué problemas técnicos frenan el avance, qué riesgos hay en seguridad y propiedad, y qué conviene mejorar primero. A veces la recomendación es quitar funciones, no agregar. Si el producto quedó sobre una base difícil de mantener, evaluamos cómo renovarla por etapas.',
    },
    {
      question: '¿Atienden emprendimientos fuera de las ciudades principales?',
      answer:
        'Sí. Nithios se dirige desde Medellín y trabaja de forma remota con emprendimientos y empresas de cualquier ciudad o municipio de Colombia. Solo necesitas conexión para las videollamadas y disposición para compartir lo que ya sabes de tus usuarios. Los documentos y las revisiones se manejan por canales digitales.',
    },
  ],

  related: {
    services: ['cto-externo', 'desarrollo-de-aplicaciones-moviles', 'desarrollo-de-plataformas-web'],
    guides: [
      'producto-minimo-viable-que-construir-primero',
      'cuanto-cuesta-desarrollar-una-app-en-colombia',
      'como-elegir-una-empresa-de-desarrollo-de-software-en-colombia',
    ],
    projects: [],
  },

  cta: {
    title: '¿Tienes una idea y no sabes qué construir primero?',
    text: 'Cuéntanosla por WhatsApp en pocas líneas: a quién le sirve y en qué punto vas. Te decimos qué comprobaríamos antes de invertir en desarrollo.',
  },
  whatsappMessage: 'Hola Nithios, tengo un emprendimiento y quiero asesoría para definir qué construir primero.',
  keywords: [
    'asesoría tecnológica para emprendimientos',
    'asesoría para startups Colombia',
    'CTO para startups',
    'asesoría para emprendedores tecnología',
    'desarrollar una idea de negocio digital',
    'socio técnico para startup',
  ],
} satisfies ServicePage;
