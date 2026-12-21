/**
 * A regra de risco do protótipo em Java (br/com/ecoalert/bean/AnaliseRegiao.java), portada
 * linha a linha. São funções puras, sem React, para dar para testar fora da página.
 *
 * O Java tem três versões de `analisarRisco` (sobrecarga): só temperatura, temperatura e
 * umidade, ou os três dados. Cada uma usa faixas e limites próprios. Aqui, `Dados` diz qual
 * delas vale, do mesmo jeito que o `exibirInformacoes` escolhe pelo que a cidade informou.
 */

export type Nivel = 'BAIXO' | 'MÉDIO' | 'ALTO'

/** Quais dados a cidade informou: decide qual versão do método roda. */
export type Dados = 'temperatura' | 'temperatura-umidade' | 'todos'

export type Fator = 'temperatura' | 'umidade' | 'vento'

export interface Entrada {
  dados: Dados
  /** °C */
  temperatura: number
  /** % */
  umidade: number
  /** km/h */
  vento: number
}

export interface PontoFator {
  fator: Fator
  pontos: number
  /** Maior pontuação possível do fator nesta versão da regra. */
  max: number
}

export interface Resultado {
  nivel: Nivel
  /** Vazio na versão só com temperatura: ela compara a temperatura direto, sem pontos. */
  pontos: PontoFator[]
  soma: number
  /** Menor e maior soma possíveis, para desenhar a régua. */
  escala: { min: number; max: number }
  /** As somas que a regra consegue dar (com 2, 3 ou 5 pontos, o 9 nunca sai). */
  somas: number[]
  /** A partir de que soma (ou temperatura) o nível vira MÉDIO e ALTO. */
  limites: { medio: number; alto: number }
}

/** Mensagens literais de `notificacaoPrevensao` (as mesmas da tela de notificações). */
export const MENSAGEM: Record<Nivel, string> = {
  BAIXO: 'Condições seguras no momento. Mantenha a vigilância.',
  MÉDIO:
    'Clima propício a focos de incêndio. Evite queimar lixo, fazer fogueiras ou descartar bitucas de cigarro em áreas abertas.',
  ALTO: 'Alto risco de queimadas devido às condições do tempo. Não utilize fogo em hipótese alguma e acione as autoridades ao menor sinal de fumaça.',
}

/** Todas as somas distintas de `fatores` parcelas, cada uma com um dos `pontos`. */
function somasPossiveis(pontos: number[], fatores: number): number[] {
  let somas = [0]
  for (let i = 0; i < fatores; i++) somas = somas.flatMap((s) => pontos.map((p) => s + p))
  return [...new Set(somas)].sort((a, b) => a - b)
}

/** analisarRisco(temperatura) */
function soTemperatura(t: number): Resultado {
  const nivel: Nivel = t > 35 ? 'ALTO' : t >= 25 ? 'MÉDIO' : 'BAIXO'
  return {
    nivel,
    pontos: [],
    soma: t,
    escala: { min: 0, max: 45 },
    somas: [],
    limites: { medio: 25, alto: 35 },
  }
}

/** analisarRisco(temperatura, umidade): pontos 2, 3 ou 5 por fator. */
function temperaturaUmidade(t: number, u: number): Resultado {
  const riscoTemp = t < 25 ? 2 : t <= 30 ? 3 : 5
  const riscoUmid = u > 60 ? 2 : u >= 30 ? 3 : 5
  const soma = riscoTemp + riscoUmid
  const nivel: Nivel = soma >= 8 ? 'ALTO' : soma >= 6 ? 'MÉDIO' : 'BAIXO'
  return {
    nivel,
    pontos: [
      { fator: 'temperatura', pontos: riscoTemp, max: 5 },
      { fator: 'umidade', pontos: riscoUmid, max: 5 },
    ],
    soma,
    escala: { min: 4, max: 10 },
    somas: somasPossiveis([2, 3, 5], 2),
    limites: { medio: 6, alto: 8 },
  }
}

/** analisarRisco(temperatura, umidade, vento): pontos 1, 2 ou 3 por fator. */
function todos(t: number, u: number, v: number): Resultado {
  const riscoTemp = t < 25 ? 1 : t <= 30 ? 2 : 3
  const riscoUmid = u > 60 ? 1 : u >= 30 ? 2 : 3
  const riscoVento = v < 10 ? 1 : v <= 20 ? 2 : 3
  const soma = riscoTemp + riscoUmid + riscoVento
  const nivel: Nivel = soma >= 8 ? 'ALTO' : soma >= 5 ? 'MÉDIO' : 'BAIXO'
  return {
    nivel,
    pontos: [
      { fator: 'temperatura', pontos: riscoTemp, max: 3 },
      { fator: 'umidade', pontos: riscoUmid, max: 3 },
      { fator: 'vento', pontos: riscoVento, max: 3 },
    ],
    soma,
    escala: { min: 3, max: 9 },
    somas: somasPossiveis([1, 2, 3], 3),
    limites: { medio: 5, alto: 8 },
  }
}

export function analisarRisco(e: Entrada): Resultado {
  if (e.dados === 'temperatura') return soTemperatura(e.temperatura)
  if (e.dados === 'temperatura-umidade') return temperaturaUmidade(e.temperatura, e.umidade)
  return todos(e.temperatura, e.umidade, e.vento)
}

/** Espaço que não quebra: o número e a unidade ficam sempre na mesma linha ("30 °C"). */
export const NB = '\u00a0'

/** Faixas de cada fator na versão escolhida, para a pessoa ver de onde saem os pontos. */
export function faixas(dados: Dados, fator: Fator): string {
  const c = `${NB}°C`
  if (dados === 'temperatura')
    return `abaixo de 25${c}: baixo; de 25${c} a 35${c}: médio; acima de 35${c}: alto`
  const p = dados === 'todos' ? [1, 2, 3] : [2, 3, 5]
  if (fator === 'temperatura')
    return `abaixo de 25${c}: ${p[0]}; de 25${c} a 30${c}: ${p[1]}; acima de 30${c}: ${p[2]}`
  if (fator === 'umidade')
    return `acima de 60%: ${p[0]}; de 30% a 60%: ${p[1]}; abaixo de 30%: ${p[2]}`
  const k = `${NB}km/h`
  return `abaixo de 10${k}: ${p[0]}; de 10 a 20${k}: ${p[1]}; acima de 20${k}: ${p[2]}`
}

export interface Cidade extends Entrada {
  nome: string
}

/**
 * As cinco cidades de exemplo do Main.java, com os valores fixos no código. Pelotas só tem
 * temperatura e Carapicuíba só temperatura e umidade, então caem em outra versão da regra.
 * (Os valores que faltam ficam em 0, como no Java; a página mostra "não informado".)
 */
export const CIDADES: Cidade[] = [
  { nome: 'Cuiabá', dados: 'todos', temperatura: 36.5, umidade: 25, vento: 18 },
  { nome: 'Jundiaí', dados: 'todos', temperatura: 28, umidade: 45, vento: 10 },
  {
    nome: 'São Bernardo do Campo',
    dados: 'todos',
    temperatura: 24,
    umidade: 65,
    vento: 5,
  },
  {
    nome: 'Pelotas',
    dados: 'temperatura',
    temperatura: 9,
    umidade: 0,
    vento: 0,
  },
  {
    nome: 'Carapicuíba',
    dados: 'temperatura-umidade',
    temperatura: 26,
    umidade: 10,
    vento: 0,
  },
]

/** Número no jeito brasileiro: 36,5 e não 36.5. */
export function br(n: number): string {
  return n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
}
