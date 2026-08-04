"use client";

import { useState } from "react";

/**
 * Foto macro real de cada técnica, que se revela al pasar el mouse sobre el
 * esquema. Mientras el archivo no exista todavía en `public/tecnicas/`, cae
 * en un marcador visible en lugar de romper con la imagen cortada del
 * navegador — así el sitio se puede seguir mostrando sin las fotos finales.
 */
export function FotoTecnica({
  tecnica,
  etiqueta,
}: {
  tecnica: string;
  etiqueta: string;
}) {
  const [falló, setFalló] = useState(false);

  if (falló) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-2 bg-[var(--color-marca-suave)] p-6 text-center">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
          Falta la foto
        </span>
        <span className="text-sm text-[var(--color-tinta-media)]">
          Macro de {etiqueta.toLowerCase()} en{" "}
          <code className="text-xs">public/tecnicas/{tecnica}.jpg</code>
        </span>
      </div>
    );
  }

  return (
    // Imagen decorativa: la técnica ya está nombrada en el encabezado de la
    // tarjeta, así que repetirla acá sería redundante para un lector de
    // pantalla. Se usa <img> y no next/image porque PixelTransition posiciona
    // su contenido en absoluto y necesita que llene el contenedor.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/tecnicas/${tecnica}.jpg`}
      alt=""
      onError={() => setFalló(true)}
      className="size-full object-cover"
    />
  );
}
