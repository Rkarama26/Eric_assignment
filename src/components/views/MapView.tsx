import { useRef, useState } from 'react'
import { ASSETS } from '../../config/assets'
import './views.css'

interface MapViewProps {
  zoom: number
  compact?: boolean
}

export function MapView({ zoom, compact = false }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  const [position, setPosition] = useState({ x: 0, y: 0 })

  const dragging = useRef(false)
  const start = useRef({ x: 0, y: 0 })

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom === 1) return

    dragging.current = true
    start.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    }

    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return

    const container = containerRef.current
    const image = imageRef.current

    if (!container || !image) return

    const containerWidth = container.offsetWidth
    const containerHeight = container.offsetHeight

    const scaledWidth = image.offsetWidth * zoom
    const scaledHeight = image.offsetHeight * zoom

    const minX = Math.min(0, containerWidth - scaledWidth)
    const minY = Math.min(0, containerHeight - scaledHeight)

    const nextX = e.clientX - start.current.x
    const nextY = e.clientY - start.current.y

    setPosition({
      x: Math.max(minX, Math.min(0, nextX)),
      y: Math.max(minY, Math.min(0, nextY)),
    })
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    dragging.current = false
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <div
      ref={containerRef}
      className={`map-view${compact ? ' map-view--compact' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <img
        ref={imageRef}  
        className="map-view__image"
        src={ASSETS.map}
        alt="Warehouse floorplan map"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
        }}
      />
    </div>
  )
}