"use client";

import { COLORES, TAMANIOS, UBICACIONES, buscarColor } from "@/lib/catalogo";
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
              opciones={UBICACIONES}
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
