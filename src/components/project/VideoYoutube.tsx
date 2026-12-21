import { useState } from 'react'
import s from './VideoYoutube.module.css'

interface Props {
  /** O id do vídeo no YouTube (o que vem depois de watch?v=). */
  id: string
  /** Título do vídeo, como está no canal. Vira o nome do botão e do player. */
  title: string
  /** Duração por extenso, mostrada no canto da capa (ex.: "3 min 28 s"). */
  duration?: string
  className?: string
}

/**
 * Vídeo do YouTube que só carrega o player quando a pessoa clica.
 * Até lá é só a capa do próprio vídeo: a página não baixa o player nem cria cookies do YouTube
 * (o player usa o domínio youtube-nocookie). As cores vêm da página, por currentColor e
 * pelas variáveis --video-accent e --video-on-accent.
 */
export default function VideoYoutube({ id, title, duration, className }: Props) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`${s.video} ${className ?? ''}`}>
      {playing ? (
        <iframe
          className={s.frame}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className={s.capa} onClick={() => setPlaying(true)}>
          <img
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=""
            loading="lazy"
            width="1280"
            height="720"
          />
          <span className={s.play} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
          <span className={s.rotulo}>
            <span className={s.srOnly}>Assistir no player do YouTube: </span>
            {title}
            {duration && <span className={s.duracao}>{duration}</span>}
          </span>
        </button>
      )}
    </div>
  )
}
