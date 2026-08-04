"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Vista previa de la prenda: cambia de color y muestra dónde y de qué tamaño
 * queda el logo. Es el paso que reemplaza a los `<select>` del sitio actual y
 * el momento en que el visitante ve su pedido en lugar de imaginarlo.
 */

export const SILUETAS: Record<string, string> = {
  remera:
    "M60 20 L80 13 Q100 27 120 13 L140 20 L176 46 L157 80 L141 68 L141 206 Q100 214 59 206 L59 68 L43 80 L24 46 Z",
  chomba:
    "M60 20 L80 13 Q100 27 120 13 L140 20 L176 46 L157 80 L141 68 L141 206 Q100 214 59 206 L59 68 L43 80 L24 46 Z",
  buzo: "M56 26 L80 14 Q100 30 120 14 L144 26 L180 54 L160 90 L143 76 L143 208 Q100 216 57 208 L57 76 L40 90 L20 54 Z",
  campera:
    "M56 26 L80 14 Q100 30 120 14 L144 26 L180 54 L160 90 L143 76 L143 208 Q100 216 57 208 L57 76 L40 90 L20 54 Z",
  delantal:
    "M74 16 H126 V52 Q152 60 156 92 L156 200 Q100 210 44 200 L44 92 Q48 60 74 52 Z",
  gorra:
    "M40 118 Q40 46 100 46 Q160 46 160 118 Q160 126 150 126 H50 Q40 126 40 118 Z M150 118 Q188 122 192 140 Q150 148 100 146 Q60 144 50 126 Z",
  pantalon:
    "M62 20 H138 L146 96 L134 210 H108 L100 118 L92 210 H66 L54 96 Z",
  otro: "M60 20 L80 13 Q100 27 120 13 L140 20 L176 46 L157 80 L141 68 L141 206 Q100 214 59 206 L59 68 L43 80 L24 46 Z",
};

/** Detalles propios de cada prenda, dibujados encima de la silueta. */
function Detalles({ prenda, trazo }: { prenda: string; trazo: string }) {
  const comun = { stroke: trazo, strokeWidth: 1.6, fill: "none" as const };
  switch (prenda) {
    case "chomba":
      return (
        <>
          <path d="M88 16 L100 44 L112 16" {...comun} />
          <path d="M100 44 V78" {...comun} />
          <circle cx="100" cy="54" r="2" fill={trazo} />
          <circle cx="100" cy="68" r="2" fill={trazo} />
        </>
      );
    case "buzo":
      return (
        <>
          <path d="M80 14 Q100 46 120 14" {...comun} />
          <path d="M74 150 H126" {...comun} />
          <path d="M74 150 L80 184 H120 L126 150" {...comun} />
        </>
      );
    case "campera":
      return (
        <>
          <path d="M100 22 V208" {...comun} />
          <path d="M92 96 H108" {...comun} />
        </>
      );
    case "delantal":
      return (
        <>
          <path d="M74 16 Q60 4 44 10" {...comun} />
          <path d="M126 16 Q140 4 156 10" {...comun} />
          <path d="M44 92 H24 M156 92 H176" {...comun} />
          <path d="M76 140 H124 V178 H76 Z" {...comun} />
        </>
      );
    case "gorra":
      return <path d="M100 46 V126" {...comun} />;
    case "pantalon":
      return (
        <>
          <path d="M62 20 H138" {...comun} />
          <path d="M100 34 V118" {...comun} />
          <path d="M62 48 H138" {...comun} />
          <path d="M70 48 Q68 76 82 82" {...comun} />
          <path d="M130 48 Q132 76 118 82" {...comun} />
        </>
      );
    default:
      return <path d="M80 13 Q100 27 120 13" {...comun} />;
  }
}

const POSICIONES_POR_PRENDA: Record<string, Record<string, { x: number; y: number }>> = {
  remera: {
    pecho_izquierdo: { x: 74, y: 96 },
    pecho_centro: { x: 100, y: 104 },
    espalda: { x: 100, y: 112 },
    manga: { x: 38, y: 72 },
    otro: { x: 100, y: 104 },
  },
  chomba: {
    pecho_izquierdo: { x: 74, y: 96 },
    pecho_centro: { x: 100, y: 104 },
    espalda: { x: 100, y: 112 },
    manga: { x: 38, y: 72 },
    otro: { x: 100, y: 104 },
  },
  buzo: {
    pecho_izquierdo: { x: 74, y: 96 },
    pecho_centro: { x: 100, y: 104 },
    espalda: { x: 100, y: 112 },
    manga: { x: 38, y: 72 },
    otro: { x: 100, y: 104 },
  },
  campera: {
    pecho_izquierdo: { x: 74, y: 96 },
    pecho_centro: { x: 100, y: 104 },
    espalda: { x: 100, y: 112 },
    manga: { x: 38, y: 72 },
    otro: { x: 100, y: 104 },
  },
  pantalon: {
    pierna_izq: { x: 78, y: 130 },
    pierna_der: { x: 122, y: 130 },
    bolsillo: { x: 76, y: 65 },
    pierna_lateral: { x: 60, y: 140 },
    otro: { x: 100, y: 130 },
  },
  gorra: {
    frente: { x: 100, y: 82 },
    lateral: { x: 64, y: 88 },
    visera: { x: 145, y: 132 },
    trasero: { x: 145, y: 92 },
    otro: { x: 100, y: 82 },
  },
  delantal: {
    pecho_centro: { x: 100, y: 55 },
    bolsillo: { x: 100, y: 159 },
    falda: { x: 100, y: 110 },
    otro: { x: 100, y: 100 },
  },
  otro: {
    frente: { x: 100, y: 104 },
    espalda: { x: 100, y: 112 },
    lateral: { x: 45, y: 90 },
    otro: { x: 100, y: 104 },
  },
};

