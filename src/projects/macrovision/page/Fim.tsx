import { useId } from 'react'
import ProjectNav from '../../../components/project/ProjectNav'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Fim.module.css'

/** A equipe, na grafia confirmada pelo Rafael (o README escreve "Pannuci"). Sem papéis. */
const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Italo Caliari Silva',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
  'Vinicius Rozas Panucci de Paula Cont',
]

const REPO = 'https://github.com/Leandrns/app_macrovision'

/** Fim: de volta ao azul-marinho da barra lateral do app, com créditos, parceiro e vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <img className={s.simbolo} src={meta.symbol} alt="" width="76" height="76" loading="lazy" />
        <h2 id={titulo} className={l.h2}>
          Quem fez.
        </h2>
      </div>

      <div className={s.colunas}>
        <div className={s.bloco}>
          <h3 className={s.h3}>{meta.team}</h3>
          <ul className={s.pessoas}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
          <p className={s.nota}>Engenharia de Software, FIAP.</p>
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Challenge {meta.year} com</h3>
          {meta.partner && (
            <img
              className={s.parceiro}
              src={meta.partner.logo}
              alt={meta.partner.name}
              width="299"
              height="100"
              loading="lazy"
            />
          )}
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Código</h3>
          <a className={s.repo} href={REPO} target="_blank" rel="noreferrer">
            <span className={s.repoNome}>app_macrovision</span>
            <span className={s.repoDono}>
              Repositório do <strong>Leandro</strong> (Leandrns). Front, API e medição.
              <span className={l.srOnly}> (abre em nova aba)</span>
            </span>
          </a>
          <p className={s.nota}>Licença MIT.</p>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
