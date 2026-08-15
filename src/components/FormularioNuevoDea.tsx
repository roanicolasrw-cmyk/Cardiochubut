import { useState } from "react";
import { LocateFixed } from "lucide-react";
import type { NuevoRegistroCiudadano, TipoAcceso } from "../types/dea";
import { ACCESO_LABEL } from "../types/dea";
import { LOCALIDADES_CHUBUT } from "../data/localidades";

interface Props {
  onEnviar: (registro: NuevoRegistroCiudadano) => void;
  onCancelar: () => void;
}

const campoBase =
  "w-full rounded-lg border border-[var(--color-borde)] bg-[var(--color-fondo)] px-3 py-2 text-sm placeholder:text-[var(--color-texto-tenue)] focus:border-[var(--color-alerta)]";
const etiquetaBase = "mb-1 block text-xs font-medium text-[var(--color-texto-muted)]";

export default function FormularioNuevoDea({ onEnviar, onCancelar }: Props) {
  const [establecimiento, setEstablecimiento] = useState("");
  const [direccion, setDireccion] = useState("");
  const [localidad, setLocalidad] = useState(LOCALIDADES_CHUBUT[0].nombre);
  const [horario, setHorario] = useState("");
  const [telefono, setTelefono] = useState("");
  const [acceso, setAcceso] = useState<TipoAcceso>("publico");
  const [observaciones, setObservaciones] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState(false);

  const usarUbicacionActual = () => {
    if (!("geolocation" in navigator)) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  };

  const validar = () => {
    const nuevos: Record<string, string> = {};
    if (!establecimiento.trim()) nuevos.establecimiento = "Ingresá el nombre del establecimiento.";
    if (!direccion.trim()) nuevos.direccion = "Ingresá la dirección.";
    if (!horario.trim()) nuevos.horario = "Ingresá el horario de acceso.";
    if (telefono && !/^[0-9+\-() .]{6,}$/.test(telefono))
      nuevos.telefono = "Revisá el formato del teléfono.";
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    const localidadData = LOCALIDADES_CHUBUT.find((l) => l.nombre === localidad)!;
    const puntoFinal = coords ?? {
      lat: localidadData.latitud,
      lng: localidadData.longitud,
    };

    onEnviar({
      establecimiento: establecimiento.trim(),
      direccion: direccion.trim(),
      localidad,
      latitud: puntoFinal.lat,
      longitud: puntoFinal.lng,
      horario: horario.trim(),
      telefono: telefono.trim() || undefined,
      acceso,
      observaciones: observaciones.trim() || undefined,
      imagen: null,
    });
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="py-6 text-center">
        <p className="text-4xl">✅</p>
        <p className="mt-3 font-[var(--font-display)] text-lg font-semibold">
          ¡Gracias por tu aporte!
        </p>
        <p className="mt-1 text-sm text-[var(--color-texto-muted)]">
          Tu registro quedó como <strong>pendiente de verificación</strong>.
          Un responsable del programa lo va a revisar antes de publicarlo como
          confirmado.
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
      <p className="rounded-lg bg-[var(--color-atencion-suave)] px-3 py-2 text-xs text-[var(--color-atencion)]">
        Este registro quedará como <strong>pendiente de verificación</strong> y
        no se mostrará como información oficial hasta ser revisado.
      </p>

      <div>
        <label className={etiquetaBase}>Establecimiento *</label>
        <input
          className={campoBase}
          value={establecimiento}
          onChange={(e) => setEstablecimiento(e.target.value)}
          placeholder="Ej: Farmacia del centro"
        />
        {errores.establecimiento && (
          <p className="mt-1 text-xs text-[var(--color-mal)]">{errores.establecimiento}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 sm:col-span-1">
          <label className={etiquetaBase}>Localidad *</label>
          <select
            className={campoBase}
            value={localidad}
            onChange={(e) => setLocalidad(e.target.value)}
          >
            {LOCALIDADES_CHUBUT.map((l) => (
              <option key={l.nombre} value={l.nombre}>
                {l.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label className={etiquetaBase}>Teléfono (opcional)</label>
          <input
            className={campoBase}
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="0280-400-0000"
          />
          {errores.telefono && (
            <p className="mt-1 text-xs text-[var(--color-mal)]">{errores.telefono}</p>
          )}
        </div>
      </div>

      <div>
        <label className={etiquetaBase}>Dirección *</label>
        <input
          className={campoBase}
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
          placeholder="Calle y número"
        />
        {errores.direccion && (
          <p className="mt-1 text-xs text-[var(--color-mal)]">{errores.direccion}</p>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={usarUbicacionActual}
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-alerta)]"
        >
          <LocateFixed size={14} />
          {coords
            ? "Ubicación exacta capturada ✓"
            : "Usar mi ubicación actual para precisar el punto"}
        </button>
      </div>

      <div>
        <label className={etiquetaBase}>Horario de acceso *</label>
        <input
          className={campoBase}
          value={horario}
          onChange={(e) => setHorario(e.target.value)}
          placeholder="Ej: Lun a vie 8 a 20 hs"
        />
        {errores.horario && (
          <p className="mt-1 text-xs text-[var(--color-mal)]">{errores.horario}</p>
        )}
      </div>

      <div>
        <label className={etiquetaBase}>Tipo de acceso *</label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(ACCESO_LABEL) as TipoAcceso[]).map((valor) => (
            <button
              type="button"
              key={valor}
              onClick={() => setAcceso(valor)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                acceso === valor
                  ? "border-[var(--color-alerta)] bg-[var(--color-alerta)] text-white"
                  : "border-[var(--color-borde)] text-[var(--color-texto-muted)]"
              }`}
            >
              {ACCESO_LABEL[valor]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={etiquetaBase}>Observaciones (opcional)</label>
        <textarea
          className={`${campoBase} min-h-20`}
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          placeholder="Cualquier detalle útil para encontrarlo o confirmarlo"
        />
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-[var(--color-alerta)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Enviar registro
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
