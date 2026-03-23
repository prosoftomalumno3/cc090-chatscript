export const demoUser = { id: 'demo-001', email: 'demo@chatscript.ai', role: 'pro' }

export const demoPlatforms = [
  { id: 'whatsapp', name: 'WhatsApp', icon: '💬', desc: 'Formato nativo WhatsApp con negritas, itálicas y emojis.' },
  { id: 'messenger', name: 'Messenger', icon: '📱', desc: 'Formato para Facebook Messenger y bots de ManyChat.' },
]

export const demoObjectives = [
  { id: 'promo', name: '🎯 Promoción', desc: 'Lanzamiento de producto, oferta especial, campaña' },
  { id: 'support', name: '🛟 Soporte', desc: 'Atención al cliente, FAQ automatizadas, flujos de ayuda' },
  { id: 'nurture', name: '💌 Nurturing', desc: 'Secuencia de bienvenida, reengagement, fidelización' },
  { id: 'survey', name: '📊 Encuesta', desc: 'Feedback de producto, NPS, satisfacción del cliente' },
]

const generateScript = (platform, objective, context) => {
  const scripts = {
    'whatsapp-promo': `*¡Hola [Nombre]!* 👋

Tenemos algo especial para ti ✨

🔥 *OFERTA EXCLUSIVA* 🔥
${context || 'Nuestro producto premium'}

Solo por *48 horas*:
✅ 30% de descuento
✅ Envío gratuito
✅ Garantía extendida

💰 Precio normal: ~$99~
💰 *Tu precio: $69* 🎉

👉 ¿Te interesa? Responde *SÍ* y te enviamos el link directo.

_Oferta válida hasta el [fecha]. Solo para miembros VIP._`,
    'whatsapp-support': `*Hola [Nombre]* 👋

Soy el asistente virtual de *${context || 'nuestra empresa'}*.

¿En qué puedo ayudarte hoy? 🤝

Selecciona una opción:
1️⃣ Seguimiento de pedido 📦
2️⃣ Devoluciones y cambios 🔄
3️⃣ Información de producto ℹ️
4️⃣ Hablar con un agente 👤

_Responde con el número de tu opción._

⏰ Horario de atención: L-V 9:00-18:00
📞 Urgencias: +34 900 XXX XXX`,
    'whatsapp-nurture': `*¡Bienvenido/a [Nombre]!* 🎉

Gracias por unirte a la familia de *${context || 'nuestra marca'}*.

Estamos encantados de tenerte aquí 💚

Esto es lo que puedes esperar:
📌 *Día 1* → Guía de inicio rápido
📌 *Día 3* → Tips exclusivos
📌 *Día 7* → Oferta de bienvenida 🎁

🔑 Tu código VIP: *WELCOME2026*
_(Úsalo en tu primera compra para un 15% extra)_

¿Alguna pregunta? Solo responde a este mensaje y te ayudamos.

_Un saludo del equipo_ ✌️`,
    'messenger-promo': `¡Hey [Nombre]! 👋

¿Viste lo nuevo? 🔥

Acaba de llegar ${context || 'nuestro producto estrella'} y tenemos algo para ti:

🎁 EARLY BIRD SPECIAL:
→ 25% OFF solo hoy
→ Acceso prioritario
→ Bonus exclusivo incluido

[Botón: 🛒 Ver oferta] → {{product_url}}
[Botón: 📋 Más info] → {{info_flow}}

⏰ La oferta expira en {{countdown_hours}} horas.`,
    'messenger-support': `¡Hola [Nombre]! 🙋

¿Necesitas ayuda? Estoy aquí para ti.

Selecciona tu consulta:

[Botón: 📦 Mi pedido] → {{order_tracking_flow}}
[Botón: 🔄 Devolución] → {{returns_flow}}
[Botón: ❓ FAQ] → {{faq_flow}}
[Botón: 👤 Agente humano] → {{handoff_flow}}

💡 Tip: Para seguimiento rápido, envíame tu número de pedido directamente.`,
  }
  const key = `${platform}-${objective}`
  return scripts[key] || scripts['whatsapp-promo']
}

export { generateScript }

export const demoGenerations = [
  {
    id: 'g-001', platform: 'whatsapp', objective: 'Promoción', context: 'Curso Experto en Chat Marketing',
    output: `*¡Hola [Nombre]!* 👋\n\n🎓 *NUEVO CURSO DISPONIBLE* 🎓\nExpert Course in Chat Marketing\n\nAprende a dominar:\n✅ WhatsApp Business API\n✅ Chatbots con ManyChat\n✅ Automatización de ventas\n\n💰 *Precio de lanzamiento: $197* (antes $397)\n\n👉 Responde *INFO* para más detalles.\n\n_Plazas limitadas. Inicio: 1 de Abril._`,
    created_at: '2026-03-23T10:00:00Z',
    compliance_score: 92,
  },
  {
    id: 'g-002', platform: 'messenger', objective: 'Soporte', context: 'E-commerce de moda',
    output: `¡Hola [Nombre]! 👗\n\n¿Necesitas ayuda con tu pedido?\n\n[Botón: 📦 Rastrear pedido] → {{tracking_flow}}\n[Botón: 📏 Guía de tallas] → {{sizing_flow}}\n[Botón: 🔄 Cambio/Devolución] → {{returns_flow}}\n\n💡 Tip: Envíame tu número de pedido para rastreo directo.`,
    created_at: '2026-03-22T14:00:00Z',
    compliance_score: 98,
  },
]

export const demoStats = { totalScripts: 47, avgCompliance: '94%', scriptsCopied: 38, creditsLeft: '∞' }
