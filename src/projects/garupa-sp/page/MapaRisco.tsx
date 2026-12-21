import { useId, useMemo, useState, type PointerEvent } from 'react'
import { CELLS, CELL_RADIUS, CITY_PATH, CONTEXTS, VIEWBOX } from '../data/mapa-risco'
import { nomeDaVia, viaDesconhecida } from '../data/vias'
import Hora from './Hora'
import l from './layout.module.css'
import s from './MapaRisco.module.css'

type Dia = 'util' | 'sabado' | 'domingo'
type Opcao<T> = [valor: T, rotulo: string]

const DIAS: Opcao<Dia>[] = [
  ['util', 'Dia útil'],
  ['sabado', 'Sábado'],
  ['domingo', 'Domingo'],
]
const FAIXAS: Opcao<number>[] = ['0h–4h', '4h–8h', '8h–12h', '12h–16h', '16h–20h', '20h–24h'].map(
  (rotulo, i) => [i, rotulo],
)
const CHUVA: Opcao<boolean>[] = [
  [false, 'Seco'],
  [true, 'Chovendo'],
]

/** Botões segmentados como os do app (Seco / Chovendo): o escolhido fica branco e cheio. */
function Segmentos<T extends string | number | boolean>(props: {
  rotulo: string
  opcoes: Opcao<T>[]
  valor: T
  aoEscolher: (v: T) => void
  className?: string
}) {
  const { rotulo, opcoes, valor, aoEscolher, className } = props
  return (
    <div role="group" aria-label={rotulo} className={`${s.seg} ${className ?? ''}`}>
      {opcoes.map(([v, texto]) => (
        <button
          key={String(v)}
          type="button"
          aria-pressed={v === valor}
          onClick={() => aoEscolher(v)}
        >
          {texto}
        </button>
      ))}
    </div>
  )
}

/**
 * Até 6 pontos "Muito alto" para a lista: vias diferentes (a mesma rodovia aparece em
 * várias células) e longe umas das outras, para os números não se sobreporem no mapa.
 * A ordem é a das células, de norte a sul.
 */
function escolherPontos(nivel: Uint8Array) {
  const vias = new Set<string>()
  const escolhidos: number[] = []
  for (let i = 0; i < CELLS.length && escolhidos.length < 6; i++) {
    const [x, y, via] = CELLS[i]
    if (nivel[i] !== 2 || viaDesconhecida(via)) continue
    const nome = nomeDaVia(via)
    const perto = escolhidos.some((j) => Math.hypot(CELLS[j][0] - x, CELLS[j][1] - y) < 26)
    if (vias.has(nome) || perto) continue
    vias.add(nome)
    escolhidos.push(i)
  }
  return escolhidos
}

const pct = (v: number, total: number) => `${(v / total) * 100}%`

