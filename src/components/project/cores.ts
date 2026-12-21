import type { ProjectMeta } from '../../projects/types'

/** Luminância relativa (WCAG) de uma cor #rrggbb. */
function luminancia(hex: string): number {
  const canais = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r = 0, g = 0, b = 0] = canais.map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contraste WCAG entre duas cores #rrggbb. */
export function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return ((claro ?? 0) + 0.05) / ((escuro ?? 0) + 0.05)
}

/**
 * Cor do nome: a cor de destaque do projeto (a mais lembrada), quando ela se lê bem sobre o
 * fundo dele (3:1, texto grande). Senão, a cor do texto do projeto.
 */
export function corDoNome(meta: ProjectMeta): string {
  const { accent, background, foreground } = meta.theme
  return contraste(accent, background) >= 3 ? accent : foreground
}
