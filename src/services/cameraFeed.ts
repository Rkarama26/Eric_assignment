import type { CameraFeedSource } from '../types/dashboard'
import { ASSETS } from '../config/assets'

/** Phase 1: bundled MP4. Phase 2: swap for RosCameraFeedSource. */
export class StaticVideoFeedSource implements CameraFeedSource {
  readonly type = 'static' as const
  readonly src = ASSETS.video
}

export function createCameraFeedSource(): CameraFeedSource {
  const mode = import.meta.env.VITE_CAMERA_SOURCE ?? 'static'
  if (mode === 'ros') {
    return { type: 'ros', src: import.meta.env.VITE_ROS_CAMERA_TOPIC ?? '/camera/image_raw' }
  }
  return new StaticVideoFeedSource()
}
