import { useId } from 'react'
import fluxo from '../assets/page/fluxo.webp'
import l from './shared.module.css'
import s from './Fluxo.module.css'

const PASSOS = [
  {
    titulo: 'A boia mede',
    texto:
      'Oxigênio, pH, turbidez, salinidade, microplásticos e temperatura, cada um com OK ou RUIM.',
  },
  {
    titulo: 'Satélite e nuvem levariam',
    texto: 'Os dados sairiam do mar e chegariam ao aplicativo.',
  },
  {
    titulo: 'O celular mostraria',
    texto: 'A qualidade da água “em suas praias favoritas”, ao lado dos reports da comunidade.',
  },
] as const

/** Como funcionaria: o diagrama da landing e os três passos. É a proposta, não um sistema montado. */
export default function Fluxo() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fluxo}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          Da boia ao celular.
        </h2>
        <p className={l.lead}>A proposta, em três passos, no diagrama da landing.</p>
      </div>

      <figure className={s.diagrama}>
        <img
          src={fluxo}
          alt="Diagrama em degradê de ciano para azul: uma boia no mar, uma seta até um satélite e uma nuvem com uma pasta, e outra seta até um celular na mão com o logo SeaConnect."
          width="1500"
          height="1000"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <ol className={s.passos}>
        {PASSOS.map((p, i) => (
          <li key={p.titulo} className={s.passo}>
            <span className={s.n} aria-hidden="true">
              {i + 1}
            </span>
            <h3 className={s.h3}>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>

      <p className={s.nota}>
        O envio por satélite e nuvem ficou no diagrama e no texto da landing: não há código dele nos
        repositórios.
      </p>
    </section>
  )
}
