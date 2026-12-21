import { useId } from 'react'
import l from './shared.module.css'
import s from './Desafio.module.css'

const AMBIENTES = ['urbanos', 'industriais', 'domésticos']
const ESTACOES = ['Estação da Luz', 'Estação da Sé', 'Estação Brás']

/**
 * O desafio, em uma frase, e onde a ideia faz sentido. O fundo claro com as trilhas de circuito
 * amarelas é o mesmo do "O que é o VIBRANIUM?" do site.
 */
export default function Desafio() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.desafio}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Todo passo faz o chão vibrar.
        </h2>
        <p className={l.lead}>
          A FIAP pediu soluções para gerar e usar energia limpa e renovável. A ideia do grupo: usar
          sensores piezoelétricos para transformar a vibração do ambiente em energia elétrica.
        </p>
      </div>

      <div className={s.onde}>
        <div>
          <p className={s.rotulo}>Ambientes que o projeto cita</p>
          <ul className={s.ambientes}>
            {AMBIENTES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <figure className={s.bi}>
          {/* As abas "Localidades" da tela Meus dispositivos do BI, redesenhadas em HTML. */}
          <div className={s.cartao} aria-hidden="true">
            <p className={s.cartaoTitulo}>Localidades</p>
            <ul className={s.abas}>
              {ESTACOES.map((e, i) => (
                <li key={e} className={i === 0 ? s.abaAtiva : undefined}>
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <figcaption className={l.legenda}>
            No Vibranium BI, as localidades de exemplo são estações de metrô e trem de São Paulo:
            Estação da Luz, Sé e Brás. É um desenho de tela, não uma instalação real.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
