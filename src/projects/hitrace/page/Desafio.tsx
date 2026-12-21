import { useId } from 'react'
import l from './shared.module.css'
import s from './Desafio.module.css'

/** O que a proposta do site tinha (READMEs do Python e do Edge), na ordem em que aparece lá. */
const PROPOSTA = ['Notícias', 'Curiosidades', 'Estatísticas', 'Regras', 'Circuitos', 'Calendário']

/** O desafio: popularizar a Fórmula E. A proposta vira o menu lateral cinza do app. */
export default function Desafio() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.desafio}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <span className={l.faixa} aria-hidden="true" />
        <h2 id={titulo} className={l.h2}>
          Popularizar a Fórmula E.
        </h2>
        <p className={l.lead}>
          Foi o desafio da Tech Mahindra e da FIAP para o 1º ano de Engenharia de Software. A
          resposta da CLIRV: um site sobre a categoria, com um fantasy game como diferencial.
        </p>
      </div>

      <div className={s.menu}>
        <p className={s.menuTitulo}>A proposta do site</p>
        <ul className={s.itens}>
          {PROPOSTA.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <li className={s.diferencial}>
            HitRace Fantasy FE <span className={s.nota}>o diferencial</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
