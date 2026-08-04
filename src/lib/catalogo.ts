/**
 * Catálogo portado del cotizador del sitio actual (mi-prenda-app.vercel.app).
 * Los valores y etiquetas se conservan para que los presupuestos que ya recibe
 * el cliente se sigan leyendo igual.
 */

export interface Opcion {
  value: string;
  label: string;
  desc?: string;
}

export const PRENDAS = [
  {
    value: "remera",
    label: "Remera",
    tipos: [
      { value: "algodon", label: "Algodón" },
      { value: "poliester", label: "Poliéster / Deportiva" },
      { value: "otro", label: "Otra" },
    ],
  },
  {
    value: "buzo",
    label: "Buzo",
    tipos: [
      { value: "frisa", label: "Frisa" },
      { value: "canguro", label: "Canguro" },
      { value: "otro", label: "Otro" },
    ],
  },
  {
    value: "chomba",
    label: "Chomba",
    tipos: [
      { value: "pique", label: "Piqué" },
      { value: "otro", label: "Otra" },
    ],
  },
  {
    value: "pantalon",
    label: "Pantalón",
    tipos: [
      { value: "cargo", label: "Cargo" },
      { value: "jogging", label: "Jogging / Frisa" },
      { value: "otro", label: "Otro" },
    ],
  },
  {
    value: "campera",
    label: "Campera",
    tipos: [
      { value: "frisa", label: "Frisa" },
      { value: "polar", label: "Polar" },
      { value: "otro", label: "Otra" },
    ],
  },
  {
    value: "gorra",
    label: "Gorra / Gorro",
    tipos: [
      { value: "gorra", label: "Gorra" },
      { value: "gorro", label: "Gorro" },
      { value: "pescador", label: "Pescador" },
    ],
  },
  {
    value: "delantal",
    label: "Delantal",
    tipos: [
      { value: "clasico", label: "Clásico" },
      { value: "otro", label: "Otro" },
    ],
  },
  {
    value: "otro",
    label: "Otro",
    tipos: [{ value: "otro", label: "Describir en notas" }],
  },
] as const;

export type PrendaValue = (typeof PRENDAS)[number]["value"];

export const COLORES = [
  { value: "blanco", label: "Blanco", hex: "#FFFFFF", borde: true },
  { value: "negro", label: "Negro", hex: "#111111" },
  { value: "gris", label: "Gris", hex: "#9CA3AF" },
  { value: "azul_marino", label: "Azul marino", hex: "#1E3A5F" },
  { value: "azul_rey", label: "Azul rey", hex: "#1D4ED8" },
  { value: "rojo", label: "Rojo", hex: "#DC2626" },
  { value: "verde", label: "Verde", hex: "#16A34A" },
  { value: "bordo", label: "Bordó", hex: "#7F1D1D" },
  { value: "mostaza", label: "Mostaza", hex: "#CA8A04" },
  { value: "naranja", label: "Naranja", hex: "#EA580C" },
  { value: "rosa", label: "Rosa", hex: "#EC4899" },
  { value: "otro", label: "Otro", hex: null },
] as const;

export const TECNICAS = [
  {
    value: "bordado",
    label: "Bordado",
    desc: "Premium, duradero",
    detalle:
      "El hilo va cosido a la tela. Es lo que más dura y lo que mejor se ve de cerca. Ideal para gastronomía y uniformes de uso diario.",
  },
  {
    value: "serigrafia",
    label: "Serigrafía",
    desc: "Ideal para volumen",
    detalle:
      "Tinta aplicada con malla. Conviene cuando son muchas prendas iguales y el diseño tiene pocos colores.",
  },
  {
    value: "dtf",
    label: "DTF",
    desc: "Full color, alta definición",
    detalle:
      "Transferencia full color. Permite degradés y fotos sin límite de colores, incluso en cantidades chicas.",
  },
  {
    value: "sin_personalizacion",
    label: "Sin personalización",
    desc: "Prenda lisa",
    detalle: "Solo la prenda, sin logo aplicado.",
  },
] as const;

export type TecnicaValue = (typeof TECNICAS)[number]["value"];

