import { Suspense, useEffect } from 'react'
import { useParams } from 'react-router'
import { findProject } from '../../projects/registry'
import NotFound from '../NotFound/NotFound'

/** Abre a página exclusiva do projeto indicado na URL (/projetos/:slug). */
export default function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)

  useEffect(() => {
    if (project) document.title = `${project.meta.name} · Portfólio`
    return () => {
      document.title = 'Portfólio'
    }
  }, [project])

  if (!project) return <NotFound />

  const { Page } = project
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}
