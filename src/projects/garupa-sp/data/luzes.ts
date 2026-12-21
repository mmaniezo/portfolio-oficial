// Linguagem de luz da pulseira, com os tempos reais do firmware
// (Leandrns/garupa-sp-wearable: sketch.ino, corDoEfeito/somDoEfeito/duracaoMs, e o README).
// Cores do LED como o app as mostra na tela Pulseira (src/app/pulseira.tsx, tema escuro).

export type LuzId =
  | 'turno_ativo'
  | 'ponto_critico'
  | 'mensagem'
  | 'contagem_queda'
  | 'sos_enviado'
  | 'cancelado'
  | 'turno_encerrado'
  | 'sem_conexao'

export interface Luz {
  id: LuzId
  nome: string
  cor: string
  /** Padrão da luz, como na tabela do README da pulseira. */
  padrao: string
  /** Som, ou null quando não há. */
  som: string | null
  /** Trecho mostrado na partitura e tocado no LED, em ms. */
  janela: number
  /** Se o padrão se repete: de onde volta a tocar quando chega ao fim da janela. */
  repeteDe?: number
  /** LED aceso no instante t (ms desde o início do alerta). */
  acesa: (t: number) => boolean
  /** Buzzer tocando no instante t. */
  bipe: (t: number) => boolean
}

const VERDE = '#3CCB7F'
const AMBAR = '#F5A524'
const AZUL = '#5B8CFF'
const VERMELHO = '#FF5A5A'
const BRANCO = '#FFFFFF'

export const LUZES: Luz[] = [
  {
    id: 'turno_ativo',
    nome: 'Turno ativo',
    cor: VERDE,
    padrao: 'pulso verde de 150 ms a cada 10 s',
    som: null,
    janela: 10_000,
    repeteDe: 0,
    acesa: (t) => t < 150,
    bipe: () => false,
  },
  {
    id: 'ponto_critico',
    nome: 'Ponto crítico',
    cor: AMBAR,
    padrao: '3 piscadas âmbar em 900 ms',
    som: 'bipe de 100 ms',
    janela: 1_000,
    acesa: (t) => t < 900 && t % 300 < 150,
    bipe: (t) => t < 100,
  },
  {
    id: 'mensagem',
    nome: 'Mensagem',
    cor: AZUL,
    padrao: 'azul por 800 ms',
    som: null,
    janela: 1_000,
    acesa: (t) => t < 800,
    bipe: () => false,
  },
  {
    id: 'contagem_queda',
    nome: 'Contagem da queda',
    cor: VERMELHO,
    padrao: 'vermelho a 4 Hz por 15 s',
    som: 'bipe a cada 500 ms',
    janela: 15_000,
    acesa: (t) => t < 15_000 && Math.floor(t / 125) % 2 === 0,
    bipe: (t) => t < 15_000 && t % 500 < 80,
  },
  {
    id: 'sos_enviado',
    nome: 'SOS enviado',
    cor: VERMELHO,
    padrao: 'vermelho fixo por 10 s, depois 1 s aceso e 1 s apagado',
    som: 'dois bipes',
    janela: 14_000,
    repeteDe: 10_000,
    acesa: (t) => t < 10_000 || (t - 10_000) % 2_000 < 1_000,
    bipe: (t) => t < 100 || (t >= 200 && t < 300),
  },
  {
    id: 'cancelado',
    nome: 'Cancelado',
    cor: VERDE,
    padrao: 'verde fixo por 3 s',
    som: 'bipe',
    janela: 3_500,
    acesa: (t) => t < 3_000,
    bipe: (t) => t < 100,
  },
  {
    id: 'turno_encerrado',
    nome: 'Turno encerrado',
    cor: VERDE,
    padrao: '2 piscadas verdes',
    som: null,
    janela: 1_000,
    acesa: (t) => t < 600 && t % 300 < 150,
    bipe: () => false,
  },
  {
    id: 'sem_conexao',
    nome: 'Sem conexão',
    cor: BRANCO,
    padrao: 'branco por 800 ms a cada 3 s',
    som: null,
    janela: 3_000,
    repeteDe: 0,
    acesa: (t) => t < 800,
    bipe: () => false,
  },
]

/** Trechos [início, fim] em que a função vale true, amostrando a janela de 5 em 5 ms. */
export function trechos(f: (t: number) => boolean, janela: number): [number, number][] {
  const lista: [number, number][] = []
  let inicio: number | null = null
  for (let t = 0; t <= janela; t += 5) {
    const ligado = t < janela && f(t)
    if (ligado && inicio === null) inicio = t
    if (!ligado && inicio !== null) {
      lista.push([inicio, t])
      inicio = null
    }
  }
  return lista
}
