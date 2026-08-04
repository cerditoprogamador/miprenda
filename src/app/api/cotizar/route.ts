import { NextResponse } from "next/server";

/**
 * Recibe los pedidos de presupuesto del wizard.
 *
 * El endpoint equivalente del sitio actual (`/api/submit`) no valida nada:
 * el frontend hace `await fetch(...)` sin chequear el status y marca éxito
 * igual, así que un 500 ahí se pierde en silencio. Acá cada fallo de
 * validación devuelve un status real, y el cliente (`Cotizador.tsx`) sí lo
 * chequea.
 *
 * Destino del lead: pendiente de que el cliente confirme dónde le llegan
 * hoy los pedidos (email, planilla, WhatsApp Business — ver plan, sección
 * "Qué necesito del cliente"). Mientras tanto:
 *  - Si existe `LEAD_WEBHOOK_URL` en las variables de entorno, se reenvía
 *    ahí (Slack, Zapier, Make, un Sheet vía webhook, etc. — cualquiera que
 *    acepte un POST JSON).
 *  - Siempre queda un registro estructurado en los logs de la función, que
 *    es auditable desde Vercel aunque el webhook todavía no esté cargado.
 */

const CAMPOS_TEXTO_REQUERIDOS = ["empresa", "contacto", "prenda"] as const;
const LARGO_MAXIMO_CAMPO = 500;
const PESO_MAXIMO_LOGO = 8 * 1024 * 1024; // 8 MB, igual que el límite del cliente.
const TIPOS_LOGO_ACEPTADOS = new Set([
  "application/pdf",
  "application/postscript", // .ai / .eps
  "image/svg+xml",
  "image/png",
  "application/octet-stream", // algunos navegadores mandan .ai/.eps así
]);

function textoDe(form: FormData, clave: string): string {
  const valor = form.get(clave);
  return typeof valor === "string" ? valor.trim().slice(0, LARGO_MAXIMO_CAMPO) : "";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "No se pudo leer el formulario." },
      { status: 400 },
    );
  }

  const errores: string[] = [];
  for (const campo of CAMPOS_TEXTO_REQUERIDOS) {
    if (!textoDe(form, campo)) errores.push(`Falta el campo "${campo}".`);
  }

  const logo = form.get("logo");
  if (logo instanceof File && logo.size > 0) {
    if (logo.size > PESO_MAXIMO_LOGO) {
      errores.push("El logo supera el tamaño máximo permitido (8 MB).");
    }
    if (logo.type && !TIPOS_LOGO_ACEPTADOS.has(logo.type)) {
      errores.push("El formato del logo no es válido.");
    }
  }

  if (errores.length > 0) {
    return NextResponse.json({ ok: false, error: errores.join(" ") }, { status: 400 });
  }

  const pedido = {
    recibidoEn: new Date().toISOString(),
    empresa: textoDe(form, "empresa"),
    contacto: textoDe(form, "contacto"),
    prenda: textoDe(form, "prenda"),
    prendaLabel: textoDe(form, "prendaLabel"),
    tipoPrenda: textoDe(form, "tipoPrenda"),
    tramo: textoDe(form, "tramo"),
    tecnica: textoDe(form, "tecnica"),
    color: textoDe(form, "color"),
    ubicacion: textoDe(form, "ubicacion"),
    tamanio: textoDe(form, "tamanio"),
    observaciones: textoDe(form, "observaciones"),
    origen: textoDe(form, "origen"),
    utm: textoDe(form, "utm"),
    logoAdjunto: logo instanceof File && logo.size > 0 ? logo.name : null,
  };

  // Registro de auditoría, siempre disponible aunque el webhook falle o no
  // esté configurado todavía.
  console.info("[cotizar] Nuevo pedido de presupuesto", pedido);

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const respuestaWebhook = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(pedido),
      });
      if (!respuestaWebhook.ok) {
        console.error(
          `[cotizar] El webhook de leads respondió ${respuestaWebhook.status}. El pedido quedó solo en el log.`,
        );
      }
    } catch (error) {
      // No tirar el pedido por un webhook caído: ya quedó en el log de arriba.
      console.error("[cotizar] No se pudo reenviar al webhook de leads:", error);
    }
  }

  return NextResponse.json({ ok: true });
}
