import type { CSSProperties } from 'react'
import styles from './Bars.module.css'

interface BarsProps {
  /** Quantas das três barras ficam acesas (3 Oficial, 2 Review, 1 Estimado, 0 nenhuma). */
  lit: number
  /** Cor das barras acesas. */
  color: string
  className?: string
}

/**
 * O indicador de intensidade do app (ConfidenceBars): três barras de altura crescente.
 * Decorativo: quem usa leitor de tela recebe o nome da procedência em texto ao lado.
 */
export default function Bars({ lit, color, className }: BarsProps) {
  return (
    <span
      className={`${styles.bars} ${className ?? ''}`}
      style={{ '--lit': color } as CSSProperties}
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <i key={i} data-on={i < lit || undefined} />
      ))}
    </span>
  )
}
