// O meta.ts já carrega a DM Sans 400 e 700. A JetBrains Mono é a do display da boia e do terminal.
import '@fontsource-variable/jetbrains-mono'
import Abertura from './page/Abertura'
import Boia from './page/Boia'
import Circuito from './page/Circuito'
import Fim from './page/Fim'
import Fluxo from './page/Fluxo'
import Landing from './page/Landing'
import Problema from './page/Problema'
import Rede from './page/Rede'
import s from './Page.module.css'

/**
 * Página do SeaConnect: "uma boia mede o mar, uma rede cuida dele". Vai do problema (muita gente
 * no litoral, pouco engajamento) à proposta, e mostra o que de fato existiu: a boia no Wokwi
 * (o display roda a lógica do main.ino), a rede como programa em Python e a landing no ar.
 * Alterna o marinho, o claro e o azul da landing.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Problema />
      <Fluxo />
      <Boia />
      <Circuito />
      <Rede />
      <Landing />
      <Fim />
    </main>
  )
}
