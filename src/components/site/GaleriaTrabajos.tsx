"use client";

import ScrollReveal from "@/components/ScrollReveal";
import Masonry from "@/components/Masonry";
import { NEGOCIO } from "@/lib/negocio";

/**
 * Galería de trabajos.
 *
 * Mientras el cliente entrega las fotos reales de pedidos (12–15 mínimo,
 * ver plan), se muestran fotos de stock de Unsplash como relleno visual —
 * mejor una galería con vida que 8 recuadros con un ícono de cámara. La
 * leyenda de abajo deja claro que son ilustrativas, no trabajos entregados.
 */
const FOTOS_STOCK = [
  {
    id: "1",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    height: 720,
  },
  {
    id: "2",
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
    height: 500,
  },
  {
    id: "3",
    img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80",
    height: 620,
  },
  {
    id: "4",
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80",
    height: 480,
  },
  {
    id: "5",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    height: 560,
  },
  {
    id: "6",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    height: 700,
  },
  {
    id: "7",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    height: 520,
  },
  {
    id: "8",
    img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    height: 640,
  },
].map((f) => ({ ...f, url: NEGOCIO.instagram }));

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

      <div className="h-[640px] sm:h-[760px]">
        <Masonry items={FOTOS_STOCK} animateFrom="bottom" blurToFocus />
      </div>

      <p className="mt-6 max-w-lg text-sm text-[var(--color-tinta-media)]">
        Fotos ilustrativas mientras sumamos las de bordado, serigrafía y DTF
        de pedidos entregados. Mientras tanto, pedinos ejemplos por WhatsApp.
      </p>
    </section>
  );
}
