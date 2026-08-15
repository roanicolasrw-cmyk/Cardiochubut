import { ACCESO_LABEL, ESTADO_LABEL } from "../types/dea";
import type { EstadoDea, TipoAcceso } from "../types/dea";

const ESTADO_ESTILO: Record<EstadoDea, string> = {
  pendiente: "bg-[var(--color-atencion-suave)] text-[var(--color-atencion)]",
  verificado: "bg-[var(--color-bien-suave)] text-[var(--color-bien)]",
  disponible: "bg-[var(--color-bien-suave)] text-[var(--color-bien)]",
  en_mantenimiento:
    "bg-[var(--color-atencion-suave)] text-[var(--color-atencion)]",
  no_disponible: "bg-[var(--color-mal-suave)] text-[var(--color-mal)]",
};

export function EtiquetaEstado({ estado }: { estado: EstadoDea }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${ESTADO_ESTILO[estado]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {ESTADO_LABEL[estado]}
    </span>
  );
}

export function EtiquetaAcceso({ acceso }: { acceso: TipoAcceso }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--color-borde)] px-2.5 py-1 text-xs text-[var(--color-texto-muted)]">
      {ACCESO_LABEL[acceso]}
    </span>
  );
}
