import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { divIcon, type LatLngExpression } from "leaflet";
import { useEffect } from "react";
import type { Dea } from "../types/dea";
import { ACCESO_LABEL, ESTADO_LABEL } from "../types/dea";

const COLOR_ESTADO: Record<Dea["estado"], string> = {
  disponible: "#2fb681",
  verificado: "#2fb681",
  pendiente: "#f0b429",
  en_mantenimiento: "#f0b429",
  no_disponible: "#e8462a",
};

function iconoDea(dea: Dea) {
  const color = COLOR_ESTADO[dea.estado];
  return divIcon({
    className: "",
    html: `<div style="
        width:26px;height:26px;border-radius:50% 50% 50% 0;
        background:${color};transform:rotate(-45deg);
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 2px 6px rgba(0,0,0,.4); border:2px solid #0b2027;
      ">
        <span style="transform:rotate(45deg);color:#0b2027;font-size:12px;font-weight:800;">+</span>
      </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 26],
    popupAnchor: [0, -24],
  });
}

function iconoUsuario() {
  return divIcon({
    className: "",
    html: `<div class="punto-latido" style="
        width:16px;height:16px;border-radius:50%;
        background:#3b9cff;border:3px solid white;
        box-shadow:0 0 0 4px rgba(59,156,255,.35);
      "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

function ControlVista({ centro, zoom }: { centro: LatLngExpression; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(centro, zoom, { animate: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [centro, zoom]);
  return null;
}

interface Props {
  deas: Dea[];
  centro: LatLngExpression;
  zoom?: number;
  ubicacionUsuario?: { lat: number; lng: number } | null;
  deaSeleccionadoId?: string | null;
}

export default function MapaDeas({
  deas,
  centro,
  zoom = 12,
  ubicacionUsuario,
  deaSeleccionadoId,
}: Props) {
  return (
    <MapContainer
      center={centro}
      zoom={zoom}
      scrollWheelZoom
      className="h-full w-full"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ControlVista centro={centro} zoom={zoom} />

      {ubicacionUsuario && (
        <Marker
          position={[ubicacionUsuario.lat, ubicacionUsuario.lng]}
          icon={iconoUsuario()}
        >
          <Popup>Tu ubicación aproximada</Popup>
        </Marker>
      )}

      {deas.map((dea) => (
        <Marker
          key={dea.id}
          position={[dea.latitud, dea.longitud]}
          icon={iconoDea(dea)}
          opacity={deaSeleccionadoId && deaSeleccionadoId !== dea.id ? 0.55 : 1}
        >
          <Popup>
            <div className="space-y-1.5 font-[var(--font-body)]">
              <p className="font-[var(--font-display)] font-semibold text-sm">
                {dea.nombre}
              </p>
              <p className="text-xs text-[var(--color-texto-muted)]">
                {dea.direccion}, {dea.localidad}
              </p>
              <p className="text-xs">🕒 {dea.horario}</p>
              <p className="text-xs">🔓 {ACCESO_LABEL[dea.acceso]}</p>
              <p className="text-xs">Estado: {ESTADO_LABEL[dea.estado]}</p>
              <p className="text-xs text-[var(--color-texto-muted)]">
                Última verificación:{" "}
                {dea.fechaVerificacion ?? "sin verificar"}
              </p>
              <a
                href={`https://www.openstreetmap.org/directions?to=${dea.latitud}%2C${dea.longitud}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block rounded-lg bg-[var(--color-alerta)] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Cómo llegar
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
