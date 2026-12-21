// Cenários do detector de queda, copiados da suíte de testes do app
// (mmaniezo/garupa-sp-mobile: src/domain/queda/__tests__/detector.test.ts).
// O gerador abaixo é o mesmo do teste (`trajeto`): acelerômetro a 20 Hz, GPS a 1 Hz
// e o mesmo ruído pseudoaleatório, então os traçados são os dados que o teste usa.

interface Trecho {
  ate: number
  kmh: number
  g: number
  ruido?: number
}

export interface Cenario {
  nome: string
  /** O que o detector faz nesse cenário, segundo o teste. */
  resultado: 'abre' | 'nao-abre'
  trechos: Trecho[]
  picos: { em: number; g: number }[]
}

export const CENARIOS: Cenario[] = [
  {
    nome: 'Buraco forte, sem queda de velocidade',
    resultado: 'nao-abre',
    trechos: [{ ate: 30_000, kmh: 40, g: 1, ruido: 0.3 }],
    picos: [{ em: 10_000, g: 5 }],
  },
  {
    nome: 'Parada brusca no semáforo, sem impacto',
    resultado: 'nao-abre',
    trechos: [
      { ate: 10_000, kmh: 40, g: 1, ruido: 0.3 },
      { ate: 12_000, kmh: 15, g: 1.6 },
      { ate: 30_000, kmh: 0, g: 1 },
    ],
    picos: [],
  },
  {
    nome: 'Celular derrubado, parado em casa',
    resultado: 'nao-abre',
    trechos: [{ ate: 30_000, kmh: 0, g: 1 }],
    picos: [{ em: 5_000, g: 7 }],
  },
  {
    nome: 'Celular na mochila, numa freada forte',
    resultado: 'nao-abre',
    trechos: [
      { ate: 10_000, kmh: 45, g: 1, ruido: 0.4 },
      { ate: 13_000, kmh: 10, g: 1.9 },
      { ate: 30_000, kmh: 0, g: 1 },
    ],
    picos: [],
  },
  {
    nome: 'Impacto e parada, mas a pessoa se levanta',
    resultado: 'nao-abre',
    trechos: [
      { ate: 10_000, kmh: 40, g: 1, ruido: 0.3 },
      { ate: 30_000, kmh: 0, g: 1, ruido: 0.8 },
    ],
    picos: [{ em: 10_000, g: 6 }],
  },
  {
    nome: 'Queda a 40 km/h, seguida de imobilidade',
    resultado: 'abre',
    trechos: [
      { ate: 10_000, kmh: 40, g: 1, ruido: 0.3 },
      { ate: 25_000, kmh: 0, g: 1, ruido: 0.02 },
    ],
    picos: [{ em: 10_000, g: 6 }],
  },
]

/** Fim do cenário (ms): o último trecho. */
export const duracao = (c: Cenario) => c.trechos[c.trechos.length - 1].ate

/** Leituras do cenário, como o `trajeto` do teste: g a cada 50 ms e km/h a cada 1 s. */
export function leituras(c: Cenario) {
  const g: { em: number; valor: number }[] = []
  const kmh: { em: number; valor: number }[] = []
  let inicio = 0
  let semente = 1
  const aleatorio = () => {
    semente = (semente * 16807) % 2147483647
    return semente / 2147483647 - 0.5
  }
  for (const t of c.trechos) {
    for (let ms = inicio; ms < t.ate; ms += 50) {
      const pico = c.picos.find((p) => p.em === ms)
      const ruido = (t.ruido ?? 0.03) * aleatorio() * 2
      g.push({ em: ms, valor: Math.abs(pico ? pico.g : t.g + ruido) })
      if (ms % 1000 === 0) kmh.push({ em: ms, valor: t.kmh })
    }
    inicio = t.ate
  }
  return { g, kmh }
}
