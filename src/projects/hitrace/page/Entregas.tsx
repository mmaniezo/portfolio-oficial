import { useId } from 'react'
import l from './shared.module.css'
import s from './Entregas.module.css'

/** As entregas do Challenge que viraram peças do HitRace (READMEs de cada repositório). */
const ENTREGAS = [
  {
    disciplina: 'Web Development, Sprint 1',
    texto: 'Um site com cadastro e login validados, modo escuro, slideshow e menu dropdown.',
    repo: 'mmaniezo/web-dev_challenge',
  },
  {
    disciplina: 'Front-End, Sprint 3',
    texto: 'A landing page desenhada no Figma, em HTML e CSS responsivo, com Bootstrap e CSS Grid.',
    repo: 'mmaniezo/front-challenge-pt2',
  },
  {
    disciplina: 'Computational Thinking with Python',
    texto:
      'A escalação no terminal: 100 créditos, e uma escolha sem saldo é recusada até vir outra.',
    repo: 'mmaniezo/python-challenge',
  },
  {
    disciplina: 'Edge Computing',
    texto: 'O Arduino no Wokwi com bateria, GPS simulado e display OLED.',
    repo: 'mmaniezo/edge-challenge',
  },
  {
    disciplina: 'Web Development, Sprint 3',
    texto:
      'A primeira versão em React da tela principal, com as escolhas guardadas no navegador. O app publicado cresceu a partir dela, com o chat, o ranking e o PRO.',
    repo: 'Leandrns/sprint3_web-dev_mahindra',
  },
]

/** As entregas, como os boxes pintados de um grid de largada (sem posição: não é ranking). */
export default function Entregas() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.entregas}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <span className={l.faixa} aria-hidden="true" />
        <h2 id={titulo} className={l.h2}>
          Uma peça por disciplina.
        </h2>
        <p className={l.lead}>
          O Challenge passou por várias disciplinas, e cada uma deixou uma peça do HitRace.
        </p>
      </div>

      <ul className={s.grid}>
        {ENTREGAS.map((e) => (
          <li key={e.repo} className={s.box}>
            <h3 className={s.disciplina}>{e.disciplina}</h3>
            <p>{e.texto}</p>
            <a
              className={`${l.link} ${s.repo}`}
              href={`https://github.com/${e.repo}`}
              target="_blank"
              rel="noreferrer"
            >
              {e.repo}
              <span className={l.srOnly}> (abre em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
