/*
 * Símbolos de esquema elétrico de cada etapa, desenhados no traço de um diagrama de circuito.
 * Decorativos: o nome da peça sempre vem escrito ao lado.
 */
type Peca = 'piezo' | 'ponte' | 'capacitor' | 'esp32'

export default function Simbolo({ peca, className }: { peca: Peca; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 32"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {peca === 'piezo' ? (
        <>
          {/* Cristal entre duas placas */}
          <path d="M2 16h12M34 16h12M14 6v20M34 6v20" />
          <rect x="18" y="9" width="12" height="14" />
        </>
      ) : null}
      {peca === 'ponte' ? (
        <>
          {/* Losango de quatro diodos, com um diodo marcado em cada lado */}
          <path d="M24 3 41 16 24 29 7 16Z" />
          <path d="m13 9 4 3-4 2m4-5v5M35 9l-4 3 4 2m-4-5v5" strokeWidth="1.6" />
          <path d="M2 16h5M41 16h5" />
        </>
      ) : null}
      {peca === 'capacitor' ? (
        <>
          {/* Capacitor eletrolítico: uma placa reta, uma curva e o sinal de + */}
          <path d="M2 16h18M20 6v20M32 16h14M30 6c-3 3-4 6-4 10s1 7 4 10" />
          <path d="M12 7v6M9 10h6" strokeWidth="1.6" />
        </>
      ) : null}
      {peca === 'esp32' ? (
        <>
          {/* Chip com pinos dos dois lados */}
          <rect x="12" y="4" width="24" height="24" rx="2" />
          <path d="M6 9h6M6 16h6M6 23h6M36 9h6M36 16h6M36 23h6" />
          <path d="M19 12h10v8H19z" strokeWidth="1.6" />
        </>
      ) : null}
    </svg>
  )
}
