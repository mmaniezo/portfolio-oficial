import { useId } from 'react'
import retrato from '../assets/page/persona-joao.webp'
import l from './shared.module.css'
import s from './Joao.module.css'

/** A persona do documento (pasta AGILE): o que ele vive hoje e o que ele quer. */
const HOJE = [
  'Só percebe o perigo quando a fumaça já chegou.',
  'A família sofre com tosse e olhos ardendo.',
  'Tem um celular simples, com internet.',
]

const QUER = [
  'Alertas claros e a tempo.',
  'Dicas práticas: apagar um pequeno foco, montar um aceiro, proteger os animais.',
]

/** João: a pessoa para quem o app foi pensado, perto do Pantanal. */
export default function Joao() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.joao}`} aria-labelledby={titulo}>
      <figure className={s.foto}>
        <img
          src={retrato}
          alt="Retrato ilustrativo: um agricultor de chapéu de palha e botas, na frente de uma casa simples, com fogo e fumaça no pasto ao fundo."
          width="900"
          height="900"
          loading="lazy"
          decoding="async"
        />
        <figcaption className={l.legenda}>Persona fictícia; imagem gerada por IA.</figcaption>
      </figure>

      <div className={s.texto}>
        <p className={s.ficha}>35 anos, agricultor familiar em Corumbá (MS), perto do Pantanal</p>
        <h2 id={titulo} className={l.h2}>
          Para o João, a fumaça chega sem aviso.
        </h2>

        <div className={s.listas}>
          <div>
            <h3 className={s.rotulo}>Hoje</h3>
            <ul className={s.lista}>
              {HOJE.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={s.rotulo}>O que ele quer</h3>
            <ul className={`${s.lista} ${s.quer}`}>
              {QUER.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
