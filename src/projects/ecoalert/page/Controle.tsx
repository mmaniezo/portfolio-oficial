import { useId } from 'react'
import { NB, br } from '../data/risco'
import type { PontoFator } from '../data/risco'
import l from './shared.module.css'
import s from './Controle.module.css'

interface ControleProps {
  rotulo: string
  unidade: string
  min: number
  max: number
  step: number
  valor: number
  /** false quando a cidade não informou esse dado: o controle desliga e mostra "não informado". */
  informado: boolean
  /** Pontos que o valor rende na versão da regra em uso (ausente na versão só com temperatura). */
  ponto?: PontoFator
  /** As faixas de pontos, em texto, para a pessoa ver de onde vem o número. */
  faixa: string
  onChange: (valor: number) => void
}

/** Um dado do clima: slider com o valor escrito, as faixas da regra e os pontos que ele rende. */
export default function Controle(props: ControleProps) {
  const { rotulo, unidade, min, max, step, valor, informado, ponto, faixa, onChange } = props
  const id = useId()
  const faixaId = useId()
  // % cola no número ("45%"); as outras unidades vão com espaço que não quebra.
  const texto = informado ? `${br(valor)}${unidade === '%' ? '' : NB}${unidade}` : 'não informado'

  return (
    <div className={s.controle} data-informado={informado}>
      <div className={s.topo}>
        <label htmlFor={id} className={s.rotulo}>
          {rotulo}
        </label>
        <output htmlFor={id} className={`${s.valor} ${l.num}`}>
          {texto}
        </output>
      </div>

      <input
        id={id}
        className={s.slider}
        type="range"
        min={min}
        max={max}
        step={step}
        value={valor}
        disabled={!informado}
        aria-valuetext={texto}
        aria-describedby={faixaId}
        onChange={(e) => onChange(Number(e.target.value))}
      />

      <div className={s.pe}>
        <p id={faixaId} className={s.faixa}>
          {informado ? faixa : 'Fica fora da conta nesta versão da regra.'}
        </p>
        {ponto && (
          <span className={s.pontos}>
            {/* Os pontos como blocos acesos, e o número escrito ao lado. */}
            <span className={s.blocos} aria-hidden="true">
              {Array.from({ length: ponto.max }, (_, i) => (
                <span key={i} data-aceso={i < ponto.pontos} />
              ))}
            </span>
            <span className={l.num}>
              {ponto.pontos} {ponto.pontos === 1 ? 'ponto' : 'pontos'}
            </span>
          </span>
        )}
      </div>
    </div>
  )
}
