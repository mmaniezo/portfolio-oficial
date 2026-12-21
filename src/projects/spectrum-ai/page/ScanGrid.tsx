import styles from './ScanGrid.module.css'

/**
 * A malha dos cabeçalhos escuros do app (ScanGrid em Spectrum.tsx): linhas a 7%
 * e, com `arcs`, quatro arcos a 16% saindo do canto superior direito
 * ("o sinal saindo, as fontes respondendo").
 */
export default function ScanGrid({ arcs = false }: { arcs?: boolean }) {
  return (
    <div className={styles.grid} aria-hidden="true">
      {arcs && (
        <svg className={styles.arcs} viewBox="0 0 600 600" fill="none">
          {[150, 260, 370, 480].map((r, i) => (
            <circle
              key={r}
              cx="600"
              cy="0"
              r={r}
              stroke="#fff"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              opacity={1 - i * 0.22}
            />
          ))}
        </svg>
      )}
    </div>
  )
}
