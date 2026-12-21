import type { ReactNode } from 'react'
import s from './Janela.module.css'

interface JanelaProps {
  src: string
  alt: string
  /** Endereço fictício na barra, só para dizer em que tela estamos. */
  endereco: string
  className?: string
  /** Marcações por cima da tela (posicionadas em %). */
  children?: ReactNode
}

/** Janela de navegador simples, em CSS, em volta de um print do app (1600 × 1000). */
export default function Janela({ src, alt, endereco, className, children }: JanelaProps) {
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
      <div className={s.tela}>
        <img src={src} alt={alt} width="1600" height="1000" loading="lazy" decoding="async" />
        {children}
      </div>
    </div>
  )
}
