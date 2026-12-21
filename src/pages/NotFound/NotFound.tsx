import BackLink from '../../components/BackLink'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1>Página não encontrada</h1>
      <BackLink />
    </main>
  )
}
