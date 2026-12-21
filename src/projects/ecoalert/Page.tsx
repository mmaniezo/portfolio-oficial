// O meta.ts já carrega a Oswald (títulos); a Roboto Slab é a serifa do texto das telas do app.
import '@fontsource-variable/roboto-slab'
import Abertura from './page/Abertura'
import Dados from './page/Dados'
import Denuncia from './page/Denuncia'
import Fim from './page/Fim'
import Frentes from './page/Frentes'
import Joao from './page/Joao'
import Medidor from './page/Medidor'
import Plano from './page/Plano'
import Problema from './page/Problema'
import s from './Page.module.css'

/**
 * Página do EcoAlert: "antes da fumaça chegar". Segue o João, agricultor perto do Pantanal:
 * o problema, o risco avisado antes (o medidor roda a regra do protótipo em Java), a denúncia
 * validada por um agente e, com honestidade, o que cada disciplina da GS construiu.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Problema />
      <Joao />
      <Medidor />
      <Denuncia />
      <Dados />
      <Frentes />
      <Plano />
      <Fim />
    </main>
  )
}
