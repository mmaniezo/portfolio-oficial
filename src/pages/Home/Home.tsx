import SiteHeader from '../../components/SiteHeader'
import Hero from './sections/Hero'
import ProjectIndex from './sections/ProjectIndex'

/** Apresentação e índice; as vitrines dos projetos entram depois. */
export default function Home() {
  return (
    <>
      <SiteHeader hidden={false} />
      <main>
        <Hero />
        <ProjectIndex />
      </main>
    </>
  )
}
