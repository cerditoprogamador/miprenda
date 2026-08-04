/**
 * Planes de diseño web, portados del sitio actual. Ahí convivían con el
 * cotizador de indumentaria en la misma página, interponiéndose en el
 * camino de conversión de quien busca uniformes. Acá viven en /web.
 *
 * También se corrige la moneda: el sitio actual mezcla "USD 200" con "$30"
 * pelado — en Argentina "$" es pesos, así que la diferencia real es de
 * ~1000×. Todo queda en USD explícito.
 */
export const INVERSION_INICIAL_USD = 200;

export const PLANES_WEB = [
  {
    numero: "01",
    nombre: "Presencia",
    precioUsd: 30,
    resumen: "Sitio + Bot básico",
    destacado: false,
    caracteristicas: [
      "Sitio web 1 página",
      "Bot de bienvenida",
      "Formulario de contacto",
      "Diseño mobile-friendly",
    ],
  },
  {
    numero: "02",
    nombre: "Conversión",
    precioUsd: 50,
    resumen: "Bot con IA + Leads",
    destacado: true,
    caracteristicas: [
      "Todo lo de Presencia",
      "Bot con inteligencia artificial",
      "Captura de leads automática",
      "Integración con WhatsApp",
      "Panel de contactos",
    ],
  },
  {
    numero: "03",
    nombre: "Crecimiento",
    precioUsd: 100,
    resumen: "WhatsApp + SEO",
    destacado: false,
    caracteristicas: [
      "Todo lo de Conversión",
      "WhatsApp Business integrado",
      "SEO posicionamiento Google",
      "Reportes mensuales",
      "Soporte prioritario",
    ],
  },
] as const;
