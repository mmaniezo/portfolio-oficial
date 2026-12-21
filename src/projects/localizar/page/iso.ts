/*
 * Projeção isométrica da cena do QR. Mundo em metros: x para a direita-baixo, z para a
 * esquerda-baixo, y para cima. Tela em unidades do viewBox do SVG.
 */

/** Unidades do SVG por metro. */
export const U = 34
const COS = Math.cos(Math.PI / 6)
const SEN = 0.5

/** Área visível da cena. Os rótulos em HTML usam a mesma caixa para se posicionar em %. */
export const VB = { x: -300, y: -210, w: 600, h: 395 }

export function proj(x: number, y: number, z: number): [number, number] {
  return [(x - z) * COS * U, (x + z) * SEN * U - y * U]
}

/** Matriz que desenha no plano do chão (x, z) em metros: um círculo vira o losango achatado. */
export const PLANO_CHAO = `matrix(${COS * U} ${SEN * U} ${-COS * U} ${SEN * U} 0 0)`

/** Matriz do plano vertical de frente (x, y para baixo), com a origem em (x, y, z). */
export function planoFrente(x: number, y: number, z: number) {
  const [e, f] = proj(x, y, z)
  return `matrix(${COS * U} ${SEN * U} 0 ${U} ${e} ${f})`
}

/** Posição de um ponto da tela em % da cena, para colar um rótulo HTML por cima do SVG. */
export function emPorcento(sx: number, sy: number) {
  return {
    left: `${((sx - VB.x) / VB.w) * 100}%`,
    top: `${((sy - VB.y) / VB.h) * 100}%`,
  }
}

/** Polígono "x,y x,y ..." a partir de pontos do mundo. */
export function poligono(pontos: [number, number, number][]) {
  return pontos.map(([x, y, z]) => proj(x, y, z).join(',')).join(' ')
}
