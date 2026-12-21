import { useId, useMemo } from 'react'
import type { Lavoura } from '../data/lavouras'
import s from './NdviMapa.module.css'

const GRID = 12

/** Mesmo sorteio com semente do NdviMap.tsx do app: a lavoura sempre ganha o mesmo mosaico. */
function hashSeed(texto: string): number {
  let h = 2166136261
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** As cinco cores do app, de "menos vigor" a "mais vigor". */
const ESCALA = ['#c0392b', '#e05a3a', '#f2b705', '#9ccb5a', '#3fa85c']

function cor(v: number): string {
  if (v < 0.35) return ESCALA[0]
  if (v < 0.45) return ESCALA[1]
  if (v < 0.55) return ESCALA[2]
  if (v < 0.68) return ESCALA[3]
  return ESCALA[4]
}

/**
 * Mapa de vigor da propriedade, como o do app: uma grade 12 × 12 recortada pelo polígono.
 * Sem o print do Google Maps: o fundo é um campo desenhado, com uma estrada de terra.
 * Ao trocar de lavoura, as células mudam de cor numa varredura diagonal (só CSS).
 */
export default function NdviMapa({ lavoura }: { lavoura: Lavoura }) {
  const clip = useId()
  const pontos = lavoura.poligono.map(([x, y]) => `${x},${y}`).join(' ')

  const celulas = useMemo(() => {
    const rng = mulberry32(hashSeed(lavoura.id))
    const lista: { x: number; y: number; cor: string; atraso: number }[] = []
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const v = Math.min(1, Math.max(0, lavoura.ndvi + (rng() - 0.5) * 0.3))
        lista.push({ x: gx, y: gy, cor: cor(v), atraso: (gx + gy) * 18 })
      }
    }
    return lista
  }, [lavoura])

  const lado = 100 / GRID

  return (
    <figure className={s.mapa}>
      <div className={s.frame}>
        {/* A grade vai de 0 a 100; a vista é 4:3 como a moldura, então sobra campo dos lados. */}
        <svg viewBox="-16.67 0 133.33 100" className={s.svg} aria-hidden="true">
          {/* Campo em volta: estrada de terra e divisas de pasto, de borda a borda. */}
          <path className={s.road} d="M-20 82 C 0 66, 30 96, 58 92 S 96 70, 120 74" />
          <path
            className={s.fence}
            d="M-20 30 L 30 4 M 70 -2 L 120 40 M 92 104 L 120 84 M -20 96 L 6 104"
          />
          <defs>
            <clipPath id={clip}>
              <polygon points={pontos} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clip})`}>
            {celulas.map((c) => (
              <rect
                key={`${c.x}-${c.y}`}
                className={s.cell}
                x={c.x * lado}
                y={c.y * lado}
                width={lado + 0.3}
                height={lado + 0.3}
                style={{ fill: c.cor, transitionDelay: `${c.atraso}ms` }}
              />
            ))}
          </g>
          <polygon className={s.outline} points={pontos} />
        </svg>
      </div>
      {/* O rótulo fica fora do desenho: em tela estreita ele cobria o contorno. */}
      <figcaption className={s.caption}>
        <span className={s.tag}>Mapa NDVI simulado</span>
        <span className={s.legend}>
          <span>Menos vigor</span>
          <span className={s.bar} aria-hidden="true">
            {ESCALA.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </span>
          <span>Mais vigor</span>
        </span>
      </figcaption>
    </figure>
  )
}
