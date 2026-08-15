// Modelo de datos de un DEA (Desfibrilador Externo Automático)

export type EstadoDea =
  | "pendiente"
  | "verificado"
  | "disponible"
  | "en_mantenimiento"
  | "no_disponible";

export type TipoAcceso = "publico" | "restringido" | "24hs";

export interface Dea {
  id: string;
  nombre: string;
  institucion: string;
  direccion: string;
  localidad: string;
  latitud: number;
  longitud: number;
  telefono?: string;
  horario: string;
  acceso: TipoAcceso;
  estado: EstadoDea;
  fechaVerificacion: string | null;
  responsable?: string;
  observaciones?: string;
  imagen?: string | null;
  /** true = cargado por la comunidad, aún no confirmado por el municipio/programa */
  cargadoPorCiudadano: boolean;
}

export type TipoReporte =
  | "inexistente"
  | "fuera_de_servicio"
  | "direccion_incorrecta"
  | "horario_incorrecto"
  | "otro";

export interface ReporteCiudadano {
  id: string;
  deaId: string;
  tipo: TipoReporte;
  descripcion: string;
  fecha: string;
  estado: "pendiente" | "revisado";
}

export interface NuevoRegistroCiudadano {
  establecimiento: string;
  direccion: string;
  localidad: string;
  latitud: number;
  longitud: number;
  horario: string;
  telefono?: string;
  acceso: TipoAcceso;
  observaciones?: string;
  imagen?: string | null;
}

export const ESTADO_LABEL: Record<EstadoDea, string> = {
  pendiente: "Pendiente de verificación",
  verificado: "Verificado",
  disponible: "Disponible",
  en_mantenimiento: "En mantenimiento",
  no_disponible: "No disponible",
};

export const ACCESO_LABEL: Record<TipoAcceso, string> = {
  publico: "Acceso público",
  restringido: "Acceso restringido",
  "24hs": "Acceso 24 horas",
};
