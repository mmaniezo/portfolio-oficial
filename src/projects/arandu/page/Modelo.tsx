import type { CSSProperties } from 'react'
import { num } from '../data/lavouras'
import s from './Modelo.module.css'

/** Validação cruzada em 5 folds (relatorio/metricas.json do repositório de ML). */
const MODELOS = [
  { nome: 'MLP', acuracia: 0.8004, f1: 0.7428, escolhido: true },
  { nome: 'Regressão logística', acuracia: 0.7733, f1: 0.7083, escolhido: false },
  { nome: 'Naive Bayes', acuracia: 0.7533, f1: 0.651, escolhido: false },
  { nome: 'Árvore de decisão', acuracia: 0.7042, f1: 0.6195, escolhido: false },
]

/** Importância por permutação das 7 features, da maior para a menor. */
const FEATURES = [
  { nome: 'Chuva acumulada em 30 dias', valor: 0.2878 },
  { nome: 'NDVI atual', valor: 0.2053 },
  { nome: 'Temperatura média da semana', valor: 0.1099 },
  { nome: 'Dias após o plantio', valor: 0.1051 },
  { nome: 'Variação do NDVI em 15 dias', valor: 0.0883 },
  { nome: 'Tipo de cultura', valor: 0.0548 },
  { nome: 'Radiação solar média', valor: 0.0346 },
]

const META = 0.75

/**
 * Os gráficos do relatório de ML, redesenhados em HTML com os números do metricas.json.
 * Barras finas que começam no zero, valor escrito em cada uma, e a meta de 75% como linha.
 */
export default function Modelo() {
  const maxFeature = 0.3
  // A meta (75%) vale só para a acurácia: a linha tracejada fica só no trilho dela.
  const meta = { '--meta': `${META * 100}%` } as CSSProperties
  return (
    <div className={s.modelo}>
      <figure className={s.chart}>
        <figcaption className={s.chartTitle}>
          Acurácia e F1-macro na validação cruzada (5 folds)
        </figcaption>
        <ul className={s.legend} aria-hidden="true">
          <li>
            <span className={s.swatch} data-serie="acuracia" /> Acurácia
          </li>
          <li>
            <span className={s.swatch} data-serie="f1" /> F1-macro
          </li>
          <li>
            <span className={s.swatchMeta} /> Meta: 75% de acurácia
          </li>
        </ul>
        <div className={s.models}>
          {MODELOS.map((m) => (
            <div key={m.nome} className={s.model} data-escolhido={m.escolhido}>
              <p className={s.modelName}>
                {m.nome}
                {m.escolhido && <span className={s.badge}>o escolhido</span>}
              </p>
              <div className={s.bars}>
                <div className={s.barRow}>
                  <span className={s.serieLabel}>Acurácia</span>
                  <span className={s.track} data-meta="true" style={meta}>
                    <span
                      className={s.bar}
                      data-serie="acuracia"
                      style={{ width: `${m.acuracia * 100}%` }}
                    />
                  </span>
                  <span className={s.barValue}>{num(m.acuracia, 3)}</span>
                </div>
                <div className={s.barRow}>
                  <span className={s.serieLabel}>F1-macro</span>
                  <span className={s.track}>
                    <span className={s.bar} data-serie="f1" style={{ width: `${m.f1 * 100}%` }} />
                  </span>
                  <span className={s.barValue}>{num(m.f1, 3)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className={s.holdout}>
          No teste final, com 20% dos dados separados, o MLP fez acurácia <strong>0,825</strong> e
          F1-macro <strong>0,774</strong>.
        </p>
      </figure>

      <figure className={s.chart}>
        <figcaption className={s.chartTitle}>O que mais pesa na previsão</figcaption>
        <ol className={s.features}>
          {FEATURES.map((f) => (
            <li key={f.nome}>
              <span className={s.featureName}>{f.nome}</span>
              <span className={s.featureTrack}>
                <span
                  className={s.featureBar}
                  style={{ width: `${(f.valor / maxFeature) * 100}%` }}
                />
              </span>
              <span className={s.featureValue}>{num(f.valor)}</span>
            </li>
          ))}
        </ol>
        <p className={s.holdout}>Importância por permutação, no modelo escolhido.</p>
      </figure>
    </div>
  )
}
