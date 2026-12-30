/**
 * Lista imprimible de la guía «Cómo evaluar la tecnología de tu empresa».
 * Las PREGUNTAS no se escriben aquí: se leen del cuerpo de la guía (readChecklist), así nunca se contradicen.
 * Si cambian la guía o esta página: `npm run build && npm run lista-pdf && npm run build` (verify:links avisa si el PDF quedó viejo).
 */
export const checklistPage = {
  guide: 'como-evaluar-la-tecnologia-de-tu-empresa',
  path: '/guias/como-evaluar-la-tecnologia-de-tu-empresa/lista-para-imprimir/',
  pdf: '/descargas/lista-evaluacion-tecnologica-nithios.pdf',
  seoTitle: 'Checklist para evaluar la tecnología en tu empresa',
  seoDescription:
    'Checklist en PDF para evaluar la tecnología de tu empresa: inventario de sistemas, 19 preguntas en seis frentes y prioridades. Gratis y sin registro.',
  title: 'Lista para evaluar la tecnología de tu empresa',
  intro:
    'Diecinueve preguntas para saber qué funciona, qué está en riesgo y qué conviene mejorar primero. Llévala impresa a una reunión o respóndela aquí. No te pedimos ningún dato.',
  whatsappMessage: 'Hola Nithios, llené la lista para evaluar la tecnología de mi empresa y quiero revisar los resultados.',
  answers: ['Sí', 'No', 'No sabemos'],
  inventory: ['Sistema y uso', 'Responsable', 'Costo y renovación', 'Quién tiene acceso de administrador', 'Datos que guarda', 'Proveedor'],
  priorities: [
    { title: 'Corregir ya', text: 'Riesgo alto y esfuerzo bajo' },
    { title: 'Planear', text: 'Impacto alto y esfuerzo alto' },
    { title: 'Aprovechar', text: 'Mejoras pequeñas que quitan trabajo repetitivo' },
    { title: 'Dejar como está', text: 'Funciona, no es un riesgo y cambiarlo no aporta' },
  ],
  card: {
    title: 'Llévate la lista a tu próxima reunión',
    text: 'Inventario, 19 preguntas y prioridades en tres páginas. PDF gratis, sin dejar tus datos.',
    pdfLabel: 'Descargar el PDF',
    pageLabel: 'Responder la lista en línea',
  },
} as const;

export interface ChecklistFront {
  title: string;
  items: string[];
}

/** Lee del Markdown de la guía los frentes («### ») y sus preguntas («- ») de la sección «Paso 2». */
export function readChecklist(body: string): ChecklistFront[] {
  const section = body.split(/^## /m).find((s) => s.startsWith('Paso 2'));
  const fronts = (section ?? '')
    .split(/^### /m)
    .slice(1)
    .map((s) => ({
      title: s.split('\n')[0].trim(),
      items: [...s.matchAll(/^- (.+)$/gm)].map((m) => m[1].replaceAll('**', '').trim()),
    }));
  const total = fronts.reduce((n, f) => n + f.items.length, 0);
  // La página, el PDF y la imagen social dicen «19 preguntas» y «seis frentes».
  if (fronts.length !== 6 || total !== 19)
    throw new Error(`[lista] la guía tiene ${fronts.length} frentes y ${total} preguntas (se esperaban 6 y 19): actualiza los textos de la lista.`);
  return fronts;
}
