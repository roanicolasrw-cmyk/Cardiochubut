import { useState } from "react";
import type { Dea, TipoReporte } from "../types/dea";

interface Props {
  dea: Dea;
  onEnviar: (tipo: TipoReporte, descripcion: string) => void;
  onCancelar: () => void;
}

const TIPOS: { valor: TipoReporte; label: string }[] = [
  { valor: "inexistente", label: "El DEA no existe en ese lugar" },
  { valor: "fuera_de_servicio", label: "Está fuera de servicio" },
  { valor: "direccion_incorrecta", label: "La dirección está mal" },
  { valor: "horario_incorrecto", label: "El horario está mal" },
  { valor: "otro", label: "Otro problema" },
];

export default function FormularioReporte({ dea, onEnviar, onCancelar }: Props) {
  const [tipo, setTipo] = useState<TipoReporte>("fuera_de_servicio");
  const [descripcion, setDescripcion] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [errorDescripcion, setErrorDescripcion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!descripcion.trim()) {
      setErrorDescripcion("Contanos brevemente qué encontraste.");
      return;
    }
    onEnviar(tipo, descripcion.trim());
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="py-6 text-center">
        <p className="text-4xl">📩</p>
        <p className="mt-3 font-[var(--font-display)] text-lg font-semibold">
          Reporte enviado
        </p>
        <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
          Gracias por avisarnos. El equipo del programa va a revisar{" "}
          <strong>{dea.nombre}</strong>.
        </p>
        <button
          onClick={onCancelar}
          className="mt-4 rounded-lg bg-[var(--color-alerta)] px-4 py-2 text-sm font-semibold text-white"
        >
          Cerrar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <p className="text-sm text-[var(--color-texto-muted)]">
        Estás reportando: <strong className="text-[var(--color-texto)]">{dea.nombre}</strong>
      </p>

      <div>
        <label className="mb-1 block text-xs font-medium text-[var(--color-texto-muted)]">
          ¿Qué encontraste?
        </label>
        <div className="space-y-1.5">
          {TIPOS.map((t) => (
            <label
              key={t.valor}
              className="flex items-center gap-2 rounded-lg border border-[var(--color-borde)] px-3 py-2 text-sm has-[:checked]:border-[var(--color-alerta)]"
            >
              <input
                type="radio"
                name="tipo-reporte"
                value={t.valor}
                checked={tipo === t.valor}
                onChange={() => setTipo(t.valor)}
                className="accent-[var(--color-alerta)]"
              />
              {t.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[var(--color-texto-muted)]">
          Contanos más
        </label>
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="min-h-20 w-full rounded-lg border border-[var(--color-borde)] bg-[var(--color-fondo)] px-3 py-2 text-sm placeholder:text-[var(--color-texto-tenue)] focus:border-[var(--color-alerta)]"
          placeholder="Ej: fui hoy y ya no está el equipo en la recepción"
        />
        {errorDescripcion && (
          <p className="mt-1 text-xs text-[var(--color-mal)]">{errorDescripcion}</p>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-[var(--color-alerta)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Enviar reporte
        </button>
        <button
          type="button"
          onClick={onCancelar}
          className="rounded-xl border border-[var(--color-borde)] px-4 py-2.5 text-sm font-medium text-[var(--color-texto-muted)]"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
