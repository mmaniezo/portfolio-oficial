import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { describeShort, themeVars } from '../../projects/describe'
import { neighbors } from '../../projects/registry'
import type { ProjectMeta } from '../../projects/types'
import { corDoNome } from './cores'
import s from './ProjectNav.module.css'

interface Props {
  /** Slug do projeto da página atual. */
  slug: string
  className?: string
}

/**
 * Projeto anterior e próximo, cada um pintado com a identidade dele (fundo, cor, faixa de destaque
 * e fonte). A pessoa lembra mais da cor do que do nome, então a cor vem junto com o nome.
 * Sem próximo, aponta para a lista de projetos da Home.
 */
export default function ProjectNav({ slug, className }: Props) {
  const { previous, next } = neighbors(slug)

  return (
    <nav className={`${s.nav} ${className ?? ''}`} aria-label="Outros projetos">
      {previous ? <Vizinho meta={previous} dica="Projeto anterior" lado="anterior" /> : null}
      {next ? (
        <Vizinho meta={next} dica="Próximo projeto" lado="proximo" />
      ) : (
        <Link to="/#projetos" className={`${s.card} ${s.proximo} ${s.todos}`}>
          <span className={s.dica}>Fim da lista</span>
          <span className={s.nome}>Todos os projetos</span>
        </Link>
      )}
    </nav>
  )
}

function Vizinho({
  meta,
  dica,
  lado,
}: {
  meta: ProjectMeta
  dica: string
  lado: 'anterior' | 'proximo'
}) {
  // Só o símbolo: o logo inteiro repetiria o nome.
  const marca = meta.symbol
  return (
    <Link
      to={`/projetos/${meta.slug}`}
      className={lado === 'proximo' ? `${s.card} ${s.proximo}` : s.card}
      style={{ ...themeVars(meta), '--nome': corDoNome(meta) } as CSSProperties}
    >
      <span className={s.dica}>{dica}</span>
      <span className={s.linha}>
        {marca ? <img className={s.marca} src={marca} alt="" /> : null}
        <span className={s.nome}>{meta.name}</span>
      </span>
      <span className={s.contexto}>
        {describeShort(meta)}, {meta.year}
      </span>
    </Link>
  )
}
