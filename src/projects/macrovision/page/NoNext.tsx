import { useId } from 'react'
import equipe from '../assets/equipe-clirv.webp'
import l from './shared.module.css'
import s from './NoNext.module.css'

/** No FIAP NEXT 2025: a seleção pela Dasa, a data da apresentação e a frase do Rafael. */
export default function NoNext() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.noNext}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Escolhido pela Dasa para o FIAP NEXT.
        </h2>
        <dl className={s.fatos}>
          <div>
            <dt className={`${l.mono} ${s.numero}`}>9</dt>
            <dd>
              grupos selecionados pela própria Dasa, entre todas as unidades e turmas de Engenharia
              de Software. O MacroVision foi um deles.
            </dd>
          </div>
          <div>
            <dt className={`${l.mono} ${s.numero}`}>08/11/2025</dt>
            <dd>
              o dia em que a equipe apresentou o projeto no FIAP NEXT, o evento de tecnologia da
              FIAP.
            </dd>
          </div>
        </dl>
        <blockquote className={s.citacao}>
          <p>
            “Foi incrível ver a reação das pessoas ao entenderem que algo tão técnico e tão presente
            na rotina médica podia ser otimizado com tecnologia acessível e inteligente.”
          </p>
          <footer>Rafael de Mônaco Maniezo, no LinkedIn</footer>
        </blockquote>
      </div>

      <figure className={s.foto}>
        <img
          src={equipe}
          alt="Os cinco integrantes da CLIRV Technologies lado a lado, sorrindo, diante de uma parede cinza."
          width="1280"
          height="760"
          loading="lazy"
          decoding="async"
        />
        <figcaption>A equipe CLIRV Technologies, numa foto fora do evento.</figcaption>
      </figure>
    </section>
  )
}
