"use client";

import Magnet from "@/components/Magnet";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";
import { cn } from "@/lib/utils";

function GlifoWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.07 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2A9.94 9.94 0 0 0 2.1 11.94c0 1.75.46 3.46 1.34 4.97L2 22l5.23-1.37a9.9 9.9 0 0 0 4.8 1.23h.01a9.94 9.94 0 0 0 0-19.86Zm5.8 15.74a8.24 8.24 0 0 1-5.8 2.4h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.25 8.25 0 1 1 12.8 1.46Z" />
    </svg>
  );
}

/**
 * Botón flotante de WhatsApp, fijo abajo a la derecha.
 *
 * El efecto es `Magnet` de ReactBits: la burbuja se corre hacia el cursor
 * cuando se acerca. Se suma un anillo que late para que se lea como canal
 * de contacto vivo — WhatsApp es por donde realmente entra la consulta.
 *
 * En celular sube por encima de la barra fija de "Pedir presupuesto" para no
 * pisarla; en desktop, donde esa barra no existe, se apoya en el borde.
 */
export function BurbujaWhatsApp({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "fixed right-4 bottom-[76px] z-50 sm:right-6 sm:bottom-6",
        className,
      )}
    >
      <Magnet padding={70} magnetStrength={4} wrapperClassName="shrink-0">
        <a
          href={linkWhatsApp(
            "Hola, quiero consultar sobre uniformes para mi empresa.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribinos por WhatsApp al ${NEGOCIO.telefonoVisible}`}
          className="group relative flex items-center gap-2.5"
        >
          <span className="relative flex size-[60px] items-center justify-center rounded-full bg-[#25D366]/30 text-white shadow-[0_0_25px_rgba(37,211,102,0.45)] ring-1 ring-white/25 backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#25D366]/50 group-hover:shadow-[0_0_35px_rgba(37,211,102,0.65)]">
            {/* Anillo pulsante glassmorphism. `motion-reduce` lo apaga. */}
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/25 ring-1 ring-[#25D366]/30 motion-reduce:animate-none" />
            {/* Brillo sutil interior */}
            <span className="absolute inset-[2px] rounded-full bg-gradient-to-br from-white/15 to-transparent pointer-events-none" />
            <GlifoWhatsApp className="relative size-7 drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
          </span>
        </a>
      </Magnet>
    </div>
  );
}
