import { useId } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { ANALOG_MAX, SENSORES, converter, estadoDe, faixaOk, passoPorValor } from '../data/boia'
import type { Sensor } from '../data/boia'
import l from './shared.module.css'
import s from './Controle.module.css'

interface Props {
  sensor: Sensor
  /** 0–1023 nos potenciômetros; °C no termômetro. */
  leitura: number
  onChange: (leitura: number) => void
}

const br = (n: number) => n.toLocaleString('pt-BR')

/** Espaço que não quebra entre o número e a unidade. */
const NB = '\u00a0'

/** Setas que sobem ou descem o controle (o trilho é horizontal). */
const SOBE = new Set(['ArrowUp', 'ArrowRight'])
const DESCE = new Set(['ArrowDown', 'ArrowLeft'])

/** O trecho OK de cada trilho não muda: calcula uma vez só. */
const FAIXAS = new Map(SENSORES.map((s) => [s.id, faixaOk(s)]))

/**
 * Um sensor da boia: o controle deslizante faz o papel do potenciômetro do Wokwi
 * (ou do controle de temperatura do DS18B20). Mostra o valor que o código guarda,
 * o estado pelo `if` do código e, no trilho, o trecho em que ele dá OK.
 */
export default function Controle({ sensor, leitura, onChange }: Props) {
  const id = useId()
  const valor = converter(sensor, leitura)
  const estado = estadoDe(sensor, leitura)
  const [ini, fim] = FAIXAS.get(sensor.id) ?? [0, 0]
  const pot = sensor.tipo === 'pot'
  // Porcentagem vai colada ao número; as outras unidades, com espaço que não quebra.
  const unidade = !sensor.unidade ? '' : sensor.unidade === '%' ? '%' : `${NB}${sensor.unidade}`

  // Nos potenciômetros, cada seta muda o valor que o código guarda; com Shift, anda uma
  // contagem do analogRead por vez (o comportamento nativo do controle).
  function aoTeclar(e: KeyboardEvent<HTMLInputElement>) {
    if (!pot || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return
    const sobe = SOBE.has(e.key)
    if (!sobe && !DESCE.has(e.key)) return
    e.preventDefault()
    const proxima = passoPorValor(leitura, sensor.max, sobe)
    if (proxima !== leitura) onChange(proxima)
  }

  const falado = pot
    ? `${valor}${unidade}, ${estado}`
    : `${br(leitura)}${unidade}, o código usa ${valor}, ${estado}`

  return (
    <div className={s.controle} data-estado={estado}>
      <div className={s.topo}>
        <span className={`${s.pino} ${l.mono}`} aria-hidden="true">
          {sensor.pino}
        </span>
        <label htmlFor={id} className={s.nome}>
          {sensor.nome}
        </label>
        <span className={s.valor} aria-hidden="true">
          {valor}
          {unidade}
        </span>
        <span className={s.estado} aria-hidden="true">
          <Marca ok={estado === 'OK'} />
          {estado}
        </span>
      </div>

      <input
        id={id}
        className={s.trilho}
        type="range"
        min={pot ? 0 : sensor.min}
        max={pot ? ANALOG_MAX : sensor.max}
        step={pot ? 1 : sensor.passo}
        value={leitura}
        aria-valuetext={falado}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
        onKeyDown={aoTeclar}
        style={{ '--ini': ini, '--fim': fim } as CSSProperties}
      />

      <div className={s.pe}>
        <span className={l.mono}>
          {pot ? `analogRead = ${leitura}` : `getTempCByIndex = ${leitura.toFixed(1)}`}
        </span>
        <span>OK {sensor.faixaTexto}</span>
      </div>
    </div>
  )
}

/** Visto para OK, xis para RUIM: o estado não depende só da cor. */
function Marca({ ok }: { ok: boolean }) {
  return (
    <svg className={s.marca} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {ok ? (
        <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
      ) : (
        <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="2.4" />
      )}
    </svg>
  )
}
