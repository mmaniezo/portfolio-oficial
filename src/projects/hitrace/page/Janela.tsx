import type { CSSProperties } from 'react'
import s from './Janela.module.css'

/** Um retângulo do print, em pixels do arquivo original. */
export interface Recorte {
  x: number
  y: number
  largura: number
  altura: number
}

interface JanelaProps {
  src: string
  alt: string
  /** Endereço da tela no app publicado, na barra da janela. */
  endereco: string
  /** Tamanho do print (os do app publicado têm 1440 × 900). */
  largura?: number
  altura?: number
  /** Mostra só este pedaço do print (para deixar de fora o que não é do app). */
  recorte?: Recorte
  eager?: boolean
  className?: string
}

/** Janela de navegador simples, em CSS, em volta de um print do app publicado. */
export default function Janela({
  src,
  alt,
  endereco,
  largura = 1440,
  altura = 900,
  recorte,
  eager = false,
  className,
}: JanelaProps) {
  return (
    <div className={`${s.janela} ${className ?? ''}`}>
      <div className={s.barra} aria-hidden="true">
        <span className={s.bolinhas}>
          <span />
          <span />
          <span />
        </span>
        <span className={s.endereco}>{endereco}</span>
      </div>
      <div
        className={recorte ? s.recorte : undefined}
        style={
          recorte &&
          ({
            '--rx': recorte.x,
            '--ry': recorte.y,
            '--rl': recorte.largura,
            '--ra': recorte.altura,
            '--l': largura,
          } as CSSProperties)
        }
      >
        <img
          src={src}
          alt={alt}
          width={largura}
          height={altura}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
        />
      </div>
    </div>
  )
}
