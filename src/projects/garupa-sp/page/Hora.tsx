import l from './layout.module.css'

/**
 * Horário de um momento do turno, na margem (ilustrativo, coerente com os prints:
 * turno "Dia útil, 12h–16h" e SOS "Às 15:06"). Vai dentro de um bloco `.moment`.
 */
export default function Hora({ h }: { h: string }) {
  return (
    <p className={l.time}>
      <span className={l.dot} aria-hidden="true" />
      <time dateTime={h}>{h}</time>
    </p>
  )
}
