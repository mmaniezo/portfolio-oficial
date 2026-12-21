/*
 * Os ícones dos cartões do app, redesenhados em SVG simples: a moeda dos créditos
 * (bi-coin), o raio da bateria (fa-bolt), o check do PRO e o cadeado da opção cara.
 * Todos decorativos: o texto ao lado diz o que é.
 */

interface IconeProps {
  className?: string
}

export function Moeda({ className }: IconeProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M8 5.6v4.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function Raio({ className }: IconeProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M9.6 1 3 9.2h4.1L6.2 15l6.8-8.4H8.8z" fill="currentColor" />
    </svg>
  )
}

export function Check({ className }: IconeProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M2.5 8.6 6.2 12.2 13.5 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Cadeado({ className }: IconeProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="3" y="7" width="10" height="7.5" rx="1.4" fill="currentColor" />
      <path
        d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}
