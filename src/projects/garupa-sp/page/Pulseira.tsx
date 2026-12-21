import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { LUZES, trechos, type Luz, type LuzId } from '../data/luzes'
import l from './layout.module.css'
import s from './Pulseira.module.css'
import { useEmVista } from './useEmVista'

const WOKWI = 'https://wokwi.com/projects/480690813997130753'

const segundos = (ms: number) => `${(ms / 1000).toLocaleString('pt-BR')} s`

/** Gestos do botão (README da pulseira), com a duração do toque desenhada numa escala de 5 s. */
const GESTOS = [
  { toque: 'Toque curto', ms: 250, efeito: 'cancela a contagem' },
  { toque: 'Segurar 3 s', ms: 3000, efeito: 'pede SOS' },
  { toque: 'Segurar 5 s', ms: 5000, efeito: 'cancela o SOS' },
]

/** Ligações do circuito no Wokwi (diagram.json e README da pulseira). */
const PECAS = [
  { pinos: 'GPIO21, 22', peca: 'MPU6050 (I2C)', papel: 'impacto e imobilidade' },
  { pinos: 'GPIO4', peca: 'Botão', papel: 'cancelar ou pedir SOS' },
  {
    pinos: 'GPIO25, 26, 27',
    peca: 'LED RGB e 3 resistores de 220\u00a0Ω',
    papel: 'as luzes',
    led: true,
  },
  { pinos: 'GPIO18', peca: 'Buzzer', papel: 'som, e representa a vibração' },
]

/** Partitura do alerta: trechos de luz em cima, bipes embaixo, tempo na horizontal. */
function Partitura({ luz, cabeca }: { luz: Luz; cabeca: RefObject<HTMLSpanElement | null> }) {
  const luzes = useMemo(() => trechos(luz.acesa, luz.janela), [luz])
  const bipes = useMemo(() => trechos(luz.bipe, luz.janela), [luz])
  const x = (ms: number) => (ms / luz.janela) * 1000
  return (
    <figure className={s.score}>
      <div className={s.lanes}>
        <span className={s.laneName}>luz</span>
        <span className={s.laneName}>som</span>
        <div className={s.plot}>
          <svg viewBox="0 0 1000 52" preserveAspectRatio="none" aria-hidden="true">
            <rect className={s.rail} x="0" y="0" width="1000" height="30" />
            {luzes.map(([a, b]) => (
              <rect
                key={a}
                className={s.on}
                x={x(a)}
                y="0"
                width={Math.max(x(b) - x(a), 4)}
                height="30"
              />
            ))}
            <rect className={s.rail} x="0" y="40" width="1000" height="12" />
            {bipes.map(([a, b]) => (
              <rect
                key={a}
                className={s.beep}
                x={x(a)}
                y="40"
                width={Math.max(x(b) - x(a), 6)}
                height="12"
              />
            ))}
          </svg>
          <span ref={cabeca} className={s.head} hidden />
        </div>
      </div>
      <figcaption className={s.axis}>
        <span>0 s</span>
        <span>
          {segundos(luz.janela)}
          {luz.repeteDe !== undefined &&
            (luz.repeteDe ? `, e repete desde ${segundos(luz.repeteDe)}` : ', e repete')}
        </span>
      </figcaption>
    </figure>
  )
}

/**
 * A pulseira (simulada no Wokwi): um LED que toca os padrões reais do firmware. Escolher
 * um alerta toca o padrão; o som aparece como notação. Com "reduzir movimento", nada
 * pisca: o LED fica aceso na cor e a partitura mostra o padrão.
 */
