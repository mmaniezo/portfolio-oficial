import { useId } from 'react'
import site from '../assets/site.webp'
import { BENEFICIOS, LINKS } from '../data/conteudo'
import l from './shared.module.css'
import s from './Landing.module.css'

/**
 * A landing no ar: o print da página inteira numa janela de navegador que rola por dentro
 * (com a roda do mouse, o dedo ou as setas, depois de focar), e o que ela promete.
 */
export default function Landing() {
  const titulo = useId()
  const dica = useId()
  const endereco = LINKS.landing.replace('https://', '').replace(/\/$/, '')
  const barra = endereco.indexOf('/')

  return (
    <section className={`${l.section} ${s.landing}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          A landing no ar.
        </h2>
        <p className={`${l.lead} ${s.lead}`}>
          HTML, CSS e JavaScript no GitHub Pages. Mostra o problema, a tecnologia, os objetivos, o
          público e o impacto, e leva ao cadastro de pessoa ou empresa.
        </p>

        <h3 className={s.h3}>O que ela promete a quem entra</h3>
        <ul className={s.beneficios}>
          {BENEFICIOS.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <a className={l.botao} href={LINKS.landing} target="_blank" rel="noreferrer">
          Abrir a landing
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
          <span className={s.endereco}>
            {endereco.slice(0, barra)}
            <span className={s.caminho}>{endereco.slice(barra)}</span>
          </span>
        </div>
        {/* A janela rola por dentro; com foco, as setas e o Page Down também rolam. */}
        <div
          className={s.tela}
          tabIndex={0}
          role="region"
          aria-label="Print da landing, rola por dentro"
          aria-describedby={dica}
        >
          <img
            src={site}
            alt="A landing do SeaConnect inteira: menu com o logo, “O que vamos resolver?” sobre o marinho, “As tecnologias que pretendemos utilizar” no azul, os Objetivos em três cartões, o Público-Alvo com o mapa do litoral, os Benefícios em seis fotos e “Nosso Impacto no dia a dia”."
            width="960"
            height="3467"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption id={dica} className={s.dica}>
          Role dentro da janela para ver a página inteira.
        </figcaption>
      </figure>
    </section>
  )
}
