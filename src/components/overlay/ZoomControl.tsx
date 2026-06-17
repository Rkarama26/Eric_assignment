interface ZoomControlProps {
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
}

export function ZoomControl({ onZoomIn, onZoomOut }: ZoomControlProps) {
  return (
    <div className="zoom-control" aria-label="Zoom controls">
      <button type="button" onClick={onZoomIn} aria-label="Zoom in">
        +
      </button>
      <div className="zoom-control__track" aria-hidden="true">
        <span className="zoom-control__thumb" />
      </div>
      <button type="button" onClick={onZoomOut} aria-label="Zoom out">
        −
      </button>
    </div>
  )
}
