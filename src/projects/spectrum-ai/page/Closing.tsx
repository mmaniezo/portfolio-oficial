import { describeProject } from '../../describe'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import { STACKS, TEAM } from '../data/content'
import ScanGrid from './ScanGrid'
import shared from './shared.module.css'
import styles from './Closing.module.css'

/** "dono/repo" a partir da URL do GitHub. */
function parseRepo(url: string) {
  const [owner = '', name = ''] = url.replace('https://github.com/', '').split('/')
  return { owner, name }
}

/**
 * Fim: quem fez, os repositórios no formato da lista "Fontes consultadas" do app
 * e a navegação para os projetos vizinhos.
 */
export default function Closing() {
  return (
    <section className={`${shared.lab} ${styles.closing}`} aria-labelledby="fim-titulo">
      <ScanGrid arcs />
      <div className={`${shared.wrap} ${styles.inner}`}>
        <div className={styles.credits}>
          <p className={styles.context}>
            {describeProject(meta)}
            {meta.partner && <img src={meta.partner.logo} alt="" />}
          </p>
          <h2 id="fim-titulo" className={shared.h2}>
            Feito pela {meta.team}
          </h2>
          <ul className={styles.team}>
            {TEAM.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <div className={styles.sources}>
          <h3 className={styles.sourcesTitle}>Repositórios</h3>
          <ul className={styles.repos}>
            {meta.repos.map((url) => {
              const { owner, name } = parseRepo(url)
              const info = STACKS[name]
              return (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer" className={styles.repo}>
                    <span className={styles.repoName}>{name}</span>
                    <span className={styles.repoOwner}>
                      github.com/{owner}
                      <span className={shared.srOnly}> (abre em nova aba)</span>
                    </span>
                    {info && (
                      <span className={styles.repoInfo}>
                        {info.role}. <span className={styles.stack}>{info.stack}</span>
                      </span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className={styles.pager}>
          <ProjectNav slug={meta.slug} />
        </div>
      </div>
    </section>
  )
}
