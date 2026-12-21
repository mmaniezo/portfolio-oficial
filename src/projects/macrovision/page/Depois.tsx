import { useId } from 'react'
import l from './shared.module.css'
import s from './Depois.module.css'

/** O que o código ainda não faz, dito sem rodeio (README, App.jsx, Relatorios.jsx, NovaAnalise.jsx). */
const PENDENCIAS = [
  {
    nome: 'A medida é 2D',
    texto: 'Largura e comprimento. Altura e volume não são medidos.',
  },
  {
    nome: 'O login é simulado',
    texto: 'Não há validação de usuário; o acesso de administrador não leva a lugar nenhum.',
  },
  {
    nome: 'PDF e edição',
    texto: 'Exportar e editar relatórios ficaram “em desenvolvimento”.',
  },
  {
    nome: 'Comando de voz',
    texto: 'Planejado, e comentado no código.',
  },
]

/** O que ficou para depois: curto, numa lista de duas colunas. */
export default function Depois() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.depois}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={`${l.h3} ${s.titulo}`}>
        O que ficou para depois.
      </h2>
      <dl className={s.lista}>
        {PENDENCIAS.map((p) => (
          <div key={p.nome}>
            <dt>{p.nome}</dt>
            <dd>{p.texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
