"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * CTA persistente en móvil, que es de donde entra casi todo el tráfico
 * (link-in-bio de Instagram). El sitio actual no tiene ningún ancla fija:
 * hay que scrollear hasta el cotizador cada vez.
 *
 * Antes aparecía siempre, así que al entrar se veían DOS botones idénticos
 * ("Pedir presupuesto") apilados: el del hero y esta barra, uno arriba del
 * otro en la misma pantalla. Ahora se queda oculta mientras el CTA del hero
 * (`#hero-cta`) está a la vista, y sale recién cuando el usuario lo scrollea
 * de largo — que es el momento en que un ancla fija aporta algo.
 */
export function BarraCTAFija() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) {
      // Sin el CTA del hero para comparar, mejor mostrarla que ocultarla.
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-borde)] bg-[var(--color-crema)]/95 px-4 py-3 backdrop-blur-sm transition-transform duration-300 sm:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <a
        href="#cotizar"
        className="flex w-full items-center justify-center rounded-lg bg-[var(--color-tinta)] px-6 py-3 text-sm font-bold text-[var(--color-crema)] transition-colors active:bg-[var(--color-marca-fuerte)] active:text-[var(--color-tinta)]"
      >
        Pedir presupuesto
      </a>
    </div>
  );
}
