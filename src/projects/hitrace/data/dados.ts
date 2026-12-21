/*
 * O catálogo do jogo, copiado de src/json/dados.json do app (Leandrns/hitrace_formula-e).
 * Ficaram de fora só as fotos: vinham de URLs de terceiros e hoje não carregam.
 * Nomes, preços, equipes e "desempenho" estão como no arquivo, inclusive as estranhezas
 * (ex.: "Rowland" na Nissan sem estar na lista de pilotos; Envision, Cupra e DS Techeetah
 * aparecem nos pilotos e motores, mas não na lista de equipes). É um port fiel, não uma correção.
 */

export interface Piloto {
  id: number
  nome: string
  equipe: string
  preco: number
  desempenho: number
}

export interface Equipe {
  id: number
  nome: string
  /** Nomes dos pilotos que pontuam pela equipe. */
  pilotos: string[]
  preco: number
  desempenho: number
}

export interface Motor {
  id: number
  nome: string
  /** Nomes das equipes que usam o motor. */
  equipes: string[]
  preco: number
  desempenho: number
}

export interface Tecnico {
  id: number
  nome: string
  equipe: string
  /** Equipe e motor ligados ao chefe; só o nome da equipe casa com a lista de equipes. */
  componentes: string[]
  preco: number
  desempenho: number
}

/** Pontos por posição de chegada (do 1º ao 10º). Do 11º em diante: 0. */
export const PONTOS_POR_POSICAO = [25, 18, 15, 12, 10, 8, 6, 4, 2, 2]

/** No app, "pilotos1" e "pilotos2" são a mesma lista; a corrida usa "pilotos1", nesta ordem. */
export const PILOTOS: Piloto[] = [
  { id: 0, nome: 'Nick DE VRIES', equipe: 'Mahindra Racing', preco: 15, desempenho: 12 },
  { id: 1, nome: 'Mitch EVANS', equipe: 'Jaguar TCS Racing', preco: 18, desempenho: 16 },
  { id: 2, nome: 'Antonio Felix DA COSTA', equipe: 'Porsche', preco: 17, desempenho: 15 },
  { id: 3, nome: 'Pascal WEHRLEIN', equipe: 'Porsche', preco: 20, desempenho: 18 },
  { id: 4, nome: 'Edoardo MORTARA', equipe: 'Mahindra Racing', preco: 16, desempenho: 13 },
  { id: 5, nome: 'Sebastian BUEMI', equipe: 'Envision', preco: 15, desempenho: 12 },
  { id: 6, nome: 'Jean-Éric VERGNE', equipe: 'DS Techeetah', preco: 14, desempenho: 11 },
  { id: 7, nome: 'Nico MÜLLER', equipe: 'Cupra', preco: 15, desempenho: 12 },
  { id: 8, nome: 'Robin FRIJNS', equipe: 'Envision', preco: 16, desempenho: 14 },
  { id: 9, nome: 'Stoffel VANDOORNE', equipe: 'Nissan', preco: 17, desempenho: 15 },
  { id: 10, nome: 'Di GRASSI', equipe: 'ERT', preco: 15, desempenho: 12 },
  { id: 11, nome: 'Jake HUGHES', equipe: 'McLaren', preco: 18, desempenho: 16 },
]

export const EQUIPES: Equipe[] = [
  {
    id: 0,
    nome: 'Mahindra Racing',
    pilotos: ['Nick DE VRIES', 'Edoardo MORTARA'],
    preco: 15,
    desempenho: 14,
  },
  { id: 1, nome: 'Jaguar TCS Racing', pilotos: ['Mitch EVANS'], preco: 14, desempenho: 13 },
  {
    id: 2,
    nome: 'Porsche',
    pilotos: ['Pascal WEHRLEIN', 'Antonio Felix DA COSTA'],
    preco: 16,
    desempenho: 15,
  },
  { id: 3, nome: 'Penske', pilotos: ['Jean-Éric VERGNE'], preco: 13, desempenho: 12 },
  { id: 4, nome: 'ERT', pilotos: ['Di GRASSI'], preco: 14, desempenho: 13 },
  { id: 5, nome: 'McLaren', pilotos: ['Jake HUGHES'], preco: 17, desempenho: 16 },
  { id: 6, nome: 'Nissan', pilotos: ['Rowland', 'Stoffel VANDOORNE'], preco: 16, desempenho: 15 },
]

export const MOTORES: Motor[] = [
  {
    id: 0,
    nome: 'Jaguar Type-6',
    equipes: ['Jaguar TCS Racing', 'Envision'],
    preco: 14,
    desempenho: 12,
  },
  {
    id: 1,
    nome: 'Mahindra M9Electro',
    equipes: ['Mahindra Racing', 'ERT'],
    preco: 15,
    desempenho: 13,
  },
  { id: 2, nome: 'Porsche 99X', equipes: ['Porsche'], preco: 16, desempenho: 14 },
  { id: 3, nome: 'Nissan e-4ORCE', equipes: ['McLaren', 'Nissan'], preco: 15, desempenho: 13 },
]

export const TECNICOS: Tecnico[] = [
  {
    id: 0,
    nome: 'Florian MODLINGER',
    equipe: 'Porsche',
    componentes: ['Porsche', 'Porsche 99X'],
    preco: 15,
    desempenho: 12,
  },
  {
    id: 1,
    nome: 'Frederic Bertrand',
    equipe: 'Mahindra Racing',
    componentes: ['Mahindra Racing', 'Mahindra M9Electro'],
    preco: 14,
    desempenho: 11,
  },
  {
    id: 2,
    nome: 'James Barclay',
    equipe: 'Jaguar',
    componentes: ['Jaguar TCS Racing', 'Jaguar Type-6'],
    preco: 14,
    desempenho: 11,
  },
  {
    id: 3,
    nome: 'Tommaso Volpe',
    equipe: 'Nissan',
    componentes: ['Nissan', 'Nissan e-4ORCE'],
    preco: 14,
    desempenho: 11,
  },
]
