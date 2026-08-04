"use client";

import { MessageCircle } from "lucide-react";
import GlareHover from "@/components/GlareHover";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";

const PREGUNTAS = [
  "¿Cuántas unidades necesito?",
  "¿Qué técnica conviene para mi logo?",
  "¿Qué tela es mejor para gastronomía?",
  "Tengo un presupuesto y no sé cuánto alcanza",
];

/**
 * "Opción 2" del sitio actual: para quien prefiere hablar antes de llenar
 * el formulario. Se conserva la idea, con las mismas 4 preguntas frecuentes.
 */
export function Asesoramiento() {
  return (
    <section className="contenedor pb-20 sm:pb-28">
      <GlareHover
        width="100%"
        height="auto"
        background="var(--color-tinta)"
        borderColor="var(--color-tinta)"
        borderRadius="24px"
        glareColor="#DFB259"
        glareOpacity={0.25}
        className="flex-col gap-8 !p-8 sm:!p-12 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-md">
          <h2 className="font-display text-2xl text-[var(--color-crema)] sm:text-3xl">
            ¿Buscás asesoramiento?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-crema)]/75">
            Si no sabés exactamente qué necesitás o querés hablar con alguien
            antes de decidir, escribinos directo. Respondemos en el día.
          </p>
          <ul className="mt-5 flex flex-col gap-2">
            {PREGUNTAS.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2 text-sm text-[var(--color-crema)]/85"
              >
                <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--color-marca)]" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={linkWhatsApp(
            "Hola, quiero asesoramiento sobre uniformes para mi empresa.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-marca)] px-8 py-4 text-sm font-bold text-[var(--color-tinta)] transition-colors hover:bg-[var(--color-crema)]"
        >
          <MessageCircle className="size-4" />
          Consultanos por WhatsApp
        </a>
      </GlareHover>

      <p className="mt-4 text-center text-xs text-[var(--color-tinta-media)]">
        {NEGOCIO.telefonoVisible} · Respondemos en el día
      </p>
    </section>
  );
}
