import { useId, useRef, useState } from 'react'
import { ALTURA_QR, BLOCOS, PONTOS, type Bloco, type PontoExemplo } from '../data/pontos'
import { PLANO_CHAO, VB, emPorcento, planoFrente, poligono, proj } from './iso'
import { PinoDegrade, PinoFormas } from './Pino'
import { useSvgId } from './useSvgId'
import l from './layout.module.css'
import s from './Origem.module.css'

type Modo = 'organizador' | 'visitante'

/** Metros com vírgula e sinal de menos de verdade: "−3,40". */
const metros = (n: number) => n.toFixed(2).replace('.', ',').replace('-', '−')

/** A posição gravada, contada a partir do QR (a origem comum); o QR fica a ALTURA_QR do chão. */
const relativo = (p: PontoExemplo) => ({ x: p.x, y: -ALTURA_QR, z: p.z })

/** Onde o retículo fica quando não há nada em vista: no chão, logo à frente da placa. */
const MIRA_INICIAL = { x: 1.1, z: 1.4 }

/** Altura do pino (a ponta) acima do chão, e o tamanho dele na tela. */
const PINO_Y = 0.35
const PINO_ESCALA = 0.56
const PINO_ALTURA = 64 * PINO_ESCALA

/** Um módulo do QR de mentira: 21 × 21, com os três quadrados de canto de um QR real. */
function qrPath() {
  const n = 21
  const d: string[] = []
  const canto = (cx: number, cy: number) => cx <= 6 && cy <= 6
  const ehCanto = (x: number, y: number) =>
    canto(x, y) || canto(n - 1 - x, y) || canto(x, n - 1 - y)
  let semente = 7
  const sorteio = () => {
    semente = (semente * 16807) % 2147483647
    return semente / 2147483647
  }
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let cheio: boolean
      if (ehCanto(x, y)) {
        const lx = x > 10 ? n - 1 - x : x
        const ly = y > 10 ? n - 1 - y : y
        const anel = Math.max(Math.abs(lx - 3), Math.abs(ly - 3))
        cheio = anel !== 2
      } else {
        cheio = sorteio() > 0.52
      }
      if (cheio) d.push(`M${x} ${y}h1v1h-1z`)
    }
  }
  return d.join('')
}
const QR_D = qrPath()

/** Uma caixa do evento (estande, palco, balcão): topo e as duas faces que a câmera vê. */
function Caixa({ b }: { b: Bloco }) {
  const { x0, x1, z0, z1, altura: h } = b
  return (
    <g className={s.caixa}>
      <polygon
        className={s.faceZ}
        points={poligono([
          [x0, 0, z1],
          [x1, 0, z1],
          [x1, h, z1],
          [x0, h, z1],
        ])}
      />
      <polygon
        className={s.faceX}
        points={poligono([
          [x1, 0, z0],
          [x1, 0, z1],
          [x1, h, z1],
          [x1, h, z0],
        ])}
      />
      <polygon
        className={s.topo}
        points={poligono([
          [x0, h, z0],
          [x1, h, z0],
          [x1, h, z1],
          [x0, h, z1],
        ])}
      />
    </g>
  )
}

/** A placa do QR Code, de frente para quem chega: o ponto (0, 0, 0) da cena. */
function Placa() {
  const [pe, peY] = proj(0, 0, 0)
  const [, topoPosteY] = proj(0, ALTURA_QR - 0.7, 0)
  return (
    <g>
      <line className={s.poste} x1={pe} y1={peY} x2={pe} y2={topoPosteY} />
      <g transform={planoFrente(-0.7, ALTURA_QR + 0.7, 0)}>
        <rect className={s.placa} width="1.4" height="1.4" />
        <g transform="translate(0.175 0.175) scale(0.05)">
          <path className={s.qr} d={QR_D} />
        </g>
      </g>
    </g>
  )
}

