"use client";

import TextLoop from "@/components/TextLoop";

/**
 * Cinta de categorías: entra por el borde izquierdo y sale por el derecho.
 *
 * El alto va fijo y el SVG se escala con `slice` (cubrir, no contener), que
 * es lo que hace que la cinta sangre por los dos lados en lugar de quedar
 * encogida en el medio con las puntas a la vista. Las alturas por breakpoint
 * están calculadas para que la onda entera (amplitud + grosor de la cinta)
 * entre en la ventana visible sin que se recorte por arriba o por abajo.
 */
export function MarqueeProductos() {
  return (
    <div className="h-[150px] overflow-hidden bg-[var(--color-crema)] sm:h-[240px] lg:h-[290px]">
      <TextLoop
        text="Remeras ✦ Buzos ✦ Gorras ✦ Delantales ✦ Chombas ✦ Camperas"
        shape="wave"
        speed={70}
        direction="forward"
        separator="✦"
        curviness={34}
        fontSize={40}
        fontWeight={600}
        letterSpacing={3}
        uppercase
        color="var(--color-crema)"
        ribbon
        ribbonColor="var(--color-tinta)"
        ribbonWidth={96}
        pauseOnHover={false}
        preserveAspectRatio="xMidYMid slice"
        className="h-full [&>svg]:h-full"
      />
    </div>
  );
}
