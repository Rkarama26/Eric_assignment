import { useEffect, useState } from 'react'
import type { ControlMode } from '../types/dashboard'

const KEY_MAP = {
  w: 'forward',
  a: 'left',
  s: 'backward',
  d: 'right',
  x: 'action',
  r: 'rotate',
} as const

export type MovementKey = keyof typeof KEY_MAP | null

export function useKeyboardControls(mode: ControlMode, enabled = true) {
  const [pressedKey, setPressedKey] = useState<MovementKey>(null)
  const activeKey = !enabled || mode !== 'manual' ? null : pressedKey

  useEffect(() => {
    if (!enabled || mode !== 'manual') {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (key in KEY_MAP) {
        setPressedKey(key as MovementKey)
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      setPressedKey((current) => (key === current ? null : current))
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [enabled, mode])

  return { activeKey }
}
