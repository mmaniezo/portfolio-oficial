import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import Pino from './Pino'
import l from './layout.module.css'
import s from './TresToques.module.css'

/** As três raridades do código (ARView.jsx), com a cor e a frase que o app usa em cada uma. */
const RARIDADES = [
  { nome: 'Comum', cor: '#95a5a6', frase: 'Você ganhou!' },
  { nome: 'Raro', cor: '#3477db', frase: 'Parabéns!' },
  { nome: 'Ultra-Raro', cor: '#f1c40f', frase: 'Incrível!' },
] as const

type Raridade = (typeof RARIDADES)[number]

const TOQUES = 3

const REGRAS = [
  'O sorteio é ponderado pela chance de cada prêmio, só entre os que têm estoque.',
  'Um prêmio por visitante, por evento.',
  'Ao resgatar, o app grava o prêmio e baixa o estoque.',
]

/**
 * Três toques: o pino é um botão. Cada toque gira o pino uma volta (como no app, 600 ms
 * no eixo vertical); no terceiro ele pisca e sorteia uma raridade.
 */
export default function TresToques() {
  const titulo = useId()
  const reduzido = usePrefersReducedMotion()
  const pinoRef = useRef<HTMLSpanElement>(null)
  const botaoRef = useRef<HTMLButtonElement>(null)
  // O prêmio aparece 700 ms depois do terceiro toque: guardamos o timer para cancelar.
  const timerRef = useRef<number | undefined>(undefined)
  const [toques, setToques] = useState(0)
  const [premio, setPremio] = useState<Raridade | null>(null)
  const [aviso, setAviso] = useState('')

  // Se a seção sair da tela no meio da revelação, o timer não mexe mais no estado.
  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function tocar() {
    // Depois do terceiro toque (revelando ou já revelado), o pino não sorteia de novo.
    if (premio || toques >= TOQUES) return
    const novo = toques + 1
    const el = pinoRef.current
    if (el && !reduzido) {
      el.animate([{ transform: 'rotateY(0turn)' }, { transform: 'rotateY(1turn)' }], {
        duration: 600,
        easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)',
      })
    }

    if (novo < TOQUES) {
      setToques(novo)
      setAviso(`Toque ${novo} de ${TOQUES}.`)
      return
    }

    setToques(TOQUES)
    // Nesta página o sorteio é simples: as probabilidades reais moram no banco.
    const sorteada = RARIDADES[Math.floor(Math.random() * RARIDADES.length)]
    const revelar = () => {
      setPremio(sorteada)
      setAviso(`${sorteada.frase} Raridade sorteada: ${sorteada.nome}.`)
    }
    if (el && !reduzido) {
      // Pisca quatro vezes, como o applyBlinkSmooth do app, e mostra o prêmio 700 ms depois.
      el.animate(
        [
          { filter: 'brightness(1)' },
          { filter: 'brightness(1.9) saturate(0.4)' },
          { filter: 'brightness(1)' },
        ],
        { duration: 160, iterations: 4, delay: 200 },
      )
      timerRef.current = window.setTimeout(revelar, 700)
    } else {
      revelar()
    }
  }

  function deNovo() {
    window.clearTimeout(timerRef.current)
    setToques(0)
    setPremio(null)
    setAviso('Pino pronto. Toque 3 vezes.')
    // O botão "Tentar de novo" some junto com o cartão: o foco volta para o pino.
    botaoRef.current?.focus()
  }

  const rotuloBotao = premio
    ? `Pino já sorteado: ${premio.nome}`
    : toques >= TOQUES
      ? 'Pino sorteando o prêmio'
      : `Tocar no pino, toque ${toques + 1} de ${TOQUES}`

  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Três toques, um prêmio.
        </h2>
        <p className={s.lead}>
          Em AR, cada toque gira o pino. No terceiro, ele pisca e sorteia um prêmio.
        </p>
        <ul className={s.regras}>
          {REGRAS.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <div className={`${l.visor} ${s.visor}`}>
        <button
          type="button"
          ref={botaoRef}
          className={s.botao}
          aria-label={rotuloBotao}
          aria-disabled={toques >= TOQUES}
          onClick={tocar}
        >
          <span className={s.pinoGiro} ref={pinoRef}>
            <Pino className={s.pino} />
          </span>
          <span className={s.chao} aria-hidden="true" />
        </button>

        {premio ? (
          <div className={s.premio} style={{ '--cor': premio.cor } as CSSProperties}>
            <span className={s.selo}>{premio.nome}</span>
            <p className={s.frase}>{premio.frase}</p>
            <p className={s.premioNota}>
              Prêmio de exemplo. No app, o nome, a imagem e a chance de cada prêmio vêm do banco.
            </p>
            <button type="button" className={s.deNovo} onClick={deNovo}>
              Tentar de novo
            </button>
          </div>
        ) : (
          <div className={s.contagem} aria-hidden="true">
            <span className={s.pontinhos}>
              {Array.from({ length: TOQUES }, (_, i) => (
                <span key={i} data-cheio={i < toques} />
              ))}
            </span>
            <span className={l.num}>
              {toques}/{TOQUES}
            </span>
            <span className={s.instrucao}>
              {toques === 0 ? 'Toque no pino' : 'Continue tocando'}
            </span>
          </div>
        )}
      </div>

      <p className={l.srOnly} aria-live="polite">
        {aviso}
      </p>
    </section>
  )
}
