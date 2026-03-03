import { useEffect, useRef, useState } from 'react'

interface ScrollCrossfadeResult {
  progress: number
  dogRef: React.RefObject<HTMLElement>
  swansRef: React.RefObject<HTMLElement>
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function useScrollCrossfade(): ScrollCrossfadeResult {
  const [progress, setProgress] = useState(0)
  const dogRef = useRef<HTMLElement | null>(null)
  const swansRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const target = swansRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio
          const eased = easeInOutCubic(Math.min(Math.max(ratio, 0), 1))
          setProgress(eased)
        })
      },
      {
        threshold: Array.from({ length: 11 }, (_, i) => i / 10),
      },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return { progress, dogRef, swansRef }
}

