"use client";

import {
  AnimatePresence,
  motion,
  type Variants,
  useReducedMotion,
} from "motion/react";
import { Check } from "lucide-react";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Shell del wizard, adaptado del Stepper de ReactBits.
 *
 * Diferencias respecto del original, todas necesarias para un cotizador:
 * - Cada paso declara si está completo; "Continuar" queda deshabilitado hasta
 *   entonces y los indicadores solo dejan volver a pasos ya visitados. En el
 *   original se podía saltar al último paso y enviar un pedido vacío.
 * - Sin `aspect-[4/3]` ni `max-w-md` fijos: la altura sigue al contenido, que
 *   en un formulario cambia mucho entre pasos.
 * - Respeta `prefers-reduced-motion`.
 * - Estilado con los tokens de marca en lugar del verde y el borde #222.
 */

export interface DefinicionPaso {
  id: string;
  titulo: string;
  /** Rótulo corto para el indicador en móvil. */
  corto: string;
  completo: boolean;
  contenido: ReactNode;
}

interface PasosWizardProps {
  pasos: DefinicionPaso[];
  pasoActual: number;
  onCambioPaso: (paso: number) => void;
  onFinalizar: () => void;
  enviando?: boolean;
  textoFinal?: string;
}

export function PasosWizard({
  pasos,
  pasoActual,
  onCambioPaso,
  onFinalizar,
  enviando = false,
  textoFinal = "Pedir presupuesto",
}: PasosWizardProps) {
  const [direccion, setDireccion] = useState(0);
  const total = pasos.length;
  const esUltimo = pasoActual === total;
  const actual = pasos[pasoActual - 1];
  const puedeAvanzar = actual?.completo ?? false;

  const ir = (destino: number) => {
    setDireccion(destino > pasoActual ? 1 : -1);
    onCambioPaso(destino);
  };

  return (
    <div className="w-full">
      {/* Indicadores */}
      <ol className="mb-8 flex items-center gap-1.5" aria-label="Progreso">
        {pasos.map((paso, i) => {
          const n = i + 1;
          const estado =
            n === pasoActual ? "actual" : n < pasoActual ? "hecho" : "pendiente";
          // Solo se puede volver atrás, nunca saltear hacia adelante sin completar.
          const alcanzable = n < pasoActual;

          return (
            <li key={paso.id} className="flex flex-1 items-center gap-1.5">
              <button
                type="button"
                onClick={() => alcanzable && ir(n)}
                disabled={!alcanzable}
                aria-current={estado === "actual" ? "step" : undefined}
                aria-label={`Paso ${n} de ${total}: ${paso.titulo}`}
                className={cn(
                  "group flex flex-1 flex-col gap-1.5 text-left",
                  alcanzable ? "cursor-pointer" : "cursor-default",
                )}
              >
                <span
                  className={cn(
                    "h-1 w-full rounded-full transition-colors duration-300",
                    estado === "pendiente"
                      ? "bg-[var(--color-borde)]"
                      : "bg-[var(--color-marca)]",
                  )}
                />
                <span
                  className={cn(
                    "hidden items-center gap-1 text-[11px] font-semibold tracking-wide uppercase sm:flex",
                    estado === "pendiente"
                      ? "text-[var(--color-tinta-media)]/60"
                      : "text-[var(--color-tinta)]",
                  )}
                >
                  {estado === "hecho" && (
                    <Check className="size-3 shrink-0" aria-hidden />
                  )}
                  {paso.corto}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Título del paso, visible siempre en móvil */}
      <p className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-tinta-media)] uppercase">
        Paso {pasoActual} de {total}
      </p>
      <h3 className="font-display mb-6 text-2xl leading-tight text-balance sm:text-3xl">
        {actual?.titulo}
      </h3>

      <ContenidoDeslizante paso={pasoActual} direccion={direccion}>
        {actual?.contenido}
      </ContenidoDeslizante>

      {/* Navegación */}
      <div className="mt-8 flex items-center gap-3">
        {pasoActual > 1 && (
          <button
            type="button"
            onClick={() => ir(pasoActual - 1)}
            className="rounded-lg px-4 py-3 text-sm font-semibold text-[var(--color-tinta-media)] transition-colors hover:text-[var(--color-tinta)]"
          >
            Atrás
          </button>
        )}
        <button
          type="button"
          onClick={() => (esUltimo ? onFinalizar() : ir(pasoActual + 1))}
          disabled={!puedeAvanzar || enviando}
          className={cn(
            "ml-auto w-full rounded-lg px-6 py-3.5 text-sm font-bold transition-all sm:w-auto sm:min-w-[200px]",
            "bg-[var(--color-tinta)] text-[var(--color-crema)]",
            "hover:bg-[var(--color-marca-fuerte)] hover:text-[var(--color-tinta)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--color-borde)] disabled:text-[var(--color-tinta-media)]",
          )}
        >
          {enviando ? "Enviando…" : esUltimo ? textoFinal : "Continuar"}
        </button>
      </div>

      {!puedeAvanzar && (
        <p
          className="mt-3 text-right text-xs text-[var(--color-tinta-media)]"
          role="status"
        >
          Completá este paso para seguir.
        </p>
      )}
    </div>
  );
}

const variantes: Variants = {
  entra: (dir: number) => ({ x: dir >= 0 ? "6%" : "-6%", opacity: 0 }),
  centro: { x: "0%", opacity: 1 },
  sale: (dir: number) => ({ x: dir >= 0 ? "-6%" : "6%", opacity: 0 }),
};

function ContenidoDeslizante({
  paso,
  direccion,
  children,
}: {
  paso: number;
  direccion: number;
  children: ReactNode;
}) {
  const [alto, setAlto] = useState<number | "auto">("auto");
  const reducido = useReducedMotion();

  const medir = useCallback((h: number) => setAlto(h), []);

  return (
    <motion.div
      className="relative overflow-hidden"
      animate={{ height: alto }}
      transition={
        reducido ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0 }
      }
    >
      <AnimatePresence initial={false} mode="sync" custom={direccion}>
        <Deslizante
          key={paso}
          direccion={direccion}
          onAlto={medir}
          reducido={!!reducido}
        >
          {children}
        </Deslizante>
      </AnimatePresence>
    </motion.div>
  );
}

function Deslizante({
  children,
  direccion,
  onAlto,
  reducido,
}: {
  children: ReactNode;
  direccion: number;
  onAlto: (h: number) => void;
  reducido: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    onAlto(ref.current.offsetHeight);
    // El contenido de cada paso cambia de alto al elegir opciones (p. ej. al
    // aparecer el selector de tipo de prenda), así que hay que re-medir.
    const ro = new ResizeObserver(([e]) => onAlto(e.contentRect.height));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [children, onAlto]);

  return (
    <motion.div
      ref={ref}
      custom={direccion}
      variants={variantes}
      initial="entra"
      animate="centro"
      exit="sale"
      transition={{ duration: reducido ? 0 : 0.28, ease: "easeOut" }}
      className="absolute inset-x-0 top-0"
    >
      {children}
    </motion.div>
  );
}
