export interface DatosPedido {
  prenda: string;
  tipoPrenda: string;
  tramo: string;
  tecnica: string;
  color: string;
  ubicacion: string;
  tamanio: string;
  empresa: string;
  contacto: string;
  observaciones: string;
  comoNosConocio: string;
  logoFile: File | null;
}

export const DATOS_INICIALES: DatosPedido = {
  prenda: "",
  tipoPrenda: "",
  tramo: "",
  tecnica: "",
  color: "",
  ubicacion: "",
  tamanio: "mediano",
  empresa: "",
  contacto: "",
  observaciones: "",
  comoNosConocio: "",
  logoFile: null,
};

export type EstadoEnvio = "inactivo" | "enviando" | "exito" | "error";