/** Eixos x e z tracejados no chão, a partir do pé da placa, para ler as coordenadas. */
function Eixos() {
  const [ox, oy] = proj(0, 0, 0)
  const [xx, xy] = proj(1.6, 0, 0)
  const [zx, zy] = proj(0, 0, 1.6)
  return (
    <g className={s.eixos}>
      <line x1={ox} y1={oy} x2={xx} y2={xy} />
      <line x1={ox} y1={oy} x2={zx} y2={zy} />
    </g>
  )
}

/* Onde ficam as letras dos eixos (em HTML, por cima do SVG, para não encolher no celular). */
const ROTULO_X = proj(1.95, 0, 0)
const ROTULO_Z = proj(0, 0, 1.95)

/** O piso: um losango de 10 × 10 m, com linhas a cada metro. */
function Piso() {
  const linhas = Array.from({ length: 11 }, (_, i) => i - 5)
  return (
    <g transform={PLANO_CHAO}>
      <rect className={s.chao} x="-5" y="-5" width="10" height="10" />
      <g className={s.grade}>
        {linhas.map((t) => (
          <path key={`x${t}`} d={`M${t} -5V5M-5 ${t}H5`} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </g>
  )
}

/**
 * "O QR Code é a origem": um piso de evento em isométrica com a placa do QR no meio.
 * No modo Organizador a pessoa marca pontos (como no app Admin) e vê a posição de cada um
 * em relação ao QR; no modo Visitante os mesmos pontos viram pinos com o nome.
 */
export default function Origem() {
  const titulo = useId()
  const degrade = useSvgId('cenaPino')
  const [modo, setModo] = useState<Modo>('organizador')
  const [marcados, setMarcados] = useState<string[]>([])
  const [mira, setMira] = useState<string | null>(null)
  const [escolha, setEscolha] = useState<string>('todos')
  const [aviso, setAviso] = useState('')
  const organizadorRef = useRef<HTMLButtonElement>(null)

  const pontosMarcados = PONTOS.filter((p) => marcados.includes(p.id))
  const ultimo = PONTOS.find((p) => p.id === marcados[marcados.length - 1])
  const alvo = PONTOS.find((p) => p.id === mira) ?? ultimo ?? MIRA_INICIAL
  const [miraX, miraY] = proj(alvo.x, 0, alvo.z)
  const visiveis =
    escolha === 'todos' ? pontosMarcados : pontosMarcados.filter((p) => p.id === escolha)

  function marcar(p: PontoExemplo) {
    if (marcados.includes(p.id)) return
    setMarcados((atual) => [...atual, p.id])
    const r = relativo(p)
    setAviso(
      `Ponto criado: ${p.nome}, x ${metros(r.x)}, y ${metros(r.y)}, z ${metros(r.z)} metros.`,
    )
  }

  function limpar() {
    if (marcados.length === 0) return
    setMarcados([])
    setEscolha('todos')
    setAviso('Pontos apagados.')
  }

  function trocarModo(novo: Modo) {
    setModo(novo)
    setMira(null)
    setAviso(
      novo === 'visitante'
        ? `Modo Visitante: ${marcados.length} ${marcados.length === 1 ? 'ponto' : 'pontos'} no evento.`
        : 'Modo Organizador.',
    )
  }

  // Caixas atrás da placa são desenhadas antes dela; as da frente, depois.
  const profundidade = (b: Bloco) => b.x0 + b.x1 + b.z0 + b.z1
  const caixas = [...BLOCOS].sort((a, b) => profundidade(a) - profundidade(b))
  const atras = caixas.filter((b) => profundidade(b) < 0)
  const frente = caixas.filter((b) => profundidade(b) >= 0)
  const [qrX, qrY] = proj(0, ALTURA_QR, 0)
  const [, placaTopo] = proj(0, ALTURA_QR + 0.7, 0)

  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          O QR Code é a origem.
        </h2>
        <p className={l.lead}>
          O organizador escaneia o QR do evento e marca pontos no espaço. O visitante escaneia o
          mesmo QR e vê os pinos no mesmo lugar: o QR serve de origem comum para os dois.
        </p>
      </div>

      <div className={s.mesa}>
        <div className={s.controles}>
          <div className={s.modos} role="group" aria-label="Modo do app">
            <button
              ref={organizadorRef}
              type="button"
              aria-pressed={modo === 'organizador'}
              onClick={() => trocarModo('organizador')}
            >
              Organizador
            </button>
            <button
              type="button"
              aria-pressed={modo === 'visitante'}
              onClick={() => trocarModo('visitante')}
            >
              Visitante
            </button>
          </div>

          {modo === 'organizador' ? (
            <div className={s.painel}>
              <p className={s.dica}>Toque para marcar um ponto no chão, como no app Admin.</p>
              <ul className={s.lista}>
                {PONTOS.map((p) => {
                  const feito = marcados.includes(p.id)
                  const r = relativo(p)
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        className={s.marcar}
                        aria-disabled={feito}
                        onClick={() => marcar(p)}
                        onMouseEnter={() => setMira(p.id)}
                        onMouseLeave={() => setMira(null)}
                        onFocus={() => setMira(p.id)}
                        onBlur={() => setMira(null)}
                      >
                        <span className={s.marcarIcone} aria-hidden="true">
                          {feito ? <Visto /> : <Mais />}
                        </span>
                        <span className={s.marcarNome}>
                          {feito ? `${p.nome} marcado` : `Marcar ${p.nome}`}
                        </span>
                        {feito && (
                          <span className={`${s.coord} ${l.num}`}>
                            x {metros(r.x)} y {metros(r.y)} z {metros(r.z)}
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <button
                type="button"
                className={s.limpar}
                aria-disabled={marcados.length === 0}
                onClick={limpar}
              >
                Limpar pontos
              </button>
            </div>
          ) : (
            <div className={s.painel}>
              {pontosMarcados.length === 0 ? (
                <div className={s.vazio}>
                  {/* A mesma frase que o app Visitante mostra quando o evento não tem pontos. */}
                  <p>“Nenhum ponto de interesse disponível neste evento ainda.”</p>
                  <button
                    type="button"
                    className={s.limpar}
                    onClick={() => {
                      trocarModo('organizador')
                      // Este botão some com a troca de modo: o foco vai para "Organizador".
                      organizadorRef.current?.focus()
                    }}
                  >
                    Marcar pontos como organizador
                  </button>
                </div>
              ) : (
                <>
                  <p className={s.dica}>Escolha um ponto de interesse, como no app Visitante.</p>
                  <div className={s.chips} role="group" aria-label="Ponto de interesse">
                    {[{ id: 'todos', nome: 'Todos os pontos' }, ...pontosMarcados].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={escolha === p.id}
                        onClick={() => setEscolha(p.id)}
                      >
                        {p.nome}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <p className={s.nota}>
            Nomes e posições de exemplo. O app Admin grava só a posição (pos_x, pos_y, pos_z), em
            metros a partir da origem comum; o nome do ponto não vem dele.
          </p>
        </div>

        <figure className={s.cena} data-modo={modo}>
          <p className={s.contador}>
            <span>{modo === 'organizador' ? 'Pontos criados' : 'Pontos do evento'}</span>
            <strong className={l.num}>{marcados.length}</strong>
          </p>

          <div className={s.quadro}>
            <svg
              viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
              role="img"
              aria-label={
                modo === 'organizador'
                  ? `Piso de um evento em perspectiva, com a placa do QR Code no centro e ${marcados.length} pontos marcados no chão.`
                  : `O mesmo piso visto pelo visitante: ${visiveis.length} pinos verdes com o nome de cada ponto.`
              }
            >
              <defs>
                <PinoDegrade id={degrade} />
              </defs>
              <Piso />
              <Eixos />
              {atras.map((b) => (
                <Caixa key={`${b.x0}${b.z0}`} b={b} />
              ))}
              <Placa />
              {frente.map((b) => (
                <Caixa key={`${b.x0}${b.z0}`} b={b} />
              ))}

              {/* Origem: o centro do QR */}
              <circle className={s.origem} cx={qrX} cy={qrY} r="3.5" />

              {modo === 'organizador' ? (
                <>
                  {pontosMarcados.map((p) => {
                    const [x, y] = proj(p.x, 0, p.z)
                    return (
                      <g key={p.id} transform={`translate(${x} ${y})`}>
                        <g className={s.carimbo} transform={PLANO_CHAO}>
                          <circle r="0.34" />
                          <circle r="0.08" className={s.carimboCentro} />
                        </g>
                      </g>
                    )
                  })}
                  {/* O retículo do hit-test: segue o ponto em foco */}
                  <g className={s.mira} style={{ transform: `translate(${miraX}px, ${miraY}px)` }}>
                    <g transform={PLANO_CHAO}>
                      <circle r="0.42" />
                    </g>
                  </g>
                </>
              ) : (
                visiveis.map((p, i) => {
                  const [x, y] = proj(p.x, 0, p.z)
                  const [, topo] = proj(p.x, PINO_Y, p.z)
                  return (
                    <g key={p.id}>
                      <g transform={`translate(${x} ${y})`}>
                        <g transform={PLANO_CHAO}>
                          <circle className={s.sombra} r="0.24" />
                        </g>
                      </g>
                      {/*
                       * Posição no grupo de fora e animação no de dentro: no SVG o
                       * transform-origin da animação também valeria para o translate/scale.
                       */}
                      <g
                        transform={`translate(${x - 24 * PINO_ESCALA} ${topo - PINO_ALTURA}) scale(${PINO_ESCALA})`}
                      >
                        <g className={s.pino} style={{ animationDelay: `${i * 90}ms` }}>
                          <PinoFormas fill={`url(#${degrade})`} />
                        </g>
                      </g>
                    </g>
                  )
                })
              )}
            </svg>

            {/* Rótulos em HTML, por cima do SVG: crescem com o zoom e quebram bem. */}
            <span
              className={s.rotuloOrigem}
              style={emPorcento(qrX, placaTopo - 6)}
              aria-hidden="true"
            >
              QR <span className={l.num}>(0, 0, 0)</span>
            </span>
            {/* As letras dos eixos só importam para ler coordenadas, no modo Organizador. */}
            {modo === 'organizador' && (
              <>
                <span className={s.rotuloEixo} style={emPorcento(...ROTULO_X)} aria-hidden="true">
                  x
                </span>
                <span className={s.rotuloEixo} style={emPorcento(...ROTULO_Z)} aria-hidden="true">
                  z
                </span>
              </>
            )}
            {modo === 'organizador'
              ? pontosMarcados.map((p) => {
                  const [x, y] = proj(p.x, 0, p.z)
                  const r = relativo(p)
                  return (
                    <span
                      key={p.id}
                      className={`${s.rotuloCoord} ${l.num}`}
                      data-ultimo={p.id === ultimo?.id || undefined}
                      data-lado={x < 0 ? 'esquerda' : 'direita'}
                      style={emPorcento(x, y + 14)}
                      aria-hidden="true"
                    >
                      <span>x {metros(r.x)}</span>
                      <span>y {metros(r.y)}</span>
                      <span>z {metros(r.z)}</span>
                    </span>
                  )
                })
              : visiveis.map((p, i) => {
                  const [x] = proj(p.x, 0, p.z)
                  const [, topo] = proj(p.x, PINO_Y, p.z)
                  return (
                    <span
                      key={p.id}
                      className={s.rotuloNome}
                      style={{
                        ...emPorcento(x, topo - PINO_ALTURA - 5),
                        animationDelay: `${120 + i * 90}ms`,
                      }}
                      aria-hidden="true"
                    >
                      {p.nome}
                    </span>
                  )
                })}
          </div>
        </figure>
      </div>

      <p className={l.srOnly} aria-live="polite">
        {aviso}
      </p>
    </section>
  )
}

function Mais() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M8 2.5v11M2.5 8h11" />
    </svg>
  )
}

function Visto() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="m2.5 8.5 3.5 3.5 7.5-8" />
    </svg>
  )
}
