import BackLink from '../../../components/BackLink'
import dispositivo from '../assets/page/dispositivo-2.webp'
import wordmark from '../assets/wordmark-dark.svg'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Abertura.module.css'

/**
 * Abertura: o amarelo do site, com a faixa âmbar do menu no topo. O render do dispositivo
 * aparece sobre ondas no chão, que é de onde a energia vem. As ondas são desenho, paradas.
 */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.faixa}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.corpo}>
        <div className={s.texto}>
          <img className={s.logo} src={wordmark} alt="Vibranium" width="230" height="30" />
          <p className={s.contexto}>
            Global Solution {meta.year} da FIAP: {meta.topic}
          </p>
          <h1 className={s.titulo}>Energia que vem do chão que a gente pisa.</h1>
          <p className={s.apoio}>
            Placas com sensores piezoelétricos transformam a vibração de lugares movimentados em
            energia elétrica. Uma plataforma, o Vibranium BI, foi desenhada para acompanhar a
            geração e a economia.
          </p>
          <a className={l.botao} href="#placa">
            Pise na placa
          </a>
        </div>

        <figure className={s.palco}>
          <div className={s.cena}>
            <Ondas className={s.ondas} />
            <img
              className={s.dispositivo}
              src={dispositivo}
              alt="Render 3D do dispositivo Vibranium: uma placa escura e retangular, com bordas e anéis que brilham em laranja."
              width="362"
              height="213"
              fetchPriority="high"
            />
          </div>
          <figcaption className={s.legenda}>
            Render 3D usado no site do projeto. Não é foto de um produto fabricado.
          </figcaption>
        </figure>
      </div>
    </header>
  )
}

/** Anéis em perspectiva, como a vibração se espalhando no chão em volta da placa. */
function Ondas({ className }: { className?: string }) {
  const aneis = [
    { rx: 150, ry: 34, o: 0.55 },
    { rx: 205, ry: 48, o: 0.38 },
    { rx: 262, ry: 62, o: 0.24 },
    { rx: 318, ry: 76, o: 0.13 },
  ]
  return (
    <svg className={className} viewBox="0 0 660 180" aria-hidden="true" focusable="false">
      {aneis.map((a) => (
        <ellipse
          key={a.rx}
          cx="330"
          cy="90"
          rx={a.rx}
          ry={a.ry}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity={a.o}
        />
      ))}
      <ellipse cx="330" cy="90" rx="120" ry="24" fill="currentColor" opacity="0.18" />
    </svg>
  )
}
