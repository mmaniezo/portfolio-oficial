import { useEffect, useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import poster from '../assets/ar-poster.webp'
import video from '../assets/ar.mp4'
import l from './layout.module.css'
import s from './VistoEmAR.module.css'

/**
 * A gravação real do app, num visor de câmera (sem moldura de celular). Toca sozinha só
 * enquanto está na tela e sem pedido de menos movimento; o botão pausa e retoma.
 */
export default function VistoEmAR() {
  const titulo = useId()
  const reduzido = usePrefersReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  // 'auto' segue a preferência de movimento; 'tocar' e 'pausar' são escolhas da pessoa.
  const [escolha, setEscolha] = useState<'auto' | 'tocar' | 'pausar'>('auto')
  const [emVista, setEmVista] = useState(false)
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const observador = new IntersectionObserver(([e]) => setEmVista(e.isIntersecting), {
      threshold: 0.35,
    })
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  // Com menos movimento, o vídeo fica no pôster até a pessoa pedir para tocar.
  const deveTocar = emVista && (escolha === 'tocar' || (escolha === 'auto' && !reduzido))

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (deveTocar) el.play().catch(() => setTocando(false))
    else el.pause()
  }, [deveTocar])

  // O clique é um gesto da pessoa: chamamos play() aqui mesmo. Assim o botão funciona
  // mesmo quando o navegador bloqueou o autoplay (economia de bateria ou de dados).
  function alternar() {
    const el = videoRef.current
    if (!el) return
    if (tocando) {
      setEscolha('pausar')
      el.pause()
    } else {
      setEscolha('tocar')
      el.play().catch(() => setTocando(false))
    }
  }

  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={`${l.visor} ${s.visor}`}>
        <video
          ref={videoRef}
          className={s.video}
          src={video}
          poster={poster}
          width="352"
          height="764"
          muted
          loop
          playsInline
          preload="metadata"
          aria-describedby={`${titulo}-legenda`}
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
        />
        <button
          type="button"
          className={s.controle}
          onClick={alternar}
          aria-label={tocando ? 'Pausar o vídeo' : 'Tocar o vídeo'}
        >
          {tocando ? <Pausa /> : <Tocar />}
        </button>
      </div>

      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Visto em AR.
        </h2>
        <p id={`${titulo}-legenda`} className={s.legenda}>
          Gravação do app Visitante: o ponto “Playground 1”, marcado num parquinho, visto em AR.
        </p>
        <p className={s.apoio}>
          A gravação mostra também os toques no pino, o prêmio sorteado ao sair da AR (um pacote de
          balas, Comum) e o resgate: o cadastro passa a mostrar “Prêmio já resgatado”.
        </p>
      </div>
    </section>
  )
}

function Pausa() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 4h3v12H6zM11 4h3v12h-3z" />
    </svg>
  )
}

function Tocar() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 3.5v13l10.5-6.5z" />
    </svg>
  )
}
