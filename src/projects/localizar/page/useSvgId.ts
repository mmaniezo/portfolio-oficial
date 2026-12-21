import { useId } from 'react'

/** Id seguro para usar em url(#...) (o useId do React traz caracteres como ":" ou "«"). */
export function useSvgId(prefixo: string) {
  return prefixo + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}
