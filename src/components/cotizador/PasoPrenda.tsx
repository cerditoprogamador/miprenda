"use client";

import { Check } from "lucide-react";
import { PRENDAS, obtenerUbicaciones } from "@/lib/catalogo";
import { cn } from "@/lib/utils";
import { IconoPrenda } from "./IconoPrenda";
import type { DatosPedido } from "./tipos";

export function PasoPrenda({
  datos,
  onChange,
}: {
  datos: DatosPedido;
  onChange: (parcial: Partial<DatosPedido>) => void;
}) {
  const prendaSeleccionada = PRENDAS.find((p) => p.value === datos.prenda);

  return (
    <div className="flex flex-col gap-6">
      <div role="radiogroup" aria-label="Prenda" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRENDAS.filter((p) => p.value !== "otro").map((p) => {
          const activo = datos.prenda === p.value;
          return (
            <button
              key={p.value}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => {
                const u = obtenerUbicaciones(p.value);
                onChange({
                  prenda: p.value,
                  tipoPrenda: p.tipos[0]?.value ?? "",
                  ubicacion: u[0]?.value ?? "",
                });
              }}
              className={cn(
                "relative flex flex-col items-center gap-2 rounded-xl border px-3 py-4 transition-all",
                activo
                  ? "border-[var(--color-marca-fuerte)] bg-[var(--color-marca-suave)]"
                  : "border-[var(--color-borde)] bg-white hover:border-[var(--color-marca)]",
              )}
            >
              {activo && (
                <Check
                  className="absolute top-2 right-2 size-3.5 text-[var(--color-marca-fuerte)]"
                  aria-hidden
                />
              )}
              <IconoPrenda prenda={p.value} />
              <span className="text-sm font-semibold text-[var(--color-tinta)]">
                {p.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          const u = obtenerUbicaciones("otro");
          onChange({
            prenda: "otro",
            tipoPrenda: "otro",
            ubicacion: u[0]?.value ?? "",
          });
        }}
        className={cn(
          "self-start text-sm font-semibold underline decoration-dotted underline-offset-4 transition-colors",
          datos.prenda === "otro"
            ? "text-[var(--color-marca-fuerte)]"
            : "text-[var(--color-tinta-media)] hover:text-[var(--color-tinta)]",
        )}
      >
        Es otra prenda / no está en la lista
      </button>

      {prendaSeleccionada && prendaSeleccionada.tipos.length > 1 && (
        <fieldset>
          <legend className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
            Tipo de {prendaSeleccionada.label.toLowerCase()}
          </legend>
          <div role="radiogroup" className="flex flex-wrap gap-2">
            {prendaSeleccionada.tipos.map((t) => {
              const activo = datos.tipoPrenda === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  onClick={() => onChange({ tipoPrenda: t.value })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    activo
                      ? "border-[var(--color-tinta)] bg-[var(--color-tinta)] text-[var(--color-crema)]"
                      : "border-[var(--color-borde)] text-[var(--color-tinta)] hover:border-[var(--color-marca)]",
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}
