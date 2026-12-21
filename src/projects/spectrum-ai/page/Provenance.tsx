import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import fieldDetail from '../assets/page/field-detail.webp'
import { LEVELS, PROVENANCE, type Level } from '../data/content'
import Bars from './Bars'
import SourceLadder from './SourceLadder'
import shared from './shared.module.css'
import styles from './Provenance.module.css'

// Cor das barras acesas, a mesma do "ponto" de cada procedência no app (theme.ts).
const DOT: Record<Level, string> = {
  official: '#0E9F6E',
  review: '#2E5BF0',
  estimated: '#B45309',
}

// "Âmbar, não vermelho": um dado inferido não é um erro (theme.ts).
const HUE: Record<Level, string> = { official: 'Verde', review: 'Azul', estimated: 'Âmbar' }

/**
 * O momento ousado da página: a pessoa escolhe a procedência e a luz muda.
 * Barras grandes como as do app, o peso na confiança e o que o dado permite fazer.
 */
export default function Provenance() {
  const [level, setLevel] = useState<Level>('official')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = PROVENANCE[level]

  // Setas e Home/End movem entre as abas, como pede o padrão de abas do WAI-ARIA.
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = LEVELS.indexOf(level)
    const last = LEVELS.length - 1
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % LEVELS.length
        : event.key === 'ArrowLeft'
          ? (index + last) % LEVELS.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    setLevel(LEVELS[next])
    tabs.current[next]?.focus()
  }

  return (
    <section className={`${shared.sheet} ${shared.section}`} aria-labelledby="procedencia-titulo">
      <div className={shared.wrap}>
        <h2 id="procedencia-titulo" className={`${shared.h2} ${styles.title}`}>
          Procedência como luz
        </h2>
        <p className={`${shared.lede} ${styles.intro}`}>
          Cada campo da ficha chega com uma tag de origem. O app lê a tag como intensidade, não como
          alarme: três barras para Oficial, duas para Review, uma para Estimado.
        </p>

        <div className={styles.lab}>
          <div className={styles.tabs} role="tablist" aria-label="Procedência" onKeyDown={onKey}>
            {LEVELS.map((key, i) => {
              const item = PROVENANCE[key]
              const selected = key === level
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`aba-${key}`}
                  aria-selected={selected}
                  aria-controls="painel-procedencia"
                  tabIndex={selected ? 0 : -1}
                  className={styles.tab}
                  style={{ '--fg': item.fg, '--bg': item.bg } as CSSProperties}
                  onClick={() => setLevel(key)}
                >
                  <Bars lit={item.bars} color={DOT[key]} className={styles.tabBars} />
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            id="painel-procedencia"
            role="tabpanel"
            aria-labelledby={`aba-${level}`}
            className={styles.panel}
            style={{ '--fg': current.fg, '--bg': current.bg, '--dot': DOT[level] } as CSSProperties}
          >
            {/* As barras do app em tamanho de cartaz: acendem conforme a procedência. */}
            <div className={styles.light} aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <i key={i} data-on={i < current.bars || undefined} />
              ))}
            </div>

            <div className={styles.reading}>
              <dl className={styles.facts}>
                <div>
                  <dt>Tag na API</dt>
                  <dd>
                    <code className={shared.code}>{current.tag}</code>
                  </dd>
                </div>
                <div>
                  <dt>Peso na confiança</dt>
                  <dd className={styles.weight}>{current.weight}</dd>
                </div>
                <div>
                  <dt>Cor do selo</dt>
                  <dd className={styles.swatch}>
                    <span aria-hidden="true" />
                    {HUE[level]} <code className={shared.code}>{current.fg}</code>
                  </dd>
                </div>
              </dl>

              <p className={styles.practice} aria-live="polite">
                {current.practice}
              </p>

              <blockquote className={styles.app}>
                <p>
                  <strong>{current.title}.</strong> {current.text}
                </p>
                <cite className={shared.source}>FieldDetailScreen.tsx</cite>
              </blockquote>
            </div>
          </div>

          <p className={styles.formula}>
            {/* Quem calcula é o modelo, seguindo o prompt (dossiê, "Dúvidas e lacunas"). */}
            <span>
              <span className={styles.formulaLead}>Confiança = média dos pesos de cada campo</span>,
              calculada pelo modelo seguindo o prompt
            </span>
            <span className={styles.weights}>
              {LEVELS.map((key) => (
                <span key={key} data-on={key === level || undefined}>
                  {PROVENANCE[key].tag} {PROVENANCE[key].weight}
                </span>
              ))}
              <span>NOT_FOUND 0.0</span>
            </span>
          </p>
        </div>

        <figure className={styles.example}>
          <div className={styles.card}>
            <img
              src={fieldDetail}
              alt="Folha de detalhe do campo no app: Ford Ranger, Motor e Transmissão, Potência máxima, 250 cv a 3.250 rpm, com o selo Oficial."
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            Na tela de resultado, tocar num campo abre esta folha: o valor inteiro, o selo e o que
            ele significa na prática. O valor é dado de exemplo.
          </figcaption>
        </figure>

        <blockquote className={styles.quote}>
          <p>“Um dado inferido não é um erro, é um dado com menos lastro.”</p>
          <cite className={shared.source}>theme.ts, sobre o âmbar do Estimado</cite>
        </blockquote>

        <SourceLadder />
      </div>
    </section>
  )
}
