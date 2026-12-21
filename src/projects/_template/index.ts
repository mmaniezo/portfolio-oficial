import { lazy } from 'react'
import type { Project } from '../types'
import { meta } from './meta'

/**
 * Modelo de projeto. Para criar um novo:
 * 1. Copie esta pasta para src/projects/<slug-do-projeto>
 * 2. Preencha os dados em meta.ts e monte a página em Page.tsx
 * 3. Adicione o projeto na lista de src/projects/registry.ts
 */
export const template: Project = {
  meta,
  Page: lazy(() => import('./Page')),
}
