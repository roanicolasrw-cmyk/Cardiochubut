import { Search } from "lucide-react";

export interface Filtros {
  busqueda: string;
  soloVerificados: boolean;
  soloDisponibles: boolean;
  soloAccesoPublico: boolean;
  solo24hs: boolean;
}

export const FILTROS_INICIALES: Filtros = {
  busqueda: "",
  soloVerificados: false,
  soloDisponibles: false,
  soloAccesoPublico: false,
  solo24hs: false,
};

const CHIPS: { clave: keyof Omit<Filtros, "busqueda">; label: string }[] = [
  { clave: "soloVerificados", label: "Verificados" },
  { clave: "soloDisponibles", label: "Disponibles" },
  { clave: "soloAccesoPublico", label: "Acceso público" },
  { clave: "solo24hs", label: "Zonas 24 hs" },
];

interface Props {
  filtros: Filtros;
  onChange: (f: Filtros) => void;
}

export default function BarraFiltros({ filtros, onChange }: Props) {
  return (
    <div className="space-y-2.5">
      <div className="relative">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-texto-tenue)]"
        />
        <input
          value={filtros.busqueda}
          onChange={(e) => onChange({ ...filtros, busqueda: e.target.value })}
          placeholder="Buscar por localidad o establecimiento…"
          className="w-full rounded-xl border border-[var(--color-borde)] bg-[var(--color-fondo-elevado)] py-2.5 pl-9 pr-3 text-sm placeholder:text-[var(--color-texto-tenue)] focus:border-[var(--color-alerta)]"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CHIPS.map(({ clave, label }) => {
          const activo = filtros[clave];
          return (
            <button
              key={clave}
              onClick={() => onChange({ ...filtros, [clave]: !activo })}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                activo
                  ? "border-[var(--color-alerta)] bg-[var(--color-alerta)] text-white"
                  : "border-[var(--color-borde)] text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function aplicarFiltros<
  T extends {
    nombre: string;
    localidad: string;
    estado: string;
    acceso: string;
  }
>(deas: T[], filtros: Filtros): T[] {
  const texto = filtros.busqueda.trim().toLowerCase();
  return deas.filter((d) => {
    if (
      texto &&
      !d.nombre.toLowerCase().includes(texto) &&
      !d.localidad.toLowerCase().includes(texto)
    )
      return false;
    if (filtros.soloVerificados && d.estado !== "verificado") return false;
    if (filtros.soloDisponibles && d.estado !== "disponible") return false;
    if (filtros.soloAccesoPublico && d.acceso !== "publico") return false;
    if (filtros.solo24hs && d.acceso !== "24hs") return false;
    return true;
  });
}
