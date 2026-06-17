import { useEffect, useRef, useState } from 'react'
import { createCameraFeedSource } from '../../services/cameraFeed'
import './views.css'

interface CameraViewProps {
  zoom: number
  compact?: boolean
}

export function CameraView({ zoom, compact = false }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoError, setVideoError] = useState(false)
  const feed = createCameraFeedSource()

  useEffect(() => {
    if (feed.type === 'ros') return

    const video = videoRef.current
    if (!video) return

    void video.play().catch(() => {
      /* autoplay may be blocked until interaction */
    })
  }, [feed.type])

  if (feed.type === 'ros') {
    return (
      <div className={`camera-view${compact ? ' camera-view--compact' : ''}`}>
        <div className="camera-view__fallback">
          <p>ROS camera feed not connected.</p>
          <p className="camera-view__fallback-hint">
            Set <code>VITE_CAMERA_SOURCE=ros</code> and run rosbridge.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`camera-view${compact ? ' camera-view--compact' : ''}`}>
      {!videoError ? (
        <video
          ref={videoRef}
          className="camera-view__video"
          style={{ transform: `scale(${zoom})` }}
          src={feed.src}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoError(true)}
        />
      ) : (
        <div className="camera-view__fallback">
          <p>Warehouse camera feed unavailable.</p>
          <p className="camera-view__fallback-hint">
            Add <code>public/assets/video/warehouse-feed.mp4</code> from the assignment gist.
          </p>
        </div>
      )}
    </div>
  )
}
