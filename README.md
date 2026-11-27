# M10.2. JSX con React — Evolución de Aplicación React (JSX)

**Autor:** Fabio Rieker  
**Módulo:** Desarrollo de Interfaces (DAM2)  
**Aplicación en producción (Vercel):** [https://actividad-react-27.vercel.app](https://actividad-react-27.vercel.app)  
**Repositorio en GitHub:** [https://github.com/FabioRieker/ActividadReact_27](https://github.com/FabioRieker/ActividadReact_27)

Proyecto desarrollado en **React 18 + Vite**, evolucionado desde la demo técnica inicial hasta un prototipo funcional completo cumpliendo los 10 tickets del backlog.

## Resumen de mejoras implementadas (Tickets 01–10)

1. **Ticket 01 — Identidad Corporativa y Selector de Tema (Claro / Oscuro)** (`src/App.jsx`, `src/index.css`, `index.html`): Botón en el `<header>` para alternar entre tema oscuro y claro mediante clase CSS en el contenedor principal y sincronización de `<meta name="color-scheme">`, además de un `<footer>` corporativo con autor, módulo y año dinámico (`new Date().getFullYear()`).
2. **Ticket 02 — Validación Reactiva de Formulario** (`src/components/01_SintaxisYFragmentos.jsx`): Input controlado (`#campo-alumno`) con `useState`, aviso de error en rojo con `role="alert"` cuando tiene menos de 3 caracteres y saludo personalizado en tiempo real al alcanzar 3 o más caracteres.
3. **Ticket 03 — Calculadora Fiscal con Descuentos e IVA Dinámico** (`src/components/02_ExpresionesYEstilos.jsx`): Selector `<select>` de IVA (General 21%, Reducido 10%, Superreducido 4%), descuento numérico entre 0% y 50%, desglose completo con 2 decimales y resaltado en verde del total final mediante `style={{ ... }}` cuando hay descuento.
4. **Ticket 04 — Corrección de la Trampa del 0 y Estado Vacío** (`src/components/03_RenderizadoCondicional.jsx`): Corrección de `notificaciones && ...` a `notificaciones > 0 && ...`, botón `"Marcar todas como leídas"` deshabilitado cuando no hay avisos y mensaje de estado vacío `"Estás al día. No tienes notificaciones pendientes"`.
5. **Ticket 05 — Buscador en Tiempo Real y Control de Duplicados** (`src/components/04_ListasYKeys.jsx`): Prevención de módulos duplicados sin distinguir mayúsculas/minúsculas con aviso de error, buscador en tiempo real por nombre o código y contador dinámico `"Mostrando X de Y módulos"`.
6. **Ticket 06 — Auditoría de Eventos y Banco de Pruebas XSS** (`src/components/05_EventosYSeguridadXSS.jsx`): Historial de los últimos 5 eventos renderizado con `.map()` y `key` única, botón `"Limpiar historial"` y 3 botones para cargar payloads XSS de prueba (`<img>`, `<script>`, `<svg>`) escapados automáticamente por JSX.
7. **Ticket 07 — Buscador y Ordenación en el Panel de Expedientes** (`src/components/06_DemoIntegradora.jsx`): Buscador por nombre combinable con el filtro de `"Solo aprobados"`, `<select>` de ordenación (`Nota mayor a menor`, `Nota menor a mayor`, `Nombre A–Z`) y estado vacío cuando no hay coincidencias.
8. **Ticket 08 — Alta Dinámica de Nuevos Expedientes** (`src/components/06_DemoIntegradora.jsx`): Expedientes gestionados en estado con `useState` y formulario controlado (Nombre completo, Nota 0–10 y Módulos separados por comas) que inserta el nuevo alumno con `id` único y limpia el formulario.
9. **Ticket 09 — Componente Reutilizable de Cuadro de Mando (KPIs)** (`src/components/ResumenKPIs.jsx`): Componente `<ResumenKPIs alumnos={...} />` con 3 tarjetas dinámicas (Total de alumnos, Nota media con 2 decimales y Porcentaje de aprobados) sincronizadas con filtros y nuevas altas.
10. **Ticket 10 — Persistencia en `localStorage` y Calidad de Producción** (`src/components/06_DemoIntegradora.jsx`): Guardado y carga automática de expedientes en `localStorage`, botón `"Restablecer datos iniciales"` que elimina la clave y recupera los 3 expedientes originales, y compilación limpia con `npm run build`.

## Puesta en marcha local

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá en `http://localhost:5173`.
3. Genera la compilación de producción:
   ```bash
   npm run build
   ```
