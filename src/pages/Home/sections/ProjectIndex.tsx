import { useEffect, useState, type CSSProperties, type KeyboardEvent } from 'react'
import Wordmark from '../../../components/Wordmark'
import { experiences, type Experience } from '../../../data/experience'
import { describeShort, themeVars } from '../../../projects/describe'
import { projects } from '../../../projects/registry'
import type { ProjectMeta } from '../../../projects/types'
import styles from './ProjectIndex.module.css'

type Tab = 'projetos' | 'experiencia'

const years = [...new Set(projects.map(({ meta }) => meta.year))]

/** O pedaço do projeto que aparece no cartão: a foto, a tela do app ou do site, ou a marca. */
function Preview({ meta }: { meta: ProjectMeta }) {
  const { media } = meta
  return (
    <>
      {meta.cover && <img className={styles.cover} src={meta.cover} alt="" loading="lazy" />}
      {media?.kind === 'phone' && (
        <span className={styles.peekPhone}>
          <img src={media.screens[0]} alt="" loading="lazy" />
        </span>
      )}
      {media?.kind === 'browser' && (
        <span className={styles.peekBrowser}>
          <img src={media.screens[0]} alt="" loading="lazy" />
        </span>
      )}
      {media?.kind === 'browser' && media.overlay && (
        <img className={styles.peekOverlay} src={media.overlay} alt="" loading="lazy" />
      )}
      {!media && !meta.cover && (
        <span className={styles.peekMark}>
          {meta.symbol || meta.logo ? (
            <img src={meta.symbol ?? meta.logo} alt="" />
          ) : meta.wordmark ? (
            <Wordmark parts={meta.wordmark} className={styles.peekWordmark} />
          ) : null}
        </span>
      )}
    </>
  )
}

function ProjectCard({ meta }: { meta: ProjectMeta }) {
  // A marca pequena no canto só aparece quando ela não é a própria prévia.
  const cornerMark = (meta.media || meta.cover) && (meta.symbol ?? meta.logo)
  return (
    <a href={`#projeto-${meta.slug}`} className={styles.card} style={themeVars(meta)}>
      <span className={styles.poster}>
        <Preview meta={meta} />
        {cornerMark && <img className={styles.cornerMark} src={cornerMark} alt="" />}
        {meta.highlight && <span className={styles.highlight}>{meta.highlight}</span>}
      </span>
      <span className={styles.name}>{meta.name}</span>
      <span className={styles.info}>{describeShort(meta)}</span>
    </a>
  )
}

function ExperienceCard({ item }: { item: Experience }) {
  const vars = { '--p-bg': item.theme.background, '--p-fg': item.theme.foreground } as CSSProperties
  return (
    <div className={styles.card} style={vars}>
      <span className={styles.poster}>
        <span className={styles.peekMark}>
          <img src={item.logo} alt="" />
        </span>
      </span>
      <span className={styles.name}>{item.company}</span>
      <span className={styles.info}>{item.role}</span>
    </div>
  )
}

/**
 * Índice com duas abas: Projetos (uma linha por ano, com a equipe) e Experiência.
 * Cada cartão de projeto leva à vitrine dele, logo abaixo.
 */
export default function ProjectIndex() {
  const [tab, setTab] = useState<Tab>(() =>
    window.location.hash === '#experiencia' ? 'experiencia' : 'projetos',
  )

  // O link "Experiência" do cabeçalho abre direto essa aba.
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#experiencia') setTab('experiencia')
      if (window.location.hash === '#projetos') setTab('projetos')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // O endereço acompanha a aba, sem rolar a página: assim o link do cabeçalho volta a funcionar
  // depois de uma troca pelo clique, porque o hash deixa de ser igual ao dele.
  const choose = (next: Tab) => {
    setTab(next)
    history.replaceState(null, '', `#${next}`)
  }

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const order: Tab[] = ['projetos', 'experiencia']
    const at = order.indexOf(tab)
    const target =
      event.key === 'ArrowLeft' || event.key === 'Home'
        ? 0
        : event.key === 'ArrowRight' || event.key === 'End'
          ? order.length - 1
          : null
    if (target === null || target === at) return
    event.preventDefault()
    const next = order[target]
    choose(next)
    document.getElementById(next === 'projetos' ? 'aba-projetos' : 'experiencia')?.focus()
  }

  return (
    <section id="projetos" className={styles.index} aria-label="Projetos e experiência">
      {/* Abas no padrão do WAI-ARIA: setas, Home e End trocam a aba; só a ativa entra no Tab. */}
      <div className={styles.tabs} role="tablist" onKeyDown={onTabKey}>
        <button
          type="button"
          role="tab"
          id="aba-projetos"
          aria-selected={tab === 'projetos'}
          aria-controls={tab === 'projetos' ? 'painel-projetos' : undefined}
          tabIndex={tab === 'projetos' ? 0 : -1}
          className={styles.tab}
          onClick={() => choose('projetos')}
        >
          Projetos
        </button>
        <button
          type="button"
          role="tab"
          id="experiencia"
          aria-selected={tab === 'experiencia'}
          aria-controls={tab === 'experiencia' ? 'painel-experiencia' : undefined}
          tabIndex={tab === 'experiencia' ? 0 : -1}
          className={styles.tab}
          onClick={() => choose('experiencia')}
        >
          Experiência
        </button>
      </div>

      {tab === 'projetos' ? (
        <ol
          id="painel-projetos"
          role="tabpanel"
          aria-labelledby="aba-projetos"
          tabIndex={0}
          className={styles.groups}
        >
          {years.map((year) => {
            const ofYear = projects.filter(({ meta }) => meta.year === year)
            return (
              <li key={year} className={styles.group}>
                <p className={styles.groupHead}>
                  <span className={styles.groupYear}>{year}</span>
                  {/* A equipe do ano: a do primeiro projeto que tem uma (as GS só com parte do time não têm). */}
                  <span className={styles.groupNote}>
                    {ofYear.find(({ meta }) => meta.team)?.meta.team}
                  </span>
                </p>
                <ul className={styles.cards}>
                  {ofYear.map(({ meta }) => (
                    <li key={meta.slug}>
                      <ProjectCard meta={meta} />
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      ) : (
        <ol
          id="painel-experiencia"
          role="tabpanel"
          aria-labelledby="experiencia"
          tabIndex={0}
          className={styles.groups}
        >
          {experiences.map((item) => (
            <li key={item.company} className={styles.group}>
              <p className={styles.groupHead}>
                <span className={styles.groupYear}>{item.year}</span>
                <span className={styles.groupNote}>{item.period}</span>
              </p>
              <div className={styles.job}>
                <ExperienceCard item={item} />
                <div className={styles.jobText}>
                  <p className={styles.jobSummary}>{item.summary}</p>
                  {/* Frentes de trabalho em paralelo, não etapas: por isso sem numeração. */}
                  <dl className={styles.duties}>
                    {item.duties.map((duty) => (
                      <div key={duty.title} className={styles.duty}>
                        <dt>{duty.title}</dt>
                        <dd>{duty.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
