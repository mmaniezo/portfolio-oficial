import { PLACA } from '../data/placa'
import s from './PlacaDesenho.module.css'

/*
 * A caixa de papelão vista de cima, com os 15 piezos colados dentro: 3 fileiras de 5, ligados
 * em paralelo (todo fio vermelho num barramento, todo fio preto no outro). Cada disco é como
 * os piezos de 27 mm à venda: latão por fora, cerâmica branca e o eletrodo prateado no meio.
 * Coordenadas no viewBox 0 0 220 160.
 */
const COLUNAS = Array.from({ length: PLACA.porFileira }, (_, i) => 32 + i * 36)
const FILEIRAS = Array.from({ length: PLACA.fileiras }, (_, i) => 36 + i * 44)
const R = 14

export default function PlacaDesenho({ className }: { className?: string }) {
  return (
    <svg
      className={`${s.svg} ${className ?? ''}`}
      viewBox="0 0 220 160"
      aria-hidden="true"
      focusable="false"
    >
      {/* Caixa: fundo de papelão com as ondulações do papel bem de leve. */}
      <rect className={s.caixa} x="2" y="2" width="216" height="156" rx="5" />
      {Array.from({ length: 13 }, (_, i) => (
        <line
          key={i}
          className={s.ondulacao}
          x1="6"
          x2="214"
          y1={12 + i * 11.5}
          y2={12 + i * 11.5}
        />
      ))}
      <rect className={s.borda} x="7" y="7" width="206" height="146" rx="3" />

      {/* Barramentos: vermelho (+) acima de cada fileira, preto (−) abaixo. */}
      {FILEIRAS.map((y) => (
        <g key={y}>
          <line className={s.fioVermelho} x1={COLUNAS[0] - 6} x2="200" y1={y - 19} y2={y - 19} />
          <line className={s.fioPreto} x1={COLUNAS[0] - 12} x2="192" y1={y + 19} y2={y + 19} />
        </g>
      ))}
      {/* Os barramentos das três fileiras se juntam e saem da caixa pela direita. */}
      <line className={s.fioVermelho} x1="200" x2="200" y1={FILEIRAS[0] - 19} y2="74" />
      <line className={s.fioPreto} x1="192" x2="192" y1={FILEIRAS[0] + 19} y2="86" />
      <line className={s.fioPreto} x1="192" x2="192" y1="86" y2={FILEIRAS[2] + 19} />
      <line className={s.fioVermelho} x1="200" x2="200" y1="74" y2={FILEIRAS[2] - 19} />
      <path className={s.fioVermelho} d="M200 74 H222" />
      <path className={s.fioPreto} d="M192 86 H222" />
      <circle className={s.solda} cx="200" cy="74" r="1.6" />
      <circle className={s.solda} cx="192" cy="86" r="1.6" />

      {FILEIRAS.map((y) =>
        COLUNAS.map((x) => (
          <g key={`${x}-${y}`}>
            {/* Fios do disco: do eletrodo ao barramento vermelho, da borda ao preto. */}
            <path className={s.fioVermelho} d={`M${x + 3} ${y - 3} L${x + 6} ${y - 19}`} />
            <path className={s.fioPreto} d={`M${x - 11} ${y + 8} L${x - 12} ${y + 19}`} />
            <circle className={s.solda} cx={x + 6} cy={y - 19} r="1.4" />
            <circle className={s.solda} cx={x - 12} cy={y + 19} r="1.4" />
            <g className={s.disco}>
              <circle className={s.anel} cx={x} cy={y} r={R + 5} />
              <circle className={s.latao} cx={x} cy={y} r={R} />
              <circle className={s.ceramica} cx={x} cy={y} r={R * 0.7} />
              <circle className={s.eletrodo} cx={x} cy={y} r={R * 0.58} />
            </g>
          </g>
        )),
      )}

      {/* A sola do pé, que aparece enquanto alguém pisa. */}
      <g className={s.pe}>
        <path d="M96 30c-14 2-20 18-20 34 0 14 4 22 8 30 3 6 2 12 10 14 9 2 13-5 14-14 1-10 6-18 6-32 0-20-6-34-18-32Z" />
        <path d="M88 116c-7 1-10 7-9 15 1 9 6 15 14 14 8-1 11-8 10-16-1-8-7-14-15-13Z" />
      </g>
    </svg>
  )
}
