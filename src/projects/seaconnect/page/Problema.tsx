import { useId } from 'react'
import mapa from '../assets/page/mapa-litoral.webp'
import l from './shared.module.css'
import s from './Problema.module.css'

/**
 * O problema: pouca gente conhece o mar de perto o bastante para cuidar dele, e muita gente
 * vive ao lado dele. O número e o mapa são os da landing do projeto (Censo 2022, segundo ela).
 */
export default function Problema() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.problema}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Mais da metade do país vive perto do mar.
        </h2>
        <p className={`${l.lead} ${s.lead}`}>
          Mesmo assim, a população conhece pouco os oceanos e se engaja pouco em preservá-los: é
          desse ponto que o SeaConnect parte.
        </p>

        <p className={s.numero}>
          <strong className={s.pct}>54,8%</strong>
          <span className={s.pessoas}>
            da população, <span className={s.nowrap}>111.277.361 pessoas,</span> na faixa litorânea.
          </span>
        </p>
        <p className={s.fonte}>Segundo a landing do projeto, com dado do Censo 2022 do IBGE.</p>
        <p className={s.publico}>
          <strong>Para quem:</strong> quem vive no litoral e depende do mar, “principalmente os
          jovens-adultos”, e as empresas perto da costa.
        </p>
      </div>

      <figure className={s.mapa}>
        <img
          src={mapa}
          alt="Mapa da faixa litorânea do Brasil, pintada de azul de norte a sul, com um quadro: 111.277.361 pessoas, 54,8% da população."
          width="911"
          height="1280"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>
  )
}
