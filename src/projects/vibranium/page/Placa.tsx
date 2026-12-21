import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import {
  INTERVALO_MS,
  PARADO,
  PLACA,
  avancar,
  formasParadas,
  horaSerial,
  leituraAdc,
  linhaSerial,
  pontos,
  temSinal,
  tensaoDoCodigo,
  volts,
} from '../data/placa'
import type { Leitura, Sinal, Traco } from '../data/placa'
import MonitorSerial from './MonitorSerial'
import Osciloscopio from './Osciloscopio'
import PlacaDesenho from './PlacaDesenho'
import Simbolo from './Simbolos'
import l from './shared.module.css'
import s from './Placa.module.css'

/** O traço mostra o último 1,5 s, em 150 amostras (uma a cada 10 ms). */
const JANELA = 1.5
const AMOSTRAS = 150
const DT_AMOSTRA = JANELA / AMOSTRAS
/** Passo da simulação: pequeno, para a onda sair lisa em qualquer taxa de quadros. */
const SUBPASSO = 1 / 240
/** Toque sintético (leitor de tela, que não segura a tecla): uma pisada de 0,7 s. */
const PULSO_MS = 700
const TRACOS: Traco[] = ['ca', 'retificada', 'capacitor']
const ROTULO_MINI: Record<Traco, string> = { ca: 'CA', retificada: 'ponte', capacitor: 'capacitor' }

const zeros = () => Array.from({ length: AMOSTRAS }, () => 0)
const PLANO: Record<Traco, string> = {
  ca: pontos(zeros(), 'ca'),
  retificada: pontos(zeros(), 'retificada'),
  capacitor: pontos(zeros(), 'capacitor'),
}

/**
 * O momento da página: a placa que você pisa. Segurar a placa (mouse, dedo ou tecla) faz os
 * piezos vibrarem; o sinal passa pela ponte de diodos e pelo capacitor e chega ao ESP32,
 * que lê o pino 34 a cada 500 ms e converte com a conta do Vibranium.ino.
 *
 * O laço de animação roda só enquanto há sinal (e mais 1,5 s, para o traço voltar ao zero).
 * Ele escreve os traços direto no DOM; o React só recebe as leituras, duas por segundo.
 */
