import { useId } from 'react'
import { ORIGEM, POR_ANO, TOTAL_REGISTROS, milhar, pct } from '../data/incendios'
import l from './shared.module.css'
import s from './Graficos.module.css'

/*
 * Os dois gráficos do notebook, redesenhados. As barras são SVG esticado (sem texto dentro,
 * para não encolher no celular); números e anos são HTML por cima, em rem, e crescem com o zoom.
 */

const TETO = 60000
const PICO = POR_ANO.reduce((a, b) => (b.total > a.total ? b : a))
const MARCAS = [20000, 40000, 60000]
const ANOS_ROTULO = [1992, 2000, 2010, 2020]

/** Incêndios por ano, 1992–2020, com o pico (2018) destacado. */
export function GraficoAnos() {
  const tituloId = useId()
  const n = POR_ANO.length
  const pos = (ano: number) => ((ano - POR_ANO[0].ano + 0.5) / n) * 100

  return (
    <figure className={s.grafico} aria-labelledby={tituloId}>
      <figcaption id={tituloId} className={s.titulo}>
        Incêndios por ano nos EUA, 1992 a 2020
      </figcaption>

      <div className={s.area}>
        {MARCAS.map((m) => (
          <span
            key={m}
            className={`${s.marca} ${l.num}`}
            style={{ bottom: `${(m / TETO) * 100}%` }}
          >
            {m / 1000} mil
          </span>
        ))}

        <svg
          className={s.barras}
          viewBox={`0 0 ${n * 10} 100`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {MARCAS.map((m) => (
            <line
              key={m}
              x1="0"
              x2={n * 10}
              y1={100 - (m / TETO) * 100}
              y2={100 - (m / TETO) * 100}
              className={s.grade}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {POR_ANO.map((d, i) => {
            const h = (d.total / TETO) * 100
            return (
              <rect
                key={d.ano}
                x={i * 10 + 1.5}
                y={100 - h}
                width="7"
                height={h}
                className={d.ano === PICO.ano ? s.barraPico : s.barra}
              />
            )
          })}
        </svg>

        {/* O pico, em cima da barra; 2018 fica perto do fim, então se apoia na borda direita. */}
        <span className={`${s.pico} ${l.num}`} style={{ bottom: `${(PICO.total / TETO) * 100}%` }}>
          {PICO.ano}: {milhar(PICO.total)}
        </span>
      </div>

      <div className={`${s.eixo} ${l.num}`} aria-hidden="true">
        {ANOS_ROTULO.map((ano) => (
          <span key={ano} style={{ left: `${pos(ano)}%` }}>
            {ano}
          </span>
        ))}
      </div>

      <details className={s.tabela}>
        <summary>Ver os números ano a ano</summary>
        <table className={l.num}>
          <thead>
            <tr>
              <th scope="col">Ano</th>
              <th scope="col">Incêndios</th>
            </tr>
          </thead>
          <tbody>
            {POR_ANO.map((d) => (
              <tr key={d.ano}>
                <th scope="row">{d.ano}</th>
                <td>{milhar(d.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className={l.srOnly}>
        O número sobe de 12.225 em 1992 para o pico de 54.309 em 2018 e cai para 37.018 em 2020.
      </p>
    </figure>
  )
}

/** Humano × natural: uma barra só, dividida pela origem dos registros. */
export function GraficoOrigem() {
  const tituloId = useId()
  return (
    <figure className={s.grafico} aria-labelledby={tituloId}>
      <figcaption id={tituloId} className={s.titulo}>
        De onde veio o fogo: {milhar(TOTAL_REGISTROS)} registros
      </figcaption>

      <div className={s.pilha} aria-hidden="true">
        {ORIGEM.map((o) => (
          <span
            key={o.id}
            className={s.fatia}
            data-origem={o.id}
            style={{ width: `${(o.total / TOTAL_REGISTROS) * 100}%` }}
          />
        ))}
      </div>

      <ul className={s.legendaOrigem}>
        {ORIGEM.map((o) => (
          <li key={o.id} data-origem={o.id}>
            <span className={s.amostra} aria-hidden="true" />
            <span className={s.origemNome}>{o.rotulo}</span>
            <span className={`${s.origemValor} ${l.num}`}>
              {pct(o.total)} <span className={s.origemTotal}>({milhar(o.total)})</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
