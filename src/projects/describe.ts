import type { CSSProperties } from 'react'
import type { ProjectMeta } from './types'

/** Contexto do projeto em uma frase: "Challenge 2024 com a Tech Mahindra". */
export function describeProject(meta: ProjectMeta): string {
  if (meta.kind === 'Challenge') {
    return meta.partner
      ? `Challenge ${meta.year} com a ${meta.partner.name}`
      : `Challenge ${meta.year}`
  }
  if (meta.kind === 'Global Solution') {
    return meta.topic
      ? `Global Solution ${meta.year}: ${meta.topic}`
      : `Global Solution ${meta.year}`
  }
  return `${meta.kind} ${meta.year}`
}

/** Contexto curto, sem o ano, para o cartão do índice: "Challenge com a Ford". */
export function describeShort(meta: ProjectMeta): string {
  if (meta.kind === 'Challenge' && meta.partner) return `Challenge com a ${meta.partner.name}`
  if (meta.kind === 'Global Solution' && meta.topic) return `Global Solution: ${meta.topic}`
  return meta.kind
}

/** Variáveis CSS com a identidade do projeto, para aplicar num elemento. */
export function themeVars(meta: ProjectMeta): CSSProperties {
  return {
    '--p-bg': meta.theme.background,
    '--p-fg': meta.theme.foreground,
    '--p-accent': meta.theme.accent,
    '--p-on-accent': meta.theme.onAccent,
    '--p-font': meta.theme.fontFamily,
  } as CSSProperties
}
