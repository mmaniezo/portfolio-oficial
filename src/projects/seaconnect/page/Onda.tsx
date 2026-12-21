/**
 * A linha d'água entre uma seção e a próxima: uma onda preenchida com a cor de baixo
 * (`currentColor`). Ocupa a largura toda e estica só na horizontal.
 */
export default function Onda({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 44 C 120 14, 240 14, 360 44 S 600 74, 720 44 S 960 14, 1080 44 S 1320 74, 1440 44 L 1440 80 L 0 80 Z"
        fill="currentColor"
      />
    </svg>
  )
}
