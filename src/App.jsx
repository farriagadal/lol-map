import React, { useRef, useState } from 'react'
import SummonersRiftMap from './components/SummonersRiftMap.jsx'
import DrawingCanvas from './components/DrawingCanvas.jsx'
import Toolbar from './components/Toolbar.jsx'

export default function App() {
  const [tool, setTool] = useState('pen')
  const [color, setColor] = useState('#fbbf24')
  const [size, setSize] = useState(6)

  const canvasApi = useRef(null)
  const stageRef = useRef(null)

  return (
    <div className="app">
      <header>
        <h1>LoL Jungle Routes</h1>
        <p>Dibuja tu ruta de jungla sobre Summoner's Rift</p>
      </header>

      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        size={size}
        setSize={setSize}
        onUndo={() => canvasApi.current?.undo()}
        onClear={() => canvasApi.current?.clear()}
        onExport={() => {
          const svg = stageRef.current?.querySelector('svg.map-base')
          canvasApi.current?.exportPNG(svg)
        }}
      />

      <div className="map-stage" ref={stageRef}>
        <SummonersRiftMap />
        <DrawingCanvas
          ref={canvasApi}
          tool={tool}
          color={color}
          size={size}
        />
      </div>

      <div className="legend">
        <span><i style={{ background: '#3b82f6' }} /> Buff azul</span>
        <span><i style={{ background: '#ef4444' }} /> Buff rojo</span>
        <span><i style={{ background: '#7fb069' }} /> Gromp</span>
        <span><i style={{ background: '#a0a4b8' }} /> Wolves</span>
        <span><i style={{ background: '#d39c4a' }} /> Raptors</span>
        <span><i style={{ background: '#8d6e63' }} /> Krugs</span>
        <span><i style={{ background: '#5fb7e8' }} /> Scuttle</span>
        <span><i style={{ background: '#e76f51' }} /> Drake</span>
        <span><i style={{ background: '#9b5de5' }} /> Baron</span>
      </div>

      <footer>
        Mapa estilizado de Summoner's Rift hecho con SVG. Dibuja con el ratón o
        en táctil; usa el borrador para corregir y exporta tu ruta como PNG.
      </footer>
    </div>
  )
}
