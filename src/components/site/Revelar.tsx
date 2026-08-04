"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveal de entrada por scroll, basado en `IntersectionObserver` en lugar
 * del `AnimatedContent` de ReactBits (GSAP + ScrollTrigger).
 *
 * Se reemplazó tras un bug reproducible: con React en modo estricto, el
 * timeline de GSAP queda a mitad de camino (opacity stancada en un valor
 * intermedio) porque el efecto se monta, desmonta y remonta, y el `kill()`
 * del cleanup corta la animación en marcha — la sección de Sectores
 * quedaba invisible. Este componente no depende de temporización de GSAP:
 * una vez que el observer marca "visible" queda así para siempre, así que
 * no hay forma de que el contenido se quede a mitad de camino.
 */
export function Revelar({
  children,
  delayMs = 0,
  className,
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
