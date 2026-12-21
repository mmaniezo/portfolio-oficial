import { useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { LEITURAS_CSV, MENSAGEM_CSHARP, calcularNdvi, faixaCsharp, num } from '../data/lavouras'
import type { FaixaCsharp } from '../data/lavouras'
import l from './shared.module.css'
import s from './Ndvi.module.css'

/** Faixas do console C# numa régua de −1 a 1. */
const FAIXAS: { id: FaixaCsharp; nome: string; de: number; ate: number }[] = [
  { id: 'critico', nome: 'Crítico', de: -1, ate: 0.2 },
  { id: 'atencao', nome: 'Atenção', de: 0.2, ate: 0.5 },
  { id: 'ok', nome: 'OK', de: 0.5, ate: 1 },
]

/** Posição na régua, em %. */
const pos = (v: number) => ((v + 1) / 2) * 100

interface BandaProps {
  id: string
  nome: string
  valor: number
  onChange: (v: number) => void
  tipo: 'red' | 'nir'
}

/** Um controle de banda: o quanto de luz a planta reflete, de 0 a 1. */
function Banda({ id, nome, valor, onChange, tipo }: BandaProps) {
  return (
    <div className={s.banda} data-tipo={tipo}>
      {/* O valor fica fora do rótulo: o nome do controle não muda a cada passo. */}
      <div className={s.bandaNome}>
        <label htmlFor={id}>{nome}</label>
        <output htmlFor={id} className={s.bandaValor} aria-hidden="true">
          {num(valor)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={valor}
        aria-valuetext={num(valor)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${valor * 100}%` } as CSSProperties}
      />
    </div>
  )
}

/**
 * O que o satélite enxerga: duas bandas de luz viram um número. Mexer nas bandas recalcula o
 * NDVI na hora, com a fórmula e as faixas do console C# (sem animação: o número só muda).
 */
export default function Ndvi() {
  const titulo = useId()
  const base = useId()
  const [red, setRed] = useState(LEITURAS_CSV[0].red)
  const [nir, setNir] = useState(LEITURAS_CSV[0].nir)
  // O leitor de tela só ouve quando a faixa muda ou quando uma leitura do CSV é carregada;
  // o número de cada passo o próprio controle já fala (aria-valuetext).
  const [anuncio, setAnuncio] = useState('')
  const ndvi = calcularNdvi(red, nir)
  const faixa = faixaCsharp(ndvi)

  function mudarBandas(novoRed: number, novoNir: number) {
    const novaFaixa = faixaCsharp(calcularNdvi(novoRed, novoNir))
    if (novaFaixa !== faixa) setAnuncio(MENSAGEM_CSHARP[novaFaixa])
    setRed(novoRed)
    setNir(novoNir)
  }

  return (
    <section id="ndvi" className={`${l.section} ${s.ndvi}`} aria-labelledby={titulo}>
      <div className={s.intro}>
        <h2 id={titulo} className={l.h2}>
          O que o satélite enxerga.
        </h2>
        <p className={l.lead}>
          Planta saudável reflete muito infravermelho próximo, uma luz que o olho não vê, e pouca
          luz vermelha. O NDVI resume essa diferença num número.
        </p>
      </div>

      <div className={s.lab}>
        <div className={s.controls}>
          <Banda
            id={`${base}-red`}
            nome="Vermelho"
            valor={red}
            onChange={(v) => mudarBandas(v, nir)}
            tipo="red"
          />
          <Banda
            id={`${base}-nir`}
            nome="Infravermelho próximo"
            valor={nir}
            onChange={(v) => mudarBandas(red, v)}
            tipo="nir"
          />
        </div>

        <div className={s.presets}>
          <p className={s.presetsTitulo}>Leituras do CSV do console C#</p>
          <ul>
            {LEITURAS_CSV.map((leitura) => {
              const ativa = leitura.red === red && leitura.nir === nir
              return (
                <li key={leitura.data}>
                  <button
                    type="button"
                    aria-pressed={ativa}
                    onClick={() => {
                      const valor = calcularNdvi(leitura.red, leitura.nir)
                      setRed(leitura.red)
                      setNir(leitura.nir)
                      setAnuncio(
                        `Leitura de ${leitura.data}: NDVI ${num(valor)}. ${MENSAGEM_CSHARP[faixaCsharp(valor)]}`,
                      )
                    }}
                  >
                    <span className={s.presetData}>{leitura.data}</span>
                    <span className={s.presetValores}>
                      vermelho {num(leitura.red)}, infravermelho {num(leitura.nir)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className={s.presetsNota}>Satélite fictício SAT-MT-01, Mato Grosso.</p>
        </div>

        <div className={s.result}>
          {/* A fórmula com os números de agora. */}
          <p className={s.formula}>
            <span className={s.formulaNome}>NDVI</span> ={' '}
            <span className={s.fraction}>
              <span>
                {num(nir)} − {num(red)}
              </span>
              <span>
                {num(nir)} + {num(red)}
              </span>
            </span>{' '}
            <span className={s.igual}>
              = <strong className={s.valor}>{num(ndvi)}</strong>
            </span>
          </p>
          <p className={l.srOnly} aria-live="polite">
            {anuncio}
          </p>

          <div className={s.regua} aria-hidden="true">
            <div className={s.trilho}>
              {FAIXAS.map((f) => (
                <span
                  key={f.id}
                  className={s.zona}
                  data-faixa={f.id}
                  data-ativa={f.id === faixa}
                  style={{ left: `${pos(f.de)}%`, width: `${pos(f.ate) - pos(f.de)}%` }}
                >
                  {f.nome}
                </span>
              ))}
              <span className={s.marcador} style={{ left: `${pos(ndvi)}%` }} />
            </div>
            <div className={s.ticks}>
              {[-1, 0, 0.2, 0.5, 1].map((t) => (
                <span key={t} style={{ left: `${pos(t)}%` }}>
                  {num(t, t % 1 ? 1 : 0)}
                </span>
              ))}
            </div>
          </div>

          <p className={s.mensagem} data-faixa={faixa}>
            {MENSAGEM_CSHARP[faixa]}
          </p>
          <p className={s.regra}>
            Faixas do console C#: abaixo de 0,2, crítico; de 0,2 até 0,5, atenção; a partir de 0,5,
            OK. O app e a API usam outros cortes.
          </p>
        </div>
      </div>
    </section>
  )
}
