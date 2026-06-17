import { useCallback, useRef, useState } from 'react'
import type { Point } from '../types/dashboard'

interface UseDraggableOptions {
  initialPosition: Point
  boundsRef: React.RefObject<HTMLElement | null>
  elementRef: React.RefObject<HTMLElement | null>
}

export function useDraggable({
  initialPosition,
  boundsRef,
  elementRef,
}: UseDraggableOptions) {
  const [position, setPosition] = useState<Point>(initialPosition)
  const dragOffset = useRef<Point>({ x: 0, y: 0 })
  const dragging = useRef(false)

  const clampPosition = useCallback(
    (next: Point): Point => {
      const bounds = boundsRef.current?.getBoundingClientRect()
      const element = elementRef.current?.getBoundingClientRect()
      if (!bounds || !element) return next

      const maxX = bounds.width - element.width
      const maxY = bounds.height - element.height

      return {
        x: Math.min(Math.max(0, next.x), Math.max(0, maxX)),
        y: Math.min(Math.max(0, next.y), Math.max(0, maxY)),
      }
    },
    [boundsRef, elementRef],
  )

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      dragging.current = true
      dragOffset.current = {
        x: event.clientX - position.x,
        y: event.clientY - position.y,
      }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    [position.x, position.y],
  )

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!dragging.current) return

      const bounds = boundsRef.current?.getBoundingClientRect()
      if (!bounds) return

      const next = clampPosition({
        x: event.clientX - bounds.left - dragOffset.current.x,
        y: event.clientY - bounds.top - dragOffset.current.y,
      })
      setPosition(next)
    },
    [boundsRef, clampPosition],
  )

  const onPointerUp = useCallback((event: React.PointerEvent<HTMLElement>) => {
    dragging.current = false
    event.currentTarget.releasePointerCapture(event.pointerId)
  }, [])

  return {
    position,
    setPosition,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  }
}