/** Mapa de risco com os dados reais do modelo: o contexto muda, os pontos críticos mudam. */
export default function MapaRisco() {
  const [dia, setDia] = useState<Dia>('util')
  const [faixa, setFaixa] = useState(3)
  const [chuva, setChuva] = useState(false)
  const [sobre, setSobre] = useState<number | null>(null)
  const titulo = useId()

  const { nivel, total, muitoAlto, pontos } = useMemo(() => {
    const nivel = new Uint8Array(CELLS.length)
    const lista = CONTEXTS[`${dia}-${faixa}-${chuva ? 'chuva' : 'seco'}`] ?? []
    for (const [i, n] of lista) nivel[i] = n
    const muitoAlto = lista.filter(([, n]) => n === 2).length
    return { nivel, total: lista.length, muitoAlto, pontos: escolherPontos(nivel) }
  }, [dia, faixa, chuva])

  const contexto = `${DIAS.find(([d]) => d === dia)?.[1]}, ${FAIXAS[faixa][1]}, ${chuva ? 'chovendo' : 'seco'}`
  const resumo = `${contexto}: ${total} pontos críticos, ${muitoAlto} em Muito alto.`

  // Passar o mouse mostra a via da célula mais próxima (a lista ao lado é a versão acessível).
  function aoMover(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * VIEWBOX.width
    const y = ((e.clientY - r.top) / r.height) * VIEWBOX.height
    let melhor: number | null = null
    let menor = 9
    CELLS.forEach(([cx, cy], i) => {
      if (!nivel[i]) return
      const d = Math.hypot(cx - x, cy - y)
      if (d < menor) {
        menor = d
        melhor = i
      }
    })
    setSobre(melhor)
  }

  const nivelDica = sobre === null ? 0 : nivel[sobre]
  const dica = sobre !== null && nivelDica ? CELLS[sobre] : null
  const lado = dica
    ? dica[0] < VIEWBOX.width * 0.3
      ? 'esq'
      : dica[0] > VIEWBOX.width * 0.7
        ? 'dir'
        : 'meio'
    : 'meio'

  return (
    <section className={l.section} aria-labelledby={titulo}>
      <div className={l.moment}>
        <Hora h="11:30" />
        <h2 id={titulo} className={l.h2}>
          O risco tem hora e lugar.
        </h2>
      </div>
      <p className={s.stat}>
        Em 2025, <strong>475</strong> das <strong>1.034</strong> mortes no trânsito da capital foram
        de motociclistas. <span className={s.source}>Infosiga, citado no README do app.</span>
      </p>

      <div className={s.controls}>
        <Segmentos rotulo="Tipo de dia" opcoes={DIAS} valor={dia} aoEscolher={setDia} />
        <Segmentos
          rotulo="Faixa horária"
          opcoes={FAIXAS}
          valor={faixa}
          aoEscolher={setFaixa}
          className={s.faixas}
        />
        <Segmentos rotulo="Chuva" opcoes={CHUVA} valor={chuva} aoEscolher={setChuva} />
      </div>

      <div className={s.board}>
        <div className={s.map} onPointerMove={aoMover} onPointerLeave={() => setSobre(null)}>
          <svg
            viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
            role="img"
            aria-label={`Mapa do município de São Paulo. ${resumo}`}
          >
            <path className={s.city} d={CITY_PATH} />
            {CELLS.map(([x, y], i) => (
              <circle
                key={i}
                className={s.cell}
                cx={x}
                cy={y}
                r={CELL_RADIUS}
                data-nivel={nivel[i]}
                data-sobre={sobre === i || undefined}
                // Varredura de norte a sul quando o contexto muda.
                style={{ transitionDelay: `${Math.round((y / VIEWBOX.height) * 260)}ms` }}
              />
            ))}
          </svg>
          {pontos.map((i, n) => (
            <span
              key={i}
              className={s.marker}
              style={{
                left: pct(CELLS[i][0], VIEWBOX.width),
                top: pct(CELLS[i][1], VIEWBOX.height),
              }}
              aria-hidden="true"
            >
              {n + 1}
            </span>
          ))}
          {dica && (
            <p
              className={s.tip}
              data-lado={lado}
              style={{ left: pct(dica[0], VIEWBOX.width), top: pct(dica[1], VIEWBOX.height) }}
              aria-hidden="true"
            >
              <strong>
                {viaDesconhecida(dica[2]) ? 'Via sem nome na base' : nomeDaVia(dica[2])}
              </strong>
              <span>
                {dica[3]}, {nivelDica === 2 ? 'Muito alto' : 'Alto'}
              </span>
            </p>
          )}
        </div>

        <div className={s.side}>
          <p className={s.summary} aria-live="polite">
            <span className={l.mono}>{contexto}</span>
            <span>
              {total} pontos críticos, {muitoAlto} em Muito alto
            </span>
          </p>

          <h3 className={s.listTitle}>Muito alto neste horário</h3>
          <p className={s.listNote}>
            Algumas vias, de norte a sul: o número não é ranking. No app, a lista vem por ordem de
            risco.
          </p>
          <ol className={s.list}>
            {pontos.map((i, n) => (
              <li key={i}>
                <span className={s.num} aria-hidden="true">
                  {n + 1}
                </span>
                <span className={s.via}>{nomeDaVia(CELLS[i][2])}</span>
                <span className={s.district}>{CELLS[i][3]}</span>
              </li>
            ))}
          </ol>
          <p className={s.listNote}>Nomes como vêm do Infosiga, sem acento.</p>

          <ul className={s.legend}>
            <li>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6" className={s.legendFull} />
              </svg>
              Muito alto: círculo cheio
            </li>
            <li>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="5.5" className={s.legendRing} />
              </svg>
              Alto: só o contorno
            </li>
          </ul>
        </div>
      </div>

      <div className={s.notes}>
        <p>
          A cidade foi dividida em 2.044 células de ~0,7 km², nos 96 distritos. Em cada contexto
          (dia, faixa de 4 h e chuva), só as ~5% mais críticas viram ponto crítico.
        </p>
        <p>
          O risco vem de um modelo XGBoost treinado com os sinistros graves e fatais com moto do
          Infosiga (2019–2025) e a chuva do INMET.
        </p>
        <p className={s.caveat}>“O mapa mostra histórico, não garantia.”</p>
      </div>
    </section>
  )
}
