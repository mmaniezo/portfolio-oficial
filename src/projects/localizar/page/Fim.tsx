import { useId } from 'react'
import { ARTIGO } from '../data/artigo'
import logoBranco from '../assets/logo-brand.png'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import l from './layout.module.css'
import s from './Fim.module.css'

/** Autores e orientador da Iniciação Científica (artigo no Zenodo). */
const AUTORES = ['Leandro Souza', 'Caio Alexandre', 'Rafael de Mônaco Maniezo']

/** Repositórios com o dono de cada um. O do Rafael não está no meta.ts, mas é do projeto. */
const REPOS = [
  {
    url: 'https://github.com/Leandrns/app_user_localizAR',
    papel: 'App Visitante',
  },
  {
    url: 'https://github.com/Leandrns/app_admin_localizAR',
    papel: 'App Admin, do organizador',
  },
  {
    url: 'https://github.com/Leandrns/landing-page_LocalizAR',
    papel: 'Landing page',
  },
  {
    url: 'https://github.com/mmaniezo/localizar_app',
    papel: 'Cópia do app Visitante, com a página de prêmio resgatado',
  },
]

/** "dono/repo" a partir da URL do GitHub. */
function repo(url: string) {
  const [dono = '', nome = ''] = url.replace('https://github.com/', '').split('/')
  return { dono, nome }
}

const semProtocolo = (url: string) => url.replace(/^https:\/\//, '')

/** Fim: de volta ao azul-marinho do logo, com créditos, links e os projetos vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <img className={s.logo} src={logoBranco} alt="" width="632" height="144" />
        <h2 id={titulo} className={s.titulo}>
          Quem fez e onde ver.
        </h2>
      </div>

      <div className={s.colunas}>
        <div className={s.bloco}>
          <h3 className={s.h3}>Iniciação Científica da FIAP, 2025</h3>
          <ul className={s.pessoas}>
            {AUTORES.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
          <p className={s.orientacao}>
            Orientação: <strong>{ARTIGO.orientador}</strong>
          </p>
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Veja e leia</h3>
          <ul className={s.links}>
            <li>
              <a href={meta.site} target="_blank" rel="noreferrer">
                <span className={s.linkNome}>Site do projeto</span>
                <span className={s.linkUrl}>
                  {semProtocolo(meta.site ?? '')}
                  <span className={l.srOnly}> (abre em nova aba)</span>
                </span>
              </a>
            </li>
            <li>
              <a href={ARTIGO.url} target="_blank" rel="noreferrer">
                <span className={s.linkNome}>Artigo no Zenodo</span>
                <span className={s.linkUrl}>
                  {semProtocolo(ARTIGO.url)}
                  <span className={l.srOnly}> (abre em nova aba)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className={`${s.bloco} ${s.blocoRepos}`}>
          <h3 className={s.h3}>Repositórios</h3>
          <ul className={s.links}>
            {REPOS.map((r) => {
              const { dono, nome } = repo(r.url)
              return (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noreferrer">
                    <span className={s.linkNome}>{nome}</span>
                    <span className={s.linkUrl}>
                      {r.papel}. De <strong>{dono}</strong>
                      <span className={l.srOnly}> (abre em nova aba)</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
