import { useCallback, useState } from 'react'
import type { PrimaryView } from '../types/dashboard'

export function useViewToggle(initial: PrimaryView = 'camera') {
  const [primaryView, setPrimaryView] = useState<PrimaryView>(initial)

  const toggleView = useCallback(() => {
    setPrimaryView((current) => (current === 'camera' ? 'map' : 'camera'))
  }, [])

  return { primaryView, setPrimaryView, toggleView }
}
