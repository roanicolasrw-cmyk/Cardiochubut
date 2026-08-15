import { Info } from "lucide-react";

export default function AvisoDatosDemo() {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-[var(--color-atencion)]/30 bg-[var(--color-atencion-suave)] px-3 py-2 text-xs text-[var(--color-atencion)]">
      <Info size={15} className="mt-0.5 shrink-0" />
      <p>
        <strong>Datos demostrativos.</strong> Esta versión muestra información
        ficticia para probar la aplicación. Ningún registro aquí confirma que
        un establecimiento real posea un DEA. No usar como fuente oficial.
      </p>
    </div>
  );
}
