/** Datos del negocio, tomados del sitio actual (mi-prenda-app.vercel.app). */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://miprenda.com.ar";

export const NEGOCIO = {
  nombre: "Mi Prenda",
  ciudad: "Mendoza, Argentina",
  telefonoVisible: "+54 261 209-0845",
  telefonoE164: "+542612090845",
  whatsapp: "542612090845",
  instagramUsuario: "@mi.prenda",
  instagram: "https://www.instagram.com/mi.prenda",
  minimoUnidades: 10,
} as const;

/** Deep link de WhatsApp con el mensaje ya escrito. */
export function linkWhatsApp(mensaje: string) {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
