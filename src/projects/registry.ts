import { seaConnect } from './seaconnect'
import { hitrace } from './hitrace'
import { vibranium } from './vibranium'
import { ecoAlert } from './ecoalert'
import { macrovision } from './macrovision'
import { localizar } from './localizar'
import { spectrumAi } from './spectrum-ai'
import { arandu } from './arandu'
import { garupaSp } from './garupa-sp'
import type { Project, ProjectMeta } from './types'

/**
 * Lista de projetos do portfólio, na ordem em que aparecem na Home.
 * Cada projeto mora na própria pasta (veja src/projects/_template).
 */
export const projects: Project[] = [
  seaConnect,
  hitrace,
  vibranium,
  ecoAlert,
  macrovision,
  localizar,
  spectrumAi,
  arandu,
  garupaSp,
]

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.meta.slug === slug)
}

/** Projetos vizinhos na ordem da Home, para o "anterior / próximo" no fim de cada página. */
export function neighbors(slug: string): { previous?: ProjectMeta; next?: ProjectMeta } {
  const index = projects.findIndex((project) => project.meta.slug === slug)
  if (index < 0) return {}
  return { previous: projects[index - 1]?.meta, next: projects[index + 1]?.meta }
}
