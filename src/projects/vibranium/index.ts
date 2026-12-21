import { lazy } from 'react'
import type { Project } from '../types'
import { meta } from './meta'

export const vibranium: Project = {
  meta,
  Page: lazy(() => import('./Page')),
}
