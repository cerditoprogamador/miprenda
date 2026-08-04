/**
 * Estimador de rango de precio.
 *
 * ⚠️ LOS VALORES DE ABAJO SON PLACEHOLDERS. No son precios reales de Mi Prenda.
 *
 * Por eso `ESTIMADOR_ACTIVO` arranca en `false`: mientras esté apagado, el
 * wizard no le muestra ningún número al visitante y cierra con el mensaje de
 * "te pasamos el presupuesto por WhatsApp", igual que hoy. En cuanto el cliente
 * confirme su tabla real, se cargan los valores acá y se pone la constante en
 * `true` — no hay que tocar nada más.
 */

export const ESTIMADOR_ACTIVO = false;

export const MONEDA = "ARS" as const;

/** Precio unitario base de la prenda lisa, sin personalización. */
const BASE_PRENDA: Record<string, number> = {
  remera: 0,
  buzo: 0,
  chomba: 0,
  pantalon: 0,
  campera: 0,
  gorra: 0,
  delantal: 0,
  otro: 0,
};

/** Costo unitario de aplicar el logo, por técnica y tamaño. */
const COSTO_TECNICA: Record<string, Record<string, number>> = {
  bordado: { pequeno: 0, mediano: 0, grande: 0 },
  serigrafia: { pequeno: 0, mediano: 0, grande: 0 },
  dtf: { pequeno: 0, mediano: 0, grande: 0 },
  sin_personalizacion: { pequeno: 0, mediano: 0, grande: 0 },
};

/** Descuento por volumen sobre el unitario, por tramo de cantidad. */
const DESCUENTO_TRAMO: Record<string, number> = {
  "10-25": 1,
  "25-50": 0.93,
  "50-100": 0.87,
  "100+": 0.8,
};

/** Amplitud del rango que se le muestra al visitante (±%). */
const AMPLITUD = 0.15;

export interface EntradaEstimacion {
  prenda: string;
  tecnica: string;
  tamanio: string;
  tramo: string;
}

export interface Estimacion {
  unitarioMin: number;
  unitarioMax: number;
  totalMin: number;
  totalMax: number;
  unidadesMin: number;
  unidadesMax: number;
}

export function estimar(
  entrada: EntradaEstimacion,
  unidadesMin: number,
  unidadesMax: number,
): Estimacion | null {
  if (!ESTIMADOR_ACTIVO) return null;

  const base = BASE_PRENDA[entrada.prenda];
  const tecnica = COSTO_TECNICA[entrada.tecnica]?.[entrada.tamanio];
  const descuento = DESCUENTO_TRAMO[entrada.tramo];

  if (base == null || tecnica == null || descuento == null) return null;

  const unitario = (base + tecnica) * descuento;
  if (unitario <= 0) return null;

  const unitarioMin = Math.round(unitario * (1 - AMPLITUD));
  const unitarioMax = Math.round(unitario * (1 + AMPLITUD));

  return {
    unitarioMin,
    unitarioMax,
    totalMin: unitarioMin * unidadesMin,
    totalMax: unitarioMax * unidadesMax,
    unidadesMin,
    unidadesMax,
  };
}

export function formatearPesos(valor: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: MONEDA,
    maximumFractionDigits: 0,
  }).format(valor);
}
