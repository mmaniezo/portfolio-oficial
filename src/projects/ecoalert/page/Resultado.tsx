import { MENSAGEM, NB, br } from '../data/risco'
import type { Fator, Nivel, Resultado as R } from '../data/risco'
import { Barras, Envelope } from './Icones'
import l from './shared.module.css'
import s from './Resultado.module.css'

const CURTO: Record<Fator, string> = { temperatura: 'temp.', umidade: 'umid.', vento: 'vento' }

/** Em que zona da régua um valor cai. */
function zona(v: number, limites: R['limites']): Nivel {
  return v >= limites.alto ? 'ALTO' : v >= limites.medio ? 'MÉDIO' : 'BAIXO'
}

/**
 * A régua da regra. Com pontos, uma casa por soma que a regra consegue dar (3 a 9; ou 4 a 10
 * sem o 9), agrupadas por nível. Só com temperatura, uma faixa contínua de 0 a 45 °C com um
 * marcador, e os nomes das zonas em cima dela, onde o marcador não passa.
 */
function Regua({ r, soTemperatura }: { r: R; soTemperatura: boolean }) {
  const { min, max } = r.escala
  const { medio, alto } = r.limites

  if (soTemperatura) {
    // Na versão só com temperatura, MÉDIO vai até 35 °C inclusive; ALTO é acima disso.
    const pos = (Math.min(Math.max(r.soma, min), max) - min) / (max - min)
    const largura = (a: number, b: number) => `${((b - a) / (max - min)) * 100}%`
    return (
      <div className={s.reguaContinua} aria-hidden="true">
        <div className={s.zonasNomes}>
          <span data-nivel="BAIXO" style={{ width: largura(min, medio) }}>
            baixo
          </span>
          <span data-nivel="MÉDIO" style={{ width: largura(medio, alto) }}>
            médio
          </span>
          <span data-nivel="ALTO" style={{ width: largura(alto, max) }}>
            alto
          </span>
        </div>
        <div className={s.faixa}>
          <div className={s.zonas}>
            <span data-nivel="BAIXO" style={{ width: largura(min, medio) }} />
            <span data-nivel="MÉDIO" style={{ width: largura(medio, alto) }} />
            <span data-nivel="ALTO" style={{ width: largura(alto, max) }} />
          </div>
          <span className={s.marcador} style={{ left: `${pos * 100}%` }} />
        </div>
        <div className={`${s.marcas} ${l.num}`}>
          <span style={{ left: 0 }}>
            {min}
            {NB}°C
          </span>
          <span style={{ left: largura(min, medio) }}>{medio}</span>
          <span style={{ left: largura(min, alto) }}>{alto}</span>
          <span style={{ left: '100%' }}>{max}</span>
        </div>
      </div>
    )
  }

  // Só as somas que a regra produz: com 2, 3 ou 5 pontos por fator, o 9 não existe.
  const casas = r.somas
  return (
    <ol className={`${s.casas} ${l.num}`} aria-hidden="true">
      {casas.map((v, i) => {
        const nivel = zona(v, r.limites)
        const inicio = i === 0 || zona(casas[i - 1], r.limites) !== nivel
        return (
          <li key={v} data-nivel={nivel} data-atual={v === r.soma} data-inicio={inicio}>
            {inicio && <span className={s.zonaNome}>{nivel.toLowerCase()}</span>}
            <span className={s.casa}>{v}</span>
          </li>
        )
      })}
    </ol>
  )
}

/** O lado direito do medidor: nível, a conta, a régua, a mensagem do código e o SMS da RN01. */
export default function Resultado({ r }: { r: R }) {
  const soTemperatura = r.pontos.length === 0
  const conta = soTemperatura
    ? `${br(r.soma)}${NB}°C`
    : `${r.pontos.map((p) => p.pontos).join(' + ')} = ${r.soma}`

  return (
    <div className={s.resultado} data-nivel={r.nivel}>
      {/*
        Lido em voz alta a cada mudança: o nível e a conta, sem o resto. Só com temperatura, o
        número é a própria temperatura, que o slider já anuncia: fica fora do que é lido, senão
        cada passo de 0,5 °C viraria um anúncio.
      */}
      <div className={s.topo} aria-live="polite" aria-atomic="true">
        <Barras nivel={r.nivel} className={s.barras} />
        <p className={s.nivel}>
          <span className={s.nivelRisco}>Risco</span> {r.nivel}
        </p>
        <p className={s.conta} aria-hidden={soTemperatura || undefined}>
          <span className={l.srOnly}>{soTemperatura ? 'Temperatura: ' : 'Conta: '}</span>
          <span className={l.num}>{conta}</span>
        </p>
      </div>

      {!soTemperatura && (
        <p className={s.legendaConta}>
          {r.pontos.map((p) => CURTO[p.fator]).join(' + ')} = soma.{' '}
          {r.pontos.length === 3
            ? 'Médio a partir de 5, alto a partir de 8.'
            : 'Médio a partir de 6, alto a partir de 8.'}
        </p>
      )}
      {soTemperatura && (
        <p className={s.legendaConta}>
          Só a temperatura: médio a partir de 25{NB}°C, alto acima de 35{NB}°C.
        </p>
      )}

      <Regua r={r} soTemperatura={soTemperatura} />

      <figure className={s.notificacao}>
        <Envelope className={s.envelope} />
        <blockquote className={s.mensagem}>
          <span className={s.etiqueta}>Risco {r.nivel.toLowerCase()}</span> – {MENSAGEM[r.nivel]}
        </blockquote>
        <figcaption className={s.fonteMsg}>A mensagem do código Java para este nível</figcaption>
      </figure>

      {r.nivel === 'ALTO' && (
        <div className={s.sms}>
          <span className={s.smsTag}>SMS</span>
          <p className={s.smsBalao}>Risco alto: o SMS vai mesmo para quem escolheu menos avisos.</p>
          <span className={s.regra}>Regra de negócio RN01</span>
        </div>
      )}
    </div>
  )
}
