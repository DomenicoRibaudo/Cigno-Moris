import { useEffect, useRef, useState } from 'react'

export function useOnceTimeout(delayMs: number, active: boolean): boolean {
  const [fired, setFired] = useState(false)
  const hasStartedRef = useRef(false)

  useEffect(() => {
    if (!active || fired || hasStartedRef.current) {
      return
    }

    hasStartedRef.current = true
    const id = window.setTimeout(() => {
      setFired(true)
    }, delayMs)

    return () => {
      window.clearTimeout(id)
    }
  }, [active, delayMs, fired])

  return fired
}

