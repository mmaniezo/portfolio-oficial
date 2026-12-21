import { Link } from 'react-router'
import styles from './BackLink.module.css'

/** Volta à Home. Com `to`, volta direto para a seção do projeto. */
export default function BackLink({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className={styles.link}>
      Voltar ao portfólio
    </Link>
  )
}
