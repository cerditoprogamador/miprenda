"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/**
 * Envoltorio del fondo WebGL (`Silk`, de ReactBits).
 *
 * El sitio actual muere en móvil por no ser responsive; este rediseño no
 * puede morir por otra razón, que sería cargar Three.js de entrada en un
 * teléfono de gama media. Por eso:
 * - `dynamic(..., { ssr: false })`: no bloquea el render del servidor ni el
 *   LCP con el bundle de Three.js.
 * - Se respeta `prefers-reduced-motion`: en ese caso queda el degradé
 *   estático de abajo, sin montar el Canvas.
 * - DPR ya viene capado a 2 dentro de `Silk.tsx`.
 */

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export function FondoHero() {
  const [animar, setAnimar] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAnimar(!mq.matches);
    const onChange = () => setAnimar(!mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[var(--color-crema-honda)] via-[var(--color-crema)] to-[var(--color-marca-suave)]">
      {animar && (
        <div className="absolute inset-0 opacity-25 mix-blend-multiply">
          <Silk color="#DFB259" speed={2.4} scale={1.1} noiseIntensity={0.7} rotation={0.15} />
        </div>
      )}

      {/* Velo sobre el WebGL: sin esto el texto del hero apoya directo sobre
          las ondas doradas y el contraste cambia según la zona de la onda. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-crema)] via-[var(--color-crema)]/85 to-transparent" />

      {/* Disuelve el borde inferior hacia el color de la sección siguiente.
          Sin esto queda un corte duro entre el degradé dorado del hero y el
          crema plano de la cinta de categorías. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-crema)]" />
    </div>
  );
}
