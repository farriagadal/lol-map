import React from 'react'

const PRESET_COLORS = [
  '#fbbf24', // amarillo (ruta clásica)
  '#ef4444', // rojo
  '#3b82f6', // azul
  '#22c55e', // verde
  '#a855f7', // morado
  '#ffffff', // blanco
]

export default function Toolbar({
  tool,
  setTool,
  color,
  setColor,
  size,
  setSize,
  onUndo,
  onClear,
  onExport,
}) {
  return (
    <div className="toolbar">
      <div className="group">
        <button
          className={tool === 'pen' ? 'active' : ''}
          onClick={() => setTool('pen')}
          title="Lápiz"
        >
          ✎ Lápiz
        </button>
        <button
          className={tool === 'eraser' ? 'active' : ''}
          onClick={() => setTool('eraser')}
          title="Borrador"
        >
          ⌫ Borrador
        </button>
      </div>

      <div className="group">
        <label>Color</label>
        <div className="swatches">
          {PRESET_COLORS.map((c) => (
            <div
              key={c}
              className={`swatch ${color === c ? 'active' : ''}`}
              style={{ background: c }}
              onClick={() => setColor(c)}
              role="button"
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          title="Color personalizado"
        />
      </div>

      <div className="group">
        <label>Grosor {size}px</label>
        <input
          type="range"
          min="2"
          max="40"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
      </div>

      <div className="group">
        <button onClick={onUndo} title="Deshacer">↶ Deshacer</button>
        <button onClick={onClear} title="Borrar todo">🗑 Limpiar</button>
        <button onClick={onExport} title="Exportar PNG">⤓ Exportar PNG</button>
      </div>
    </div>
  )
}
