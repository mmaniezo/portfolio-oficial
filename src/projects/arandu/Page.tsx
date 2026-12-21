// O meta.ts carrega só a Merriweather reta; o itálico de verdade vem daqui (sem isso o
// navegador inclina a letra reta e o itálico de almanaque se perde).
import '@fontsource-variable/merriweather/standard-italic.css'
import Abertura from './page/Abertura'
import Disciplinas from './page/Disciplinas'
import Fim from './page/Fim'
import Ndvi from './page/Ndvi'
import Problema from './page/Problema'
import RealSimulado from './page/RealSimulado'
import Semaforo from './page/Semaforo'
import s from './Page.module.css'

/**
 * Página do Arandu, com o calor do app: papel claro, verde de lavoura e Merriweather.
 * O momento da página é o semáforo, que acende, pinta o mapa de vigor e fala a orientação.
 * O resto é curto e honesto: o NDVI, o que é real ou simulado e os quatro repositórios.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Problema />
      <Semaforo />
      <Ndvi />
      <RealSimulado />
      <Disciplinas />
      <Fim />
    </main>
  )
}
