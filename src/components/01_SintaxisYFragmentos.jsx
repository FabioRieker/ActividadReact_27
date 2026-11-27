import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 1] REGLAS SINTÁCTICAS FUNDAMENTALES DE JSX
// ----------------------------------------------------------------------------
// 1. UN SOLO ELEMENTO RAÍZ: Un componente debe devolver un único nodo padre.
//    Para evitar <div> innecesarios en el DOM, usamos Fragmentos: <> ... </>
// 2. CIERRE OBLIGATORIO: Etiquetas vacías como <input />, <br />, <hr />
//    SIEMPRE deben cerrarse con `/`.
// 3. PALABRAS RESERVADAS DE JS:
//    - En HTML: class="..."   -> En JSX: className="..."
//    - En HTML: for="..."     -> En JSX: htmlFor="..."
// 4. MAYÚSCULAS VS MINÚSCULAS:
//    - <button> (minúscula)   -> Etiqueta HTML nativa
//    - <EtiquetaInfo /> (May) -> Componente personalizado de React
// ============================================================================

// Pequeño componente auxiliar (obligatoriamente empieza en MAYÚSCULA)
function EtiquetaInfo({ texto }) {
  return <span className="pill">{texto}</span>;
}

export default function SintaxisYFragmentos() {
  const [nombreAlumno, setNombreAlumno] = useState('');

  const nombreLimpio = nombreAlumno.trim();
  const tieneError = nombreAlumno.length > 0 && nombreLimpio.length < 3;
  const esValido = nombreLimpio.length >= 3;

  // Este bloque demuestra el uso de Fragment (<>...</>):
  // Si inspeccionas el DOM en el navegador (F12), verás que el Fragment
  // NO crea ningún <div> extra envolviendo las tarjetas.
  return (
    <>
      <section className="card">
        <h2>1. Reglas Sintácticas y Fragmentos (&lt;&gt;...&lt;/&gt;)</h2>
        <p className="subtitle">
          JSX parece HTML, pero se compila a llamadas de JavaScript (<code className="code-inline">_jsx()</code>).
          Por eso es más estricto que HTML5.
        </p>

        <div className="grid-2">
          <div className="box box-success">
            <h3>Atributos adaptados a JavaScript y Validación Reactiva</h3>
            {/* Comentario en JSX: siempre entre llaves y sintaxis de bloque JS */}
            <label htmlFor="campo-alumno">
              Nombre del alumno (<code className="code-inline">htmlFor</code> en lugar de{' '}
              <code className="code-inline">for</code>):
            </label>
            {/* Etiqueta autocerrada obligatoria con "/" al final */}
            <input
              id="campo-alumno"
              name="campo-alumno"
              type="text"
              className="input"
              placeholder="Ej.: Elena Martínez"
              autoComplete="name"
              value={nombreAlumno}
              onChange={(e) => setNombreAlumno(e.target.value)}
              aria-invalid={tieneError ? 'true' : undefined}
              aria-describedby={
                tieneError
                  ? 'error-campo-alumno'
                  : esValido
                    ? 'saludo-campo-alumno'
                    : undefined
              }
            />

            {tieneError && (
              <p id="error-campo-alumno" role="alert" className="alert-error">
                Error: el nombre debe contener al menos 3 caracteres.
              </p>
            )}

            {esValido && (
              <p id="saludo-campo-alumno" role="status" className="alert-success">
                Bienvenido/a al portal, {nombreLimpio}
              </p>
            )}
          </div>

          <div className="box box-warn">
            <h3>Componentes en Mayúscula vs. HTML</h3>
            <p style={{ marginBottom: '0.75rem', color: 'var(--text-soft)', fontSize: '0.9rem' }}>
              Abajo renderizamos un componente propio <code className="code-inline">&lt;EtiquetaInfo /&gt;</code>:
            </p>
            <EtiquetaInfo texto="Componente con inicial Mayúscula" />
            <br />
            <br />
            <small style={{ color: 'var(--muted)' }}>
              Nota: los saltos de línea anteriores usan <code className="code-inline">&lt;br /&gt;</code> cerrado.
            </small>
          </div>
        </div>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/01_SintaxisYFragmentos.jsx</code>
        </p>
      </section>
    </>
  );
}
