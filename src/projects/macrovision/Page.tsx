// A fonte secundária do app (números, medidas e trechos do código). A Instrument Sans, com o
// eixo de largura, já vem do meta.ts.
import '@fontsource-variable/jetbrains-mono'
import Abertura from './page/Abertura'
import Depois from './page/Depois'
import Fim from './page/Fim'
import NoApp from './page/NoApp'
import NoNext from './page/NoNext'
import Pipeline from './page/Pipeline'
import PorDentro from './page/PorDentro'
import s from './Page.module.css'

/**
 * Página do MacroVision: "a régua dentro da imagem". Vai do equipamento (a caixa de luz) para
 * dentro do processamento, passo a passo com as imagens que o próprio código gerou, e sai no
 * relatório do app. O claro do app no resto; o azul-marinho quando a página entra na caixa.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Pipeline />
      <NoApp />
      <PorDentro />
      <NoNext />
      <Depois />
      <Fim />
    </main>
  )
}
