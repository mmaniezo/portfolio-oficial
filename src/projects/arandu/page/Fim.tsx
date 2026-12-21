import { useId } from 'react'
import { describeProject } from '../../describe'
import logo from '../assets/logo-dark.png'
import { EQUIPE, REPOS } from '../data/repos'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Fim.module.css'

/** Fim no verde do app: o nome, os ODS, a equipe, os repositórios e os vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.top}>
        <h2 id={titulo} className={s.title}>
          <img src={logo} alt="Arandu" width="600" height="134" loading="lazy" />
        </h2>
        <p className={s.word}>Do tupi: conhecimento, sabedoria.</p>
        <p className={s.ods}>
          Alinhado aos Objetivos de Desenvolvimento Sustentável 1, 2, 9 e 13 da ONU.
        </p>
      </div>

      <div className={s.columns}>
        <div>
          <h3 className={s.h3}>Equipe {meta.team}</h3>
          <p className={s.context}>{describeProject(meta)}</p>
          <ul className={s.team}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={s.h3}>Repositórios</h3>
          <ul className={s.repos}>
            {REPOS.map((repo) => (
              <li key={repo.url}>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  <span className={s.repoName}>{repo.nome}</span>
                  <span className={s.repoInfo}>
                    {repo.papel}, de {repo.dono}
                    {repo.doRafael && ' (repositório do Rafael)'}
                    <span className={l.srOnly}> (abre em nova aba)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
