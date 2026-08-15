import type { Dea } from "../types/dea";
import { EtiquetaAcceso, EtiquetaEstado } from "./Etiquetas";
import { distanciaKm, formatearDistancia } from "../lib/geo";
import type { Ubicacion } from "../hooks/useUbicacion";

interface Props {
  deas: Dea[];
  ubicacion: Ubicacion | null;
  seleccionadoId: string | null;
  onSeleccionar: (id: string) => void;
  onReportar: (id: string) => void;
}

export default function ListaDeas({
  deas,
  ubicacion,
  seleccionadoId,
  onSeleccionar,
  onReportar,
}: Props) {
  const ordenados = ubicacion
    ? [...deas].sort(
        (a, b) =>
          distanciaKm(ubicacion.lat, ubicacion.lng, a.latitud, a.longitud) -
          distanciaKm(ubicacion.lat, ubicacion.lng, b.latitud, b.longitud)
      )
    : deas;

  if (ordenados.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-[var(--color-borde)] p-4 text-center text-sm text-[var(--color-texto-muted)]">
        No encontramos DEAs con estos filtros. Probá ajustar la búsqueda.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {ordenados.map((dea) => {
        const km = ubicacion
          ? distanciaKm(ubicacion.lat, ubicacion.lng, dea.latitud, dea.longitud)
          : null;
        const activo = seleccionadoId === dea.id;
        return (
          <li
            key={dea.id}
            className={`rounded-xl border transition-colors ${
              activo
                ? "border-[var(--color-alerta)] bg-[var(--color-fondo-elevado)]"
                : "border-[var(--color-borde)] hover:bg-[var(--color-fondo-elevado)]"
            }`}
          >
            <button onClick={() => onSeleccionar(dea.id)} className="w-full p-3 text-left">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-sm leading-tight">
                  {dea.nombre}
                </p>
                {km !== null && (
                  <span className="shrink-0 font-[var(--font-mono)] text-xs text-[var(--color-alerta)]">
                    {formatearDistancia(km)}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-[var(--color-texto-muted)]">
                {dea.direccion}, {dea.localidad}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <EtiquetaEstado estado={dea.estado} />
                <EtiquetaAcceso acceso={dea.acceso} />
              </div>
            </button>
            <div className="border-t border-[var(--color-borde)] px-3 py-1.5">
              <button
                onClick={() => onReportar(dea.id)}
                className="text-xs font-medium text-[var(--color-texto-tenue)] hover:text-[var(--color-atencion)]"
              >
                ⚠️ Reportar información incorrecta
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
