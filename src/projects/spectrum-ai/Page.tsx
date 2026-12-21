import '@fontsource-variable/martian-mono/standard.css'
import Hero from './page/Hero'
import Precision from './page/Precision'
import Steps from './page/Steps'
import Provenance from './page/Provenance'
import Compare from './page/Compare'
import Inside from './page/Inside'
import Closing from './page/Closing'
import shared from './page/shared.module.css'
import styles from './Page.module.css'

/** A costura de 2px entre o laboratório escuro e a ficha clara. */
function Seam() {
  return <span className={shared.seam} aria-hidden="true" />
}

/**
 * Página do Spectrum AI, contada como o próprio app: começa no "laboratório"
 * azul (o cabeçalho escuro) e desce para a "ficha" clara, sempre com a costura
 * em degradê entre um e outro. Sora no texto, Martian Mono nos dados.
 */
export default function Page() {
  return (
    <main className={styles.page}>
      <Hero />
      <Precision />
      <Seam />
      <Steps />
      <Seam />
      <Provenance />
      <Compare />
      <Seam />
      <Inside />
      <Seam />
      <Closing />
    </main>
  )
}
