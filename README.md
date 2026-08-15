# Chubut CardioSeguro

**Encontrá un DEA. Salvá una vida.**

Aplicación web pública para localizar Desfibriladores Externos Automáticos
(DEA) en la provincia del Chubut: mapa interactivo, búsqueda del DEA más
cercano por geolocalización, filtros, mapa de cobertura cardíaca por
localidad, carga ciudadana de nuevos DEAs y reportes de información
incorrecta, y un panel administrativo inicial.

⚠️ **Los datos que trae el proyecto son ficticios** ("Datos demostrativos").
No representan DEAs reales. Ver la sección "Cómo agregar DEAs reales".

## Stack

React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + React Router + Leaflet
(OpenStreetMap) + lucide-react.

## Cómo correrlo local

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```
src/
  types/dea.ts          Modelo de datos (Dea, EstadoDea, TipoAcceso, etc.)
  data/mockDeas.ts       Datos DEMOSTRATIVOS de DEAs (reemplazar por reales)
  data/localidades.ts    Listado de localidades del Chubut con coordenadas
  lib/geo.ts              Cálculo de distancias (Haversine) y tiempos aprox.
  lib/cobertura.ts        Lógica de cobertura cardíaca (verde/amarillo/rojo)
  context/DeasContext.tsx Estado global en memoria (DEAs + reportes)
  hooks/useUbicacion.ts   Hook de geolocalización del navegador
  components/             Encabezado, mapa, filtros, formularios, etc.
  pages/
    Home.tsx               Mapa + DEA más cercano + búsqueda/filtros
    Cobertura.tsx           Vista de cobertura por localidad
    Admin.tsx               Panel administrativo
```

## Cómo agregar DEAs reales

Hoy los datos viven en memoria (`src/data/mockDeas.ts` + estado de React en
`DeasContext`), así que se pierden al recargar la página. Para cargar datos
reales sin construir un backend todavía, lo más simple es reemplazar el
contenido de `mockDeas.ts` por el listado real, respetando el tipo `Dea`
definido en `src/types/dea.ts`. Cuando haya una fuente oficial (municipios,
Ministerio de Salud, ONGs de RCP), lo ideal es pasar a una base de datos
(ver siguiente punto) en vez de mantener un archivo estático.

## Cómo conectar una base de datos

La arquitectura ya separa "modelo de datos" (`types/dea.ts`) de "origen de
los datos" (`DeasContext.tsx`), así que conectar una base es cuestión de
reemplazar las funciones del contexto por llamadas a una API, sin tocar los
componentes visuales. Pasos sugeridos:

1. Elegir una base — para un proyecto de este tamaño, Postgres gestionado
   (Supabase, Neon o Railway) es la opción más simple porque además da una
   API REST/GraphQL lista para usar.
2. Crear una tabla `deas` con las mismas columnas que `Dea` en
   `types/dea.ts`, y una tabla `reportes` para los reportes ciudadanos.
3. Crear un pequeño backend (API routes de Vercel, en `/api`) que exponga
   `GET /api/deas`, `POST /api/deas` (alta ciudadana), `PATCH
   /api/deas/:id` (cambio de estado desde el panel admin) y `POST
   /api/reportes`.
4. En `DeasContext.tsx`, reemplazar `useState(DEAS_DEMO)` por un `fetch` a
   `/api/deas` dentro de un `useEffect`, y hacer que
   `agregarRegistroCiudadano`, `cambiarEstado` y `reportarProblema` llamen a
   esos endpoints en lugar de mutar el estado local directamente.
5. Nunca poner la cadena de conexión ni ninguna clave en el código del
   frontend: van como variables de entorno del backend (`DATABASE_URL` en
   Vercel, por ejemplo), nunca con el prefijo `VITE_` porque eso las expone
   al navegador.

## Cómo implementar autenticación (panel admin)

El panel de `/admin` hoy es público, sin login, para poder probarlo. Antes
de usarlo en serio:

1. Agregar un proveedor de autenticación (Supabase Auth, Auth.js/NextAuth,
   o Clerk son las opciones más simples de integrar con Vercel).
2. Proteger las rutas `/api/deas` (métodos POST/PATCH de administración) y
   `/api/reportes` (marcar como revisado) exigiendo un token de sesión
   válido con rol de administrador.
3. En el frontend, envolver `<Route path="/admin">` con un componente que
   redirija a un login si no hay sesión activa.
4. Nunca guardar contraseñas propias: delegar el hash y almacenamiento en
   el proveedor de auth elegido.

## Cómo desplegar en Vercel

1. Subir este proyecto a un repositorio de GitHub.
2. En Vercel: "Add New Project" → importar el repositorio. Vercel detecta
   Vite automáticamente (build command `npm run build`, output `dist`).
3. Si se agrega backend con base de datos, cargar las variables de entorno
   (`DATABASE_URL`, claves del proveedor de auth, etc.) en Project Settings
   → Environment Variables, nunca en el código.
4. Cada push a la rama principal genera un deploy de producción; cada rama
   o PR genera un preview.

## Qué falta para convertirlo en un sistema oficial provincial

- Reemplazar los datos demostrativos por un padrón real de DEAs, con una
  fuente y un responsable de mantenerlo actualizado (municipios, Ministerio
  de Salud del Chubut, o una alianza con RCP/cardiología).
- Base de datos persistente + backend (ver arriba) en lugar de estado en
  memoria del navegador.
- Autenticación real para el panel admin, con al menos dos roles: carga/
  edición y verificación final.
- Un flujo de verificación explícito: alguien del programa debe confirmar
  in situ cada DEA cargado por la ciudadanía antes de que pase de
  "pendiente" a "verificado".
- Moderación de fotos si se habilita la carga de imágenes.
- Convenio o aval institucional (Ministerio de Salud, Defensa Civil,
  municipios) para que la información se considere oficial y no solo
  comunitaria.
- Accesibilidad y pruebas con usuarios reales en zonas con mala conectividad
  (buena parte de la Patagonia tiene señal débil), incluyendo un modo con
  poco uso de datos.
