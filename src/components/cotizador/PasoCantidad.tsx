"use client";

import { NEGOCIO } from "@/lib/negocio";
import { TRAMOS_CANTIDAD } from "@/lib/catalogo";
import { GrupoTarjetas } from "./Controles";
import type { DatosPedido } from "./tipos";

/**
 * Chips de tramo en lugar del `<input type="number" min="1">` del sitio
 * actual, que dejaba pedir 3 unidades cuando el mínimo real del negocio es
 * 10 — generaba leads que después había que rechazar por WhatsApp.
 */
export function PasoCantidad({
  datos,
  onChange,
}: {
  datos: DatosPedido;
  onChange: (parcial: Partial<DatosPedido>) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <GrupoTarjetas
        nombre="tramo"
        etiqueta="Cantidad de unidades"
        opciones={TRAMOS_CANTIDAD}
        valor={datos.tramo}
        onChange={(v) => onChange({ tramo: v })}
        columnas={2}
      />
      <p className="text-xs leading-relaxed text-[var(--color-tinta-media)]">
        Trabajamos pedidos a partir de {NEGOCIO.minimoUnidades} unidades. Si
        necesitás menos, escribinos directo por WhatsApp y lo vemos igual.
      </p>
    </div>
  );
}
