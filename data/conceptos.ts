export type ConceptId = 'a' | 'b' | 'c'

export interface ConceptCopy {
  id: ConceptId
  name: string
  title: string
  lead: string
  idea: string
  tech: string
  captions: { from: number; to: number; text: string }[]
  demoTitle: string
  demoLead: string
}

export const common = {
  contact: { label: 'Hablemos', href: '/#contact' },
  work: { label: 'Ver proyectos', href: '/#projects' },
  cue: 'Desliza para construirlo',
  demoTag: 'Demo · datos de ejemplo',
  exitTitle: '¿Y en tu negocio, qué construimos?',
  exitLead: 'Cuéntanos cómo trabajas hoy. Te mostramos qué se puede resolver con software.',
}

export const concepts: Record<ConceptId, ConceptCopy> = {
  a: {
    id: 'a',
    name: 'Particle Flow',
    title: 'Convertimos ideas en productos digitales.',
    lead: 'Software a la medida, apps y automatizaciones con IA. Hecho en Colombia.',
    idea: 'La energía de la O se vuelve información y arma un sistema que responde.',
    tech: 'WebGL · partículas en GPU',
    captions: [
      { from: 0.13, to: 0.34, text: 'Todo empieza con una idea.' },
      { from: 0.35, to: 0.56, text: 'La ordenamos en piezas claras.' },
      { from: 0.57, to: 0.75, text: 'Y las conectamos para que trabajen juntas.' },
    ],
    demoTitle: 'Envía una solicitud.',
    demoLead: 'Elige un mensaje y mira cómo se convierte en una acción.',
  },
  b: {
    id: 'b',
    name: 'Digital Assembly',
    title: 'Construimos el software que mueve tu negocio.',
    lead: 'Aplicaciones, plataformas y automatizaciones a la medida de cómo trabajas.',
    idea: 'Un producto desarmado capa por capa que encaja hasta funcionar.',
    tech: 'CSS 3D y SVG · sin WebGL',
    captions: [
      { from: 0.14, to: 0.35, text: 'Primero, el plano.' },
      { from: 0.36, to: 0.58, text: 'Después, cada capa: datos, lógica e interfaz.' },
      { from: 0.59, to: 0.76, text: 'Y al final, todo encaja.' },
    ],
    demoTitle: 'Ahora muévelo.',
    demoLead: 'Cambia los pedidos o automatiza una tarea. El panel recalcula al instante.',
  },
  c: {
    id: 'c',
    name: 'Cinematic Transformation',
    title: 'Entra con una idea. Sal con un producto.',
    lead: 'Diseñamos y desarrollamos software, apps e inteligencia artificial para empresas.',
    idea: 'La cámara cruza la O, recorre el sistema por dentro y descubre el producto.',
    tech: 'WebGL · cámara y piezas instanciadas',
    captions: [
      { from: 0.3, to: 0.46, text: 'Por dentro, un producto es arquitectura.' },
      { from: 0.47, to: 0.62, text: 'Miles de decisiones que nadie ve.' },
      { from: 0.63, to: 0.77, text: 'Por fuera, solo funciona.' },
    ],
    demoTitle: 'Somos NextFlow.',
    demoLead: '¿Qué quieres construir?',
  },
}

export interface RequestCase {
  id: string
  message: string
  steps: [string, string, string, string]
  result: string
}

export const flowSteps = ['Mensaje', 'Inteligencia', 'Datos', 'Acción'] as const

export const requests: RequestCase[] = [
  {
    id: 'cotizar',
    message: '¿Cuánto valen 40 uniformes?',
    steps: ['Recibido', 'Es una cotización', 'Hay 62 disponibles', 'Cotización lista'],
    result: 'Cotización por 40 uniformes creada y lista para que alguien la apruebe.',
  },
  {
    id: 'pedido',
    message: '¿Dónde va mi pedido 1042?',
    steps: ['Recibido', 'Pregunta por un envío', 'Pedido 1042 en ruta', 'Respuesta enviada'],
    result: 'El cliente ya sabe que su pedido 1042 va en ruta y llega mañana.',
  },
  {
    id: 'factura',
    message: 'Mi factura tiene un error.',
    steps: ['Recibido', 'Es un reclamo', 'Factura 318 encontrada', 'Tarea asignada'],
    result: 'Contabilidad tiene la tarea con la factura 318 adjunta.',
  },
]

export const automations = [
  { id: 'consultas', label: 'Responder consultas', minutes: 3 },
  { id: 'facturas', label: 'Generar facturas', minutes: 2 },
  { id: 'inventario', label: 'Actualizar inventario', minutes: 1 },
] as const

/** Peso relativo de cada día sobre el promedio de pedidos. Suma 6 en 6 días. */
export const week = [
  { day: 'Lun', weight: 1.1 },
  { day: 'Mar', weight: 0.85 },
  { day: 'Mié', weight: 0.95 },
  { day: 'Jue', weight: 1 },
  { day: 'Vie', weight: 1.3 },
  { day: 'Sáb', weight: 0.8 },
] as const
