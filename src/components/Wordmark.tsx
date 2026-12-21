import styles from './Wordmark.module.css'

/** Logo em texto na fonte do projeto: a primeira parte na cor de destaque. */
export default function Wordmark({
  parts,
  className = '',
}: {
  parts: [string, string]
  className?: string
}) {
  return (
    <span className={`${styles.wordmark} ${className}`}>
      <span className={styles.lead}>{parts[0]}</span>
      {parts[1]}
    </span>
  )
}
