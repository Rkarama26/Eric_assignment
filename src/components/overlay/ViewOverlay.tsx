import { useEffect, useRef } from 'react'
import type { PrimaryView } from '../../types/dashboard'
import { useDraggable } from '../../hooks/useDraggable'
import { CameraView } from '../views/CameraView'
// import { MapView } from '../views/MapView'
import { ZoomControl } from './ZoomControl'
import './overlay.css'
import { MapView3D } from '../views/MapView3D'

interface ViewOverlayProps {
  primaryView: PrimaryView
  zoom: number
  onToggleView: () => void
  onZoomChange: (zoom: number) => void
  boundsRef: React.RefObject<HTMLDivElement | null>
}

const MIN_ZOOM = 1
const MAX_ZOOM = 1.8
const ZOOM_STEP = 0.1

export function ViewOverlay({
  primaryView,
  zoom,
  onToggleView,
  onZoomChange,
  boundsRef,
}: ViewOverlayProps) {
  const clusterRef = useRef<HTMLDivElement>(null)
  const thumbnailView = primaryView === 'camera' ? 'map' : 'camera'

  const { position, setPosition, dragHandlers } = useDraggable({
    initialPosition: { x: 20, y: 20 },
    boundsRef,
    elementRef: clusterRef,
  })

  useEffect(() => {
    const bounds = boundsRef.current
    const cluster = clusterRef.current
    if (!bounds || !cluster) return

    const boundsRect = bounds.getBoundingClientRect()
    const clusterRect = cluster.getBoundingClientRect()
    setPosition({
      x: 20,
      y: Math.max(20, boundsRect.height - clusterRect.height - 20),
    })
  }, [boundsRef, setPosition, primaryView])

  const handleZoomIn = () =>
    onZoomChange(Math.min(MAX_ZOOM, Number((zoom + ZOOM_STEP).toFixed(2))))
  const handleZoomOut = () =>
    onZoomChange(Math.max(MIN_ZOOM, Number((zoom - ZOOM_STEP).toFixed(2))))

  return (
    <div className="view-overlay">
      <div
        ref={clusterRef}
        className="view-overlay__cluster"
        style={{ left: position.x, top: position.y }}
      >
        <div className="view-overlay__drag-handle" {...dragHandlers} aria-label="Drag preview" />
        
        {/* <ZoomControl zoom={zoom} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} /> */}

        <button
          type="button"
          className="view-overlay__pip"
          onClick={onToggleView}
          aria-label={`Switch to ${thumbnailView} view`}
        >
          {thumbnailView === 'camera' ? (
            <CameraView zoom={1} compact />
          ) : (
            <MapView3D zoom={1} compact />
          )}
          <span className="view-overlay__pip-hint">
            Click to enter {thumbnailView} view
          </span>
        </button>
      </div>
    </div>
  )
}
