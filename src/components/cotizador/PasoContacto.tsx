"use client";

import { Upload, X } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Campo, EntradaTexto } from "./Controles";
import type { DatosPedido } from "./tipos";

const TIPOS_ACEPTADOS = ".pdf,.ai,.svg,.png,.eps";
const PESO_MAXIMO_MB = 8;

export function PasoContacto({
  datos,
  onChange,
  errorArchivo,
  onErrorArchivo,
}: {
  datos: DatosPedido;
  onChange: (parcial: Partial<DatosPedido>) => void;
  errorArchivo: string | null;
  onErrorArchivo: (msg: string | null) => void;
}) {
  const inputArchivo = useRef<HTMLInputElement>(null);

  function manejarArchivo(archivo: File | null) {
    if (!archivo) {
      onChange({ logoFile: null });
      return;
    }
    if (archivo.size > PESO_MAXIMO_MB * 1024 * 1024) {
      onErrorArchivo(`El archivo pesa más de ${PESO_MAXIMO_MB} MB. Subí una versión más liviana o enviámelo por WhatsApp.`);
      return;
    }
    onErrorArchivo(null);
    onChange({ logoFile: archivo });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo etiqueta="Empresa" htmlFor="empresa" requerido>
          <EntradaTexto
            id="empresa"
            required
            placeholder="Ej: Café Don Pedro"
            value={datos.empresa}
            onChange={(e) => onChange({ empresa: e.target.value })}
          />
        </Campo>
        <Campo etiqueta="Tu WhatsApp o email" htmlFor="contacto" requerido>
          <EntradaTexto
            id="contacto"
            required
            placeholder="+54 261 412-3456 o nombre@email.com"
            value={datos.contacto}
            onChange={(e) => onChange({ contacto: e.target.value })}
          />
        </Campo>
      </div>

      <Campo
        etiqueta="Logo o archivo de diseño"
        ayuda="PDF, AI, SVG o PNG, preferentemente vectorizado. Si no lo tenés a mano, contanos en observaciones cuántos colores tiene y lo cotizamos igual."
      >
        {datos.logoFile ? (
          <div className="flex items-center justify-between rounded-lg border border-[var(--color-borde)] bg-white px-4 py-3">
            <span className="truncate text-sm text-[var(--color-tinta)]">
              {datos.logoFile.name}
            </span>
            <button
              type="button"
              onClick={() => manejarArchivo(null)}
              aria-label="Quitar archivo"
              className="ml-3 shrink-0 rounded-full p-1 text-[var(--color-tinta-media)] hover:bg-[var(--color-crema-honda)]"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputArchivo.current?.click()}
            className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--color-borde)] bg-white px-4 py-4 text-sm font-medium text-[var(--color-tinta-media)] transition-colors hover:border-[var(--color-marca-fuerte)] hover:text-[var(--color-tinta)]"
          >
            <Upload className="size-4" />
            Subir logo (opcional)
          </button>
        )}
        <input
          ref={inputArchivo}
          type="file"
          accept={TIPOS_ACEPTADOS}
          onChange={(e) => manejarArchivo(e.target.files?.[0] ?? null)}
          className="hidden"
        />
        {errorArchivo && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errorArchivo}
          </p>
        )}
      </Campo>

      <Campo etiqueta="Observaciones" htmlFor="observaciones">
        <textarea
          id="observaciones"
          rows={3}
          placeholder="Talles aproximados, urgencias, detalles del diseño…"
          value={datos.observaciones}
          onChange={(e) => onChange({ observaciones: e.target.value })}
          className={cn(
            "w-full rounded-lg border border-[var(--color-borde)] bg-white px-4 py-3 text-base",
            "text-[var(--color-tinta)] placeholder:text-[var(--color-tinta-media)]/60",
            "transition-colors focus:border-[var(--color-marca-fuerte)]",
          )}
        />
      </Campo>
    </div>
  );
}
