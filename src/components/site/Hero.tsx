"use client";

import { ArrowRight } from "lucide-react";
import ShinyText from "@/components/ShinyText";
import StarBorder from "@/components/StarBorder";
import StrokeText from "@/components/StrokeText";
import { NEGOCIO } from "@/lib/negocio";
import { FondoHero } from "./FondoHero";
import { TarjetasTecnica } from "./TarjetasTecnica";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      <FondoHero />

      <div className="contenedor relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          {/* Título dibujado con StrokeText: trazo dorado que después se
              rellena de tinta.

              Va en dos líneas porque una sola, al escalar por viewBox para
              entrar en 375 px, quedaría diminuta en celular.

              El componente fuerza `w-full` + alto fijo en px, así que cada
              línea se estiraba hasta el mismo ancho: como "en cada prenda."
              tiene un viewBox más largo que "Tu marca,", terminaban a
              tamaños de letra distintos. Fijando el ALTO y dejando el ancho
              en `auto`, ambas escalan por la misma relación y la tipografía
              queda pareja.

              El clamp es el elemento dominante de la jerarquía visual de la
              página: sin la pill que lo precedía, tiene que ser lo primero
              que se lee al entrar, y notoriamente más grande que el resto
              del copy del hero (text-lg como techo). */}
          <h1 className="[&_svg]:!h-[clamp(3rem,12vw,7rem)] [&_svg]:!w-auto [&>span]:!w-auto">
            <StrokeText
              text="Tu marca,"
              className="font-display block"
              strokeColor="var(--color-marca-fuerte)"
              fillColor="var(--color-tinta)"
              strokeWidth={1.1}
              fontSize={120}
              fontWeight={700}
              letterSpacing={-2}
              drawDuration={1.1}
              fillDelay={0.1}
              stagger={0.04}
              fillMode="wipe"
              trigger="mount"
            />
            <StrokeText
              text="en cada prenda."
              className="font-display block"
              strokeColor="var(--color-marca-fuerte)"
              fillColor="var(--color-tinta)"
              strokeWidth={1.1}
              fontSize={120}
              fontWeight={700}
              letterSpacing={-2}
              drawDuration={1.1}
              fillDelay={0.35}
              stagger={0.04}
              fillMode="wipe"
              trigger="mount"
            />
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--color-tinta)]">
            Necesitás ropa para tu empresa, restaurante, evento o despedida —
            nosotros la hacemos con tu logo y la calidad que merece tu marca.
          </p>

          <p className="mt-3 max-w-lg text-sm font-medium text-[var(--color-tinta-media)]">
            Remeras, buzos, gorras, delantales y más ·{" "}
            <ShinyText
              text="Bordado, serigrafía y DTF"
              speed={4}
              color="var(--color-tinta)"
              shineColor="var(--color-marca-fuerte)"
              className="font-bold"
            />
          </p>

          {/* Antes había un segundo link "Consultanos" acá al lado, que
              duplicaba al botón flotante de WhatsApp (siempre visible,
              abajo a la derecha). Un solo canal de consulta directa, no dos
              compitiendo por atención. */}
          <div className="mt-9">
            <StarBorder
              as="a"
              id="hero-cta"
              href="#cotizar"
              color="#DFB259"
              speed="5s"
              thickness={2}
              innerClassName="bg-[var(--color-tinta)] text-[var(--color-crema)] border-[var(--color-tinta)] font-bold"
              className="w-full sm:w-auto"
            >
              <span className="flex items-center justify-center gap-2">
                Pedir presupuesto
                <ArrowRight className="size-4" />
              </span>
            </StarBorder>
          </div>

          <p className="mt-8 text-sm font-medium text-[var(--color-tinta-media)]">
            Desde {NEGOCIO.minimoUnidades} unidades · Presupuesto sin cargo ·
            Respondemos en el día
          </p>
        </div>

        <TarjetasTecnica />
      </div>
    </section>
  );
}
