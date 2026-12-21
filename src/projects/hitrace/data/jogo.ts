/*
 * As regras do HitRace, portadas para funções puras a partir do app:
 * - escalação e créditos: Escalacao, CardOpcao e context/UserContext.jsx;
 * - corrida e pontuação: components/ClassPilotos/index.jsx.
 * O import com ".ts" deixa o Node rodar este arquivo direto no teste (node --experimental-strip-types).
 */
import {
  EQUIPES,
  MOTORES,
  PILOTOS,
  PONTOS_POR_POSICAO,
  TECNICOS,
  type Equipe,
  type Piloto,
} from './dados.ts'

/** "Ao criar sua conta você recebe 100 créditos" (EntendaJogo). O protótipo publicado começava com 80. */
export const CREDITOS_INICIAIS = 100

/** Uma troca de posições a cada 500 ms (setInterval do ClassPilotos). */
export const PASSO_MS = 500
/** A corrida para depois de 30 s (setTimeout do ClassPilotos). */
export const DURACAO_MS = 30_000
export const PASSOS = DURACAO_MS / PASSO_MS
/** Queda de bateria por passo, escrita como no código: 100 / (30 × (1000 / 500)). */
export const QUEDA_BATERIA = 100 / (30 * (1000 / PASSO_MS))
export const BATERIA_MINIMA = 4
/** O contador de voltas do componente Corrida: 37 voltas, uma a cada 800 ms. */
export const VOLTAS = 37
const VOLTA_MS = 800

/* ---------- Escalação ---------- */

export type Vaga = 'piloto1' | 'piloto2' | 'equipe' | 'motor' | 'tecnico'

export const VAGAS: { vaga: Vaga; titulo: string }[] = [
  { vaga: 'piloto1', titulo: 'Piloto 1' },
  { vaga: 'piloto2', titulo: 'Piloto 2' },
  { vaga: 'equipe', titulo: 'Equipe' },
  { vaga: 'motor', titulo: 'Motor' },
  { vaga: 'tecnico', titulo: 'Chefe de equipe' },
]

/** O id escolhido em cada vaga (null = vazia). */
export type Escalacao = Record<Vaga, number | null>

export const ESCALACAO_VAZIA: Escalacao = {
  piloto1: null,
  piloto2: null,
  equipe: null,
  motor: null,
  tecnico: null,
}

/** Uma escalação pronta (84 créditos) para quem quer só ver a corrida: a Porsche inteira. */
export const ESCALACAO_EXEMPLO: Escalacao = {
  piloto1: 3, // Pascal WEHRLEIN, 20
  piloto2: 2, // Antonio Felix DA COSTA, 17
  equipe: 2, // Porsche, 16
  motor: 2, // Porsche 99X, 16
  tecnico: 0, // Florian MODLINGER, 15
}

/** Uma opção da lista de uma vaga, com o que aparece no cartão. */
export interface Opcao {
  id: number
  nome: string
  preco: number
  desempenho: number
  /** Linha de apoio: a equipe do piloto, os pilotos da equipe etc. */
  detalhe: string
}

function catalogo(vaga: Vaga): Opcao[] {
  switch (vaga) {
    case 'piloto1':
    case 'piloto2':
      return PILOTOS.map((p) => ({ ...p, detalhe: p.equipe }))
    case 'equipe':
      return EQUIPES.map((e) => ({ ...e, detalhe: e.pilotos.join(', ') }))
    case 'motor':
      return MOTORES.map((m) => ({ ...m, detalhe: m.equipes.join(', ') }))
    case 'tecnico':
      return TECNICOS.map((t) => ({ ...t, detalhe: t.equipe }))
  }
}

/** A opção escolhida numa vaga, ou null. */
export function escolhida(escalacao: Escalacao, vaga: Vaga): Opcao | null {
  const id = escalacao[vaga]
  if (id === null) return null
  return catalogo(vaga).find((o) => o.id === id) ?? null
}

/**
 * As opções de uma vaga. Como no Escalacao, um piloto escolhido numa vaga sai da lista da outra.
 */
export function opcoesDaVaga(escalacao: Escalacao, vaga: Vaga): Opcao[] {
  const outra = vaga === 'piloto1' ? 'piloto2' : vaga === 'piloto2' ? 'piloto1' : null
  const bloqueado = outra ? escalacao[outra] : null
  return catalogo(vaga).filter((o) => o.id !== bloqueado)
}

/** Créditos gastos na escalação. */
export function gasto(escalacao: Escalacao): number {
  return VAGAS.reduce((soma, { vaga }) => soma + (escolhida(escalacao, vaga)?.preco ?? 0), 0)
}

export function saldo(escalacao: Escalacao): number {
  return CREDITOS_INICIAIS - gasto(escalacao)
}

/**
 * Regra do CardOpcao: só dá para escolher se créditos >= preço. Como no app, o teste usa o
 * saldo do momento, antes de devolver o preço da escolha que está na vaga.
 */
export function cabeNoSaldo(escalacao: Escalacao, preco: number): boolean {
  return saldo(escalacao) >= preco
}

/** Escolhe uma opção (devolvendo o preço da anterior, como o descontarCreditos). */
export function escolher(escalacao: Escalacao, vaga: Vaga, id: number): Escalacao {
  const opcao = opcoesDaVaga(escalacao, vaga).find((o) => o.id === id)
  if (!opcao || escalacao[vaga] === id || !cabeNoSaldo(escalacao, opcao.preco)) return escalacao
  return { ...escalacao, [vaga]: id }
}

