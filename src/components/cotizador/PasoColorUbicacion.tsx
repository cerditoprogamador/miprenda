"use client";

import { useEffect } from "react";
import { COLORES, TAMANIOS, buscarColor, obtenerUbicaciones } from "@/lib/catalogo";
import { GrupoTarjetas, SelectorColor } from "./Controles";
import { MockupPrenda } from "./MockupPrenda";
import type { DatosPedido } from "./tipos";

export function PasoColorUbicacion({
  datos,
  onChange,
}: {
  datos: DatosPedido;
  onChange: (parcial: Partial<DatosPedido>) => void;
}) {
  const sinLogo = datos.tecnica === "sin_personalizacion";
  const color = buscarColor(datos.color);
  const ubicacionesDisponibles = obtenerUbicaciones(datos.prenda);

  // Asegura que la ubicación elegida sea válida para la prenda seleccionada.
  useEffect(() => {
    if (!sinLogo && (!datos.ubicacion || !ubicacionesDisponibles.some((u) => u.value === datos.ubicacion))) {
      const defaultUbicacion = ubicacionesDisponibles[0]?.value ?? "";
      if (defaultUbicacion && defaultUbicacion !== datos.ubicacion) {
        onChange({ ubicacion: defaultUbicacion });
      }
    }
  }, [datos.prenda, datos.ubicacion, sinLogo, ubicacionesDisponibles, onChange]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px] lg:items-start">
      <div className="flex flex-col gap-6">
        <SelectorColor
          colores={COLORES}
          valor={datos.color}
          onChange={(v) => onChange({ color: v })}
        />

        {!sinLogo && (
          <>
            <GrupoTarjetas
              nombre="ubicacion"
              etiqueta="Ubicación del logo"
              opciones={ubicacionesDisponibles}
              valor={datos.ubicacion}
              onChange={(v) => onChange({ ubicacion: v })}
              columnas={3}
            />
            <GrupoTarjetas
              nombre="tamanio"
              etiqueta="Tamaño del logo"
              opciones={TAMANIOS}
              valor={datos.tamanio}
              onChange={(v) => onChange({ tamanio: v })}
              columnas={3}
            />
          </>
        )}
      </div>

      {/* En móvil el mockup va debajo de los controles; en desktop queda fijo al costado. */}
      <div className="lg:sticky lg:top-24">
        <MockupPrenda
          prenda={datos.prenda}
          colorHex={color?.hex ?? null}
          colorLabel={color?.label ?? "sin elegir"}
          ubicacion={datos.ubicacion}
          tamanio={datos.tamanio}
          tecnica={datos.tecnica}
        />
      </div>
    </div>
  );
}
