import type { Risco } from '../data/lavouras'

/**
 * Símbolo de cada risco, como os ícones do app: círculo com visto (baixo), triângulo com
 * exclamação (moderado) e octógono com exclamação (alto). A forma diz o risco sem a cor.
 */
export function IconeRisco({ risco, className }: { risco: Risco; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {risco === 'baixo' && (
        <>
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path
            d="m7.5 12.3 3 3 6-6.3"
            fill="none"
            stroke="var(--icone-fundo, #fff)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {risco === 'moderado' && (
        <>
          <path d="M12 2.5 22.5 21h-21z" fill="currentColor" strokeLinejoin="round" />
          <path
            d="M12 9v5.5"
            stroke="var(--icone-fundo, #fff)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="17.6" r="1.4" fill="var(--icone-fundo, #fff)" />
        </>
      )}
      {risco === 'alto' && (
        <>
          <path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z" fill="currentColor" />
          <path
            d="M12 6.8v6.4"
            stroke="var(--icone-fundo, #fff)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="16.8" r="1.4" fill="var(--icone-fundo, #fff)" />
        </>
      )}
    </svg>
  )
}
