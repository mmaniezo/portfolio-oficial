import BackLink from '../../../components/BackLink'
import logo from '../assets/logo-navy.png'
import { meta } from '../meta'
import { PinoDegrade, PinoFormas } from './Pino'
import { useSvgId } from './useSvgId'
import s from './Abertura.module.css'

/*
 * O piso em perspectiva de um ponto só: linhas de 1 m que fogem para o horizonte.
 * Z é a distância até a câmera, X o deslocamento lateral, em metros.
 */
const CX = 320
const HORIZONTE = 250
const FOCO = 560
const ALTURA = 1.6
const telaY = (z: number) => HORIZONTE + (FOCO * ALTURA) / z
const telaX = (x: number, z: number) => CX + (FOCO * x) / z
const Z_PERTO = 2
const Z_LONGE = 18

const LINHAS_X = Array.from({ length: 37 }, (_, i) => i - 18).map(
  (x) => `M${telaX(x, Z_PERTO)} ${telaY(Z_PERTO)}L${telaX(x, Z_LONGE)} ${telaY(Z_LONGE)}`,
)
const LINHAS_Z = Array.from({ length: Z_LONGE - Z_PERTO + 1 }, (_, i) => i + Z_PERTO).map(
  (z) => `M${telaX(-18, z)} ${telaY(z)}L${telaX(18, z)} ${telaY(z)}`,
)

/** Um círculo no chão, visto em perspectiva: vira uma elipse um pouco achatada na frente. */
function aro(z: number, r: number) {
  const perto = telaY(z - r)
  const longe = telaY(z + r)
  return { cy: (perto + longe) / 2, rx: (FOCO * r) / z, ry: (perto - longe) / 2 }
}
const Z_ARO = 3.4
const ARO_FORA = aro(Z_ARO, 0.5)
const ARO_DENTRO = aro(Z_ARO, 0.38)

/** Os três problemas, com as palavras da landing page do projeto (ProblemsSection.jsx). */
const PROBLEMAS = [
  { titulo: 'Visitantes perdidos', texto: 'Mapas estáticos e sinalização confusa.' },
  { titulo: 'Tempo desperdiçado', texto: 'Tempo gasto procurando estandes.' },
  { titulo: 'Baixo engajamento', texto: 'Falta de interatividade.' },
]

/** O pino grande pousando sobre o retículo: o único momento que anima sozinho na página. */
function Cena() {
  const degrade = useSvgId('heroPino')
  const fade = useSvgId('heroFade')
  const mascara = useSvgId('heroMascara')
  const horizonte = useSvgId('heroHorizonte')
  const mascaraHorizonte = useSvgId('heroMascaraHorizonte')

  return (
    <svg className={s.cena} viewBox="0 0 640 680" aria-hidden="true" focusable="false">
      <defs>
        <PinoDegrade id={degrade} />
        <radialGradient id={fade} cx="320" cy="560" r="620" gradientUnits="userSpaceOnUse">
          <stop offset="0.3" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <linearGradient
          id={horizonte}
          x1="0"
          x2="0"
          y1="250"
          y2="680"
          gradientUnits="userSpaceOnUse"
        >
          {/* Some no horizonte e também na beira de perto: o piso não termina numa linha reta. */}
          <stop offset="0" stopColor="#000" />
          <stop offset="0.42" stopColor="#fff" />
          <stop offset="0.78" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={mascara} maskUnits="userSpaceOnUse" x="-800" y="0" width="2240" height="680">
          <rect x="-800" y="0" width="2240" height="680" fill={`url(#${fade})`} />
        </mask>
        <mask
          id={mascaraHorizonte}
          maskUnits="userSpaceOnUse"
          x="-800"
          y="0"
          width="2240"
          height="680"
        >
          <rect x="-800" y="0" width="2240" height="680" fill={`url(#${horizonte})`} />
        </mask>
      </defs>

      {/* Piso */}
      <g mask={`url(#${mascara})`}>
        <g className={s.piso} mask={`url(#${mascaraHorizonte})`}>
          {LINHAS_X.map((d) => (
            <path key={d} d={d} />
          ))}
          {LINHAS_Z.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>

      {/* Retículo do hit-test, no chão, embaixo do pino */}
      <g className={s.aro}>
        <ellipse cx={CX} cy={ARO_FORA.cy} rx={ARO_FORA.rx} ry={ARO_FORA.ry} />
        <ellipse cx={CX} cy={ARO_DENTRO.cy} rx={ARO_DENTRO.rx} ry={ARO_DENTRO.ry} />
      </g>
      <ellipse className={s.sombra} cx={CX} cy={ARO_FORA.cy} rx="44" ry="12" />

      {/* O pino: cai uma vez e depois flutua, como no app */}
      <g className={s.queda}>
        <g className={s.flutua}>
          <g transform="translate(212 186) scale(4.5)">
            <PinoFormas fill={`url(#${degrade})`} />
          </g>
          {/* Etiqueta: fundo escuro translúcido e texto branco em negrito, como o app desenha */}
          <g className={s.etiqueta}>
            <rect x="222" y="118" width="196" height="50" rx="12" />
            <text x={CX} y="151" textAnchor="middle">
              Estande 12
            </text>
          </g>
        </g>
      </g>
    </svg>
  )
}

/** Abertura: o logo, a frase da landing page e o pino pousando no piso do evento. */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.bar}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.texto}>
        <img className={s.logo} src={logo} alt="LocalizAR" width="653" height="163" />
        <p className={s.contexto}>Iniciação Científica da FIAP, 2025</p>
        <h1 className={s.titulo}>Navegue em eventos com Realidade Aumentada.</h1>
        <p className={s.apoio}>
          Sem apps para baixar: a AR roda direto no navegador do celular. Basta escanear o QR Code
          do evento.
        </p>
      </div>

      <div className={s.palco}>
        <Cena />
      </div>

      <ul className={s.problemas} aria-label="Os problemas que o projeto ataca">
        {PROBLEMAS.map((p) => (
          <li key={p.titulo}>
            <strong>{p.titulo}</strong>
            <span>{p.texto}</span>
          </li>
        ))}
      </ul>
    </header>
  )
}
