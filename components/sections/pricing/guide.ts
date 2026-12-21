import { formatCOP, getAllPlans } from '@/data/pricing'
import type { ProjectSize } from '@/types/pricing.types'

export const plans=getAllPlans()
export const cost=(i:number)=>plans[i].price?formatCOP(plans[i].price):'Sin costo'
export const questions=[
  ['¿Qué necesitas','para decidir?',[
    'Solo quiero saber cuánto podría costar',
    'Quiero definir qué construir y a qué precio',
    'Necesito comparar dos formas de hacerlo',
    'Quiero probarlo antes de aprobarlo',
  ]],
  ['¿Qué tan grande','es el proyecto?',[
    'Pequeño · Una tarea concreta',
    'Mediano · Varios procesos conectados',
    'Grande · Varios equipos o sistemas',
    'Todavía no lo sé',
  ]],
  ['¿Cuánto invertirías','en la cotización?',[
    'Quiero empezar gratis',
    ...plans.slice(1).map((p,i)=>i===plans.length-2?formatCOP(p.price)+' COP o más':'Hasta '+formatCOP(p.price)+' COP'),
    'Prefiero decidir según lo que reciba',
  ]],
] as const
const reasons=[
  'Un rango orientativo te permite decidir si avanzas. Incluye una cotización por empresa.',
  'Recibes un documento con módulos, tiempos y precio sin tener que agendar una reunión larga.',
  'Puedes contrastar dos formas de ejecutar el proyecto con sus costos y etapas en una reunión de descubrimiento.',
  'Puedes navegar una versión de prueba antes de decidir. Incluye también el análisis de Estratégica.',
]
const missing=['','el documento de alcance','la reunión con dos alternativas','el prototipo navegable']
const sizes:ProjectSize[]=['small','medium','large']

export function recommend([goal,size,budget]:number[]){
  const pick=Math.min(goal,budget)
  const gap=pick<goal
  const explanation=gap?
    'Para tu objetivo necesitas '+plans[goal].name+' ('+cost(goal)+'). '+plans[pick].name+' cabe en tu presupuesto, pero no incluye '+missing[goal]+'.':reasons[goal]
  let hint=''
  if(size<3&&!plans[goal].sizes.includes(sizes[size])){
    hint=size===2?'Para un proyecto grande, revisa si necesitas también una reunión de descubrimiento.':
      'Si tu equipo puede decidir sin '+missing[goal]+', compara el plan anterior.'
  }
  return {pick,other:gap?goal:Math.abs(pick-1),explanation,hint}
}
