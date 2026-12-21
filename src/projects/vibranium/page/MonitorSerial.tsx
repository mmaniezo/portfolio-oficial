import type { ReactNode } from 'react'
import { BAUD, NB, PINO_ADC, REFERENCIAS, linhaSerial, volts } from '../data/placa'
import type { Leitura } from '../data/placa'
import l from './shared.module.css'
import s from './MonitorSerial.module.css'

const VISIVEIS = 6
const MIN = REFERENCIAS[0].volts
const MAX = REFERENCIAS[REFERENCIAS.length - 1].volts

/**
 * O fim do caminho: o monitor serial com o que o `Serial.println(voltage)` imprimiria,
 * e a conta da última leitura, com o número do ADC no lugar do `rawValue`.
 */
export default function MonitorSerial({ leituras }: { leituras: Leitura[] }) {
  const ultima = leituras.at(-1)
  const recentes = leituras.slice(-VISIVEIS)
  const posicao = ultima ? (ultima.volts - MIN) / (MAX - MIN) : 0

  return (
    <div className={s.caixa}>
      <div className={s.esp}>
        <div className={s.monitor}>
          <p className={s.barra}>
            <span>Monitor serial</span>
            <span className={l.mono}>
              {BAUD.toLocaleString('pt-BR')}
              {NB}baud
            </span>
          </p>
          {recentes.length ? (
            <ol
              className={`${s.linhas} ${l.mono}`}
              aria-label="Últimas leituras impressas na serial"
            >
              {recentes.map((r) => (
                <li key={r.n}>
                  <span className={s.hora}>{r.hora} -&gt; </span>
                  {linhaSerial(r.volts)}
                </li>
              ))}
            </ol>
          ) : (
            <p className={`${s.linhas} ${s.vazio} ${l.mono}`}>
              Esperando vibração no pino {PINO_ADC}…
            </p>
          )}
        </div>

        <div className={s.conta}>
          {/* Cada linha só quebra entre os pedaços (espaços entre spans), nunca no meio da conta. */}
          <p className={`${s.codigo} ${l.mono}`}>
            <span className={`${s.linha} ${s.comentario}`}>// linhas 10 e 11 do Vibranium.ino</span>
            <span className={s.linha}>
              <span className={s.junto}>rawValue =</span>{' '}
              <span className={s.junto}>
                <Valor>{ultima ? ultima.raw : 'analogRead(ADC_PIN)'}</Valor>
              </span>
            </span>
            <span className={s.linha}>
              <span className={s.junto}>voltage =</span>{' '}
              <span className={s.junto}>
                ((<Valor>{ultima ? ultima.raw : 'rawValue'}</Valor> / 4095.0)
              </span>{' '}
              <span className={s.junto}>* 3.3) + 0.10</span>
            </span>
          </p>
          <p className={s.resultado}>
            <span className={s.igual} aria-hidden="true">
              =
            </span>
            <span className={`${s.volts} ${l.num}`}>
              {ultima ? volts(ultima.volts) : `–${NB}V`}
            </span>
          </p>
          {/* Régua de 0,10 V (rawValue 0) a 3,40 V (rawValue 4095), com o marcador na leitura. */}
          <div className={s.regua} aria-hidden="true">
            <div className={s.faixa}>
              <span className={s.preenchido} style={{ width: `${posicao * 100}%` }} />
              {ultima ? (
                <span className={s.marcador} style={{ left: `${posicao * 100}%` }} />
              ) : null}
            </div>
            <div className={`${s.marcas} ${l.num}`}>
              <span>{volts(MIN)}</span>
              <span>{volts(MAX)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Valor({ children }: { children: ReactNode }) {
  return <span className={s.valor}>{children}</span>
}
