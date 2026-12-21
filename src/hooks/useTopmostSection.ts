import { useEffect, useState } from 'react'

/**
 * Qual seção, dentre `ids`, está por cima numa faixa da tela.
 * As vitrines ficam empilhadas (sticky), então várias cruzam a faixa ao mesmo
 * tempo: vale a última da lista, que é a que está na frente.
 * `rootMargin` define a faixa: '0px 0px -98% 0px' é o topo da tela.
 */
export function useTopmostSection(ids: string[], rootMargin: string) {
  const [current, setCurrent] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const list = key.split('|')
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setCurrent(list.findLast((id) => visible.has(id)) ?? null)
      },
      { rootMargin },
    )
    for (const id of list) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [key, rootMargin])

  return current
}
