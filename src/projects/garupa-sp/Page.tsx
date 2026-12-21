import '@fontsource-variable/overpass-mono'
import Abertura from './page/Abertura'
import Casa from './page/Casa'
import Deteccao from './page/Deteccao'
import MapaRisco from './page/MapaRisco'
import PorDentro from './page/PorDentro'
import Pulseira from './page/Pulseira'
import Queda from './page/Queda'
import Sms from './page/Sms'
import Testemunha from './page/Testemunha'
import Turno from './page/Turno'
import s from './Page.module.css'

/**
 * Página do Garupa SP, contada como um turno de entrega: a faixa tracejada (o corredor
 * entre os carros) desce do "antes de sair" até a porta de casa, e cada momento tem o
 * horário na margem. O vermelho aparece uma vez, na queda, como manda o manual da marca.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <div className={s.journey}>
        {/* Trecho teal que acompanha a leitura (sticky, sem mexer na rolagem). */}
        <div className={s.riderTrack} aria-hidden="true">
          <div className={s.rider} />
        </div>
        <Abertura />
        <MapaRisco />
        <Turno />
        <Queda />
        <Deteccao />
        <Sms />
        <Testemunha />
        <Pulseira />
        <PorDentro />
      </div>
      <Casa />
    </main>
  )
}
