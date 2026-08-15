import { useMemo, useState } from "react";
import type { LatLngExpression } from "leaflet";
import { MapPinPlus } from "lucide-react";
import { useDeas } from "../context/DeasContext";
import { useUbicacion } from "../hooks/useUbicacion";
import MapaDeas from "../components/MapaDeas";
import DeaMasCercano from "../components/DeaMasCercano";
import BarraFiltros, {
  FILTROS_INICIALES,
  aplicarFiltros,
} from "../components/BarraFiltros";
import ListaDeas from "../components/ListaDeas";
import AvisoDatosDemo from "../components/AvisoDatosDemo";
import PulsoDivisor from "../components/PulsoDivisor";
import Modal from "../components/Modal";
import FormularioNuevoDea from "../components/FormularioNuevoDea";
import FormularioReporte from "../components/FormularioReporte";

const CENTRO_CHUBUT: LatLngExpression = [-44.5, -68.5];

export default function Home() {
  const { deas, agregarRegistroCiudadano, reportarProblema } = useDeas();
  const { ubicacion, estado, error, solicitar } = useUbicacion();
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(null);
  const [modalAlta, setModalAlta] = useState(false);
  const [deaReportando, setDeaReportando] = useState<string | null>(null);

  const filtrados = useMemo(() => aplicarFiltros(deas, filtros), [deas, filtros]);

  const centro: LatLngExpression = ubicacion
    ? [ubicacion.lat, ubicacion.lng]
    : seleccionadoId
    ? (() => {
        const d = deas.find((x) => x.id === seleccionadoId);
        return d ? [d.latitud, d.longitud] : CENTRO_CHUBUT;
      })()
    : CENTRO_CHUBUT;

  const zoom = ubicacion || seleccionadoId ? 13 : 6.6;

  const deaParaReportar = deas.find((d) => d.id === deaReportando) ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <AvisoDatosDemo />

      <div className="mt-4">
        <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Encontrá un DEA. Salvá una vida.
        </p>
        <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
          Localizá desfibriladores externos automáticos disponibles en la
          provincia del Chubut.
        </p>
      </div>

      <PulsoDivisor animado className="my-4" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[380px_1fr]">
        <div className="space-y-4 lg:order-1">
          <DeaMasCercano
            deas={deas}
            ubicacion={ubicacion}
            buscando={estado === "buscando"}
            error={error}
            onBuscar={solicitar}
            onVerEnMapa={(id) => setSeleccionadoId(id)}
          />

          <button
            onClick={() => setModalAlta(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--color-borde)] px-4 py-3 text-sm font-semibold text-[var(--color-texto-muted)] hover:border-[var(--color-alerta)] hover:text-[var(--color-alerta)]"
          >
            <MapPinPlus size={16} />
            ¿Conocés un DEA? Sumalo al mapa
          </button>

          <BarraFiltros filtros={filtros} onChange={setFiltros} />

          <div className="max-h-[420px] overflow-y-auto pr-1 lg:max-h-[560px]">
            <ListaDeas
              deas={filtrados}
              ubicacion={ubicacion}
              seleccionadoId={seleccionadoId}
              onSeleccionar={setSeleccionadoId}
              onReportar={setDeaReportando}
            />
          </div>
        </div>

        <div className="h-[420px] overflow-hidden rounded-2xl border border-[var(--color-borde)] lg:order-2 lg:h-[calc(100vh-260px)] lg:min-h-[560px]">
          <MapaDeas
            deas={filtrados}
            centro={centro}
            zoom={zoom}
            ubicacionUsuario={ubicacion}
            deaSeleccionadoId={seleccionadoId}
          />
        </div>
      </div>

      <Modal
        titulo="Sumar un DEA al mapa"
        abierto={modalAlta}
        onCerrar={() => setModalAlta(false)}
      >
        <FormularioNuevoDea
          onEnviar={(registro) => agregarRegistroCiudadano(registro)}
          onCancelar={() => setModalAlta(false)}
        />
      </Modal>

      <Modal
        titulo="Reportar información incorrecta"
        abierto={!!deaParaReportar}
        onCerrar={() => setDeaReportando(null)}
      >
        {deaParaReportar && (
          <FormularioReporte
            dea={deaParaReportar}
            onEnviar={(tipo, descripcion) =>
              reportarProblema(deaParaReportar.id, tipo, descripcion)
            }
            onCancelar={() => setDeaReportando(null)}
          />
        )}
      </Modal>
    </div>
  );
}
