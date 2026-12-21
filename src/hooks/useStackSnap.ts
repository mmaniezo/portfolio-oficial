import { useEffect } from 'react'

const FLOW_MODE = '(max-height: 30rem)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
/** Navegadores sem o evento scrollend: o fim da rolagem é detectado por tempo. */
const HAS_SCROLLEND = 'onscrollend' in window

/**
 * Na pilha de vitrines, a rolagem sempre termina com um projeto inteiro na tela:
 * quando a pessoa para entre dois projetos, completa o movimento no sentido em
 * que ela estava indo. Fora da pilha (apresentação, índice, contato), não interfere.
 * `anchorIds` são os marcadores fixos do início de cada vitrine, em ordem.
 */
export function useStackSnap(anchorIds: string[]) {
  const key = anchorIds.join('|')

  useEffect(() => {
    const ids = key.split('|')
    let lastY = window.scrollY
    let direction = 0
    let timer = 0
    let settling = false

    const settle = () => {
      if (settling || window.matchMedia(FLOW_MODE).matches) return
      const anchors = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)
        .map((el) => el.getBoundingClientRect().top + window.scrollY)
      if (anchors.length < 2) return

      const y = window.scrollY
      const i = anchors.findLastIndex((top) => top <= y + 1)
      if (i < 0 || i >= anchors.length - 1) return // antes do 1º projeto ou depois do último
      const prev = anchors[i]
      const next = anchors[i + 1]
      if (Math.abs(y - prev) < 2) return

      const progress = (y - prev) / (next - prev)
      const target = direction > 0 ? (progress > 0.02 ? next : prev) : progress < 0.98 ? prev : next
      settling = true
      window.scrollTo({
        top: target,
        behavior: window.matchMedia(REDUCED_MOTION).matches ? 'auto' : 'smooth',
      })
    }

    const onScroll = () => {
      const y = window.scrollY
      if (y !== lastY) direction = Math.sign(y - lastY)
      lastY = y
      if (!HAS_SCROLLEND) {
        window.clearTimeout(timer)
        timer = window.setTimeout(onScrollEnd, 150)
      }
    }

    const onScrollEnd = () => {
      if (settling) {
        settling = false
        return
      }
      settle()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      window.clearTimeout(timer)
    }
  }, [key])
}
