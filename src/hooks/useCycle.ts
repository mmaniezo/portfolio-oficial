import { useEffect, useState } from 'react'

/** Índice que avança sozinho de 0 a length-1, em loop, enquanto `running` for true. */
export function useCycle(length: number, running: boolean, interval = 2800) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!running || length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [length, running, interval])
  return index
}
