interface ZoomControlProps {
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
}

const MIN_ZOOM = 1
const MAX_ZOOM = 1.8

export function ZoomControl({
  zoom,
  onZoomIn,
  onZoomOut,
}: ZoomControlProps) {
  const percentage =
    ((zoom - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM)) * 100

  return (
    <div className="zoom-control" aria-label="Zoom controls">
      <button type="button" onClick={onZoomIn} aria-label="Zoom in">
        +
      </button>

      <div className="zoom-control__track">
        <span
          className="zoom-control__thumb"
          style={{
            top: `${100 - percentage}%`,
          }}
        />
      </div>

      <button type="button" onClick={onZoomOut} aria-label="Zoom out">
        −
      </button>
    </div>
  )
}