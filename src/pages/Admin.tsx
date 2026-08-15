import { useMemo, useState } from "react";
import { ShieldAlert } from "lucide-react";
import { useDeas } from "../context/DeasContext";
import { LOCALIDADES_CHUBUT } from "../data/localidades";
import { calcularCobertura } from "../lib/cobertura";
import { ESTADO_LABEL } from "../types/dea";
import type { EstadoDea } from "../types/dea";
import { EtiquetaEstado } from "../components/Etiquetas";
import PulsoDivisor from "../components/PulsoDivisor";

const TIPO_REPORTE_LABEL: Record<string, string> = {
  inexistente: "DEA inexistente",
  fuera_de_servicio: "Fuera de servicio",
  direccion_incorrecta: "Dirección incorrecta",
  horario_incorrecto: "Horario incorrecto",
  otro: "Otro",
};

export default function Admin() {
  const { deas, reportes, cambiarEstado, marcarReporteRevisado } = useDeas();
  const [filtroEstado, setFiltroEstado] = useState<EstadoDea | "todos">("todos");

  const cobertura = useMemo(
    () => calcularCobertura(LOCALIDADES_CHUBUT, deas),
    [deas]
  );

  const stats = {
    total: deas.length,
    verificados: deas.filter((d) => d.estado === "verificado").length,
    pendientes: deas.filter((d) => d.estado === "pendiente").length,
    localidades: new Set(deas.map((d) => d.localidad)).size,
    reportesPendientes: reportes.filter((r) => r.estado === "pendiente").length,
    zonasBajaCobertura: cobertura.filter((c) => c.nivel !== "buena").length,
  };

  const deasFiltrados =
    filtroEstado === "todos" ? deas : deas.filter((d) => d.estado === filtroEstado);

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <div className="flex items-start gap-2 rounded-xl border border-[var(--color-borde)] bg-[var(--color-fondo-elevado)] px-3 py-2.5 text-xs text-[var(--color-texto-muted)]">
        <ShieldAlert size={15} className="mt-0.5 shrink-0 text-[var(--color-atencion)]" />
        <p>
          Panel de demostración sin autenticación. En producción debe
          protegerse con un inicio de sesión de administrador (ver README).
        </p>
      </div>

      <div className="mt-4">
        <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight">
          Panel administrativo
        </p>
        <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
          Gestión de DEAs, registros nuevos, reportes ciudadanos y cobertura.
        </p>
      </div>

      <PulsoDivisor className="my-4" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Estadistica label="Total de DEAs" valor={stats.total} />
        <Estadistica label="Verificados" valor={stats.verificados} color="var(--color-bien)" />
        <Estadistica label="Pendientes" valor={stats.pendientes} color="var(--color-atencion)" />
        <Estadistica label="Localidades cubiertas" valor={stats.localidades} />
        <Estadistica
          label="Reportes pendientes"
          valor={stats.reportesPendientes}
          color="var(--color-mal)"
        />
        <Estadistica
          label="Zonas con baja cobertura"
          valor={stats.zonasBajaCobertura}
          color="var(--color-atencion)"
        />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-[var(--font-display)] text-lg font-semibold">
            DEAs registrados
          </h2>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as EstadoDea | "todos")}
            className="rounded-lg border border-[var(--color-borde)] bg-[var(--color-fondo-elevado)] px-3 py-1.5 text-xs"
          >
            <option value="todos">Todos los estados</option>
            {(Object.keys(ESTADO_LABEL) as EstadoDea[]).map((e) => (
              <option key={e} value={e}>
                {ESTADO_LABEL[e]}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--color-borde)]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[var(--color-fondo-elevado)] text-xs uppercase text-[var(--color-texto-tenue)]">
              <tr>
                <th className="px-3 py-2.5 font-medium">Nombre</th>
                <th className="px-3 py-2.5 font-medium">Localidad</th>
                <th className="px-3 py-2.5 font-medium">Origen</th>
                <th className="px-3 py-2.5 font-medium">Estado</th>
                <th className="px-3 py-2.5 font-medium">Última verificación</th>
                <th className="px-3 py-2.5 font-medium">Cambiar estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-borde)]">
              {deasFiltrados.map((dea) => (
                <tr key={dea.id}>
                  <td className="px-3 py-2.5 font-medium">{dea.nombre}</td>
                  <td className="px-3 py-2.5 text-[var(--color-texto-muted)]">
                    {dea.localidad}
                  </td>
                  <td className="px-3 py-2.5 text-[var(--color-texto-muted)]">
                    {dea.cargadoPorCiudadano ? "Ciudadano" : "Programa"}
                  </td>
                  <td className="px-3 py-2.5">
                    <EtiquetaEstado estado={dea.estado} />
                  </td>
                  <td className="px-3 py-2.5 text-[var(--color-texto-muted)]">
                    {dea.fechaVerificacion ?? "—"}
                  </td>
                  <td className="px-3 py-2.5">
                    <select
                      value={dea.estado}
                      onChange={(e) =>
                        cambiarEstado(dea.id, e.target.value as EstadoDea)
                      }
                      className="rounded-lg border border-[var(--color-borde)] bg-[var(--color-fondo)] px-2 py-1 text-xs"
                    >
                      {(Object.keys(ESTADO_LABEL) as EstadoDea[]).map((e) => (
                        <option key={e} value={e}>
                          {ESTADO_LABEL[e]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {deasFiltrados.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-[var(--color-texto-muted)]">
                    No hay DEAs con este estado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-[var(--font-display)] text-lg font-semibold">
          Reportes ciudadanos
        </h2>
        {reportes.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--color-borde)] p-4 text-center text-sm text-[var(--color-texto-muted)]">
            Todavía no hay reportes cargados.
          </p>
        ) : (
          <div className="space-y-2">
            {reportes.map((r) => {
              const dea = deas.find((d) => d.id === r.deaId);
              return (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[var(--color-borde)] p-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {dea?.nombre ?? "DEA eliminado"} ·{" "}
                      <span className="text-[var(--color-atencion)]">
                        {TIPO_REPORTE_LABEL[r.tipo]}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-texto-muted)]">
                      {r.descripcion}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--color-texto-tenue)]">
                      {new Date(r.fecha).toLocaleString("es-AR")}
                    </p>
                  </div>
                  {r.estado === "pendiente" ? (
                    <button
                      onClick={() => marcarReporteRevisado(r.id)}
                      className="shrink-0 rounded-lg border border-[var(--color-borde)] px-3 py-1.5 text-xs font-medium text-[var(--color-texto-muted)] hover:text-[var(--color-texto)]"
                    >
                      Marcar revisado
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-full bg-[var(--color-bien-suave)] px-2.5 py-1 text-xs text-[var(--color-bien)]">
                      Revisado
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Estadistica({
  label,
  valor,
  color,
}: {
  label: string;
  valor: number;
  color?: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--color-borde)] bg-[var(--color-fondo-elevado)] p-3">
      <p
        className="font-[var(--font-display)] text-2xl font-bold"
        style={color ? { color } : undefined}
      >
        {valor}
      </p>
      <p className="mt-0.5 text-[11px] leading-tight text-[var(--color-texto-muted)]">
        {label}
      </p>
    </div>
  );
}
