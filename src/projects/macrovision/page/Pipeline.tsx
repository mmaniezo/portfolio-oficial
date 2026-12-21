import { useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import anotada from '../assets/page/teste-anotada.webp'
import bordas from '../assets/page/teste-bordas.webp'
import cena from '../assets/page/teste-cena.webp'
import cinza from '../assets/page/teste-cinza.webp'
import desfoque from '../assets/page/teste-desfoque.webp'
import {
  CAPTURAS,
  COMPRIMENTO_CM,
  CONTORNO_PECA,
  ESCALA,
  IMAGEM,
  LARGURA_CM,
  PASSOS,
  PECA_PX,
  REFERENCIA_CM,
  REFERENCIA_PX,
  num,
} from '../data/pipeline'
import type { Passo } from '../data/pipeline'
import l from './shared.module.css'
import s from './Pipeline.module.css'

const IMAGENS: Record<Passo['imagem'], string> = { cena, cinza, desfoque, bordas, anotada }
const ORDEM_IMAGENS = Object.keys(IMAGENS) as Passo['imagem'][]

/** Ponto da imagem (em px) como posição em %, para os rótulos acompanharem qualquer largura. */
function em(x: number, y: number): CSSProperties {
  return { left: `${(x / IMAGEM.largura) * 100}%`, top: `${(y / IMAGEM.altura) * 100}%` }
}

const R = REFERENCIA_PX
const P = PECA_PX
/** Altura da régua desenhada acima do cartão, no passo da escala. */
const Y_REGUA = R.y - 26
/** Linhas de cota da peça, no passo da medida. */
const Y_COTA = P.y + P.h + 26
const X_COTA = P.x + P.w + 26

/** Traços da régua: um a cada meio centímetro, na escala que o código descobriu. */
const TRACOS = Array.from({ length: REFERENCIA_CM * 2 + 1 }, (_, i) => ({
  x: R.x + (i * ESCALA) / 2,
  cheio: i % 2 === 0,
}))

/** O desenho por cima da imagem em cada passo, nas coordenadas da própria imagem. */
function Marcas({ passo }: { passo: Passo }) {
  if (passo.marcacao === 'nenhuma') return null
  return (
    <svg
      className={s.marcas}
      viewBox={`0 0 ${IMAGEM.largura} ${IMAGEM.altura}`}
      aria-hidden="true"
      focusable="false"
    >
      {passo.marcacao === 'contornos' && (
        <>
          <rect className={s.ref} x={R.x} y={R.y} width={R.w} height={R.h} />
          <path className={s.peca} d={CONTORNO_PECA} />
        </>
      )}
      {passo.marcacao === 'escala' && (
        <>
          <rect className={s.ref} x={R.x} y={R.y} width={R.w} height={R.h} />
          <g className={s.reguaSvg}>
            <line x1={R.x} x2={R.x + R.w} y1={Y_REGUA} y2={Y_REGUA} />
            {TRACOS.map((t) => (
              <line key={t.x} x1={t.x} x2={t.x} y1={Y_REGUA} y2={Y_REGUA + (t.cheio ? 18 : 10)} />
            ))}
          </g>
        </>
      )}
      {passo.marcacao === 'medida' && (
        <g className={s.cota}>
          <line x1={P.x} x2={P.x + P.w} y1={Y_COTA} y2={Y_COTA} />
          <line x1={P.x} x2={P.x} y1={Y_COTA - 10} y2={Y_COTA + 10} />
          <line x1={P.x + P.w} x2={P.x + P.w} y1={Y_COTA - 10} y2={Y_COTA + 10} />
          <line x1={X_COTA} x2={X_COTA} y1={P.y} y2={P.y + P.h} />
          <line x1={X_COTA - 10} x2={X_COTA + 10} y1={P.y} y2={P.y} />
          <line x1={X_COTA - 10} x2={X_COTA + 10} y1={P.y + P.h} y2={P.y + P.h} />
        </g>
      )}
    </svg>
  )
}

/** Rótulos em HTML (não em SVG) para continuarem legíveis com a imagem pequena. */
function Rotulos({ passo }: { passo: Passo }) {
  if (passo.marcacao === 'contornos')
    return (
      <>
        <span className={`${s.rotulo} ${s.rotuloRef}`} style={em(R.x, R.y)}>
          referência
        </span>
        <span className={`${s.rotulo} ${s.rotuloPeca}`} style={em(P.x, P.y)}>
          contorno menor
        </span>
      </>
    )
  if (passo.marcacao === 'escala')
    return (
      <span className={`${s.rotulo} ${s.rotuloRef} ${s.centro}`} style={em(R.x + R.w / 2, Y_REGUA)}>
        {R.w} px = {REFERENCIA_CM} cm
      </span>
    )
  if (passo.marcacao === 'medida')
    return (
      <>
        <span
          className={`${s.rotulo} ${s.abaixo} ${s.centro}`}
          style={em(P.x + P.w / 2, Y_COTA + 8)}
        >
          {P.w} px
        </span>
        <span className={`${s.rotulo} ${s.aDireita}`} style={em(X_COTA + 8, P.y + P.h / 2)}>
          {P.h} px
        </span>
        {/* O código escreve a medida em branco, ilegível sobre o cartão claro: repetimos o
            mesmo texto, no mesmo lugar, com fundo escuro. */}
        <span className={`${s.rotulo} ${s.rotuloMedida}`} style={em(P.x, P.y - 4)}>
          6.20x3.80 cm
        </span>
      </>
    )
  return null
}

/** Um sinal da conta: o símbolo para quem vê, o nome por extenso para o leitor de tela. */
function Op({ simbolo, nome }: { simbolo: string; nome: string }) {
  return (
    <>
      <span aria-hidden="true">{simbolo}</span>
      <span className={l.srOnly}>{nome}</span>
    </>
  )
}

/** A conta da escala e da medida, com os números do teste. */
function Conta({ passo }: { passo: Passo }) {
  if (passo.marcacao === 'escala')
    return (
      <div className={s.conta}>
        <p className={s.equacao}>
          <span>{R.w} px</span> <Op simbolo="÷" nome="dividido por" />{' '}
          <span>{REFERENCIA_CM} cm</span> <Op simbolo="=" nome="igual a" />{' '}
          <strong>{num(ESCALA, 1)} px/cm</strong>
        </p>
        <p className={s.miudo}>
          O cartão foi desenhado com 500 px. A borda que o código encontrou tem {R.w}.
        </p>
      </div>
    )
  if (passo.marcacao === 'medida')
    return (
      <div className={s.conta}>
        <dl className={s.medidas}>
          <div>
            <dt>Largura</dt>
            <dd className={s.equacao}>
              <span>{P.w} px</span> <Op simbolo="÷" nome="dividido por" />{' '}
              <span>{num(ESCALA, 1)}</span> <Op simbolo="=" nome="igual a" />{' '}
              <strong>{num(LARGURA_CM, 3)} cm</strong>
            </dd>
          </div>
          <div>
            <dt>Comprimento</dt>
            <dd className={s.equacao}>
              <span>{P.h} px</span> <Op simbolo="÷" nome="dividido por" />{' '}
              <span>{num(ESCALA, 1)}</span> <Op simbolo="=" nome="igual a" />{' '}
              <strong>{num(COMPRIMENTO_CM, 3)} cm</strong>
            </dd>
          </div>
        </dl>
        <p className={s.miudo}>
          Na imagem, com duas casas: <span className={l.mono}>“6.20x3.80 cm”</span>.
        </p>
      </div>
    )
  if (passo.marcacao === 'contornos')
    return (
      <ul className={s.legenda}>
        <li>
          <span className={`${s.amostra} ${s.amostraRef}`} aria-hidden="true" />
          Linha contínua verde: a referência, o maior contorno ({R.w} × {R.h} px).
        </li>
        <li>
          <span className={`${s.amostra} ${s.amostraPeca}`} aria-hidden="true" />
          Linha tracejada azul: um contorno menor, dentro da referência. No passo 7 ele vira a peça.
        </li>
      </ul>
    )
  return null
}

/**
 * O momento da página: os sete passos do _process_frame, na ordem do código, com as imagens
 * que o próprio código gerou na imagem de teste. A pessoa avança e a imagem troca com uma
 * varredura da esquerda para a direita (ou de volta), como um scanner passando.
 */
export default function Pipeline() {
  const titulo = useId()
  const base = useId()
  const reduzir = usePrefersReducedMotion()
  const [atual, setAtual] = useState(0)
  const [anterior, setAnterior] = useState(0)
  // Conta as trocas de imagem, para reiniciar a linha da varredura a cada uma.
  const [trocas, setTrocas] = useState(0)
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  // Aviso curto para leitor de tela, só quando o passo muda pelos botões (o foco não se move).
  const [aviso, setAviso] = useState('')

  const passo = PASSOS[atual]
  const imagemAnterior = PASSOS[anterior].imagem
  const trocouImagem = imagemAnterior !== passo.imagem
  const voltando = anterior > atual
  const ultimo = atual === PASSOS.length - 1

  function ir(indice: number, focar = false) {
    const destino = (indice + PASSOS.length) % PASSOS.length
    if (destino === atual) return
    setAnterior(atual)
    setAtual(destino)
    if (PASSOS[destino].imagem !== passo.imagem) setTrocas((n) => n + 1)
    if (focar) abas.current[destino]?.focus()
  }

  function pelosBotoes(indice: number) {
    const destino = (indice + PASSOS.length) % PASSOS.length
    ir(destino)
    setAviso(`Passo ${destino + 1} de ${PASSOS.length}: ${PASSOS[destino].nome}`)
  }

  // Abas no padrão do WAI-ARIA: setas trocam de passo, Home e End vão às pontas.
  function teclas(evento: KeyboardEvent<HTMLDivElement>) {
    const mapa: Record<string, number> = {
      ArrowRight: atual + 1,
      ArrowDown: atual + 1,
      ArrowLeft: atual - 1,
      ArrowUp: atual - 1,
      Home: 0,
      End: PASSOS.length - 1,
    }
    if (!(evento.key in mapa)) return
    evento.preventDefault()
    ir(mapa[evento.key], true)
  }

  return (
    <section className={`${l.section} ${s.pipeline}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <h2 id={titulo} className={l.h2}>
          A régua dentro da imagem.
        </h2>
        <p className={`${l.lead} ${s.lead}`}>
          Um objeto de referência de 10 cm entra na foto junto com a peça. O código mede a
          referência em pixels, descobre quantos pixels valem 1 cm e usa essa escala para medir a
          peça.
        </p>
      </div>

      <div className={s.palco}>
        <div
          className={s.abas}
          role="tablist"
          aria-label="Passos do processamento da imagem"
          onKeyDown={teclas}
        >
          {PASSOS.map((p, i) => (
            <button
              key={p.nome}
              ref={(el) => {
                abas.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-aba-${i}`}
              aria-selected={i === atual}
              aria-controls={`${base}-painel`}
              tabIndex={i === atual ? 0 : -1}
              className={s.aba}
              data-feito={i < atual}
              onClick={() => ir(i)}
            >
              <span className={`${l.mono} ${s.abaNum}`}>{i + 1}</span>
              <span className={s.abaNome}>{p.nome}</span>
            </button>
          ))}
        </div>

        <div className={s.visorColuna}>
          <figure className={s.visor}>
            <div className={s.imagens}>
              {ORDEM_IMAGENS.map((nome) => {
                const ehAtual = nome === passo.imagem
                const ehAnterior = nome === imagemAnterior && trocouImagem
                const classe = ehAtual
                  ? `${s.camada} ${s.atual} ${trocouImagem && !reduzir ? (voltando ? s.volta : s.vai) : ''}`
                  : ehAnterior
                    ? `${s.camada} ${s.anterior}`
                    : `${s.camada} ${s.oculta}`
                return (
                  <img
                    key={nome}
                    className={classe}
                    src={IMAGENS[nome]}
                    alt={ehAtual ? passo.alt : ''}
                    aria-hidden={ehAtual ? undefined : true}
                    width={IMAGEM.largura}
                    height={IMAGEM.altura}
                    loading="lazy"
                    decoding="async"
                  />
                )
              })}
              {trocouImagem && !reduzir && (
                <span
                  key={trocas}
                  className={`${s.varredura} ${voltando ? s.varreduraVolta : ''}`}
                  aria-hidden="true"
                />
              )}
              <Marcas passo={passo} />
              <div className={s.rotulos} aria-hidden="true">
                <Rotulos passo={passo} />
              </div>
            </div>
            <figcaption className={s.contador}>
              <span className={l.mono}>
                {atual + 1}/{PASSOS.length}
              </span>{' '}
              {passo.nome}
            </figcaption>
          </figure>

          <div className={s.navegacao}>
            <button
              type="button"
              className={s.botao}
              // aria-disabled, e não disabled: o botão não perde o foco ao chegar no passo 1.
              onClick={() => {
                if (atual > 0) pelosBotoes(atual - 1)
              }}
              aria-disabled={atual === 0}
            >
              <span aria-hidden="true">‹</span> Anterior
            </button>
            <button
              type="button"
              className={`${s.botao} ${s.primario}`}
              onClick={() => pelosBotoes(ultimo ? 0 : atual + 1)}
            >
              {ultimo ? (
                'Recomeçar'
              ) : (
                <>
                  Próximo passo <span aria-hidden="true">›</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className={s.painelColuna}>
          <div
            className={s.painel}
            role="tabpanel"
            id={`${base}-painel`}
            aria-labelledby={`${base}-aba-${atual}`}
          >
            <h3 className={`${l.h3} ${s.painelTitulo}`}>{passo.nome}</h3>
            <p className={s.texto}>{passo.texto}</p>
            <code className={s.codigo}>{passo.codigo}</code>
            <Conta passo={passo} />
          </div>
          <p className={l.srOnly} aria-live="polite">
            {aviso}
          </p>
        </div>
      </div>

      <p className={s.nota}>
        Imagem de teste feita por nós e processada pelo código do projeto (
        <span className={l.mono}>measurement_service.py</span>); não é uma peça real. Numa análise
        de verdade são {CAPTURAS} capturas, e o resultado é a média das válidas.
      </p>
    </section>
  )
}
