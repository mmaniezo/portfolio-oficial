/*
 * O piso de exemplo da cena "O QR Code é a origem". Nomes e posições são inventados
 * para a demonstração. O app Admin grava só pos_x, pos_y e pos_z (em metros, a partir da
 * origem da sessão AR, que começa apontada para o QR); o nome do ponto não vem dele.
 */

export interface PontoExemplo {
  id: string
  nome: string
  /** Posição no chão, em metros, a partir do pé da placa do QR. */
  x: number
  z: number
}

/** Altura de exemplo do QR na placa. Os pontos ficam no chão, então o y fica negativo. */
export const ALTURA_QR = 1.2

export const PONTOS: PontoExemplo[] = [
  { id: 'estande', nome: 'Estande 12', x: -3.8, z: -0.4 },
  { id: 'palco', nome: 'Palco', x: 2.6, z: -2.5 },
  { id: 'credenciamento', nome: 'Credenciamento', x: -2.0, z: 3.6 },
  { id: 'cafe', nome: 'Café', x: 3.4, z: 2.5 },
]

/** Volumes do evento (estandes, palco, balcões), só para dar contexto ao piso. */
export interface Bloco {
  x0: number
  x1: number
  z0: number
  z1: number
  altura: number
}

export const BLOCOS: Bloco[] = [
  { x0: 0.8, x1: 4.6, z0: -4.6, z1: -3.4, altura: 0.5 },
  { x0: -1.2, x1: 0.2, z0: -4.6, z1: -3.6, altura: 1.1 },
  { x0: -4.6, x1: -3.0, z0: -2.4, z1: -1.4, altura: 1.1 },
  { x0: -4.2, x1: -3.0, z0: 2.6, z1: 4.2, altura: 0.9 },
  { x0: 3.0, x1: 4.4, z0: 1.0, z1: 1.7, altura: 0.9 },
]
