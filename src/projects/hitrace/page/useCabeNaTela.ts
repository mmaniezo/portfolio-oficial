import { useEffect, useState, type RefObject } from 'react'

/**
 * true quando o elemento cabe inteiro na altura da janela, com 1rem de folga em cima e embaixo.
 * Serve para só prender (sticky) o que dá para ver inteiro: a altura do painel muda com a
 * largura da tela e com o zoom, então uma media query fixa não acerta sempre.
 */
export function useCabeNaTela(ref: RefObject<HTMLElement | null>) {
  const [cabe, setCabe] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      setCabe(el.offsetHeight + 2 * rem <= window.innerHeight)
    }
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    window.addEventListener('resize', medir)
    return () => {
      observador.disconnect()
      window.removeEventListener('resize', medir)
    }
  }, [ref])

  return cabe
}
