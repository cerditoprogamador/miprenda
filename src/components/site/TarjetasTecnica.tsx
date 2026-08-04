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
    prenda: ["remera", "remera", "buzo"][i],
  }),
);

function TarjetasDesktop() {
  return (
    <CardSwap width={300} height={380} cardDistance={40} verticalDistance={45} delay={3200} pauseOnHover>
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
  );
}

function TarjetasMobile() {
  return (
    <CardSwap width={200} height={260} cardDistance={35} verticalDistance={40} delay={3200} pauseOnHover>
      {DEMOS.map((d) => (
        <Card
          key={d.value}
          className="flex flex-col items-center justify-center gap-2 !bg-[var(--color-crema)] !border-[var(--color-borde)] overflow-hidden p-3 shadow-xl"
        >
          <MockupPrenda
            prenda={d.prenda}
            colorHex={d.color}
            colorLabel={d.color}
            ubicacion="pecho_centro"
            tamanio="mediano"
            tecnica={d.value}
            className="pointer-events-none w-full max-w-[120px]"
            conLeyenda={false}
          />
          <div className="text-center">
            <p className="font-display text-base text-[var(--color-tinta)]">{d.label}</p>
            <p className="text-[10px] text-[var(--color-tinta-media)]">{d.desc}</p>
          </div>
        </Card>
      ))}
    </CardSwap>
  );
}

export function TarjetasTecnica() {
  return (
    <>
      {/* Desktop: layout original a la derecha del texto */}
      <div
        className="relative hidden h-[420px] w-full lg:block"
        aria-hidden
      >
        <TarjetasDesktop />
      </div>

      {/* Mobile/Tablet: stack centrado debajo del texto del hero */}
      <div
        className="relative mx-auto mt-4 flex h-[320px] w-full items-center justify-center overflow-hidden lg:hidden"
        aria-hidden
      >
        <TarjetasMobile />
      </div>
    </>
  );
}

