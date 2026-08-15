import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { DEAS_DEMO } from "../data/mockDeas";
import type {
  Dea,
  EstadoDea,
  NuevoRegistroCiudadano,
  ReporteCiudadano,
  TipoReporte,
} from "../types/dea";

interface DeasContextValue {
  deas: Dea[];
  reportes: ReporteCiudadano[];
  agregarRegistroCiudadano: (registro: NuevoRegistroCiudadano) => void;
  reportarProblema: (
    deaId: string,
    tipo: TipoReporte,
    descripcion: string
  ) => void;
  cambiarEstado: (deaId: string, estado: EstadoDea) => void;
  marcarReporteRevisado: (reporteId: string) => void;
}

const DeasContext = createContext<DeasContextValue | null>(null);

let contadorId = DEAS_DEMO.length + 1;
let contadorReporte = 1;

export function DeasProvider({ children }: { children: ReactNode }) {
  const [deas, setDeas] = useState<Dea[]>(DEAS_DEMO);
  const [reportes, setReportes] = useState<ReporteCiudadano[]>([]);

  const agregarRegistroCiudadano = (registro: NuevoRegistroCiudadano) => {
    const nuevo: Dea = {
      id: `ciudadano-${contadorId++}`,
      nombre: registro.establecimiento,
      institucion: registro.establecimiento,
      direccion: registro.direccion,
      localidad: registro.localidad,
      latitud: registro.latitud,
      longitud: registro.longitud,
      telefono: registro.telefono,
      horario: registro.horario,
      acceso: registro.acceso,
      estado: "pendiente",
      fechaVerificacion: null,
      observaciones: registro.observaciones,
      imagen: registro.imagen ?? null,
      cargadoPorCiudadano: true,
    };
    setDeas((prev) => [nuevo, ...prev]);
  };

  const reportarProblema = (
    deaId: string,
    tipo: TipoReporte,
    descripcion: string
  ) => {
    const nuevoReporte: ReporteCiudadano = {
      id: `reporte-${contadorReporte++}`,
      deaId,
      tipo,
      descripcion,
      fecha: new Date().toISOString(),
      estado: "pendiente",
    };
    setReportes((prev) => [nuevoReporte, ...prev]);
  };

  const cambiarEstado = (deaId: string, estado: EstadoDea) => {
    setDeas((prev) =>
      prev.map((d) =>
        d.id === deaId
          ? {
              ...d,
              estado,
              fechaVerificacion:
                estado === "verificado" || estado === "disponible"
                  ? new Date().toISOString().slice(0, 10)
                  : d.fechaVerificacion,
            }
          : d
      )
    );
  };

  const marcarReporteRevisado = (reporteId: string) => {
    setReportes((prev) =>
      prev.map((r) => (r.id === reporteId ? { ...r, estado: "revisado" } : r))
    );
  };

  const value = useMemo(
    () => ({
      deas,
      reportes,
      agregarRegistroCiudadano,
      reportarProblema,
      cambiarEstado,
      marcarReporteRevisado,
    }),
    [deas, reportes]
  );

  return (
    <DeasContext.Provider value={value}>{children}</DeasContext.Provider>
  );
}

export function useDeas() {
  const ctx = useContext(DeasContext);
  if (!ctx) throw new Error("useDeas debe usarse dentro de DeasProvider");
  return ctx;
}
