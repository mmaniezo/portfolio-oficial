import type { Ref } from 'react'
import { TELA } from '../data/placa'
import type { Traco } from '../data/placa'
import s from './Osciloscopio.module.css'

interface Props {
  traco: Traco
  /** Nome curto escrito no canto da tela, para o traço não depender da cor. */
  rotulo: string
  /**
   * Pontos que o React escreve. Com animação, o valor não muda entre renders e o laço da placa
   * reescreve o atributo direto no DOM, sem passar pelo React (60 vezes por segundo).
   */
  pontos: string
  linhaRef?: Ref<SVGPolylineElement>
  /** Classe extra na tela (a versão pequena do resumo da placa muda a altura). */
  className?: string
}

const { largura, altura } = TELA
const VERTICAIS = Array.from({ length: 9 }, (_, i) => ((i + 1) * largura) / 10)
const HORIZONTAIS = [0.25, 0.5, 0.75].map((f) => f * altura)

/** Telinha de osciloscópio: grade, linha do zero e o traço amarelo. */
export default function Osciloscopio({ traco, rotulo, pontos, linhaRef, className }: Props) {
  // CA tem zero no meio (sobe e desce); as outras ficam acima do zero, embaixo.
  const zero = traco === 'ca' ? altura / 2 : altura - 6
  return (
    <div className={className ? `${s.tela} ${className}` : s.tela}>
      <svg
        viewBox={`0 0 ${largura} ${altura}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {VERTICAIS.map((x) => (
          <line key={x} className={s.grade} x1={x} x2={x} y1="0" y2={altura} />
        ))}
        {HORIZONTAIS.map((y) => (
          <line key={y} className={s.grade} x1="0" x2={largura} y1={y} y2={y} />
        ))}
        <line className={s.zero} x1="0" x2={largura} y1={zero} y2={zero} />
        <polyline
          ref={linhaRef}
          className={s.traco}
          points={pontos}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className={s.rotulo} aria-hidden="true">
        {rotulo}
      </span>
    </div>
  )
}
