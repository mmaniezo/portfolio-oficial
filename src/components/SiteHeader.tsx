import styles from './SiteHeader.module.css'

/**
 * Cabeçalho fixo da Home. Inverte a cor sozinho para ficar legível sobre o fundo.
 * Some enquanto uma vitrine ocupa a tela (`hidden`), que traz a própria barra.
 */
export default function SiteHeader({ hidden = false }: { hidden?: boolean }) {
  return (
    <header className={styles.header} data-hidden={hidden || undefined} inert={hidden}>
      <a href="#inicio" className={styles.mark} aria-label="Início">
        RM
      </a>
      <nav className={styles.nav} aria-label="Seções">
        <a href="#projetos">Projetos</a>
        <a href="#experiencia">Experiência</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}
