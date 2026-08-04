"use client";

import PixelTransition from "@/components/PixelTransition";
import { MockupPrenda } from "@/components/cotizador/MockupPrenda";
import { TECNICAS } from "@/lib/catalogo";
import { FotoTecnica } from "./FotoTecnica";
import { Revelar } from "./Revelar";

const MUESTRAS: Record<string, { prenda: string; color: string }> = {
  bordado: { prenda: "delantal", color: "#1E3A5F" },
  serigrafia: { prenda: "remera", color: "#FFFFFF" },
  dtf: { prenda: "buzo", color: "#111111" },
};

/**
 * Cada tarjeta arranca mostrando el esquema vectorial de la prenda con el
 * recuadro del logo, y al pasar el mouse (o tocar en celular) se disuelve en
 * píxeles hacia una foto macro real de la técnica aplicada sobre el isologo
 * de Mi Prenda. El orden importa: primero el esquema, que explica dónde va el
 * logo, y después la prueba de calidad, que es lo que termina de convencer.
 *
 * El disolvido por píxeles además es un guiño al propio proceso de estampado.
 * El texto explicativo queda siempre visible debajo, así que no se esconde
 * información detrás de una interacción.
 *
 * Las fotos van en `public/tecnicas/{bordado,serigrafia,dtf}.jpg`. Mientras no
 * existan, `FotoTecnica` muestra un marcador en vez de romperse.
 */
export function Tecnicas() {
  const tecnicas = TECNICAS.filter((t) => t.value !== "sin_personalizacion");

  return (
    // Degradé en vez de un salto seco de crema a crema-honda entre secciones.
    <section
      id="tecnicas"
      className="bg-gradient-to-b from-[var(--color-crema)] via-[var(--color-crema-honda)] to-[var(--color-crema-honda)] py-20 sm:py-28"
    >
      <div className="contenedor">
        <div className="mb-12 max-w-xl">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
            Cómo se aplica tu logo
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--color-tinta)] sm:text-4xl">
            Tres técnicas, cada una para su momento
          </h2>
          <p className="mt-3 text-sm text-[var(--color-tinta-media)]">
            Pasá el mouse sobre cada prenda para ver el logo aplicado.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {tecnicas.map((t, i) => {
            const muestra = MUESTRAS[t.value];
            return (
              <Revelar key={t.value} delayMs={i * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-borde)] bg-white">
                  <PixelTransition
                    gridSize={12}
                    pixelColor="var(--color-marca)"
                    animationStepDuration={0.4}
                    aspectRatio="76%"
                    className="w-full !border-0 !bg-[var(--color-crema-honda)]"
                    firstContent={
                      <div className="flex size-full items-center justify-center bg-[var(--color-crema-honda)] p-4">
                        <MockupPrenda
                          prenda={muestra.prenda}
                          colorHex={muestra.color}
                          colorLabel={muestra.color}
                          ubicacion="pecho_centro"
                          tamanio="mediano"
                          tecnica={t.value}
                          className="w-full max-w-[150px]"
                          conLeyenda={false}
                          conFondo={false}
                        />
                      </div>
                    }
                    secondContent={
                      <FotoTecnica tecnica={t.value} etiqueta={t.label} />
                    }
                  />

                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--color-tinta)]">
                      {t.label}
                    </h3>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
                      {t.desc}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-tinta-media)]">
                      {t.detalle}
                    </p>
                  </div>
                </article>
              </Revelar>
            );
          })}
        </div>
      </div>
    </section>
  );
}
