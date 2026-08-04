"use client";

import { Camera } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Placeholder honesto de la galería de trabajos.
 *
 * El plan marca las fotos de producto como bloqueante (punto 5 del
 * diagnóstico: el sitio actual no tiene ni una imagen). Acá va `Masonry` de
 * ReactBits en cuanto el cliente entregue las 12–15 fotos mínimas — ese
 * componente pide URLs de imagen reales (`img: string`) y precarga cada una,
 * así que no tiene sentido alimentarlo con imágenes inventadas mientras
 * tanto. Se deja el bloque marcado en vez de simularlo con fotos de stock.
 */
export function GaleriaTrabajos() {
  return (
    <section className="contenedor py-20 sm:py-28">
      <div className="mb-10 max-w-xl">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
          Trabajos realizados
        </p>
        <ScrollReveal
          containerClassName="font-display"
          textClassName="text-3xl text-[var(--color-tinta)] sm:text-4xl"
          baseOpacity={0.2}
          baseRotation={0}
          blurStrength={3}
        >
          Acá van a estar las fotos reales de cada pedido
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--color-borde)] bg-[var(--color-crema-honda)] text-[var(--color-tinta-media)]"
          >
            <Camera className="size-6 opacity-50" aria-hidden />
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-lg text-sm text-[var(--color-tinta-media)]">
        Estamos sumando fotos de bordado, serigrafía y DTF de pedidos
        entregados. Mientras tanto, pedinos ejemplos por WhatsApp.
      </p>
    </section>
  );
}
