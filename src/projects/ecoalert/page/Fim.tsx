import { useId } from 'react'
import logo from '../assets/logo.webp'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import { Play } from './Icones'
import l from './shared.module.css'
import s from './Fim.module.css'

/** Equipe desta Global Solution: todos os documentos trazem só esses três nomes. */
const EQUIPE = ['Caio Alexandre dos Santos', 'Italo Caliari Silva', 'Rafael de Mônaco Maniezo']

const PITCH = 'https://youtu.be/k4-JMSJlBws'

/** Fim: a barra preta de navegação do app, com o pitch, a equipe e os projetos vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <img className={s.logo} src={logo} alt="" width="842" height="385" loading="lazy" />
        <h2 id={titulo} className={l.h2}>
          Quem fez.
        </h2>
      </div>

      <div className={s.colunas}>
        <div className={s.bloco}>
          <h3 className={s.h3}>Global Solution {meta.year} da FIAP, turma 2ESA</h3>
          <ul className={s.pessoas}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Veja a apresentação</h3>
          <a className={`${l.botao} ${s.pitch}`} href={PITCH} target="_blank" rel="noreferrer">
            <Play className={s.play} />
            Vídeo pitch no YouTube
            <span className={l.srOnly}> (abre em nova aba)</span>
          </a>
          <p className={s.nota}>Sem código publicado: o protótipo ficou nos arquivos da entrega.</p>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
