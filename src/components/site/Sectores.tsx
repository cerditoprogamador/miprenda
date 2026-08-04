"use client";

import { Building2, ChefHat, HeartPulse, PartyPopper } from "lucide-react";
import type { ComponentType } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { SECTORES } from "@/lib/catalogo";
import { Revelar } from "./Revelar";

const ICONOS: Record<string, ComponentType<{ className?: string }>> = {
  gastronomia: ChefHat,
  empresas: Building2,
  eventos: PartyPopper,
  salud: HeartPulse,
};

export function Sectores() {
  return (
    <section id="sectores" className="contenedor py-20 sm:py-28">
      <div className="mb-12 max-w-xl">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
          Para quién trabajamos
        </p>
        <h2 className="font-display text-3xl text-[var(--color-tinta)] sm:text-4xl">
          Un uniforme para cada sector
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {SECTORES.map((s, i) => {
          const Icono = ICONOS[s.slug];
          return (
            <Revelar key={s.slug} delayMs={i * 90}>
              <SpotlightCard
                spotlightColor="rgba(223, 178, 89, 0.35)"
                className="!rounded-2xl !border-[var(--color-borde)] !bg-white !p-7"
              >
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-[var(--color-marca-suave)]">
                  <Icono className="size-6 text-[var(--color-marca-fuerte)]" />
                </span>
                <h3 className="font-display mb-2 text-xl text-[var(--color-tinta)]">
                  {s.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-tinta-media)]">
                  {s.texto}
                </p>
              </SpotlightCard>
            </Revelar>
          );
        })}
      </div>
    </section>
  );
}
