import { useId } from 'react'
import l from './shared.module.css'
import s from './Plano.module.css'

/** Requisitos do documento (pasta AGILE) que não chegaram ao protótipo. */
const NO_PAPEL = [
  { codigo: 'RF06, RT01', texto: 'Previsão com IA e dados do INPE, IBAMA e MapBiomas.' },
  { codigo: 'RF10', texto: 'Alertas por SMS para quem está sem internet.' },
  {
    codigo: 'RF09, RT03',
    texto:
      'Modo offline: mapas salvos, dicas e alertas passados, com sincronização quando o sinal volta.',
  },
  { codigo: 'RF08, RN05', texto: 'Relatório semanal para ONGs, prefeituras e parceiros.' },
  { codigo: 'RF02', texto: 'Cadastro das pessoas vulneráveis da casa.' },
]

/** O que estava no plano: uma lista curta e honesta, em tom discreto. */
export default function Plano() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.plano}`} aria-labelledby={titulo}>
      <div>
        <h2 id={titulo} className={`${l.h2} ${s.titulo}`}>
          O que ficou no papel.
        </h2>
        <p className={l.lead}>Estava nos requisitos e não foi construído.</p>
      </div>
      <ul className={s.lista}>
        {NO_PAPEL.map((item) => (
          <li key={item.codigo}>
            <span className={s.codigo}>{item.codigo}</span>
            <span>{item.texto}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
