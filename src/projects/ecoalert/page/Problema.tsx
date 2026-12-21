import { useId } from 'react'
import l from './shared.module.css'
import s from './Problema.module.css'

/** Os números do documento da equipe (pasta AGILE), cada um com a fonte que ele cita. */
const NUMEROS = [
  {
    antes: 'mais de',
    valor: '145 mil',
    texto: 'focos de queimadas no Brasil em 2023.',
    fonte: 'INPE',
  },
  {
    antes: 'mais de',
    valor: '11 mil',
    texto: 'internações por doenças respiratórias ligadas à fumaça em 2022.',
    fonte: 'Fiocruz',
  },
]

/** O problema: o fogo cresce, a fumaça viaja longe e o combate ainda chega depois. */
export default function Problema() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.problema}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        O fogo cresce. O combate ainda corre atrás.
      </h2>

      <ul className={s.numeros}>
        {NUMEROS.map((n) => (
          <li key={n.valor} className={s.item}>
            <span className={s.antes}>{n.antes}</span>
            <strong className={s.valor}>{n.valor}</strong>
            <span className={s.texto}>{n.texto}</span>
            <span className={s.fonte}>Fonte citada: {n.fonte}</span>
          </li>
        ))}
        <li className={`${s.item} ${s.reativo}`}>
          <strong className={s.valor}>Reativo</strong>
          <span className={s.texto}>
            Ainda faltam meios acessíveis para antecipar o fogo e orientar órgãos e população.
          </span>
          <span className={s.fonte}>Documento da equipe</span>
        </li>
      </ul>

      <p className={l.lead}>
        A fumaça viaja longe e afeta a saúde mesmo em cidades distantes do foco. A proposta é sair
        da reação e ir “em direção à prevenção inteligente e coletiva”.
      </p>
    </section>
  )
}
