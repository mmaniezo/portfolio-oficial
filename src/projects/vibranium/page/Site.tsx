import { useId } from 'react'
import siteInicio from '../assets/page/site-inicio.webp'
import { LINKS } from '../data/conteudo'
import l from './shared.module.css'
import s from './Site.module.css'

/** O site no ar: o print do topo numa janela de navegador simples e o link para ele. */
export default function Site() {
  const titulo = useId()
  const endereco = LINKS.site.replace('https://', '')

  return (
    <section className={`${l.section} ${s.site}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          O site no ar.
        </h2>
        <p className={l.lead}>
          Feito em React, o site apresenta o Vibranium e a plataforma, com o amarelo, o preto e a
          fonte Outfit que esta página usa.
        </p>
        <a className={l.botao} href={LINKS.site} target="_blank" rel="noreferrer">
          Abrir o site
          <span className={l.srOnly}> (abre em nova aba)</span>
        </a>
      </div>

      <figure className={s.janela}>
        <div className={s.barra} aria-hidden="true">
          <span className={s.bolinhas}>
            <span />
            <span />
            <span />
          </span>
          <span className={s.endereco}>{endereco}</span>
        </div>
        <img
          src={siteInicio}
          alt="Topo do site do Vibranium: cabeçalho amarelo com os logos Green Energy e Vibranium, o menu âmbar com Vibranium e Vibranium BI, a faixa escura com “VIBRANIUM: Gerando energia por vibração” e o começo da seção “O que é o VIBRANIUM?”."
          width="1440"
          height="900"
          loading="lazy"
          decoding="async"
        />
        <figcaption className={l.srOnly}>
          Print do site no ar, tirado em dezembro de 2026.
        </figcaption>
      </figure>
    </section>
  )
}
