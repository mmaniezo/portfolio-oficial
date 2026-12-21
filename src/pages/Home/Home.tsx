import { useEffect } from 'react'
import { useLocation } from 'react-router'
import SiteHeader from '../../components/SiteHeader'
import { useStackSnap } from '../../hooks/useStackSnap'
import { useTopmostSection } from '../../hooks/useTopmostSection'
import { projects } from '../../projects/registry'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import ProjectIndex from './sections/ProjectIndex'
import Showcase from './sections/Showcase'

const showcaseIds = projects.map(({ meta }) => `vitrine-${meta.slug}`)
const anchorIds = projects.map(({ meta }) => `projeto-${meta.slug}`)

/** Apresentação, índice por ano, uma vitrine por projeto (em tela cheia) e contato. */
export default function Home() {
  const { hash } = useLocation()
  // A vitrine que cobre o topo da tela esconde o cabeçalho: a tela vira o projeto.
  const atTop = useTopmostSection(showcaseIds, '0px 0px -98% 0px')
  // A que cruza o meio da tela é a que roda telas e vídeo.
  const atMiddle = useTopmostSection(showcaseIds, '-49% 0px -50% 0px')
  // Entre dois projetos, a rolagem completa o movimento: sempre um projeto inteiro na tela.
  useStackSnap(anchorIds)

  // Ao voltar de um projeto (/#projeto-x), abre direto na seção dele.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [hash])

  return (
    <>
      <SiteHeader hidden={atTop !== null} />
      <main>
        <Hero />
        <ProjectIndex />
        {projects.map(({ meta }) => (
          <Showcase key={meta.slug} meta={meta} playing={atMiddle === `vitrine-${meta.slug}`} />
        ))}
      </main>
      <Contact />
    </>
  )
}
