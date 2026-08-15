import { useState } from "react";

export interface Ubicacion {
  lat: number;
  lng: number;
}

type Estado = "inactivo" | "buscando" | "lista" | "error";

export function useUbicacion() {
  const [ubicacion, setUbicacion] = useState<Ubicacion | null>(null);
  const [estado, setEstado] = useState<Estado>("inactivo");
  const [error, setError] = useState<string | null>(null);

  const solicitar = () => {
    if (!("geolocation" in navigator)) {
      setEstado("error");
      setError("Tu navegador no admite geolocalización.");
      return;
    }
    setEstado("buscando");
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUbicacion({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setEstado("lista");
      },
      (err) => {
        setEstado("error");
        setError(
          err.code === err.PERMISSION_DENIED
            ? "No autorizaste el acceso a tu ubicación. Podés habilitarlo en la configuración del navegador."
            : "No pudimos obtener tu ubicación. Probá de nuevo."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return { ubicacion, estado, error, solicitar };
}
