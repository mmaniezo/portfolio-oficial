import { useId } from 'react'
import Phone from '../../../components/project/Phone'
import testemunha from '../assets/page/testemunha.webp'
import l from './layout.module.css'
import s from './Testemunha.module.css'

/** As três instruções da tela da testemunha (src/app/testemunha.tsx), na ordem do app. */
const INSTRUCOES = ['Não tire o capacete', 'Não mova a pessoa', 'Sinalize a via e ligue 192']

/** Para quem ajudar: painel claro, como a tela que o app abre para a testemunha. */
export default function Testemunha() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.panel}`} aria-labelledby={titulo}>
      <span className={l.laneDark} aria-hidden="true" />
      <Phone
        src={testemunha}
        alt="Tela da testemunha, clara: “SOS ativo, 15:06”, “Esta pessoa sofreu uma queda de moto”, os três passos numerados, a ficha médica com dados fictícios e o botão vermelho “Ligar 192 (SAMU)”."
        width="var(--panel-phone)"
        className={s.phone}
      />
      <div className={s.text}>
        <h2 id={titulo} className={l.h2}>
          Para quem ajudar
        </h2>
        <ol className={s.steps}>
          {INSTRUCOES.map((t, i) => (
            <li key={t}>
              <span className={s.n} aria-hidden="true">
                {i + 1}
              </span>
              {t}
            </li>
          ))}
        </ol>
        <p className={s.lead}>
          A tela foi feita para abrir por cima do bloqueio, sem senha. E o app nunca disca sozinho:
          quem ajuda confirma a ligação.
        </p>
      </div>
    </section>
  )
}