export const UBICACIONES_POR_PRENDA: Record<string, Opcion[]> = {
  remera: [
    { value: "pecho_izquierdo", label: "Pecho izquierdo" },
    { value: "pecho_centro", label: "Pecho centro" },
    { value: "espalda", label: "Espalda" },
    { value: "manga", label: "Manga" },
    { value: "otro", label: "Otra ubicación" },
  ],
  chomba: [
    { value: "pecho_izquierdo", label: "Pecho izquierdo" },
    { value: "pecho_centro", label: "Pecho centro" },
    { value: "espalda", label: "Espalda" },
    { value: "manga", label: "Manga" },
    { value: "otro", label: "Otra ubicación" },
  ],
  buzo: [
    { value: "pecho_izquierdo", label: "Pecho izquierdo" },
    { value: "pecho_centro", label: "Pecho centro" },
    { value: "espalda", label: "Espalda" },
    { value: "manga", label: "Manga" },
    { value: "otro", label: "Otra ubicación" },
  ],
  campera: [
    { value: "pecho_izquierdo", label: "Pecho izquierdo" },
    { value: "pecho_centro", label: "Pecho centro" },
    { value: "espalda", label: "Espalda" },
    { value: "manga", label: "Manga" },
    { value: "otro", label: "Otra ubicación" },
  ],
  pantalon: [
    { value: "pierna_izq", label: "Pierna izq. (frente)" },
    { value: "pierna_der", label: "Pierna der. (frente)" },
    { value: "bolsillo", label: "Bolsillo / Cintura" },
    { value: "pierna_lateral", label: "Lateral pierna" },
    { value: "otro", label: "Otra ubicación" },
  ],
  gorra: [
    { value: "frente", label: "Frente centro" },
    { value: "lateral", label: "Lateral / Costado" },
    { value: "visera", label: "Visera" },
    { value: "trasero", label: "Parte trasera" },
    { value: "otro", label: "Otra ubicación" },
  ],
  delantal: [
    { value: "pecho_centro", label: "Pecho (Peto)" },
    { value: "bolsillo", label: "Bolsillo delantero" },
    { value: "falda", label: "Falda / Inferior" },
    { value: "otro", label: "Otra ubicación" },
  ],
  otro: [
    { value: "frente", label: "Frente / Centro" },
    { value: "espalda", label: "Espalda" },
    { value: "lateral", label: "Lateral" },
    { value: "otro", label: "Otra ubicación" },
  ],
};

export function obtenerUbicaciones(prenda: string): Opcion[] {
  return UBICACIONES_POR_PRENDA[prenda] ?? UBICACIONES_POR_PRENDA.remera;
}

export function buscarUbicacion(prenda: string, value: string): Opcion | undefined {
  const ubicaciones = obtenerUbicaciones(prenda);
  return ubicaciones.find((u) => u.value === value);
}

export const UBICACIONES = UBICACIONES_POR_PRENDA.remera;

export const TAMANIOS: Opcion[] = [
  { value: "pequeno", label: "Pequeño", desc: "Detalle / Pecho (~8 cm)" },
  { value: "mediano", label: "Mediano", desc: "Estampa central (~15 cm)" },
  { value: "grande", label: "Grande", desc: "Estampa amplia (~30 cm)" },
];

export function buscarTamanio(value: string): Opcion | undefined {
  return TAMANIOS.find((t) => t.value === value);
}

/**
 * Tramos de cantidad. Reemplazan al input numérico libre del sitio actual,
 * que aceptaba 3 unidades cuando el mínimo real del negocio es 10.
 */
export const TRAMOS_CANTIDAD = [
  { value: "10-25", label: "10 a 25", min: 10, max: 25 },
  { value: "25-50", label: "25 a 50", min: 25, max: 50 },
  { value: "50-100", label: "50 a 100", min: 50, max: 100 },
  { value: "100+", label: "Más de 100", min: 100, max: 250 },
] as const;

export type TramoValue = (typeof TRAMOS_CANTIDAD)[number]["value"];

export const SECTORES = [
  {
    slug: "gastronomia",
    titulo: "Gastronomía",
    texto:
      "Cafeterías, restaurantes y bares. Delantales, remeras y buzos con logo bordado.",
  },
  {
    slug: "empresas",
    titulo: "Empresas",
    texto:
      "Uniformes corporativos para equipos de trabajo, ventas y atención al cliente.",
  },
  {
    slug: "eventos",
    titulo: "Eventos",
    texto:
      "Casamientos, festivales y lanzamientos. Staff y merch con diseño unificado.",
  },
  {
    slug: "salud",
    titulo: "Salud",
    texto:
      "Clínicas, consultorios y farmacias. Indumentaria funcional con identidad de marca.",
  },
] as const;

export function buscarPrenda(value: string) {
  return PRENDAS.find((p) => p.value === value);
}

export function buscarColor(value: string) {
  return COLORES.find((c) => c.value === value);
}

export function buscarTecnica(value: string) {
  return TECNICAS.find((t) => t.value === value);
}
