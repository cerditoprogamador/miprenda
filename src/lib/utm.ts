/**
 * Captura de UTMs.
 *
 * El sitio actual reparte el link como
 * `?utm_source=ig&utm_medium=social&utm_content=link_in_bio` pero no tiene
 * analítica ni guarda los parámetros en ningún lado, así que esa información se
 * pierde entera. Acá se leen en la primera visita, se guardan en sessionStorage
 * y viajan pegadas al lead.
 */

const CLAVE = "miprenda:utm";

export interface Utm {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  referrer?: string;
  landing?: string;
}

const CAMPOS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

/** Guarda las UTMs de la primera visita de la sesión. Idempotente. */
export function capturarUtm(): void {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(CLAVE)) return;

    const params = new URLSearchParams(window.location.search);
    const datos: Utm = {};
    for (const campo of CAMPOS) {
      const valor = params.get(campo);
      if (valor) datos[campo] = valor.slice(0, 120);
    }
    if (document.referrer) datos.referrer = document.referrer.slice(0, 200);
    datos.landing = window.location.pathname;

    sessionStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch {
    // sessionStorage bloqueado (modo privado, cookies off). No es crítico.
  }
}

export function leerUtm(): Utm {
  if (typeof window === "undefined") return {};
  try {
    const crudo = sessionStorage.getItem(CLAVE);
    return crudo ? (JSON.parse(crudo) as Utm) : {};
  } catch {
    return {};
  }
}

/** Etiqueta legible para el mensaje de WhatsApp y el aviso del lead. */
export function origenLegible(utm: Utm): string {
  if (utm.utm_source === "ig" || utm.utm_source === "instagram") {
    return utm.utm_content === "link_in_bio"
      ? "Instagram (link in bio)"
      : "Instagram";
  }
  if (utm.utm_source) return utm.utm_source;
  if (utm.referrer?.includes("google.")) return "Google";
  if (utm.referrer) return `Referido (${new URL(utm.referrer).hostname})`;
  return "Directo";
}
