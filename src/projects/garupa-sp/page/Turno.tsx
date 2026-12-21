import { useId } from 'react'
import Phone from '../../../components/project/Phone'
import antesDeSair from '../assets/page/antes-de-sair.webp'
import turnoAtivo from '../assets/page/turno-ativo.webp'
import logo from '../assets/logo.svg'
import Hora from './Hora'
import l from './layout.module.css'
import s from './Turno.module.css'

const TELAS = [
  {
    hora: '11:55',
    titulo: 'Antes de sair',
    frase: '“A entrega espera. Você chegar inteiro é o que importa.”',
    detalhe: 'Checklist opcional: capacete, suporte do celular, farol.',
    tela: antesDeSair,
    alt: 'Tela Antes de sair: “Pilote com cuidado, Léo.”, a mensagem do turno “Mantenha o capacete afivelado e a viseira em boas condições” com fonte DNIT, um checklist opcional e o botão “Combinado, iniciar turno”.',
  },
  {
    hora: '12:00',
    titulo: 'Turno ativo',
    frase: '“Pode abrir seu app de entregas. A gente segue de olho em segundo plano.”',
    detalhe: 'GPS a cada 1 s e acelerômetro a 20 Hz, em segundo plano.',
    tela: turnoAtivo,
    alt: 'Tela Turno ativo: anel verde com o cronômetro 00:00:04, cartões de GPS, Sensor e Pulseira, a notificação “15 pontos críticos na sua área agora” e os botões Pausar e Finalizar.',
  },
]

/** As regras reais do alerta no trajeto (src/domain/alertas.ts e src/config.ts do app). */
const REGRAS: [string, string][] = [
  ['percentil ≥ 95', 'Só nos pontos críticos'],
  ['150 m', 'Raio em volta do ponto'],
  ['1×', 'Por ponto, em cada turno'],
  ['3/h', 'No máximo, por hora'],
  ['6', 'Palavras no banner, no máximo'],
]

/** Notificação "Ponto crítico à frente" recriada em HTML (não há print dela). */
function Notificacao() {
  return (
    <div className={s.alertVisual}>
      <div className={s.notification}>
        <img className={s.appIcon} src={logo} alt="" width="1252" height="1191" />
        <div className={s.notifText}>
          <p className={s.notifApp}>
            Garupa SP <span>agora</span>
          </p>
          <p className={s.notifTitle}>Ponto crítico à frente: reduza</p>
        </div>
        <span className={s.notifNum} aria-hidden="true">
          1
        </span>
      </div>
      {/* O aviso de verdade é o som e a vibração: aqui, como notação. */}
      <p className={s.signal}>
        <span className={s.waves} aria-hidden="true" />
        <span>bipe e vibração</span>
      </p>
      <p className={s.stopped}>
        Com a moto andando, a tela só diz: <strong>“Pare a moto para ler.”</strong>
      </p>
    </div>
  )
}

/** Um turno com o Garupa: antes de sair, turno ativo e o alerta no trajeto. */
export default function Turno() {
  const titulo = useId()
  return (
    <section className={l.section} aria-labelledby={titulo}>
      <h2 id={titulo} className={`${l.h2} ${s.title}`}>
        Um turno com o Garupa
      </h2>

      {TELAS.map((t, i) => (
        <article key={t.hora} className={`${s.step} ${i % 2 ? s.flip : ''}`}>
          <div className={`${l.moment} ${s.text}`}>
            <Hora h={t.hora} />
            <h3 className={l.h3}>{t.titulo}</h3>
            <p className={s.quote}>{t.frase}</p>
            <p className={s.detail}>{t.detalhe}</p>
          </div>
          <Phone src={t.tela} alt={t.alt} width="var(--step-phone)" className={s.phone} />
        </article>
      ))}

      <article className={`${s.step} ${s.alert}`}>
        <div className={`${l.moment} ${s.text}`}>
          <Hora h="13:47" />
          <h3 className={l.h3}>Ponto crítico à frente</h3>
          <p className={s.quote}>“Com a moto andando, a gente só fala por som e vibração.”</p>
        </div>
        <Notificacao />
        <dl className={s.rules}>
          {REGRAS.map(([valor, texto]) => (
            <div key={valor}>
              <dt className={l.mono}>{valor}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  )
}
