"use client";

import ScrollReveal from "@/components/ScrollReveal";

/**
 * Galería de trabajos.
 *
 * Se removieron las fotos de stock de Unsplash porque en móvil el Masonry
 * se desbordaba y se superponía con el texto y el cotizador. Cuando el
 * cliente entregue las fotos reales se puede volver a agregar una galería
 * con layout responsive que no desborde.
 */
export function GaleriaTrabajos() {
  return (
    <section className="contenedor py-20 sm:py-28">
      <div className="max-w-xl">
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
          Pronto vas a poder ver acá las fotos reales de cada pedido
        </ScrollReveal>
      </div>

      <p className="mt-6 max-w-lg text-sm text-[var(--color-tinta-media)]">
        Estamos armando la galería con fotos de bordado, serigrafía y DTF
        de pedidos entregados. Mientras tanto, pedinos ejemplos por WhatsApp.
      </p>
    </section>
  );
}
