import { telaDa } from '../data/boia'
import type { Leituras, LinhaTela } from '../data/boia'
import l from './shared.module.css'
import s from './Display.module.css'

/** Canto da tela (240×320) dentro da placa vermelha do módulo, como o Wokwi desenha. */
const TELA_X = 16
const TELA_Y = 36

const COR: Record<LinhaTela['partes'][number]['cor'], string> = {
  ciano: 'var(--tft-ciano)',
  branco: '#ffffff',
  verde: 'var(--tft-verde)',
  vermelho: 'var(--tft-vermelho)',
}

/**
 * O display ILI9341 em pé, desenhado em SVG com as posições do `setCursor` do código.
 * A fonte do display ocupa 6 px por caractere vezes o `setTextSize`, com a letra de 5 px e
 * 1 px de folga. A JetBrains Mono tem avanço de 0,6 em: em 9 px × tamanho a letra fica um
 * pouco menor, e o espaçamento completa as mesmas colunas (12 px no tamanho 2, 18 px no 3).
 * O desenho é escondido do leitor de tela; a lista logo abaixo diz o mesmo em texto.
 */
export default function Display({ leituras }: { leituras: Leituras }) {
  const linhas = telaDa(leituras)

  return (
    <>
      <svg className={s.placa} viewBox="0 0 272 392" aria-hidden="true" focusable="false">
        <rect width="272" height="392" rx="10" fill="#b3161d" />
        <text x="136" y="22" textAnchor="middle" className={s.nomePlaca}>
          ILI9341
        </text>
        <rect x="9" y="29" width="254" height="334" rx="3" fill="#f3e4e8" />
        <rect x={TELA_X} y={TELA_Y} width="240" height="320" fill="#000" />
        {/* Cabo flexível e os 9 pinos do módulo, no pé da placa. */}
        <rect x="60" y="363" width="152" height="9" fill="#c46a26" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={88 + i * 12} cy="381" r="3.2" fill="#e9c46a" />
        ))}

        <g className={s.texto}>
          {linhas.map((linha) =>
            linha.partes.map((p) => (
              <text
                key={`${linha.y}-${p.coluna}`}
                x={TELA_X + linha.x + p.coluna * 6 * linha.tamanho}
                y={TELA_Y + linha.y + 7 * linha.tamanho}
                fontSize={9 * linha.tamanho}
                letterSpacing={0.6 * linha.tamanho}
                fill={COR[p.cor]}
              >
                {p.texto}
              </text>
            )),
          )}
        </g>
      </svg>

      <ul className={l.srOnly}>
        {linhas.slice(1).map((linha, i) =>
          // Rótulo e valor vêm em linhas separadas no display; aqui viram uma frase só.
          i % 2 === 0 ? null : (
            <li key={linha.y}>
              {linhas[i].partes[0].texto} {linha.partes.map((p) => p.texto).join(' ')}
            </li>
          ),
        )}
      </ul>
    </>
  )
}
