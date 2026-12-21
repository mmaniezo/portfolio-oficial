import BackLink from '../../../components/BackLink'
import Phone from '../../../components/project/Phone'
import { describeProject } from '../../describe'
import boasVindas from '../assets/page/boas-vindas.webp'
import logo from '../assets/logo.svg'
import { meta } from '../meta'
import s from './Abertura.module.css'

/** Abertura: Asfalto, a aurora teal do app no topo e a frase do projeto em voz de cartaz. */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.aurora} aria-hidden="true" />

      <div className={s.bar}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.text}>
        <img className={s.logo} src={logo} alt="Garupa SP" width="1252" height="1191" />
        <p className={s.context}>
          {describeProject(meta)}
          <br />
          Equipe {meta.team}
        </p>
        <h1 className={s.title}>{meta.tagline}</h1>
        <p className={s.lead}>
          Um app Android para o motociclista de São Paulo: mostra os pontos e horários de maior
          risco, avisa no trajeto e pede socorro se ele cair.
        </p>
      </div>

      <div className={s.media}>
        <Phone
          src={boasVindas}
          alt="Tela de boas-vindas do app: o capacete do Garupa SP com ondas em volta, a frase “A garupa que vai junto, de olho em você.” e o botão Começar."
          width="var(--hero-phone)"
          eager
        />
      </div>
    </header>
  )
}
