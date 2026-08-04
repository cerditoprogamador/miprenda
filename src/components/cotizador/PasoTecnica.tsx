"use client";

import { Check } from "lucide-react";
import { TECNICAS } from "@/lib/catalogo";
import { cn } from "@/lib/utils";
import type { DatosPedido } from "./tipos";

export function PasoTecnica({
  datos,
  onChange,
}: {
  datos: DatosPedido;
  onChange: (parcial: Partial<DatosPedido>) => void;
}) {
  return (
    <div role="radiogroup" aria-label="Técnica de personalización" className="flex flex-col gap-2.5">
      {TECNICAS.map((t) => {
        const activo = datos.tecnica === t.value;
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={activo}
            onClick={() => onChange({ tecnica: t.value })}
            className={cn(
              "relative flex flex-col gap-1 rounded-xl border px-5 py-4 text-left transition-all",
              activo
                ? "border-[var(--color-marca-fuerte)] bg-[var(--color-marca-suave)]"
                : "border-[var(--color-borde)] bg-white hover:border-[var(--color-marca)]",
            )}
          >
            {activo && (
              <Check
                className="absolute top-4 right-4 size-4 text-[var(--color-marca-fuerte)]"
                aria-hidden
              />
            )}
            <span className="pr-6 text-base font-bold text-[var(--color-tinta)]">
              {t.label}
              <span className="ml-2 text-xs font-medium text-[var(--color-tinta-media)]">
                {t.desc}
              </span>
            </span>
            <span className="text-sm leading-relaxed text-[var(--color-tinta-media)]">
              {t.detalle}
            </span>
          </button>
        );
      })}
    </div>
  );
}
