import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'

// A drawing canvas overlay that supports pen, eraser, undo, clear and export.
// Strokes are stored as arrays of points so we can re-render after undo and on resize.
const DrawingCanvas = forwardRef(function DrawingCanvas(
  { tool, color, size },
  ref,
) {
  const canvasRef = useRef(null)
  const strokesRef = useRef([]) // [{ tool, color, size, points: [{x,y}] }]
  const currentRef = useRef(null)
  const drawingRef = useRef(false)

  useImperativeHandle(ref, () => ({
    undo() {
      strokesRef.current.pop()
      redraw()
    },
    clear() {
      strokesRef.current = []
      redraw()
    },
    exportPNG(mapSvgEl) {
      const canvas = canvasRef.current
      if (!canvas) return
      const out = document.createElement('canvas')
      out.width = canvas.width
      out.height = canvas.height
      const ctx = out.getContext('2d')

      const finish = () => {
        ctx.drawImage(canvas, 0, 0)
        const url = out.toDataURL('image/png')
        const a = document.createElement('a')
        a.href = url
        a.download = `jungle-route-${Date.now()}.png`
        a.click()
      }

      if (mapSvgEl) {
        const xml = new XMLSerializer().serializeToString(mapSvgEl)
        const svg64 = btoa(unescape(encodeURIComponent(xml)))
        const img = new Image()
        img.onload = () => {
          ctx.drawImage(img, 0, 0, out.width, out.height)
          finish()
        }
        img.onerror = finish
        img.src = `data:image/svg+xml;base64,${svg64}`
      } else {
        finish()
      }
    },
  }))

  // Resize the backing store to match the displayed size for crisp drawing.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      redraw()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function getPos(e) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX ?? e.touches?.[0]?.clientX) - rect.left
    const y = (e.clientY ?? e.touches?.[0]?.clientY) - rect.top
    return { x, y }
  }

  function redraw() {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.restore()

    for (const stroke of strokesRef.current) {
      drawStroke(ctx, stroke)
    }
  }

  function drawStroke(ctx, stroke) {
    if (!stroke.points.length) return
    ctx.save()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = stroke.size
    if (stroke.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.strokeStyle = 'rgba(0,0,0,1)'
    } else {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = stroke.color
    }

    const pts = stroke.points
    if (pts.length === 1) {
      ctx.beginPath()
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2)
      ctx.fillStyle = stroke.tool === 'eraser' ? 'rgba(0,0,0,1)' : stroke.color
      ctx.fill()
    } else {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y)
      }
      ctx.stroke()
    }
    ctx.restore()
  }

  function handleDown(e) {
    e.preventDefault()
    drawingRef.current = true
    const pos = getPos(e)
    currentRef.current = {
      tool,
      color,
      size,
      points: [pos],
    }
    strokesRef.current.push(currentRef.current)
    const ctx = canvasRef.current.getContext('2d')
    drawStroke(ctx, currentRef.current)
  }

  function handleMove(e) {
    if (!drawingRef.current || !currentRef.current) return
    e.preventDefault()
    const pos = getPos(e)
    const stroke = currentRef.current
    const last = stroke.points[stroke.points.length - 1]
    if (Math.hypot(pos.x - last.x, pos.y - last.y) < 1) return
    stroke.points.push(pos)
    // Incremental draw: just the last segment.
    const ctx = canvasRef.current.getContext('2d')
    ctx.save()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = stroke.size
    if (stroke.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.strokeStyle = 'rgba(0,0,0,1)'
    } else {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = stroke.color
    }
    ctx.beginPath()
    ctx.moveTo(last.x, last.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.stroke()
    ctx.restore()
  }

  function handleUp() {
    drawingRef.current = false
    currentRef.current = null
  }

  return (
    <canvas
      ref={canvasRef}
      className={`draw-layer ${tool === 'eraser' ? 'eraser' : ''}`}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerLeave={handleUp}
      onPointerCancel={handleUp}
    />
  )
})

export default DrawingCanvas
