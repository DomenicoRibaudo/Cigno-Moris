import { useEffect, useState } from 'react'

interface UseIdleOptions {
  timeoutMs?: number
}

export function useIdle({ timeoutMs = 3000 }: UseIdleOptions = {}) {
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    let timeoutId: number | undefined

    const reset = () => {
      setIsIdle(false)
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
      timeoutId = window.setTimeout(() => setIsIdle(true), timeoutMs)
    }

    const events: (keyof WindowEventMap)[] = ['mousemove', 'mousedown', 'keydown', 'touchstart']
    events.forEach((eventName) => window.addEventListener(eventName, reset))

    reset()

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
      events.forEach((eventName) => window.removeEventListener(eventName, reset))
    }
  }, [timeoutMs])

  return isIdle
}

