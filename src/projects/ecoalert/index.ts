import { lazy } from 'react'
import type { Project } from '../types'
import { meta } from './meta'

export const ecoAlert: Project = {
  meta,
  Page: lazy(() => import('./Page')),
}
