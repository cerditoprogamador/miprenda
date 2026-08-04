import { cn } from "@/lib/utils";
import {
  MONOGRAM_SQUARE_VIEWBOX,
  MONOGRAM_TIGHT_VIEWBOX,
  PATH_I,
  PATH_M,
} from "./paths";

type Variante = "monograma" | "placa" | "lockup";

interface IsologoProps {
  /**
   * `monograma` — trazo suelto, hereda `currentColor`. Para fondos dorados u oscuros.
   * `placa` — monograma calado sobre placa dorada cuadrada. Para favicon, avatar y OG.
   * `lockup` — monograma + wordmark "Mi Prenda". Para header y footer.
   */
  variante?: Variante;
  className?: string;
  /** Texto accesible. `null` marca el logo como decorativo si ya hay otro nombre cerca. */
  titulo?: string | null;
}

function Trazos() {
  return (
    <>
      <path d={PATH_M} fill="currentColor" />
      <path d={PATH_I} fill="currentColor" />
    </>
  );
}

export function Isologo({
  variante = "lockup",
  className,
  titulo = "Mi Prenda",
}: IsologoProps) {
  const a11y = titulo
    ? { role: "img" as const, "aria-label": titulo }
    : { "aria-hidden": true as const };

  if (variante === "monograma") {
    return (
      <svg
        viewBox={MONOGRAM_TIGHT_VIEWBOX}
        className={cn("h-8 w-auto", className)}
        {...a11y}
      >
        <Trazos />
      </svg>
    );
  }

  if (variante === "placa") {
    return (
      <svg
        viewBox={MONOGRAM_SQUARE_VIEWBOX}
        className={cn("h-10 w-10", className)}
        {...a11y}
      >
        <rect
          x="-50.7"
          y="-64.65"
          width="650"
          height="650"
          rx="96"
          fill="var(--color-marca)"
        />
        <g className="text-[var(--color-tinta)]">
          <Trazos />
        </g>
      </svg>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)} {...a11y}>
      <svg viewBox={MONOGRAM_SQUARE_VIEWBOX} className="h-9 w-9 shrink-0">
        <rect
          x="-50.7"
          y="-64.65"
          width="650"
          height="650"
          rx="96"
          fill="var(--color-marca)"
        />
        <g className="text-[var(--color-tinta)]">
          <Trazos />
        </g>
      </svg>
      <span className="font-display text-xl leading-none tracking-tight">
        Mi Prenda
      </span>
    </span>
  );
}
