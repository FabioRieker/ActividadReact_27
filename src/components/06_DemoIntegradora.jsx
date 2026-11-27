import { useEffect, useRef, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes (<ResumenKPIs />)
// - Persistencia automática en localStorage
// ============================================================================

const STORAGE_KEY = 'dam2_expedientes_v1';

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function cargarExpedientesIniciales() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      const parsed = JSON.parse(guardado);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Si localStorage falla o contiene JSON inválido, recuperamos los iniciales
  }
  return EXPEDIENTES_INICIALES;
}

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  const [expedientes, setExpedientes] = useState(cargarExpedientesIniciales);
  const [busqueda, setBusqueda] = useState('');
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [orden, setOrden] = useState('nota-desc');
  const [seleccionado, setSeleccionado] = useState(null);

  // Estado del formulario de alta de nuevos expedientes
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorFormulario, setErrorFormulario] = useState('');

  // Permite borrar la clave de localStorage al restablecer sin re-escribirla de inmediato
  const omitirGuardadoRef = useRef(false);

  useEffect(() => {
    if (omitirGuardadoRef.current) {
      omitirGuardadoRef.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expedientes));
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [expedientes]);

  const manejarAltaExpediente = (e) => {
    e.preventDefault();
    const nombreLimpio = nuevoNombre.trim();
    const notaNumero = Number(nuevaNota);

    if (!nombreLimpio) {
      setErrorFormulario('El nombre completo del alumno es obligatorio.');
      return;
    }

    if (nuevaNota.trim() === '' || Number.isNaN(notaNumero) || notaNumero < 0 || notaNumero > 10) {
      setErrorFormulario('Introduce una nota válida entre 0 y 10.');
      return;
    }

    const modulosLista = [
      ...new Set(
        nuevosModulos
          .split(',')
          .map((mod) => mod.trim().toUpperCase())
          .filter(Boolean)
      )
    ];

    const maxId = expedientes.reduce((max, item) => Math.max(max, Number(item.id) || 0), 100);
    const nuevoExpediente = {
      id: maxId + 1,
      nombre: nombreLimpio,
      nota: Number(notaNumero.toFixed(2)),
      modulos: modulosLista
    };

    setExpedientes((prev) => [...prev, nuevoExpediente]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorFormulario('');
  };

  const restablecerDatosIniciales = () => {
    omitirGuardadoRef.current = true;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar si localStorage no está disponible
    }
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
    setBusqueda('');
    setSoloAprobados(false);
    setErrorFormulario('');
  };

  const termino = busqueda.trim().toLowerCase();

  const listaFiltradaYOrdenada = expedientes
    .filter((alumno) => {
      const coincideNombre = alumno.nombre.toLowerCase().includes(termino);
      const coincideAprobado = !soloAprobados || alumno.nota >= 5;
      return coincideNombre && coincideAprobado;
    })
    .sort((a, b) => {
      if (orden === 'nota-desc') return b.nota - a.nota;
      if (orden === 'nota-asc') return a.nota - b.nota;
      return a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' });
    });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables, búsqueda, ordenación, alta dinámica y persistencia en{' '}
          <code className="code-inline">localStorage</code>.
        </p>

        {/* Cuadro de mando KPIs reactivo (Ticket 09) */}
        <ResumenKPIs alumnos={listaFiltradaYOrdenada} />

        {/* Controles de búsqueda, filtro y ordenación (Ticket 07 + Ticket 10) */}
        <search
          className="box"
          style={{ marginBottom: '1rem' }}
          aria-label="Filtrar y ordenar expedientes"
        >
          <div className="grid-2">
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
              <input
                id="buscar-expediente"
                name="buscarExpediente"
                type="search"
                className="input"
                placeholder="Ej.: Lucía, Marcos, Sofía..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="orden-expedientes">Ordenar expedientes por:</label>
              <select
                id="orden-expedientes"
                name="ordenExpedientes"
                className="input"
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
              >
                <option value="nota-desc">Nota (mayor a menor)</option>
                <option value="nota-asc">Nota (menor a mayor)</option>
                <option value="nombre-asc">Nombre (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="btn-row" style={{ alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={soloAprobados}
              onClick={() => setSoloAprobados((prev) => !prev)}
            >
              {soloAprobados ? 'Mostrar todos los alumnos' : 'Solo aprobados (>= 5)'}
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={restablecerDatosIniciales}
            >
              Restablecer datos iniciales
            </button>

            {seleccionado && (
              <span className="pill">
                Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
              </span>
            )}
          </div>
        </search>

        {/* Grid de expedientes o estado vacío */}
        {listaFiltradaYOrdenada.length === 0 ? (
          <p className="empty-state" role="status">
            No se encontraron expedientes con esos criterios
          </p>
        ) : (
          <div className="grid-2">
            {listaFiltradaYOrdenada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        {/* Formulario controlado de alta dinámica (Ticket 08) */}
        <form
          onSubmit={manejarAltaExpediente}
          className="box box-success"
          style={{ marginTop: '1.25rem' }}
          aria-labelledby="titulo-alta-expediente"
        >
          <h3 id="titulo-alta-expediente" style={{ marginTop: 0 }}>
            Dar de alta nuevo expediente
          </h3>

          <div className="grid-3">
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="alta-nombre">
                Nombre completo <span aria-hidden="true">*</span>
              </label>
              <input
                id="alta-nombre"
                name="nombre"
                type="text"
                className="input"
                placeholder="Ej.: Elena Martínez"
                autoComplete="name"
                required
                value={nuevoNombre}
                onChange={(e) => {
                  setNuevoNombre(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="alta-nota">
                Nota (0 a 10) <span aria-hidden="true">*</span>
              </label>
              <input
                id="alta-nota"
                name="nota"
                type="number"
                min="0"
                max="10"
                step="0.1"
                className="input"
                placeholder="Ej.: 7.5"
                required
                value={nuevaNota}
                onChange={(e) => {
                  setNuevaNota(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="alta-modulos">Módulos (separados por comas)</label>
              <input
                id="alta-modulos"
                name="modulos"
                type="text"
                className="input"
                placeholder="Ej.: DI, PSP, AD"
                value={nuevosModulos}
                onChange={(e) => setNuevosModulos(e.target.value)}
              />
            </div>
          </div>

          {errorFormulario && (
            <p role="alert" className="alert-error">
              Error: {errorFormulario}
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn">
              Añadir expediente
            </button>
          </div>
        </form>

        <p className="file-hint">
          Archivo para mostrar en VS Code:{' '}
          <code className="code-inline">src/components/06_DemoIntegradora.jsx</code> y{' '}
          <code className="code-inline">src/components/ResumenKPIs.jsx</code>
        </p>
      </section>
    </>
  );
}
