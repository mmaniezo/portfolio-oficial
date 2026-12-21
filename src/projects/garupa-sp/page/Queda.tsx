import { useEffect, useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import sos from '../assets/page/sos.webp'
import Hora from './Hora'
import l from './layout.module.css'
import s from './Queda.module.css'
import { useEmVista } from './useEmVista'

/** A contagem do app (src/app/queda.tsx): 30 s até o SOS sair sozinho. */
const TOTAL = 30
const R = 106
const CIRC = 2 * Math.PI * R

type Estado = 'parada' | 'contando' | 'cancelada' | 'enviada'

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function Alarme() {
  return (
    <svg className={s.bell} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10h3l5-4v12l-5-4H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  )
}

/**
 * "Você caiu?": a tela vermelha do app, de verdade. Quando a seção fica bem visível, a
 * contagem desce de 30; tocar em qualquer lugar ou em "Estou bem" cancela. Com "reduzir
 * movimento", nada começa sozinho. O leitor de tela ouve só o começo e o fim.
 */
export default function Queda() {
  const reduzido = usePrefersReducedMotion()
  const [ref, emVista] = useEmVista<HTMLElement>(0.6)
  const [estado, setEstado] = useState<Estado>('parada')
  const [restante, setRestante] = useState(TOTAL)
  const comecou = useRef(false)
  const focar = useRef<'resultado' | 'contagem' | null>(null)
  const botaoDeNovo = useRef<HTMLButtonElement>(null)
  const botaoOk = useRef<HTMLButtonElement>(null)
  const titulo = useId()

  // Chegou a zero sem resposta: o SOS sai (derivado, sem estado a mais).
  const fase: Estado = estado === 'contando' && restante === 0 ? 'enviada' : estado
  // O leitor de tela ouve só o começo e o fim, nunca cada segundo.
  const aviso = {
    parada: '',
    contando: `A contagem começou: ${TOTAL} segundos para o SOS.`,
    cancelada: 'Contagem cancelada. Seguimos de olho.',
    enviada: 'Sem resposta em 30 segundos: SOS enviado.',
  }[fase]

  function comecar() {
    setRestante(TOTAL)
    setEstado('contando')
  }

  function cancelar() {
    if (fase !== 'contando' && fase !== 'parada') return
    focar.current = 'resultado'
    setEstado('cancelada')
  }

  function verDeNovo() {
    focar.current = 'contagem'
    comecar()
  }

  // Começa sozinha uma vez, quando a seção fica bem visível (sem "reduzir movimento").
  useEffect(() => {
    if (emVista && !reduzido && !comecou.current) {
      comecou.current = true
      comecar()
    }
  }, [emVista, reduzido])

  // Um segundo por vez, só enquanto a seção está na tela: saiu, o relógio para.
  useEffect(() => {
    if (fase !== 'contando' || !emVista) return
    const id = window.setInterval(() => setRestante((r) => Math.max(0, r - 1)), 1000)
    return () => window.clearInterval(id)
  }, [fase, emVista])

  // Quem usa o teclado não perde o lugar: o foco vai para o botão que fica na tela.
  useEffect(() => {
    // Se o "Estou bem" sumiu com o foco nele (o SOS saiu), o foco passa para o próximo botão.
    const perdido = fase === 'enviada' && document.activeElement === document.body
    if (focar.current === 'resultado' || perdido)
      botaoDeNovo.current?.focus({ preventScroll: true })
    if (focar.current === 'contagem') botaoOk.current?.focus({ preventScroll: true })
    focar.current = null
  }, [fase])

  const vermelho = fase === 'parada' || fase === 'contando'

  return (
    <section ref={ref} className={s.queda} data-estado={fase} aria-labelledby={titulo}>
      {vermelho && (
        // A tela inteira cancela, como no app. No teclado, o caminho é o "Estou bem".
        <button
          type="button"
          className={s.area}
          tabIndex={-1}
          aria-label="Cancelar a contagem (tocar em qualquer lugar da tela)"
          onClick={cancelar}
        />
      )}

      <div className={`${l.moment} ${s.marco}`}>
        <Hora h="15:06" />
      </div>

      {vermelho ? (
        <div className={s.screen}>
          <p className={s.selo} data-ligado={fase === 'contando' || undefined}>
            <Alarme />
            Alarme tocando
          </p>
          <h2 id={titulo} className={s.title}>
            Você caiu?
          </h2>
          <p className={s.text}>Se não responder, avisamos seu contato e registramos o SOS.</p>

          <div
            className={s.ring}
            role="timer"
            aria-label={`Faltam ${restante} segundos para o SOS`}
          >
            <span className={s.onda} aria-hidden="true" />
            <span className={s.onda} aria-hidden="true" />
            <svg viewBox="0 0 236 236" aria-hidden="true">
              <circle className={s.track} cx="118" cy="118" r={R} />
              <circle
                className={s.arc}
                cx="118"
                cy="118"
                r={R}
                strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - restante / TOTAL)}
                transform="rotate(-90 118 118)"
              />
            </svg>
            <p className={s.count} aria-hidden="true">
              <span key={restante} className={s.num}>
                {restante}
              </span>
              <span className={s.unit}>segundos</span>
            </p>
          </div>

          <div className={s.actions}>
            <button ref={botaoOk} type="button" className={s.ok} onClick={cancelar}>
              <Check className={s.okIcon} />
              Estou bem
            </button>
            <p className={s.hint}>Ou toque em qualquer lugar da tela</p>
            {fase === 'parada' && (
              // Este botão some ao começar: o foco vai para o "Estou bem", que fica.
              <button type="button" className={s.start} onClick={verDeNovo}>
                Ver a contagem
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={s.result}>
          {fase === 'cancelada' ? (
            <>
              <span className={s.safe} aria-hidden="true">
                <Check />
              </span>
              <h2 id={titulo} className={s.resultTitle}>
                Que bom que você está bem.
              </h2>
              <p className={s.text}>Contagem cancelada. Seguimos de olho.</p>
            </>
          ) : (
            <>
              <h2 id={titulo} className={s.resultTitle}>
                Sem resposta, o SOS sai sozinho.
              </h2>
              <p className={s.text}>O contato recebe um SMS e um link para acompanhar.</p>
              {/* Recorte acima da prévia do SMS: ela é resumida e com acentos; o texto real vem
                  na próxima seção. */}
              <img
                className={s.sosCard}
                src={sos}
                alt="Tela do app depois da contagem: “SOS enviado, às 15:06, queda detectada”, com posição e horário registrados, o SMS para Ana (irmã) ainda por enviar, o SOS registrado na API e o botão “Enviar SMS para Ana (irmã)”."
                width="780"
                height="880"
                loading="lazy"
              />
            </>
          )}
          <button ref={botaoDeNovo} type="button" className={s.again} onClick={verDeNovo}>
            Ver a contagem de novo
          </button>
        </div>
      )}

      <p className={l.srOnly} aria-live="polite">
        {aviso}
      </p>
    </section>
  )
}
