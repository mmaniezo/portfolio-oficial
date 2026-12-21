import { lazy } from 'react'
import type { Project } from '../types'
import { meta } from './meta'

export const macrovision: Project = {
  meta,
  Page: lazy(() => import('./Page')),
}
