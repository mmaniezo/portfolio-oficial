import { useEffect, useRef, useState } from 'react'

const LIMIARES = Array.from({ length: 21 }, (_, i) => i / 20)

/**
 * true enquanto o elemento ocupa pelo menos `fracao` da tela (ou essa fração dele mesmo,
 * se ele for menor que a tela). Serve para começar e parar o que roda sozinho.
 */
export function useEmVista<T extends Element>(fracao: number) {
  const ref = useRef<T>(null)
  const [emVista, setEmVista] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observador = new IntersectionObserver(
      ([e]) => {
        const tela = e.rootBounds?.height ?? window.innerHeight
        const alvo = Math.min(e.boundingClientRect.height, tela) * fracao
        setEmVista(e.isIntersecting && e.intersectionRect.height >= alvo - 1)
      },
      { threshold: LIMIARES },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [fracao])

  return [ref, emVista] as const
}
