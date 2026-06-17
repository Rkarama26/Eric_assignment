import type { CameraFeedSource } from '../types/dashboard'
import { ASSETS } from '../config/assets'

export class StaticVideoFeedSource implements CameraFeedSource {
  readonly type = 'static' as const
  readonly src = ASSETS.video
}

