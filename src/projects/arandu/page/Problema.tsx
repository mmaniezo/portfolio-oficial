import { useId } from 'react'
import VideoYoutube from '../../../components/project/VideoYoutube'
import l from './shared.module.css'
import s from './Problema.module.css'

/**
 * O problema, em duas colunas que se encaram: o que a fazenda grande usa e com o que o
 * pequeno produtor conta. Tudo do README da API (projeto-arandu-soa).
 */
export default function Problema() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.problema}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        Quando o olho percebe, já é tarde.
      </h2>

      <div className={s.compare}>
        <div className={s.side}>
          <h3 className={s.sideTitle}>Na fazenda industrial</h3>
          <ul className={s.tools}>
            <li>imagens multiespectrais</li>
            <li>drones</li>
            <li>modelos preditivos</li>
          </ul>
        </div>
        <div className={`${s.side} ${s.small}`}>
          <h3 className={s.sideTitle}>No sítio</h3>
          <ul className={s.tools}>
            <li>a observação visual</li>
            <li>o “feeling” do clima</li>
          </ul>
        </div>
      </div>

      {/* Embaixo, as mesmas duas colunas: a citação sob o sítio e, à esquerda, o tamanho do público. */}
      <div className={s.fecho}>
        <figure className={s.citacao}>
          <blockquote className={s.quote}>
            <p>
              “Quando ele percebe que a lavoura está estressada, o prejuízo já está consolidado.”
            </p>
          </blockquote>
          <figcaption className={s.source}>
            <cite>README da API do Arandu</cite>
          </figcaption>
        </figure>
        <p className={s.numero}>
          <span className={s.numeroPre}>cerca de</span>
          <strong className={s.numeroValor}>3,9 milhões</strong>
          <span className={s.numeroTexto}>
            de estabelecimentos da agricultura familiar no Brasil, segundo o README da API. O Arandu
            foi pensado para eles.
          </span>
        </p>
      </div>

      {/* O vídeo do projeto conta o mesmo problema pela história de um agricultor. */}
      <figure className={s.filme}>
        <VideoYoutube
          id="6xo40TDhIYo"
          title="Arandu - A tecnologia dos satélites no bolso do pequeno agricultor"
          duration="2 min 57 s"
        />
        <figcaption className={s.filmeLegenda}>
          O vídeo da equipe conta o problema pela história de um agricultor: a seca que ele só vê
          quando já é tarde, e o app que mostra a cor da lavoura e diz o que fazer.
        </figcaption>
      </figure>
    </section>
  )
}
