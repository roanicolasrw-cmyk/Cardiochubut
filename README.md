# Chubut CardioSeguro

**Encontrá un DEA. Salvá una vida.**

Plataforma pública para la localización de Desfibriladores Externos Automáticos (DEA) en la Provincia del Chubut. La aplicación permite visualizar mapas interactivos, buscar el DEA más cercano mediante geolocalización, filtrar por estado y accesibilidad, y colaborar mediante la carga ciudadana de nuevos dispositivos.

## Características principales

- **Mapa interactivo:** Visualización geográfica de todos los DEAs registrados.
- **Geolocalización:** Cálculo de distancia y tiempo estimado al dispositivo más cercano.
- **Cobertura por Localidad:** Análisis visual del estado de cobertura cardíaca por zona.
- **Participación Ciudadana:** Formulario para reportar nuevos DEAs y errores de información.
- **Panel Administrativo:** Gestión interna para validación y actualización de datos.

## Stack Tecnológico

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Estilos:** Tailwind CSS v4
- **Mapas:** Leaflet (OpenStreetMap) + React Leaflet
- **Iconografía:** Lucide React

## Instalación y Desarrollo

Para ejecutar el proyecto localmente, asegúrese de tener instalado [Node.js](https://nodejs.org/).

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Build de producción

```bash
npm run build
npm run preview
```

## Estructura del Proyecto

```
src/
  components/    # Componentes UI reutilizables
  context/       # Gestión del estado global
  data/          # Fuentes de datos y configuración
  hooks/         # Hooks personalizados (geolocalización, etc.)
  lib/           # Utilidades (cálculos geográficos, lógica de cobertura)
  pages/         # Vistas principales de la aplicación
  types/         # Definiciones de TypeScript
```

## Notas sobre los Datos

El sistema está diseñado para integrarse con un backend persistente. Actualmente, los datos se gestionan de forma estática en `src/data/` para fines de previsualización. Para implementaciones oficiales, se recomienda la migración a una base de datos relacional (PostgreSQL) y un servicio de autenticación para el panel administrativo.
