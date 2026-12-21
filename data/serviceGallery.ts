export const galleryCopy = {
  label: '04 / Servicios',
  heading: 'Prueba lo que',
  accent: 'construimos.',
  intro: 'Elige un servicio y prueba cómo resolvería una tarea de tu negocio.',
  simulation: 'Simulación con datos de ejemplo',
  select: 'Elige un ejemplo',
  learn: 'Cómo funciona',
  close: 'Cerrar demostración',
  reset: 'Probar otro ejemplo',
  contact: 'Hablemos de tu proyecto',
  pause: 'Pausar movimiento',
  play: 'Reanudar movimiento',
}

export const demos = [
  {
    "scene": "voice",
    "name": "Automatizaciones con n8n",
    "title": "De un audio a una tarea.",
    "description": "Elige la transcripción de una nota de voz. Mira cómo se convierte en una tarea con responsable y plazo.",
    "source": "TINA · Telegram",
    "action": "Asignar tarea",
    "examples": [
      {
        "input": "Ana, envía la propuesta el viernes.",
        "result": "Enviar la propuesta",
        "note": "Ana · Viernes · Pendiente"
      },
      {
        "input": "Luis, revisa el inventario mañana.",
        "result": "Revisar el inventario",
        "note": "Luis · Mañana · Pendiente"
      },
      {
        "input": "Hay que llamar al proveedor.",
        "result": "Faltan datos",
        "note": "Antes de crear la tarea, pregunta quién debe llamar y para cuándo."
      }
    ],
    "learn": "Telegram entrega el mensaje a n8n. La IA extrae la tarea, el responsable y la fecha. El flujo valida esos campos antes de crear una tarea en ClickUp.",
    "output": "ClickUp · Vista previa"
  },
  {
    "scene": "app",
    "name": "Desarrollo web y móvil",
    "title": "Un pedido en dos pantallas.",
    "description": "Selecciona una cantidad desde el celular y comprueba qué vería el equipo en su panel de pedidos.",
    "source": "Tienda · Pedido 024",
    "action": "Simular pedido",
    "examples": [
      {
        "input": "1 café · $6.000",
        "result": "1 café · $6.000",
        "note": "Preparar una bebida. Inventario restante de la demo, 2 unidades."
      },
      {
        "input": "2 cafés · $12.000",
        "result": "2 cafés · $12.000",
        "note": "Preparar dos bebidas. Inventario restante de la demo, 1 unidad."
      },
      {
        "input": "4 cafés · $24.000",
        "result": "Inventario insuficiente",
        "note": "Quedan 3 unidades. La tienda pide ajustar la cantidad antes de cobrar."
      }
    ],
    "learn": "La interfaz consulta el inventario antes de aceptar el pedido. Un servidor valida la cantidad y actualiza la pantalla del equipo.",
    "output": "Panel del equipo"
  },
  {
    "scene": "crm",
    "name": "CRM y ventas",
    "title": "Un cliente, una sola ficha.",
    "description": "Simula una consulta y mira cómo el equipo comercial recibe el contexto de cada conversación.",
    "source": "ARIA · Entrada al CRM",
    "action": "Procesar consulta",
    "examples": [
      {
        "input": "Formulario · Contacto nuevo",
        "result": "Nueva oportunidad",
        "note": "Crear ficha y asignar al equipo de ventas."
      },
      {
        "input": "WhatsApp · Contacto existente",
        "result": "Ficha actualizada",
        "note": "Añadir la consulta al historial y conservar al responsable."
      },
      {
        "input": "Formulario · Sin datos de contacto",
        "result": "Pendiente de revisión",
        "note": "Solicitar un medio de contacto antes de crear la ficha."
      }
    ],
    "learn": "Una integración recibe la consulta, compara los identificadores disponibles y decide si debe crear, actualizar o remitir la ficha a revisión.",
    "output": "CRM · Resultado"
  },
  {
    "scene": "ai",
    "name": "Inteligencia artificial",
    "title": "Una respuesta con contexto.",
    "description": "Prueba distintas preguntas y descubre cuándo un asistente puede responder y cuándo debería intervenir una persona.",
    "source": "LIA · Mensaje de ejemplo",
    "action": "Simular respuesta",
    "examples": [
      {
        "input": "¿A qué hora abren?",
        "result": "Horario de la tienda",
        "note": "Abrimos de lunes a viernes de 9 a 6. ¿Qué día quieres venir?"
      },
      {
        "input": "¿Puedo pedir una cotización?",
        "result": "Intención de compra",
        "note": "¿Qué producto buscas y cuántas unidades necesitas?"
      },
      {
        "input": "Necesito un reembolso.",
        "result": "Atención humana",
        "note": "El asistente remite el caso al equipo responsable sin aprobar el reembolso."
      }
    ],
    "learn": "En un proyecto real, el asistente consulta información aprobada por el negocio y sigue reglas de escalamiento. Aquí las respuestas están preparadas para la demostración.",
    "output": "Asistente · Borrador"
  },
  {
    "scene": "mcp",
    "name": "Servidores MCP",
    "title": "Tu IA consulta tus sistemas.",
    "description": "Decide qué consulta hace un asistente con acceso de lectura. Observa los límites de ese permiso.",
    "source": "Catálogo · Solo lectura",
    "action": "Probar permiso",
    "examples": [
      {
        "input": "Consultar existencias",
        "result": "Consulta permitida",
        "note": "El catálogo de ejemplo indica 3 unidades disponibles."
      },
      {
        "input": "Cambiar un precio",
        "result": "Cambio bloqueado",
        "note": "El permiso permite consultar productos, pero impide modificar precios."
      },
      {
        "input": "Consultar una referencia desconocida",
        "result": "Sin coincidencias",
        "note": "El asistente solicita otra referencia antes de responder."
      }
    ],
    "learn": "MCP permite conectar un asistente con herramientas. El servidor comprueba identidad, permisos y parámetros antes de ejecutar cada operación.",
    "output": "Permisos · Resultado"
  },
  {
    "scene": "audit",
    "name": "Consultoría tecnológica",
    "title": "¿Qué conviene revisar primero?",
    "description": "Compara cuánto trabajo mensual representa una tarea repetitiva. Elige un escenario para calcularlo.",
    "source": "Diagnóstico · Ejemplo",
    "action": "Calcular tiempo",
    "examples": [
      {
        "input": "12 tareas al día · 5 min cada una",
        "result": "20 horas al mes",
        "note": "12 × 5 min × 20 días ÷ 60. Empieza midiendo una semana real."
      },
      {
        "input": "5 tareas al día · 15 min cada una",
        "result": "25 horas al mes",
        "note": "5 × 15 min × 20 días ÷ 60. Revisa cuánto tiempo exige el criterio de una persona."
      },
      {
        "input": "2 tareas al día · 3 min cada una",
        "result": "2 horas al mes",
        "note": "2 × 3 min × 20 días ÷ 60. Prueba primero una plantilla sencilla."
      }
    ],
    "learn": "El cálculo usa 20 días de trabajo. El tiempo total dedicado a una tarea es distinto del ahorro posible. Para estimarlo hacen falta datos del piloto, costes y excepciones.",
    "output": "Carga de trabajo estimada"
  }
] as const

export type Scene = typeof demos[number]["scene"]
