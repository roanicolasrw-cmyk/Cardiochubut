import { useMemo } from "react";
import { useDeas } from "../context/DeasContext";
import { LOCALIDADES_CHUBUT } from "../data/localidades";
import { calcularCobertura, NIVEL_EMOJI, NIVEL_LABEL } from "../lib/cobertura";
import type { NivelCobertura } from "../lib/cobertura";
import { formatearDistancia } from "../lib/geo";
import PulsoDivisor from "../components/PulsoDivisor";
import AvisoDatosDemo from "../components/AvisoDatosDemo";

const ESTILO_NIVEL: Record<NivelCobertura, string> = {
  buena: "border-[var(--color-bien)]/40 bg-[var(--color-bien-suave)]",
  insuficiente: "border-[var(--color-atencion)]/40 bg-[var(--color-atencion-suave)]",
  sin_cobertura: "border-[var(--color-mal)]/40 bg-[var(--color-mal-suave)]",
};

const TEXTO_NIVEL: Record<NivelCobertura, string> = {
  buena: "text-[var(--color-bien)]",
  insuficiente: "text-[var(--color-atencion)]",
  sin_cobertura: "text-[var(--color-mal)]",
};

export default function Cobertura() {
  const { deas } = useDeas();
  const cobertura = useMemo(
    () => calcularCobertura(LOCALIDADES_CHUBUT, deas),
    [deas]
  );

  const conteo = {
    buena: cobertura.filter((c) => c.nivel === "buena").length,
    insuficiente: cobertura.filter((c) => c.nivel === "insuficiente").length,
    sin_cobertura: cobertura.filter((c) => c.nivel === "sin_cobertura").length,
  };

  const prioritarias = cobertura
    .filter((c) => c.nivel === "sin_cobertura")
    .sort((a, b) => a.localidad.nombre.localeCompare(b.localidad.nombre));

  return (
    <div className="mx-auto max-w-4xl px-4 py-5">
      <AvisoDatosDemo />

      <div className="mt-4">
        <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight">
          Cobertura cardíaca por localidad
        </p>
        <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
          Estimación de qué tan cerca está cada localidad de un DEA
          operativo, para detectar dónde conviene sumar nuevos equipos.
        </p>
      </div>

      <PulsoDivisor className="my-4" />

      <div className="grid grid-cols-3 gap-3">
        <ResumenNivel nivel="buena" cantidad={conteo.buena} />
        <ResumenNivel nivel="insuficiente" cantidad={conteo.insuficiente} />
        <ResumenNivel nivel="sin_cobertura" cantidad={conteo.sin_cobertura} />
      </div>

      {prioritarias.length > 0 && (
        <div className="mt-5 rounded-2xl border border-[var(--color-mal)]/30 bg-[var(--color-mal-suave)] p-4">
          <p className="font-[var(--font-display)] text-sm font-semibold text-[var(--color-mal)]">
            🔴 Localidades prioritarias para incorporar un DEA
          </p>
          <p className="mt-1 text-xs text-[var(--color-texto-muted)]">
            No tienen un DEA operativo registrado dentro de un radio
            razonable, según los datos de demostración.
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {prioritarias.map((c) => (
              <li
                key={c.localidad.nombre}
                className="rounded-full bg-[var(--color-fondo)] px-2.5 py-1 text-xs"
              >
                {c.localidad.nombre}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 space-y-2">
        {cobertura
          .sort((a, b) => a.localidad.nombre.localeCompare(b.localidad.nombre))
          .map((c) => (
            <div
              key={c.localidad.nombre}
              className={`flex items-center justify-between rounded-xl border p-3 ${ESTILO_NIVEL[c.nivel]}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-lg leading-none">{NIVEL_EMOJI[c.nivel]}</span>
                <div>
                  <p className="text-sm font-medium">{c.localidad.nombre}</p>
                  <p className={`text-xs ${TEXTO_NIVEL[c.nivel]}`}>
                    {NIVEL_LABEL[c.nivel]}
                  </p>
                </div>
              </div>
              <div className="text-right text-xs text-[var(--color-texto-muted)]">
                {c.deaMasCercanoKm !== null ? (
                  <>
                    <p>DEA más cercano</p>
                    <p className="font-[var(--font-mono)]">
                      {formatearDistancia(c.deaMasCercanoKm)}
                    </p>
                  </>
                ) : (
                  <p>Sin DEA registrado</p>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function ResumenNivel({
  nivel,
  cantidad,
}: {
  nivel: NivelCobertura;
  cantidad: number;
}) {
  return (
    <div className={`rounded-xl border p-3 text-center ${ESTILO_NIVEL[nivel]}`}>
      <p className="text-2xl">{NIVEL_EMOJI[nivel]}</p>
      <p className="mt-1 font-[var(--font-display)] text-xl font-bold">{cantidad}</p>
      <p className={`text-[11px] leading-tight ${TEXTO_NIVEL[nivel]}`}>
        {NIVEL_LABEL[nivel]}
      </p>
    </div>
  );
}
