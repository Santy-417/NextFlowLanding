/** Cierre del hero: presenta a NextFlow y lleva a una conversación. Los ejemplos salen de data/projects.ts. */
export interface BuildOption {
  id: string
  label: string
  title: string
  text: string
  /** Proyecto real relacionado. */
  example?: { name: string; text: string }
  /** Mensaje con el que se abre WhatsApp. */
  message: string
  /** Acción principal distinta de WhatsApp. */
  action?: { label: string; href: string }
}

export const build = {
  brand: 'Somos NextFlow.',
  promise: 'Creamos el software que tu negocio necesita.',
  question: '¿Qué quieres construir?',
  /** Pendiente de confirmar qué proyectos se pueden mostrar aquí. */
  showExamples: false,
  exampleLabel: 'Ya lo construimos',
  whatsapp: 'Hablemos por WhatsApp',
}

export const buildOptions: BuildOption[] = [
  {
    id: 'app',
    label: 'Una app o plataforma',
    title: 'Tu idea, funcionando en la web y el celular.',
    text: 'La diseñamos y desarrollamos a la medida de cómo trabaja tu negocio.',
    example: { name: 'Tobias', text: 'Reúne en un solo lugar el marketing, el contenido y la operación de un e-commerce.' },
    message: 'Hola, NextFlow. Quiero construir una app o plataforma para mi negocio.',
  },
  {
    id: 'automatizar',
    label: 'Automatizar tareas',
    title: 'Lo repetitivo se hace solo.',
    text: 'Conectamos las herramientas que ya usas para que nadie tenga que copiar datos a mano.',
    example: { name: 'ARIA', text: 'Lleva al CRM los clientes potenciales que llegan de distintos canales.' },
    message: 'Hola, NextFlow. Quiero automatizar tareas de mi negocio.',
  },
  {
    id: 'ia',
    label: 'Una IA que atienda clientes',
    title: 'Respuestas inmediatas, a cualquier hora.',
    text: 'Creamos un asistente que conoce tu negocio, resuelve dudas y agenda reuniones.',
    example: { name: 'LIA', text: 'Atiende por WhatsApp, reconoce a los interesados y acompaña la venta.' },
    message: 'Hola, NextFlow. Quiero una IA que atienda a mis clientes.',
  },
  {
    id: 'explorar',
    label: 'No sé por dónde empezar',
    title: 'Empecemos por entender tu negocio.',
    text: 'Responde cuatro preguntas y llévate una guía para descubrir qué vale la pena resolver primero. Es gratis y sin registro.',
    action: { label: 'Empezar la guía', href: '/#blueprint' },
    message: 'Hola, NextFlow. Quiero mejorar mi negocio con tecnología y no sé por dónde empezar.',
  },
]
