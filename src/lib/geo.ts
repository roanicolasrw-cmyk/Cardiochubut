/**
 * Calcula la distancia en kilómetros entre dos coordenadas geográficas
 * utilizando la fórmula de Haversine.
 */
export function distanciaKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = gradosARadianes(lat2 - lat1);
  const dLon = gradosARadianes(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(gradosARadianes(lat1)) *
      Math.cos(gradosARadianes(lat2)) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function gradosARadianes(grados: number): number {
  return (grados * Math.PI) / 180;
}

/**
 * Estima el tiempo de llegada aproximado según la distancia.
 */
export function tiempoAproximado(km: number): string {
  if (km < 1.5) {
    const minutos = Math.max(1, Math.round((km / 4.5) * 60));
    return `${minutos} min caminando`;
  }
  const minutos = Math.max(1, Math.round((km / 35) * 60));
  return `${minutos} min en auto`;
}

export function formatearDistancia(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}
