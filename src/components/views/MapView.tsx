import { ASSETS } from '../../config/assets'
import './views.css'

interface MapViewProps {
  zoom: number
  compact?: boolean
}
  
export function MapView({ zoom, compact = false }: MapViewProps) {
  return (
    <div className={`map-view${compact ? ' map-view--compact' : ''}`}>
      <img
        className="map-view__image"
        style={{ transform: `scale(${zoom})` }}
        src={ASSETS.map}
        alt="Warehouse floorplan map"
      />
    </div>
  )
}
