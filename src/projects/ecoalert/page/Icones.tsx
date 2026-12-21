import type { Nivel } from '../data/risco'

/* Ícones desenhados a partir das telas do app. Todos decorativos: o texto ao lado diz o mesmo. */

type Props = { className?: string }

/** O sino do cabeçalho do app, com o contador vermelho. */
export function Sino({ className, contador }: Props & { contador?: number }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        d="M24 6c-7 0-12 5.4-12 12.6v8.6L8 33.5v2h32v-2l-4-6.3v-8.6C36 11.4 31 6 24 6Z"
        fill="#fff"
      />
      <path d="M19 38.5a5 5 0 0 0 10 0Z" fill="#fff" />
      {contador !== undefined && (
        <>
          <circle cx="36" cy="11" r="9.5" fill="#d42020" />
          <text
            x="36"
            y="15.2"
            textAnchor="middle"
            fill="#fff"
            fontFamily="Arial, sans-serif"
            fontSize="12.5"
          >
            {contador}
          </text>
        </>
      )}
    </svg>
  )
}

/** O envelope das notificações. */
export function Envelope({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    >
      <rect x="1.5" y="1.5" width="29" height="21" rx="2.5" />
      <path d="m2.5 3 13.5 10.5L29.5 3" />
    </svg>
  )
}

/** Os três raios que saem do megafone do logo. */
export function Raios({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 60"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M14 4 26 8l-8 3 12 5" />
      <path d="m30 22 13-3-6 6 14 1" />
      <path d="m27 38 11 4-7 3 13 8" />
    </svg>
  )
}

/**
 * Nível de risco como forma, não só cor: uma, duas ou três barras subindo
 * (BAIXO, MÉDIO, ALTO). As apagadas ficam só com o contorno.
 */
export function Barras({ nivel, className }: Props & { nivel: Nivel }) {
  const acesas = nivel === 'ALTO' ? 3 : nivel === 'MÉDIO' ? 2 : 1
  return (
    <svg className={className} viewBox="0 0 54 48" aria-hidden="true" focusable="false">
      {[0, 1, 2].map((i) => {
        const h = 16 + i * 14
        return (
          <rect
            key={i}
            x={2 + i * 18}
            y={46 - h}
            width="14"
            height={h}
            rx="2.5"
            fill={i < acesas ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeOpacity={i < acesas ? 1 : 0.45}
          />
        )
      })}
    </svg>
  )
}

/** Seta do fluxo da denúncia (gira para baixo quando as telas empilham). */
export function Seta({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h56M48 3l11 9-11 9" />
    </svg>
  )
}

/** Triângulo de "play" do link do vídeo. */
export function Play({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 4.5v15l12.5-7.5Z" fill="currentColor" />
    </svg>
  )
}
