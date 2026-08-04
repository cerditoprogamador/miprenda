import { CheckCircle2, MessageCircle } from "lucide-react";
import { buscarColor, buscarPrenda, buscarTamanio, buscarTecnica, buscarUbicacion } from "@/lib/catalogo";
import { ESTIMADOR_ACTIVO, estimar, formatearPesos } from "@/lib/precios";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";
import type { DatosPedido } from "./tipos";

/**
 * Cierre del wizard tras el envío exitoso.
 *
 * Hoy el sitio solo dice "presupuesto en menos de 24 horas" y ahí se corta
 * el impulso. Cuando `ESTIMADOR_ACTIVO` esté prendido (con precios reales
 * cargados en lib/precios.ts) esto muestra un rango en el momento, que ancla
 * expectativa y da un motivo para no cerrar la pestaña.
 */
export function Resumen({ datos, tramoUnidades }: {
  datos: DatosPedido;
  tramoUnidades: { min: number; max: number } | null;
}) {
  const prenda = buscarPrenda(datos.prenda);
  const tecnica = buscarTecnica(datos.tecnica);
  const color = buscarColor(datos.color);
  const ubicacion = buscarUbicacion(datos.prenda, datos.ubicacion);
  const tamanio = buscarTamanio(datos.tamanio);

  const estimacion =
    tramoUnidades &&
    estimar(
      { prenda: datos.prenda, tecnica: datos.tecnica, tamanio: datos.tamanio, tramo: datos.tramo },
      tramoUnidades.min,
      tramoUnidades.max,
    );

  const mensajeWhatsApp = [
    `Hola, quiero pedir presupuesto:`,
    prenda && `- Prenda: ${prenda.label}${datos.tipoPrenda ? ` (${datos.tipoPrenda})` : ""}`,
    tecnica && `- Técnica: ${tecnica.label}`,
    color && `- Color: ${color.label}`,
    ubicacion && `- Ubicación: ${ubicacion.label}`,
    tamanio && `- Tamaño logo: ${tamanio.label}`,
    tramoUnidades && `- Cantidad: ${tramoUnidades.min} a ${tramoUnidades.max} unidades`,
    datos.empresa && `- Empresa: ${datos.empresa}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="flex flex-col items-center gap-5 py-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-[var(--color-marca-suave)]">
        <CheckCircle2 className="size-7 text-[var(--color-marca-fuerte)]" aria-hidden />
      </span>

      <div>
        <h3 className="font-display mb-1 text-2xl">Solicitud recibida</h3>
        <p className="text-sm leading-relaxed text-[var(--color-tinta-media)]">
          Te confirmamos el presupuesto exacto por WhatsApp o email. Respondemos en el día.
        </p>
      </div>

      {estimacion && ESTIMADOR_ACTIVO && (
        <div className="w-full max-w-xs rounded-xl border border-[var(--color-marca)] bg-[var(--color-marca-suave)] px-6 py-4">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
            Rango estimado
          </p>
          <p className="font-display mt-1 text-xl text-[var(--color-tinta)]">
            {formatearPesos(estimacion.totalMin)} – {formatearPesos(estimacion.totalMax)}
          </p>
          <p className="mt-1 text-xs text-[var(--color-tinta-media)]">
            Confirmamos el precio exacto según diseño final.
          </p>
        </div>
      )}

      <a
        href={linkWhatsApp(mensajeWhatsApp)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-tinta-media)] underline decoration-dotted underline-offset-4 hover:text-[var(--color-tinta)]"
      >
        <MessageCircle className="size-4" />
        Escribinos por WhatsApp también, {NEGOCIO.telefonoVisible}
      </a>
    </div>
  );
}
