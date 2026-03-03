import { useEffect, useRef, useState } from 'react'

interface HoverProximityOptions {
  radius?: number
}

export function useHoverProximity<T extends HTMLElement>(
  { radius = 140 }: HoverProximityOptions = {},
) {
  const ref = useRef<T | null>(null)
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = event.clientX - centerX
      const dy = event.clientY - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)
      setIsNear(distance <= radius)
    }

    window.addEventListener('mousemove', handleMove)
    return () => {
      window.removeEventListener('mousemove', handleMove)
    }
  }, [radius])

  return { ref, isNear }
}

