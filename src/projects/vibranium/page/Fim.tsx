import { useId } from 'react'
import ProjectNav from '../../../components/project/ProjectNav'
import simbolo from '../assets/page/logo_v_yellow.svg'
import { EQUIPE, LINKS } from '../data/conteudo'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Fim.module.css'

const ONDE = [
  { href: LINKS.site, nome: 'Site do Vibranium', dono: 'no ar na Vercel' },
  {
    href: LINKS.video,
    nome: 'Vídeo “Vibranium, a eletricidade por vibração na sua mão!”',
    dono: 'YouTube, canal do Rafael',
  },
  {
    href: LINKS.repoSite,
    nome: 'Leandrns/web_gs_green-energy',
    dono: 'o site, na conta do Leandro',
  },
  {
    href: LINKS.repoEdge,
    nome: 'caio-alex/Edge_Green_Energy_Vibranium',
    dono: 'o ESP32, na conta do Caio',
  },
]

/** Fim: o marrom do rodapé do site, com o V amarelo, a equipe, os links e os projetos vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <img className={s.simbolo} src={simbolo} alt="" width="119" height="92" loading="lazy" />
        <h2 id={titulo} className={l.h2}>
          Quem fez.
        </h2>
      </div>

      <div className={s.colunas}>
        <div className={s.bloco}>
          <h3 className={s.h3}>
            Global Solution {meta.year} da FIAP, {meta.topic}
          </h3>
          <ul className={s.pessoas}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Onde ver</h3>
          <ul className={s.links}>
            {ONDE.map((o) => (
              <li key={o.href}>
                <a href={o.href} target="_blank" rel="noreferrer">
                  {o.nome}
                  <span className={l.srOnly}> (abre em nova aba)</span>
                </a>
                <span className={s.dono}>{o.dono}</span>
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