/* ---------- Corrida ---------- */

/** Ordem da corrida: os ids dos pilotos, do 1º ao 12º. */
export type Ordem = number[]

/** Largada na ordem da lista "pilotos1". */
export const GRID: Ordem = PILOTOS.map((p) => p.id)

/**
 * Um passo da corrida: duas posições sorteadas trocam de lugar (podem sair iguais, e aí nada
 * muda, como no código). Recebe o gerador para dar para testar com semente.
 */
export function trocar(ordem: Ordem, aleatorio: () => number): Ordem {
  const nova = [...ordem]
  const i = Math.floor(aleatorio() * nova.length)
  const j = Math.floor(aleatorio() * nova.length)
  ;[nova[i], nova[j]] = [nova[j], nova[i]]
  return nova
}

/** A corrida inteira de uma vez: a largada e mais uma ordem por passo (61 ordens). */
export function simularCorrida(aleatorio: () => number = Math.random): Ordem[] {
  const ordens: Ordem[] = [GRID]
  for (let passo = 1; passo <= PASSOS; passo++) ordens.push(trocar(ordens[passo - 1], aleatorio))
  return ordens
}

/** Bateria (igual para todos os carros, como no app) depois de n passos. */
export function bateria(passo: number): number {
  let nivel = 100
  for (let i = 0; i < passo; i++) nivel = Math.max(nivel - QUEDA_BATERIA, BATERIA_MINIMA)
  return nivel
}

/** Volta mostrada pelo contador do componente Corrida no instante do passo. */
export function volta(passo: number): number {
  return Math.min(VOLTAS, Math.floor((passo * PASSO_MS) / VOLTA_MS))
}

export function pontosDaPosicao(indice: number): number {
  return PONTOS_POR_POSICAO[indice] ?? 0
}

export function piloto(id: number): Piloto {
  return PILOTOS[id]
}

/** getPontuacaoPorNome: pontos da posição do piloto; quem não está na corrida faz 0. */
export function pontosDoPiloto(ordem: Ordem, nome: string): number {
  const indice = ordem.findIndex((id) => PILOTOS[id].nome === nome)
  return indice === -1 ? 0 : pontosDaPosicao(indice)
}

/** Uma parcela de uma soma, para mostrar a conta. `fora` = nome que não está na lista. */
export interface Parcela {
  nome: string
  pontos: number
  fora: boolean
}

export interface Conta {
  parcelas: Parcela[]
  /** 3 para o chefe de equipe ("Divisão para ajustar a pontuação"). */
  divisor: number
  pontos: number
}

function contaDaEquipe(ordem: Ordem, equipe: Equipe): Conta {
  const parcelas = equipe.pilotos.map((nome) => ({
    nome,
    pontos: pontosDoPiloto(ordem, nome),
    fora: !PILOTOS.some((p) => p.nome === nome),
  }))
  return { parcelas, divisor: 1, pontos: parcelas.reduce((s, p) => s + p.pontos, 0) }
}

function pontosDaEquipe(ordem: Ordem, nome: string): number {
  const equipe = EQUIPES.find((e) => e.nome === nome)
  return equipe ? contaDaEquipe(ordem, equipe).pontos : 0
}

/** A conta de cada vaga da escalação, como no ClassPilotos. */
export function conta(ordem: Ordem, vaga: Vaga, id: number): Conta {
  switch (vaga) {
    case 'piloto1':
    case 'piloto2': {
      const p = PILOTOS[id]
      const pontos = pontosDoPiloto(ordem, p.nome)
      return { parcelas: [{ nome: p.nome, pontos, fora: false }], divisor: 1, pontos }
    }
    case 'equipe':
      return contaDaEquipe(ordem, EQUIPES[id])
    case 'motor': {
      // Soma os pilotos de cada equipe que usa o motor; equipe fora da lista vale 0.
      const parcelas = MOTORES[id].equipes.map((nome) => ({
        nome,
        pontos: pontosDaEquipe(ordem, nome),
        fora: !EQUIPES.some((e) => e.nome === nome),
      }))
      return { parcelas, divisor: 1, pontos: parcelas.reduce((s, p) => s + p.pontos, 0) }
    }
    case 'tecnico': {
      // Soma as equipes que estão em "componentes" e divide por 3.
      const tecnico = TECNICOS[id]
      const parcelas = EQUIPES.filter((e) => tecnico.componentes.includes(e.nome)).map((e) => ({
        nome: e.nome,
        pontos: pontosDaEquipe(ordem, e.nome),
        fora: false,
      }))
      const soma = parcelas.reduce((s, p) => s + p.pontos, 0)
      return { parcelas, divisor: 3, pontos: soma / 3 }
    }
  }
}

/** Pontos de cada vaga (0 se vazia) e o total com 2 casas, como o toFixed(2) do app. */
export function pontuacao(ordem: Ordem, escalacao: Escalacao) {
  const partes = VAGAS.map(({ vaga }) => {
    const id = escalacao[vaga]
    return { vaga, conta: id === null ? null : conta(ordem, vaga, id) }
  })
  const soma = partes.reduce((s, p) => s + (p.conta?.pontos ?? 0), 0)
  return { partes, total: Number(soma.toFixed(2)) }
}

/* ---------- Formatação ---------- */

/** Número no jeito brasileiro: 8,33. */
export function num(valor: number, casas = 0): string {
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
}
