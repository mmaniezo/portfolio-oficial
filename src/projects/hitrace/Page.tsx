// A fonte do texto do app. A Michroma (títulos) já vem do meta.ts.
import '@fontsource/mina/400.css'
import '@fontsource/mina/700.css'
import Abertura from './page/Abertura'
import Desafio from './page/Desafio'
import Edge from './page/Edge'
import Entregas from './page/Entregas'
import EscaleLargue from './page/EscaleLargue'
import Fim from './page/Fim'
import OApp from './page/OApp'
import Pro from './page/Pro'
import s from './Page.module.css'

/**
 * Página do HitRace, o fantasy game da Fórmula E: parece o site de lançamento do próprio jogo.
 * Abre no azul do app, deixa escalar e largar uma corrida com a regra do código, mostra o
 * protótipo tela por tela, o PRO, o Arduino da entrega de Edge e quem fez.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Desafio />
      <EscaleLargue />
      <OApp />
      <Pro />
      <Edge />
      <Entregas />
      <Fim />
    </main>
  )
}
