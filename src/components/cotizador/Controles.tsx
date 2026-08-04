"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Controles del cotizador.
 *
 * En el sitio actual los selectores de color eran `<button title="...">` sin
 * nombre accesible, y solo había un `<label>` en todo el formulario. Acá cada
 * grupo es un `radiogroup`/`fieldset` real con foco y teclado.
 */

export function Campo({
  etiqueta,
  htmlFor,
  ayuda,
  requerido,
  children,
}: {
  etiqueta: string;
  htmlFor?: string;
  ayuda?: string;
  requerido?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase"
      >
        {etiqueta}
        {requerido && <span className="text-[var(--color-marca-fuerte)]"> *</span>}
      </label>
      {children}
      {ayuda && (
        <p className="text-xs leading-relaxed text-[var(--color-tinta-media)]">
          {ayuda}
        </p>
      )}
    </div>
  );
}

export function EntradaTexto({
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  return (
    <input
      id={id}
      {...props}
      className={cn(
        "w-full rounded-lg border border-[var(--color-borde)] bg-white px-4 py-3 text-base",
        "text-[var(--color-tinta)] placeholder:text-[var(--color-tinta-media)]/60",
        "transition-colors focus:border-[var(--color-marca-fuerte)]",
        props.className,
      )}
    />
  );
}

/** Grilla de opciones tipo tarjeta. Sirve para prenda, tramo, técnica, etc. */
export function GrupoTarjetas<T extends string>({
  nombre,
  etiqueta,
  opciones,
  valor,
  onChange,
  columnas = 2,
}: {
  nombre: string;
  etiqueta: string;
  opciones: readonly {
    value: T;
    label: string;
    desc?: string;
    detalle?: string;
  }[];
  valor: T | "";
  onChange: (v: T) => void;
  columnas?: 2 | 3 | 4;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
        {etiqueta}
      </legend>
      <div
        role="radiogroup"
        aria-label={etiqueta}
        className={cn(
          "grid gap-2.5",
          columnas === 2 && "grid-cols-2",
          columnas === 3 && "grid-cols-2 sm:grid-cols-3",
          columnas === 4 && "grid-cols-2 sm:grid-cols-4",
        )}
      >
        {opciones.map((o) => {
          const activo = valor === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={activo}
              name={nombre}
              onClick={() => onChange(o.value)}
              className={cn(
                "group relative flex min-h-[64px] flex-col justify-center rounded-xl border px-4 py-3 text-left transition-all",
                activo
                  ? "border-[var(--color-marca-fuerte)] bg-[var(--color-marca-suave)]"
                  : "border-[var(--color-borde)] bg-white hover:border-[var(--color-marca)]",
              )}
            >
              {activo && (
                <Check
                  className="absolute top-2.5 right-2.5 size-3.5 text-[var(--color-marca-fuerte)]"
                  aria-hidden
                />
              )}
              <span className="pr-5 text-sm font-semibold text-[var(--color-tinta)]">
                {o.label}
              </span>
              {o.desc && (
                <span className="mt-0.5 text-xs text-[var(--color-tinta-media)]">
                  {o.desc}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Muestras de color. Cada una con nombre accesible, no solo `title`. */
export function SelectorColor({
  colores,
  valor,
  onChange,
}: {
  colores: readonly { value: string; label: string; hex: string | null }[];
  valor: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
        Color de la prenda
      </legend>
      <div role="radiogroup" aria-label="Color de la prenda" className="flex flex-wrap gap-2.5">
        {colores.map((c) => {
          const activo = valor === c.value;
          return (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={activo}
              aria-label={c.label}
              onClick={() => onChange(c.value)}
              className={cn(
                "relative size-11 rounded-full border transition-all",
                activo
                  ? "border-[var(--color-tinta)] ring-2 ring-[var(--color-marca-fuerte)] ring-offset-2 ring-offset-[var(--color-crema)]"
                  : "border-[var(--color-borde)] hover:scale-105",
              )}
              style={
                c.hex
                  ? { background: c.hex }
                  : {
                      background:
                        "conic-gradient(#DC2626,#CA8A04,#16A34A,#1D4ED8,#EC4899,#DC2626)",
                    }
              }
            >
              {activo && (
                <Check
                  className={cn(
                    "absolute inset-0 m-auto size-4",
                    c.value === "blanco" || c.value === "mostaza"
                      ? "text-[var(--color-tinta)]"
                      : "text-white",
                  )}
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
