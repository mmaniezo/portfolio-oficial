import BackLink from '../../../components/BackLink'
import Phone from '../../../components/project/Phone'
import { describeProject } from '../../describe'
import logo from '../assets/logo-dark.png'
import painel from '../assets/screen-2.webp'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Abertura.module.css'

/** Abertura: papel claro, a frase do projeto em letreiro e o painel do app no cartão verde. */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.bar}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.text}>
        <img className={s.logo} src={logo} alt="Arandu" width="600" height="134" />
        <p className={s.context}>
          {describeProject(meta)}
          <br />
          Equipe {meta.team}
        </p>
        <h1 className={s.title}>{meta.tagline}</h1>
        <p className={s.lead}>
          Protótipo de app que mostra a saúde da lavoura como um semáforo e explica o que fazer em
          linguagem simples, com opção de ouvir em voz alta.
        </p>
        <p className={s.word}>
          <dfn>Arandu</dfn>, do tupi: conhecimento, sabedoria.
        </p>
      </div>

      <div className={s.media}>
        <Phone
          src={painel}
          alt="Painel do app: “Olá, Seu João”, de Patrocínio - MG, um aviso de previsão de estiagem e três lavouras, cada uma com o seu semáforo: Sítio Boa Esperança no amarelo, Roça do Feijão no verde e Lavoura do Córrego no vermelho."
          className={l.recorte}
          width="var(--hero-phone)"
          eager
        />
      </div>
    </header>
  )
}
