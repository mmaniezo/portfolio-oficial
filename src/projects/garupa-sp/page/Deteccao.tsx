import { useId } from 'react'
import { CENARIOS, duracao, leituras, type Cenario } from '../data/cenarios'
import l from './layout.module.css'
import s from './Deteccao.module.css'

/** Limiares padrão do detector (src/domain/queda/detector.ts), marcados como proposta a calibrar. */
const SINAIS = [
  { nome: 'impacto', limiar: 'pico ≥ 3,5 g', sensor: 'acelerômetro' },
  { nome: 'freada', limiar: 'em até 6 s, de ≥ 15 km/h para ≤ 5 km/h', sensor: 'GPS' },
  { nome: 'imobilidade', limiar: '8 s quase parado', sensor: 'acelerômetro' },
]

const G_MAX = 7.5
const KMH_MAX = 50
const W = 300
const H = 60

/** Traçado do cenário: g do acelerômetro (pico de cada trecho) e km/h do GPS, em 30 s. */
function Tracado({ cenario }: { cenario: Cenario }) {
  const { g, kmh } = leituras(cenario)
  const fim = 30_000
  const x = (em: number) => (em / fim) * W
  const yG = (v: number) => H - 2 - (Math.min(v, G_MAX) / G_MAX) * (H - 4)
  const yK = (v: number) => H - 2 - (v / KMH_MAX) * (H - 4)

  // Um ponto por "pixel", com o maior valor do trecho, para o pico não sumir.
  const picos = new Map<number, number>()
  for (const p of g) {
    const i = Math.floor((p.em / fim) * W)
    picos.set(i, Math.max(picos.get(i) ?? 0, p.valor))
  }
  const pontosG = [...picos].map(([i, v]) => `${i},${yG(v).toFixed(1)}`)
  const pontosK = kmh.flatMap((p, i) => {
    const prox = kmh[i + 1]?.em ?? duracao(cenario)
    return [`${x(p.em)},${yK(p.valor)}`, `${x(prox)},${yK(p.valor)}`]
  })

  return (
    <svg
      className={s.trace}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line className={s.limiar} x1="0" x2={W} y1={yG(3.5)} y2={yG(3.5)} />
      <polyline className={s.kmh} points={pontosK.join(' ')} />
      <polyline className={s.g} points={pontosG.join(' ')} />
    </svg>
  )
}

/** Queda = impacto + freada + imobilidade, e o quadro do que não é queda (os testes reais). */
export default function Deteccao() {
  const titulo = useId()
  const tabela = useId()
  return (
    <section className={l.section} aria-labelledby={titulo}>
      <h2 id={titulo} className={`${l.h2} ${s.title}`}>
        Queda = impacto + freada + imobilidade.
      </h2>

      <dl className={s.signals}>
        {SINAIS.map((sinal) => (
          <div key={sinal.nome}>
            <dt>{sinal.nome}</dt>
            <dd className={l.mono}>{sinal.limiar}</dd>
            <dd className={s.sensor}>{sinal.sensor}</dd>
          </div>
        ))}
      </dl>
      <p className={s.note}>
        Limiares iniciais, ainda a calibrar. Com os três juntos, começa a contagem de 30 s.
      </p>

      <blockquote className={s.quote}>
        <p>“Só GPS não serve (parada brusca no semáforo), só acelerômetro também não (buraco).”</p>
      </blockquote>

      <div className={s.board}>
        <h3 id={tabela} className={s.tableTitle}>
          O que não é queda
        </h3>
        <p className={s.tableNote}>
          Cenários da suíte de testes do detector, com os dados que o teste gera: até 30 s de
          acelerômetro e GPS.
        </p>
        <p className={s.legend} aria-hidden="true">
          <span className={s.legendG}>g</span>
          <span className={s.legendK}>km/h</span>
          <span className={s.legendL}>3,5 g</span>
        </p>
        <ul className={s.rows} aria-labelledby={tabela}>
          {CENARIOS.map((c) => (
            <li key={c.nome} data-resultado={c.resultado}>
              <span className={s.result}>
                <span className={s.mark} aria-hidden="true">
                  {c.resultado === 'abre' ? '✓' : '✗'}
                </span>
                {c.resultado === 'abre' ? 'abre a contagem' : 'não abre'}
              </span>
              <span className={s.name}>{c.nome}</span>
              <Tracado cenario={c} />
            </li>
          ))}
        </ul>
        <p className={s.after}>
          Na contagem, também testado: sem resposta, o SOS sai aos 30 s; um toque aos 29 s ainda
          cancela.
        </p>
      </div>
    </section>
  )
}
