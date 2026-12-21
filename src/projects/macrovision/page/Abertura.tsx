import type { CSSProperties } from 'react'
import BackLink from '../../../components/BackLink'
import { describeProject } from '../../describe'
import equipamento from '../assets/page/equipamento.webp'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Abertura.module.css'

/*
 * Retângulos de marcação sobre a foto (1280 × 720), no estilo do retângulo que o código
 * desenha na imagem anotada. Marcam só o que a foto mostra: nenhuma medida inventada.
 */
const FOTO = { largura: 1280, altura: 720 }
const MARCAS = [
  { rotulo: 'câmera', x: 616, y: 4, w: 284, h: 224, rotuloEmbaixo: true },
  { rotulo: 'amostra', x: 674, y: 462, w: 112, h: 140, rotuloEmbaixo: false },
]

/** Posição do rótulo em %, para acompanhar a foto em qualquer largura. */
function posicao(m: (typeof MARCAS)[number]): CSSProperties {
  return {
    left: `${(m.x / FOTO.largura) * 100}%`,
    top: `${((m.rotuloEmbaixo ? m.y + m.h : m.y) / FOTO.altura) * 100}%`,
  }
}

/** Abertura: o logo, a frase do projeto e o equipamento de verdade, com a câmera e a amostra marcadas. */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.bar}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.texto}>
        {/* O logo do portfólio é branco: aqui ele vira máscara pintada de azul-marinho. */}
        <span
          className={s.logo}
          role="img"
          aria-label="MacroVision"
          style={{ '--logo': `url(${meta.logo})` } as CSSProperties}
        />
        <p className={s.contexto}>{describeProject(meta)}. Apresentado no FIAP NEXT 2025.</p>
        <h1 className={s.titulo}>Medir a peça sem encostar a régua.</h1>
        <p className={s.apoio}>
          Uma caixa de luz com câmera e uma aplicação web que medem a largura e o comprimento de
          peças anatômicas por visão computacional. Feito para médicos patologistas.
        </p>
      </div>

      <figure className={s.figura}>
        <div className={s.foto}>
          <img
            src={equipamento}
            alt="A caixa de luz do MacroVision em cima de uma mesa: caixa de MDF aberta na frente e iluminada por dentro, uma caixinha com a câmera no topo e um frasco branco de tampa azul sobre uma base cinza."
            width={FOTO.largura}
            height={FOTO.altura}
            loading="eager"
            fetchPriority="high"
          />
          <svg
            className={s.marcas}
            viewBox={`0 0 ${FOTO.largura} ${FOTO.altura}`}
            aria-hidden="true"
            focusable="false"
          >
            {MARCAS.map((m) => (
              <rect key={m.rotulo} x={m.x} y={m.y} width={m.w} height={m.h} />
            ))}
          </svg>
          {MARCAS.map((m) => (
            <span
              key={m.rotulo}
              className={`${s.rotulo} ${m.rotuloEmbaixo ? s.embaixo : ''}`}
              style={posicao(m)}
              aria-hidden="true"
            >
              {m.rotulo}
            </span>
          ))}
        </div>
        <figcaption className={s.legenda}>
          O equipamento: caixa de MDF iluminada por dentro, com a câmera numa caixinha no topo,
          apontada para a amostra sobre a base.
        </figcaption>
      </figure>

      <div className={`${l.regua} ${s.regua}`} aria-hidden="true" />
    </header>
  )
}
