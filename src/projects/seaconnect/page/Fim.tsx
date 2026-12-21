import { useId } from 'react'
import ProjectNav from '../../../components/project/ProjectNav'
import golfinho from '../assets/page/logo_golfinho.svg'
import { EQUIPE, LINKS } from '../data/conteudo'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Fim.module.css'

const ONDE = [
  { href: LINKS.landing, nome: 'Landing do SeaConnect', dono: 'no ar no GitHub Pages' },
  { href: LINKS.wokwi, nome: 'Simulação da boia no Wokwi', dono: 'roda no navegador, sem conta' },
  {
    href: LINKS.repoEdge,
    nome: 'mmaniezo/gs-bluefuture_edge',
    dono: 'a boia (Arduino), na conta do Rafael',
  },
  {
    href: LINKS.repoPython,
    nome: 'mmaniezo/gs-bluefuture_python',
    dono: 'a rede no terminal, na conta do Rafael',
  },
  {
    href: LINKS.repoLanding,
    nome: 'mmaniezo/gs-bluefuture_landing-page',
    dono: 'a landing, na conta do Rafael',
  },
]

/** Fim: o marinho de novo, com o golfinho, a equipe, os links e os projetos vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <img className={s.simbolo} src={golfinho} alt="" width="105" height="110" loading="lazy" />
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
          <p className={s.turma}>Engenharia de Software, turma 1ESA, 1º semestre.</p>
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
