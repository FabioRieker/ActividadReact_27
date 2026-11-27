import { useRef, useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// ----------------------------------------------------------------------------
// 1. EVENTOS:
//    - En HTML: onclick="saludar()" (cadena de texto).
//    - En JSX:  onClick={saludar}   (referencia a función en camelCase).
//    - Si necesita argumentos: onClick={() => saludar('DAM2')}.
//      ¡ERROR TÍPICO!: escribir onClick={saludar('DAM2')} ejecuta la función
//      inmediatamente al renderizar, no al hacer clic.
// 2. PREVENCIÓN DE XSS (Cross-Site Scripting):
//    - JSX escapa automáticamente cualquier cadena insertada dentro de { }.
//    - Si un atacante introduce `<script>` o `<img onerror=...>`, React lo
//      pinta como texto plano seguro sin ejecutar código JavaScript.
// ============================================================================

const PAYLOADS_XSS = [
  {
    id: 'xss-img',
    etiquetaCorta: '<img> onerror',
    etiquetaAccesible: 'Cargar payload XSS de prueba: <img> onerror',
    payload: "<img src='x' onerror=\"alert('Ataque XSS vía img onerror')\" />"
  },
  {
    id: 'xss-script',
    etiquetaCorta: '<script>',
    etiquetaAccesible: 'Cargar payload XSS de prueba: <script>',
    payload: "<script>document.cookie='sesion=robada'; alert('XSS Script');</script>"
  },
  {
    id: 'xss-svg',
    etiquetaCorta: '<svg> onload',
    etiquetaAccesible: 'Cargar payload XSS de prueba: <svg> onload',
    payload: "<svg onload=\"alert('XSS vía SVG')\"><a href=\"javascript:alert('XSS')\">Enlace</a></svg>"
  }
];

export default function EventosYSeguridadXSS() {
  const [historialEventos, setHistorialEventos] = useState([]);
  const [entradaUsuario, setEntradaUsuario] = useState(PAYLOADS_XSS[0].payload);
  const contadorIdRef = useRef(0);

  const registrarEvento = (tipo, descripcion) => {
    contadorIdRef.current += 1;
    const nuevoEvento = {
      id: `ev-${Date.now()}-${contadorIdRef.current}`,
      tipo,
      hora: new Date().toLocaleTimeString(),
      descripcion
    };
    setHistorialEventos((prev) => [nuevoEvento, ...prev].slice(0, 5));
  };

  // Manejador sin parámetros (se pasa como referencia: onClick={manejarClickSimple})
  const manejarClickSimple = () => {
    registrarEvento('Simple', 'Clic registrado con onClick={fn}');
  };

  // Manejador con parámetros (requiere función flecha: onClick={() => manejarConParametro(...)})
  const manejarConParametro = (accion) => {
    registrarEvento('Param', `Acción ejecutada: "${accion}"`);
  };

  const cargarPayloadPrueba = (item) => {
    setEntradaUsuario(item.payload);
    registrarEvento('XSS', `Payload cargado: ${item.etiquetaCorta}`);
  };

  const limpiarHistorial = () => {
    setHistorialEventos([]);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Audita los últimos eventos de usuario y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <div className="panel-header">
            <div className="panel-title-group">
              <h3>Auditoría de Eventos</h3>
              <span className="pill">{historialEventos.length} / 5</span>
            </div>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={limpiarHistorial}
              disabled={historialEventos.length === 0}
            >
              Limpiar historial
            </button>
          </div>

          <div className="btn-row" style={{ marginTop: 0, marginBottom: '0.85rem' }}>
            {/* Referencia directa a la función */}
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            {/* Función flecha para pasar argumentos sin ejecutar en el render */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
          </div>

          {historialEventos.length === 0 ? (
            <p className="empty-state" style={{ padding: '1rem', marginTop: 0 }}>
              No hay eventos registrados todavía. Pulsa algún botón para iniciar la auditoría.
            </p>
          ) : (
            <ul className="list" style={{ marginTop: 0 }} aria-label="Historial de los últimos 5 eventos">
              {historialEventos.map((ev) => (
                <li key={ev.id} className="audit-item">
                  <div className="audit-item-main">
                    <span className="badge badge-ok">{ev.tipo}</span>
                    <span className="audit-text">{ev.descripcion}</span>
                  </div>
                  <span className="audit-time">{ev.hora}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="box box-warn">
          <div className="panel-header">
            <h3>Escapado automático contra XSS</h3>
            <span className="badge badge-ok">Texto seguro</span>
          </div>

          <div className="field-group" style={{ marginBottom: '0.85rem' }}>
            <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
            <input
              id="xss-input"
              name="xssInput"
              type="text"
              className="input input-mono"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={entradaUsuario}
              onChange={(e) => setEntradaUsuario(e.target.value)}
            />
          </div>

          <div>
            <span style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 600 }}>
              Cargar payload XSS de prueba:
            </span>
            <div className="payload-grid">
              {PAYLOADS_XSS.map((item) => {
                const activo = entradaUsuario === item.payload;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`btn-payload ${activo ? 'active' : ''}`}
                    aria-pressed={activo}
                    aria-label={item.etiquetaAccesible}
                    onClick={() => cargarPayloadPrueba(item)}
                  >
                    {item.etiquetaCorta}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="xss-output">
            <div className="xss-output-header">
              <span>Salida renderizada segura</span>
              <span>Escapado por JSX</span>
            </div>
            <div className="xss-output-body">
              {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
              {entradaUsuario || <span style={{ color: 'var(--muted)' }}>(sin contenido)</span>}
            </div>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
