import { useId } from 'react'
import { describeProject } from '../../describe'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import l from './layout.module.css'
import s from './Casa.module.css'

const LINKS = [
  { rotulo: 'Vídeo do app', url: 'https://youtube.com/shorts/yBzqNj-elqk' },
  { rotulo: 'Vídeo da pulseira', url: 'https://youtu.be/0t56urh2SU8' },
  {
    rotulo: 'Simulação da pulseira no Wokwi',
    url: 'https://wokwi.com/projects/480690813997130753',
  },
  {
    rotulo: 'APK do app para Android',
    url: 'https://github.com/mmaniezo/garupa-sp-mobile/releases',
  },
]

/** Integrantes como aparecem nos 4 repositórios (grafia do README do app). */
const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
  'Vinicius Rozas Panucci de Paula Cont',
]

/** O papel de cada repositório, na ordem do meta.ts. */
const PAPEL: Record<string, string> = {
  'garupa-sp-mobile': 'App do motociclista',
  'garupa-sp-api': 'API de cadastro, risco e socorro',
  'garupa-sp-wearable': 'Pulseira (ESP32, no Wokwi)',
  'garupa-sp-infra': 'Servidor da API',
}

/** "dono/repo" a partir da URL do GitHub. */
function repo(url: string) {
  const [dono = '', nome = ''] = url.replace('https://github.com/', '').split('/')
  return { dono, nome }
}

const semProtocolo = (url: string) => url.replace(/^https:\/\//, '')

/** A casinha onde a faixa termina. */
function CasaIcone() {
  return (
    <svg className={s.house} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M5 19 20 6l15 13" />
      <path d="M9.5 16v18h21V16" />
      <path d="M17 34v-9h6v9" />
    </svg>
  )
}

/** Casa: a faixa chega, a página clareia, e ficam a ressalva, os links e os créditos. */
export default function Casa() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.casa}`} aria-labelledby={titulo}>
      <div className={`${l.moment} ${s.arrive}`}>
        <p className={`${l.time} ${s.time}`}>
          <span className={s.lastLane} aria-hidden="true" />
          <CasaIcone />
          <time dateTime="16:30">16:30</time>
        </p>
        <h2 id={titulo} className={s.title}>
          Chegou em casa.
        </h2>
        <p className={s.caveat}>
          “O app informa e avisa mais rápido; não promete salvar vidas.”
          <span className={s.who}>A ressalva do próprio grupo, no README do app.</span>
        </p>
      </div>

      <div className={s.columns}>
        <div>
          <h3 className={s.h3}>Veja funcionando</h3>
          <ul className={s.links}>
            {LINKS.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  <span className={s.linkName}>{link.rotulo}</span>
                  <span className={s.linkUrl}>
                    {semProtocolo(link.url)}
                    <span className={l.srOnly}> (abre em nova aba)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.credits}>
          <h3 className={s.h3}>Equipe {meta.team}</h3>
          <p className={s.context}>{describeProject(meta)}</p>
          <ul className={s.team}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>

          <h3 className={`${s.h3} ${s.reposTitle}`}>Repositórios</h3>
          <ul className={s.repos}>
            {meta.repos.map((url) => {
              const { dono, nome } = repo(url)
              return (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer">
                    <span className={s.repoName}>{nome}</span>
                    <span className={s.repoInfo}>
                      {PAPEL[nome]}. <span className={s.owner}>{dono}</span>
                      {dono === 'mmaniezo' && ', o repositório do Rafael'}
                      <span className={l.srOnly}> (abre em nova aba)</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <p className={s.note}>
            O modelo de risco mora num quinto repositório, privado, de Viniciuscont2.
          </p>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
