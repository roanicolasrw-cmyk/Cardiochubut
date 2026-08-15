export interface Localidad {
  nombre: string;
  latitud: number;
  longitud: number;
}

/**
 * Coordenadas aproximadas del centro de localidades del Chubut.
 * Se usa solo para estimar cobertura en el mapa de demostración;
 * no reemplaza un padrón oficial de localidades.
 */
export const LOCALIDADES_CHUBUT: Localidad[] = [
  { nombre: "Rawson", latitud: -43.3002, longitud: -65.1023 },
  { nombre: "Trelew", latitud: -43.249, longitud: -65.3051 },
  { nombre: "Puerto Madryn", latitud: -42.7692, longitud: -65.0385 },
  { nombre: "Comodoro Rivadavia", latitud: -45.8641, longitud: -67.4966 },
  { nombre: "Esquel", latitud: -42.9109, longitud: -71.3199 },
  { nombre: "Trevelin", latitud: -43.0919, longitud: -71.4636 },
  { nombre: "Gaiman", latitud: -43.2833, longitud: -65.4933 },
  { nombre: "Dolavon", latitud: -43.3, longitud: -65.7 },
  { nombre: "Puerto Pirámides", latitud: -42.5769, longitud: -64.2825 },
  { nombre: "Rada Tilly", latitud: -45.9333, longitud: -67.5333 },
  { nombre: "Sarmiento", latitud: -45.5833, longitud: -69.0667 },
  { nombre: "Río Mayo", latitud: -45.6997, longitud: -70.2589 },
  { nombre: "Alto Río Senguer", latitud: -45.0333, longitud: -70.8167 },
  { nombre: "José de San Martín", latitud: -44.05, longitud: -70.4833 },
  { nombre: "Tecka", latitud: -43.4667, longitud: -70.8 },
  { nombre: "Cholila", latitud: -42.5, longitud: -71.45 },
  { nombre: "Lago Puelo", latitud: -42.0667, longitud: -71.6167 },
  { nombre: "El Maitén", latitud: -42.05, longitud: -71.1667 },
  { nombre: "Epuyén", latitud: -42.2333, longitud: -71.5833 },
  { nombre: "Camarones", latitud: -44.7833, longitud: -65.7167 },
];
