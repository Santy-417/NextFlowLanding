export const journey = [
  {
    name: 'MUSA', time: '09:00', title: 'Crea la publicación.',
    copy: 'Elige cómo presentar la bruma facial de Lúma. MUSA adapta el texto y la imagen para redes.',
    action: 'Simular publicación', stack: 'OpenAI · DALL-E · n8n',
  },
  {
    name: 'LIA', time: '14:30', title: 'Atiende a Valeria.',
    copy: 'Valeria vio tu publicación y te escribió por WhatsApp. Cambia la cantidad que quiere comprar y mira cómo responde LIA.',
    action: 'Confirmar pedido', stack: 'WhatsApp API · OpenAI · n8n',
  },
  {
    name: 'ARIA', time: '14:31', title: 'Reúne sus mensajes.',
    copy: 'Valeria ya había dejado su teléfono. Desliza la línea para ver cómo ARIA reúne los registros en una sola ficha del CRM.',
    action: 'Unificar y continuar', stack: 'HubSpot · Webhooks · n8n',
  },
  {
    name: 'TINA', time: '14:32', title: 'Organiza la entrega.',
    copy: 'Elige una instrucción de Telegram. TINA prepara la tarea en ClickUp con el pedido, el responsable y la fecha.',
    action: 'Asignar tarea', stack: 'Telegram · ClickUp · n8n',
  },
  {
    name: 'BELLA', time: '18:00', title: 'Cierra el día.',
    copy: 'BELLA organiza las ventas del live de la tienda. Descarga el reporte con el pedido que acabas de preparar.',
    action: 'Analizar la venta', stack: 'Google Sheets · Gmail · n8n',
  },
  {
    name: 'Tobías', time: '18:05', title: 'Decide qué sigue.',
    copy: 'Pregunta por la campaña de Lúma. Tobías cruza las visitas con los pedidos para ayudarte a decidir qué probar mañana.',
    action: 'Hablemos de mi negocio', stack: 'FastAPI · LangGraph · Supabase',
  },
]

export const campaigns = [
  ['Cercano', 'Una pausa para tu piel.', 'Una bruma ligera para acompañarte a cualquier hora.'],
  ['Enérgico', 'Tu rutina, más fresca.', 'Rocía, respira y sigue con tu día.'],
  ['Informativo', 'Conoce nuestra bruma.', 'Descubre su textura y aroma en nuestro próximo live.'],
]

export const tasks = [
  ['Ana', 'Preparar el pedido', 'hoy', 'Ana, prepara el pedido hoy'],
  ['Luis', 'Coordinar el envío', 'mañana', 'Luis, coordina el envío mañana'],
  ['Sol', 'Confirmar la entrega', 'el viernes', 'Sol, confirma la entrega el viernes'],
]

export const questions = ['¿Cuánto vendí?', '¿Qué porcentaje compró?', '¿Qué probarías mañana?']
export const channels = ['WhatsApp', 'Formulario', 'Instagram', 'Tienda']
export const unitPrice = 42000
