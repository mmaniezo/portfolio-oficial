import { lazy } from 'react'
import type { Project } from '../types'
import { meta } from './meta'

export const hitrace: Project = {
  meta,
  Page: lazy(() => import('./Page')),
}
