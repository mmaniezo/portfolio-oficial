import Abertura from './page/Abertura'
import DoisApps from './page/DoisApps'
import Fim from './page/Fim'
import NoNext from './page/NoNext'
import Origem from './page/Origem'
import Pesquisa from './page/Pesquisa'
import TresToques from './page/TresToques'
import VistoEmAR from './page/VistoEmAR'
import s from './Page.module.css'

/**
 * Página do LocalizAR: "aponte, escaneie e navegue". Vai do piso do evento (claro, com o
 * pino verde do logo) para dentro da câmera (o escuro dos apps) e volta para o FIAP NEXT.
 * A ideia que amarra tudo: o QR Code é a origem comum do organizador e do visitante.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Origem />
      <DoisApps />
      {/* Dentro da câmera: o prêmio e a gravação real, no escuro dos apps. */}
      <div className={s.camera}>
        <TresToques />
        <VistoEmAR />
      </div>
      <NoNext />
      <Pesquisa />
      <Fim />
    </main>
  )
}