const TAMANIOS_MOCK_POR_PRENDA: Record<string, Record<string, number>> = {
  gorra: { pequeno: 16, mediano: 28, grande: 42 },
  pantalon: { pequeno: 20, mediano: 34, grande: 48 },
  delantal: { pequeno: 22, mediano: 42, grande: 64 },
  remera: { pequeno: 24, mediano: 46, grande: 76 },
  chomba: { pequeno: 24, mediano: 46, grande: 76 },
  buzo: { pequeno: 24, mediano: 48, grande: 78 },
  campera: { pequeno: 24, mediano: 48, grande: 78 },
  otro: { pequeno: 24, mediano: 46, grande: 76 },
};

export function MockupPrenda({
  prenda,
  colorHex,
  colorLabel,
  ubicacion,
  tamanio,
  tecnica,
  className,
  /** La leyenda solo tiene sentido dentro del cotizador. */
  conLeyenda = true,
  /** El recuadro de fondo estorba cuando el mockup ya va dentro de una tarjeta. */
  conFondo = true,
}: {
  prenda: string;
  colorHex: string | null;
  colorLabel: string;
  ubicacion: string;
  tamanio: string;
  tecnica: string;
  className?: string;
  conLeyenda?: boolean;
  conFondo?: boolean;
}) {
  const reducido = useReducedMotion();
  const relleno = colorHex ?? "#D8D2C8";
  const claro = relleno === "#FFFFFF" || relleno === "#D8D2C8";
  const trazo = claro ? "#B9B0A2" : "rgba(255,255,255,0.34)";

  const mapaPos = POSICIONES_POR_PRENDA[prenda] ?? POSICIONES_POR_PRENDA.remera;
  const pos = mapaPos[ubicacion] ?? Object.values(mapaPos)[0] ?? { x: 100, y: 104 };

  const mapaTam = TAMANIOS_MOCK_POR_PRENDA[prenda] ?? TAMANIOS_MOCK_POR_PRENDA.remera;
  const lado = mapaTam[tamanio] ?? mapaTam.mediano;

  const sinLogo = tecnica === "sin_personalizacion";

  const etiquetaLogo = sinLogo
    ? "Prenda sin personalización"
    : `Logo ${tamanio || "mediano"} en ${ubicacion.replace(/_/g, " ")}`;

  return (
    <figure className={cn("flex flex-col items-center", className)}>
      <div
        className={cn(
          "relative w-full",
          conFondo && "max-w-[280px] rounded-2xl bg-[var(--color-crema-honda)] p-4",
        )}
      >
        <svg
          viewBox="0 0 200 224"
          className="h-auto w-full"
          role="img"
          aria-label={`Vista previa: ${prenda || "prenda"} color ${colorLabel}. ${etiquetaLogo}.`}
        >
          <motion.path
            d={SILUETAS[prenda] ?? SILUETAS.otro}
            animate={{ fill: relleno }}
            initial={false}
            transition={{ duration: reducido ? 0 : 0.35 }}
            stroke={claro ? "#C4BCAE" : "rgba(0,0,0,0.18)"}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          <Detalles prenda={prenda} trazo={trazo} />

          {!sinLogo && (
            <motion.g
              initial={false}
              animate={{ x: pos.x, y: pos.y, opacity: 1 }}
              transition={
                reducido ? { duration: 0 } : { type: "spring", bounce: 0.2, duration: 0.5 }
              }
            >
              <motion.rect
                initial={false}
                animate={{ width: lado, height: lado * 0.62, x: -lado / 2, y: -lado * 0.31 }}
                transition={{ duration: reducido ? 0 : 0.35 }}
                rx={3}
                fill="var(--color-marca)"
                fillOpacity={0.92}
                stroke="var(--color-marca-fuerte)"
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={lado > 40 ? 11 : lado > 24 ? 9 : 7}
                fontWeight={700}
                fill="var(--color-tinta)"
              >
                LOGO
              </text>
            </motion.g>
          )}
        </svg>

        {(ubicacion === "espalda" || ubicacion === "trasero") && !sinLogo && (
          <span className="absolute top-3 right-3 rounded-full bg-[var(--color-tinta)] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[var(--color-crema)] uppercase">
            Vista Espalda
          </span>
        )}
      </div>

      {conLeyenda && (
        <figcaption className="mt-3 text-center text-xs text-[var(--color-tinta-media)]">
          Vista previa orientativa · el diseño final se confirma antes de producir
        </figcaption>
      )}
    </figure>
  );
}
