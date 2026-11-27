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
    etiqueta: 'Cargar payload XSS 1 (<img>)',
    payload: "<img src='x' onerror=\"alert('Ataque XSS vía img onerror')\" />"
  },
  {
    id: 'xss-script',
    etiqueta: 'Cargar payload XSS 2 (<script>)',
    payload: "<script>document.cookie='sesion=robada'; alert('XSS Script');</script>"
  },
  {
    id: 'xss-svg',
    etiqueta: 'Cargar payload XSS 3 (<svg>)',
    payload: "<svg onload=\"alert('XSS vía SVG')\"><a href=\"javascript:alert('XSS')\">Enlace</a></svg>"
  }
];

export default function EventosYSeguridadXSS() {
  const [historialEventos, setHistorialEventos] = useState([]);
  const [entradaUsuario, setEntradaUsuario] = useState(PAYLOADS_XSS[0].payload);
  const contadorIdRef = useRef(0);

  const registrarEvento = (descripcion) => {
    contadorIdRef.current += 1;
    const nuevoEvento = {
      id: `ev-${Date.now()}-${contadorIdRef.current}`,
      hora: new Date().toLocaleTimeString(),
      descripcion
    };
    setHistorialEventos((prev) => [nuevoEvento, ...prev].slice(0, 5));
  };

  // Manejador sin parámetros (se pasa como referencia: onClick={manejarClickSimple})
  const manejarClickSimple = () => {
    registrarEvento('Clic simple registrado mediante onClick={fn}');
  };

  // Manejador con parámetros (requiere función flecha: onClick={() => manejarConParametro(...)})
  const manejarConParametro = (accion) => {
    registrarEvento(`Acción ejecutada con parámetro: "${accion}"`);
  };

  const cargarPayloadPrueba = (item) => {
    setEntradaUsuario(item.payload);
    registrarEvento(`Payload cargado: ${item.etiqueta}`);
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
          <h3>Auditoría de Eventos (últimos 5)</h3>
          <div className="btn-row" style={{ marginBottom: '0.75rem' }}>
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
            <button
              type="button"
              className="btn btn-danger"
              onClick={limpiarHistorial}
              disabled={historialEventos.length === 0}
            >
              Limpiar historial
            </button>
          </div>

          {historialEventos.length === 0 ? (
            <p className="empty-state" style={{ padding: '0.85rem' }}>
              No hay eventos registrados todavía. Pulsa algún botón para auditar acciones.
            </p>
          ) : (
            <ul className="list" aria-label="Historial de los últimos 5 eventos">
              {historialEventos.map((ev) => (
                <li key={ev.id} className="list-item" style={{ fontSize: '0.88rem' }}>
                  <span>{ev.descripcion}</span>
                  <span className="pill" style={{ whiteSpace: 'nowrap' }}>{ev.hora}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-soft)' }}>
            Introduce HTML o un payload XSS:
          </label>
          <input
            id="xss-input"
            name="xssInput"
            type="text"
            className="input"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />

          <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
            Banco de pruebas — Cargar payload XSS de prueba:
          </p>
          <div className="btn-row" style={{ marginTop: '0.35rem' }}>
            {PAYLOADS_XSS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="btn btn-secondary"
                onClick={() => cargarPayloadPrueba(item)}
              >
                {item.etiqueta}
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all',
              color: 'var(--text)'
            }}
          >
            {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
            <strong>Salida renderizada segura:</strong> {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
