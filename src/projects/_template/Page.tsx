import BackLink from '../../components/BackLink'
import styles from './Page.module.css'

export default function Page() {
  return (
    <main className={styles.page}>
      <BackLink />
      <h1 className={styles.title}>Nome do projeto</h1>
      <p>Cada projeto tem a própria página, com fontes, cores e layout próprios.</p>
    </main>
  )
}