export default function Placa() {
  const titulo = useId()
  const dica = useId()
  const reduzido = usePrefersReducedMotion()

  const [pisando, setPisando] = useState(false)
  const [comSinal, setComSinal] = useState(false)
  const [leituras, setLeituras] = useState<Leitura[]>([])
  const [anuncio, setAnuncio] = useState('')

  const pisandoRef = useRef(false)
  const sinal = useRef<Sinal>(PARADO)
  const amostras = useRef<Record<Traco, number[]>>({
    ca: zeros(),
    retificada: zeros(),
    capacitor: zeros(),
  })
  const linhas = useRef<Record<Traco, SVGPolylineElement | null>>({
    ca: null,
    retificada: null,
    capacitor: null,
  })
  // Os mesmos traços, pequenos, no resumo colado à placa (tela de uma coluna).
  const mini = useRef<Record<Traco, SVGPolylineElement | null>>({
    ca: null,
    retificada: null,
    capacitor: null,
  })
  const botao = useRef<HTMLButtonElement>(null)
  const quadro = useRef<number | null>(null)
  const reduzidoRef = useRef(reduzido)
  const contador = useRef(0)
  const fimDaPisada = useRef(0)
  const pulso = useRef<number | undefined>(undefined)

  useEffect(() => {
    reduzidoRef.current = reduzido
  }, [reduzido])

  // Ao sair da página, o laço e o pulso param.
  useEffect(
    () => () => {
      if (quadro.current !== null) cancelAnimationFrame(quadro.current)
      window.clearTimeout(pulso.current)
    },
    [],
  )

  // Com menos movimento, o traço não corre: aparece a forma inteira, parada.
  const parados = useMemo(() => {
    const f = formasParadas(AMOSTRAS, JANELA)
    return {
      ca: pontos(f.ca, 'ca'),
      retificada: pontos(f.retificada, 'retificada'),
      capacitor: pontos(f.capacitor, 'capacitor'),
    }
  }, [])

  const desenhar = useCallback(() => {
    if (reduzidoRef.current) return
    for (const t of TRACOS) {
      const p = pontos(amostras.current[t], t)
      linhas.current[t]?.setAttribute('points', p)
      mini.current[t]?.setAttribute('points', p)
    }
    botao.current?.style.setProperty('--vib', sinal.current.amplitude.toFixed(3))
  }, [])

  const rodar = useCallback(() => {
    if (quadro.current !== null) return
    let antes = performance.now()
    let desdeAmostra = 0
    let desdeLeitura = 0
    let calmo = 0
    let ativo = false
    let lidasNaVibracao = 0
    let ultima = 0

    const ler = () => {
      const raw = leituraAdc(sinal.current.capacitor)
      const v = tensaoDoCodigo(raw)
      const nova: Leitura = { n: ++contador.current, hora: horaSerial(new Date()), raw, volts: v }
      ultima = v
      lidasNaVibracao++
      setLeituras((antigas) => [...antigas.slice(-29), nova])
      // O leitor de tela ouve no máximo duas frases por pisada: a primeira leitura e o fim.
      // Uma por leitura viraria uma fila de números que ninguém pediu.
      if (lidasNaVibracao === 1) setAnuncio(`Vibrando. Leitura: ${volts(v)}`)
    }

    const passo = (agora: number) => {
      // Aba escondida ou travada: no máximo 50 ms de uma vez, para não dar um salto.
      let resta = Math.min((agora - antes) / 1000, 0.05)
      antes = agora
      while (resta > 1e-9) {
        const h = Math.min(resta, SUBPASSO)
        resta -= h
        const p = pisandoRef.current
        sinal.current = avancar(sinal.current, h, p)

        desdeAmostra += h
        while (desdeAmostra >= DT_AMOSTRA) {
          desdeAmostra -= DT_AMOSTRA
          const a = amostras.current
          a.ca.shift()
          a.ca.push(sinal.current.ca)
          a.retificada.shift()
          a.retificada.push(sinal.current.retificada)
          a.capacitor.shift()
          a.capacitor.push(sinal.current.capacitor)
        }

        if (temSinal(sinal.current, p)) {
          if (!ativo) {
            ativo = true
            desdeLeitura = 0
            lidasNaVibracao = 0
            setComSinal(true)
          }
          calmo = 0
          // O delay(500) do loop(): uma leitura a cada meio segundo enquanto há sinal.
          desdeLeitura += h
          if (desdeLeitura >= INTERVALO_MS / 1000) {
            desdeLeitura -= INTERVALO_MS / 1000
            ler()
          }
        } else {
          if (ativo) {
            ativo = false
            setComSinal(false)
            setAnuncio(
              lidasNaVibracao
                ? `A vibração acabou. Última leitura: ${volts(ultima)}.`
                : 'A vibração acabou antes da primeira leitura.',
            )
          }
          calmo += h
        }
      }
      desenhar()
      if (!ativo && calmo > JANELA + 0.1) {
        quadro.current = null
        return
      }
      quadro.current = requestAnimationFrame(passo)
    }
    quadro.current = requestAnimationFrame(passo)
  }, [desenhar])

  const pisar = useCallback(() => {
    if (pisandoRef.current) return
    pisandoRef.current = true
    setPisando(true)
    rodar()
  }, [rodar])

  const soltar = useCallback(() => {
    window.clearTimeout(pulso.current)
    if (!pisandoRef.current) return
    pisandoRef.current = false
    setPisando(false)
    fimDaPisada.current = performance.now()
  }, [])

  function aoApertar(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    // Com a captura, o "soltar" chega mesmo se o dedo escorregar para fora da placa.
    e.currentTarget.setPointerCapture?.(e.pointerId)
    pisar()
  }

  function aoTeclar(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== ' ' && e.key !== 'Enter') return
    // Sem o padrão, o botão não dispara o clique: segurar a tecla é segurar o pé.
    e.preventDefault()
    if (!e.repeat) pisar()
  }

  function aoSoltarTecla(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== ' ' && e.key !== 'Enter') return
    e.preventDefault()
    soltar()
  }

  // Clique sem mouse nem tecla (detail 0), como o de um leitor de tela: vira uma pisada curta.
  function aoClicar(e: MouseEvent<HTMLButtonElement>) {
    if (e.detail !== 0 || pisandoRef.current) return
    if (performance.now() - fimDaPisada.current < 300) return
    pisar()
    pulso.current = window.setTimeout(soltar, PULSO_MS)
  }

  const ultima = leituras.at(-1)
  const status = comSinal
    ? ultima
      ? `Leitura: ${volts(ultima.volts)}`
      : 'Vibrando…'
    : ultima
      ? `Parada. Última leitura: ${volts(ultima.volts)}`
      : 'Parada, sem leituras ainda'

  const tracoProps = (t: Traco) => ({
    traco: t,
    pontos: reduzido && comSinal ? parados[t] : PLANO[t],
    linhaRef: (el: SVGPolylineElement | null) => {
      linhas.current[t] = el
    },
  })

  return (
    <section id="placa" className={`${l.section} ${s.placa}`} aria-labelledby={titulo}>
      <div className={s.grade}>
        <div className={s.lado}>
          <h2 id={titulo} className={l.h2}>
            Pise na placa.
          </h2>
          <p className={`${l.lead} ${s.lead}`}>
            {PLACA.fileiras * PLACA.porFileira} discos piezoelétricos de {PLACA.diametroMm}
            {'\u00a0'}mm, em {PLACA.fileiras} fileiras de {PLACA.porFileira}, ligados em paralelo.
            Segure a placa e siga a energia até o ESP32.
          </p>

          <div className={s.bancada}>
            <button
              ref={botao}
              type="button"
              className={s.botao}
              data-pisando={pisando}
              data-sinal={comSinal}
              data-movimento={!reduzido}
              aria-describedby={dica}
              onPointerDown={aoApertar}
              onPointerUp={soltar}
              onPointerCancel={soltar}
              onLostPointerCapture={soltar}
              onKeyDown={aoTeclar}
              onKeyUp={aoSoltarTecla}
              onBlur={soltar}
              onClick={aoClicar}
              onContextMenu={(e) => e.preventDefault()}
            >
              <PlacaDesenho />
              <span className={s.rotulo}>
                <span className={s.pisar}>Pisar</span>
                <span className={s.estado} aria-hidden="true">
                  {pisando ? 'pé em cima' : comSinal ? 'vibrando' : 'segure'}
                </span>
              </span>
            </button>

            {/* Em uma coluna, o caminho completo fica abaixo da dobra e o dedo na placa não deixa
              rolar. Este resumo, ao lado ou logo abaixo da placa, mostra o que acontece
              enquanto se pisa. Some quando a placa fica presa ao lado do caminho. */}
            <div className={s.resumo} aria-hidden="true" data-sinal={comSinal}>
              <div className={s.miniTracos}>
                {TRACOS.map((t, i) => (
                  <Osciloscopio
                    key={t}
                    className={s.mini}
                    traco={t}
                    rotulo={`${i + 1} ${ROTULO_MINI[t]}`}
                    pontos={reduzido && comSinal ? parados[t] : PLANO[t]}
                    linhaRef={(el: SVGPolylineElement | null) => {
                      mini.current[t] = el
                    }}
                  />
                ))}
              </div>
              <p className={`${s.miniSerial} ${l.mono}`}>
                <span className={s.miniRotulo}>4 serial</span>
                <span className={s.miniValor}>
                  {ultima ? `-> ${linhaSerial(ultima.volts)}` : '-> …'}
                </span>
              </p>
            </div>
          </div>

          <p className={`${s.status} ${l.num}`} aria-hidden="true" data-sinal={comSinal}>
            <span className={s.luz} />
            {status}
          </p>
          <p id={dica} className={s.dica}>
            Segure o clique, o dedo ou a tecla Espaço. Enquanto houver pressão, a placa vibra.
          </p>
          <p className={s.honesto}>
            <strong>Simulação.</strong> O caminho e a fórmula são os do projeto; as tensões são
            geradas aqui, porque não há medições reais de tensão nos repositórios do projeto. No
            protótipo, o ESP32 imprime sem parar; aqui, só enquanto há sinal.
          </p>
        </div>

        <ol className={s.etapas}>
          <li className={s.etapa}>
            <Cabeca n={1} peca="piezo" nome="Os piezos">
              Pressionados, geram uma tensão que sobe e desce: corrente alternada.
            </Cabeca>
            <Osciloscopio {...tracoProps('ca')} rotulo="CA" />
          </li>
          <li className={s.etapa}>
            <Cabeca n={2} peca="ponte" nome="Ponte de diodos 1N4007">
              Retificação de onda completa: a metade negativa vira positiva.
            </Cabeca>
            <Osciloscopio {...tracoProps('retificada')} rotulo="retificada" />
          </li>
          <li className={s.etapa}>
            <Cabeca n={3} peca="capacitor" nome="Capacitor 47 µF / 16 V">
              Guarda a carga entre um pico e outro e estabiliza a tensão.
            </Cabeca>
            <Osciloscopio {...tracoProps('capacitor')} rotulo="no capacitor" />
          </li>
          <li className={`${s.etapa} ${s.etapaEsp}`}>
            <Cabeca n={4} peca="esp32" nome="ESP32, pino 34">
              Lê a tensão a cada 500 ms, converte e imprime na serial.
            </Cabeca>
            <MonitorSerial leituras={leituras} />
          </li>
        </ol>
      </div>

      <p className={l.srOnly} aria-live="polite">
        {anuncio}
      </p>
    </section>
  )
}

function Cabeca({
  n,
  peca,
  nome,
  children,
}: {
  n: number
  peca: 'piezo' | 'ponte' | 'capacitor' | 'esp32'
  nome: string
  children: string
}) {
  return (
    <div className={s.cabeca}>
      <span className={s.n} aria-hidden="true">
        {n}
      </span>
      <Simbolo peca={peca} className={s.simbolo} />
      <div className={s.cabecaTexto}>
        <h3 className={s.h3}>{nome}</h3>
        <p className={s.etapaTexto}>{children}</p>
      </div>
    </div>
  )
}
