"use client";

import CardSwap, { Card } from "@/components/CardSwap";
import { MockupPrenda } from "@/components/cotizador/MockupPrenda";
import { TECNICAS } from "@/lib/catalogo";

/**
 * Stack decorativo del hero: las 3 técnicas alternándose sobre el mismo
 * mockup SVG que usa el cotizador (Paso 4), no fotos — todavía no hay
 * material fotográfico del cliente. Es decoración de apoyo, no la única vía
 * de acceso a esta información: las técnicas están explicadas completas en
 * la sección #tecnicas más abajo.
 */
const DEMOS = TECNICAS.filter((t) => t.value !== "sin_personalizacion").map(
  (t, i) => ({
    ...t,
    color: ["#1E3A5F", "#DFB259", "#7F1D1D"][i],
    prenda: ["remera", "delantal", "buzo"][i],
  }),
);

export function TarjetasTecnica() {
  return (
    <div
      className="relative hidden h-[420px] w-full lg:block"
      aria-hidden
    >
      <CardSwap width={300} height={380} cardDistance={50} verticalDistance={56} delay={4200} pauseOnHover>
        {DEMOS.map((d) => (
          <Card
            key={d.value}
            className="flex flex-col items-center justify-center gap-4 !bg-[var(--color-crema)] !border-[var(--color-borde)] p-6 shadow-xl"
          >
            <MockupPrenda
              prenda={d.prenda}
              colorHex={d.color}
              colorLabel={d.color}
              ubicacion="pecho_centro"
              tamanio="mediano"
              tecnica={d.value}
              className="pointer-events-none w-full max-w-[190px]"
            />
            <div className="text-center">
              <p className="font-display text-lg text-[var(--color-tinta)]">{d.label}</p>
              <p className="text-xs text-[var(--color-tinta-media)]">{d.desc}</p>
            </div>
          </Card>
        ))}
      </CardSwap>
    </div>
  );
}
