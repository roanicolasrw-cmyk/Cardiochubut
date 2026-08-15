import type { Dea } from "../types/dea";
import type { Localidad } from "../data/localidades";
import { distanciaKm } from "./geo";

export type NivelCobertura = "buena" | "insuficiente" | "sin_cobertura";

export interface CoberturaLocalidad {
  localidad: Localidad;
  nivel: NivelCobertura;
  deaMasCercanoKm: number | null;
  cantidadDeasOperativos: number;
}

const RADIO_BUENA_KM = 2;
const RADIO_INSUFICIENTE_KM = 8;

const ESTADOS_OPERATIVOS = new Set(["disponible", "verificado"]);

/**
 * Calcula el nivel de cobertura cardíaca de una localidad según la
 * distancia al DEA operativo más cercano.
 * 🟢 buena: hay un DEA operativo a menos de 2 km del centro
 * 🟡 insuficiente: el DEA operativo más cercano está entre 2 y 8 km
 * 🔴 sin cobertura: no hay DEA operativo a menos de 8 km
 */
export function calcularCobertura(
  localidades: Localidad[],
  deas: Dea[]
): CoberturaLocalidad[] {
  const operativos = deas.filter((d) => ESTADOS_OPERATIVOS.has(d.estado));

  return localidades.map((localidad) => {
    const enLocalidad = operativos.filter(
      (d) => d.localidad === localidad.nombre
    );

    let masCercano: number | null = null;
    for (const dea of operativos) {
      const km = distanciaKm(
        localidad.latitud,
        localidad.longitud,
        dea.latitud,
        dea.longitud
      );
      if (masCercano === null || km < masCercano) masCercano = km;
    }

    let nivel: NivelCobertura = "sin_cobertura";
    if (masCercano !== null) {
      if (masCercano <= RADIO_BUENA_KM) nivel = "buena";
      else if (masCercano <= RADIO_INSUFICIENTE_KM) nivel = "insuficiente";
    }

    return {
      localidad,
      nivel,
      deaMasCercanoKm: masCercano,
      cantidadDeasOperativos: enLocalidad.length,
    };
  });
}

export const NIVEL_LABEL: Record<NivelCobertura, string> = {
  buena: "Buena cobertura",
  insuficiente: "Cobertura insuficiente",
  sin_cobertura: "Sin cobertura cercana",
};

export const NIVEL_EMOJI: Record<NivelCobertura, string> = {
  buena: "🟢",
  insuficiente: "🟡",
  sin_cobertura: "🔴",
};
