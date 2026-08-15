import { LocateFixed, Navigation, Phone } from "lucide-react";
import type { Dea } from "../types/dea";
import { distanciaKm, formatearDistancia, tiempoAproximado } from "../lib/geo";
import { EtiquetaEstado } from "./Etiquetas";
import type { Ubicacion } from "../hooks/useUbicacion";

interface Props {
  deas: Dea[];
  ubicacion: Ubicacion | null;
  buscando: boolean;
  error: string | null;
  onBuscar: () => void;
  onVerEnMapa: (deaId: string) => void;
}

export default function DeaMasCercano({
  deas,
  ubicacion,
  buscando,
  error,
  onBuscar,
  onVerEnMapa,
}: Props) {
  const operativos = deas.filter(
    (d) => d.estado === "disponible" || d.estado === "verificado"
  );

  const masCercano = ubicacion
    ? [...operativos]
        .map((d) => ({
          dea: d,
          km: distanciaKm(ubicacion.lat, ubicacion.lng, d.latitud, d.longitud),
        }))
        .sort((a, b) => a.km - b.km)[0]
    : null;

  return (
    <div className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-fondo-elevado)] p-4">
      {!ubicacion ? (
        <button
          onClick={onBuscar}
          disabled={buscando}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-alerta)] px-5 py-4 text-base font-semibold text-white shadow-lg shadow-[var(--color-alerta)]/20 transition-transform active:scale-[0.98] disabled:opacity-70"
        >
          <LocateFixed size={20} className={buscando ? "animate-spin" : ""} />
          {buscando ? "Buscando tu ubicación…" : "Encontrar DEA más cercano"}
        </button>
      ) : (
        <button
          onClick={onBuscar}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-borde)] px-4 py-2.5 text-sm font-medium text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
        >
          <LocateFixed size={16} />
          Actualizar mi ubicación
        </button>
      )}

      {error && <p className="mt-3 text-sm text-[var(--color-mal)]">{error}</p>}

      {masCercano && (
        <ResultadoCercano
          dea={masCercano.dea}
          km={masCercano.km}
          onVerEnMapa={() => onVerEnMapa(masCercano.dea.id)}
        />
      )}
    </div>
  );
}

function ResultadoCercano({
  dea,
  km,
  onVerEnMapa,
}: {
  dea: Dea;
  km: number;
  onVerEnMapa: () => void;
}) {
  return (
    <div className="mt-3 rounded-xl bg-[var(--color-fondo)] p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--color-texto-tenue)]">
            El más cercano
          </p>
          <p className="font-[var(--font-display)] text-lg font-semibold leading-tight">
            {dea.nombre}
          </p>
        </div>
        <EtiquetaEstado estado={dea.estado} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="font-[var(--font-mono)] font-medium text-[var(--color-alerta)]">
          {formatearDistancia(km)}
        </span>
        <span className="text-[var(--color-texto-muted)]">
          {tiempoAproximado(km)}
        </span>
      </div>
      <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
        {dea.direccion}, {dea.localidad}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <a
          href={`https://www.openstreetmap.org/directions?to=${dea.latitud}%2C${dea.longitud}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-lg bg-[var(--color-alerta)] px-3 py-2 text-sm font-semibold text-white"
        >
          <Navigation size={14} />
          Cómo llegar
        </a>
        <button
          onClick={onVerEnMapa}
          className="rounded-lg border border-[var(--color-borde)] px-3 py-2 text-sm font-medium text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
        >
          Ver en el mapa
        </button>
        {dea.telefono && (
          <a
            href={`tel:${dea.telefono}`}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-borde)] px-3 py-2 text-sm font-medium text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
          >
            <Phone size={14} />
            {dea.telefono}
          </a>
        )}
      </div>
    </div>
  );
}
