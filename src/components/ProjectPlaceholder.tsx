import { describeProject, themeVars } from '../projects/describe'
import type { ProjectMeta } from '../projects/types'
import BackLink from './BackLink'
import styles from './ProjectPlaceholder.module.css'

/** Página provisória de um projeto, até ele ganhar o design exclusivo dele. */
export default function ProjectPlaceholder({ meta }: { meta: ProjectMeta }) {
  return (
    <main className={styles.page} style={themeVars(meta)}>
      <BackLink to={`/#projeto-${meta.slug}`} />
      <header className={styles.header}>
        {meta.logo && <img className={styles.logo} src={meta.logo} alt="" />}
        <p className={styles.kicker}>{describeProject(meta)}</p>
        <h1 className={styles.title}>{meta.name}</h1>
        <p className={styles.tagline}>{meta.tagline}</p>
        {meta.highlight && <p className={styles.highlight}>{meta.highlight}</p>}
        {meta.team && <p className={styles.kicker}>Feito pela {meta.team}</p>}
      </header>

      <ul className={styles.links}>
        {meta.site && (
          <li>
            <a href={meta.site} target="_blank" rel="noreferrer">
              Ver o site do projeto
            </a>
          </li>
        )}
        {meta.repos.map((repo) => (
          <li key={repo}>
            <a href={repo} target="_blank" rel="noreferrer">
              {repo.replace('https://github.com/', '')}
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
