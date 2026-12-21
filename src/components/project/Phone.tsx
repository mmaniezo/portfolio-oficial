import type { CSSProperties } from 'react'
import styles from './Phone.module.css'

interface PhoneProps {
  /** Print da tela do app (proporção 780 × 1688). */
  src: string
  /** O que a tela mostra, para quem usa leitor de tela. */
  alt: string
  /** Largura do celular (qualquer medida CSS). Padrão: até 20rem. */
  width?: string
  className?: string
  /** Carrega já (true) só na tela que aparece ao abrir a página. */
  eager?: boolean
}

/**
 * Celular com a tela real do app. A moldura cresce junto com a largura,
 * então funciona igual em qualquer tamanho e com zoom.
 */
export default function Phone({ src, alt, width, className, eager = false }: PhoneProps) {
  const style = width ? ({ '--phone-w': width } as CSSProperties) : undefined
  return (
    <figure className={`${styles.phone} ${className ?? ''}`} style={style}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </figure>
  )
}
