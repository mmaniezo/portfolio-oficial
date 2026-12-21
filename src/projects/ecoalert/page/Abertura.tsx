import BackLink from '../../../components/BackLink'
import Phone from '../../../components/project/Phone'
import logo from '../assets/logo.webp'
import notificacoes from '../assets/page/tela-2.webp'
import { meta } from '../meta'
import { Sino } from './Icones'
import l from './shared.module.css'
import s from './Abertura.module.css'

/**
 * Abertura: a página começa como a tela do app, com a faixa verde do cabeçalho
 * (o sino com 3 avisos) e o logo grande sobre o verde-escuro. Ao lado, o celular
 * com as notificações abertas: é ali que o "antes" acontece.
 */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.faixa}>
        <BackLink to={`/#projeto-${meta.slug}`} />
        <Sino className={s.sino} contador={3} />
      </div>

      <div className={s.corpo}>
        <div className={s.texto}>
          <img className={s.logo} src={logo} alt="EcoAlert" width="842" height="385" />
          <p className={s.contexto}>Global Solution {meta.year} da FIAP, “Protech the Future”</p>
          <h1 className={s.titulo}>Antes da fumaça chegar.</h1>
          <p className={s.apoio}>
            Prevenção inteligente de queimadas e riscos à saúde. O app foi pensado para avisar o
            risco por região, orientar quem mora perto e receber denúncias com foto.
          </p>
          <a className={l.botao} href="#medidor">
            Teste o medidor de risco
          </a>
        </div>

        <div className={s.palco}>
          <Phone
            src={notificacoes}
            eager
            width="min(19rem, 72vw)"
            alt="Tela inicial do EcoAlert com as notificações abertas: risco baixo, médio e alto, cada um com a mensagem de prevenção e uma data de exemplo."
          />
        </div>
      </div>
    </header>
  )
}
