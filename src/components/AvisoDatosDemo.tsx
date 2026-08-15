import { Info } from "lucide-react";

export default function AvisoDatosDemo() {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-[var(--color-atencion)]/30 bg-[var(--color-atencion-suave)] px-3 py-2 text-xs text-[var(--color-atencion)]">
      <Info size={15} className="mt-0.5 shrink-0" />
      <p>
        <strong>Entorno de Desarrollo.</strong> Esta plataforma se encuentra en
        fase de pruebas con datos de previsualización. Los registros mostrados
        no tienen validez oficial hasta la validación final por las autoridades
        sanitarias correspondientes.
      </p>
    </div>
  );
}
