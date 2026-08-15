import { NavLink } from "react-router-dom";
import { Activity, LayoutDashboard, Map, MapPinPlus } from "lucide-react";

const enlaces = [
  { to: "/", label: "Mapa", icon: Map, fin: true },
  { to: "/cobertura", label: "Cobertura", icon: Activity },
  { to: "/admin", label: "Panel", icon: LayoutDashboard },
];

export default function Encabezado() {
  return (
    <header className="sticky top-0 z-[1000] border-b border-[var(--color-borde)] bg-[var(--color-fondo)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--color-alerta)] text-white">
            <MapPinPlus size={18} strokeWidth={2.5} />
          </span>
          <span className="leading-tight">
            <span className="block font-[var(--font-display)] text-[15px] font-semibold tracking-tight">
              Chubut CardioSeguro
            </span>
            <span className="hidden sm:block text-[11px] text-[var(--color-texto-muted)]">
              Provincia del Chubut · Servicio público
            </span>
          </span>
        </NavLink>

        <nav className="flex items-center gap-1 rounded-full bg-[var(--color-fondo-elevado)] p-1">
          {enlaces.map(({ to, label, icon: Icon, fin }) => (
            <NavLink
              key={to}
              to={to}
              end={fin}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--color-alerta)] text-white"
                    : "text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
                }`
              }
            >
              <Icon size={15} />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