export default function Pulseira() {
  const reduzido = usePrefersReducedMotion()
  // A seção na tela liga o laço; o LED entrar na tela toca o padrão de novo (os alertas de
  // uma vez só duram 1 s e já teriam acabado quando a pessoa chega até ele).
  const [ref, emVista] = useEmVista<HTMLElement>(0.3)
  const [refLed, ledEmVista] = useEmVista<HTMLDivElement>(0.6)
  const [escolhida, setEscolhida] = useState<LuzId>('ponto_critico')
  const [vez, setVez] = useState(0)
  const led = useRef<HTMLDivElement>(null)
  const ledMini = useRef<HTMLSpanElement>(null)
  // O ponto da luz escolhida na lista também acende: no celular, o LED grande fica lá em cima.
  const ledFila = useRef<HTMLSpanElement>(null)
  const bipe = useRef<HTMLSpanElement>(null)
  const cabeca = useRef<HTMLSpanElement>(null)
  const titulo = useId()
  const luz = LUZES.find((x) => x.id === escolhida) ?? LUZES[0]

  // O padrão roda num laço de quadros, mexendo direto no DOM (sem re-render a cada quadro).
  useEffect(() => {
    const mostrar = (acesa: boolean, soando: boolean, pos: number | null) => {
      for (const el of [led.current, ledMini.current]) if (el) el.dataset.acesa = String(acesa)
      if (ledFila.current) ledFila.current.dataset.acesa = String(acesa && !reduzido)
      if (bipe.current) bipe.current.dataset.ativo = String(soando)
      if (cabeca.current) {
        cabeca.current.hidden = pos === null
        if (pos !== null) cabeca.current.style.left = `${pos * 100}%`
      }
    }
    if (reduzido) return mostrar(true, false, null)
    if (!emVista) return mostrar(false, false, null)

    const inicio = performance.now()
    let quadro = 0
    const passo = (agora: number) => {
      let t = agora - inicio
      if (t >= luz.janela) {
        if (luz.repeteDe === undefined) return mostrar(false, false, null)
        t = luz.repeteDe + ((t - luz.repeteDe) % (luz.janela - luz.repeteDe))
      }
      mostrar(luz.acesa(t), luz.bipe(t), t / luz.janela)
      quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [luz, emVista, ledEmVista, reduzido, vez])

  function escolher(id: LuzId) {
    if (id === escolhida) setVez((v) => v + 1)
    else setEscolhida(id)
  }

  const cor = { '--led': luz.cor } as CSSProperties

  return (
    <section ref={ref} className={`${l.section} ${s.stage}`} aria-labelledby={titulo}>
      <div className={s.head0}>
        <h2 id={titulo} className={l.h2}>
          A pulseira
        </h2>
        <p className={l.lead}>
          Repete no pulso, com luzes e sons, os alertas do app. É opcional: o produto funciona sem
          ela.
        </p>
      </div>

      <div className={s.player}>
        <div ref={refLed} className={s.device} style={cor}>
          <div className={s.ledRow}>
            <div ref={led} className={s.led} data-acesa="false" aria-hidden="true" />
            <div className={s.now} aria-live="polite">
              <p className={s.nowName}>{luz.nome}</p>
              <p className={s.nowPattern}>
                {luz.padrao}
                <br />
                {luz.som ?? 'sem som'}
              </p>
              <div className={s.nowActions}>
                <span ref={bipe} className={s.beepTag} data-ativo="false" aria-hidden="true">
                  bipe
                </span>
                {!reduzido && (
                  <button type="button" className={s.replay} onClick={() => setVez((v) => v + 1)}>
                    Tocar de novo
                  </button>
                )}
              </div>
            </div>
          </div>
          <Partitura luz={luz} cabeca={cabeca} />
        </div>

        <div className={s.legend}>
          <p className={s.legendTitle}>“A cor nunca vem sozinha: cada aviso pisca de um jeito.”</p>
          <ul className={s.lights}>
            {LUZES.map((x) => (
              <li key={x.id}>
                <button
                  type="button"
                  aria-pressed={x.id === escolhida}
                  onClick={() => escolher(x.id)}
                  style={{ '--led': x.cor } as CSSProperties}
                >
                  <span
                    ref={x.id === escolhida ? ledFila : undefined}
                    className={s.swatch}
                    aria-hidden="true"
                  />
                  <span className={s.lightName}>{x.nome}</span>
                  <span className={s.lightPattern}>{x.padrao}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.gestures}>
        <h3 className={s.subTitle}>Um botão, três gestos</h3>
        <ul>
          {GESTOS.map((g) => (
            <li key={g.toque}>
              <span
                className={s.press}
                style={{ '--ms': g.ms / 5000 } as CSSProperties}
                aria-hidden="true"
              />
              <span className={l.mono}>{g.toque}</span>
              <span>{g.efeito}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={s.wiring} style={cor}>
        <h3 className={s.subTitle}>ESP32 DevKit C V4</h3>
        <ul>
          {PECAS.map((p) => (
            <li key={p.pinos}>
              <span className={l.mono}>{p.pinos}</span>
              <span className={s.part}>
                {p.led && (
                  <span ref={ledMini} className={s.ledMini} data-acesa="false" aria-hidden="true" />
                )}
                {p.peca}
              </span>
              <span className={s.role}>{p.papel}</span>
            </li>
          ))}
        </ul>
        <p className={s.wokwi}>
          Por enquanto, a pulseira existe só como simulação no Wokwi.{' '}
          <a href={WOKWI} target="_blank" rel="noreferrer">
            Abrir a simulação
          </a>
        </p>
      </div>
    </section>
  )
}
