/*
  Geometria das linhas onduladas do topo: o chão do celular e o anel em volta do disco.
  Funções puras que devolvem o atributo "d" de um <path>. A curva é feita de cúbicas de Hermite
  (ponto + derivada em cada amostra), então fica lisa com poucas amostras, e o ponto que anda
  por ela (offset-path com o mesmo "d") segue exatamente o mesmo desenho.
*/

/** O chão do celular, em px: o comprimento de onda não muda com a largura da tela. */
export const CHAO = {
  amplitude: 3,
  comprimento: 32,
  /** Raio do ponto vermelho (6px de diâmetro, como no chão reto). */
  raioPonto: 3,
}

/**
 * O anel do desktop, em unidades do viewBox: o disco tem diâmetro 100 e o SVG sai 7 para cada
 * lado (como o anel do protótipo B), então 1 unidade = 1% do disco e tudo escala junto.
 */
export const ANEL = {
  caixa: 114,
  raio: 56,
  amplitude: 1,
  ondas: 24,
  /** Reserva: o CSS (.volta) dá ao ponto o tamanho do B em px; isto vale só sem suporte. */
  raioPonto: 1.05,
  /** Onde o ponto para sem animação: graus a partir do topo, no sentido horário (de lado, como no B). */
  repousoGraus: 64,
}

type Amostra = (t: number) => [x: number, y: number, dx: number, dy: number]

const num = (v: number) => String(Math.round(v * 100) / 100)

/** Cúbicas de P(t0) a P(t1); quem chama já está em P(t0). */
function cubicas(f: Amostra, t0: number, t1: number, passos: number) {
  const h = (t1 - t0) / passos
  let d = ''
  let [x, y, dx, dy] = f(t0)
  for (let i = 1; i <= passos; i++) {
    const [x2, y2, dx2, dy2] = f(t0 + h * i)
    d += `C${num(x + (dx * h) / 3)} ${num(y + (dy * h) / 3)} ${num(x2 - (dx2 * h) / 3)} ${num(y2 - (dy2 * h) / 3)} ${num(x2)} ${num(y2)}`
    ;[x, y, dx, dy] = [x2, y2, dx2, dy2]
  }
  return d
}

/** Altura da onda do chão em x (y para baixo, a partir da linha média). */
function alturaDoChao(x: number) {
  return CHAO.amplitude * Math.sin((2 * Math.PI * x) / CHAO.comprimento)
}

function amostraDoChao(deslocamento: number): Amostra {
  const k = (2 * Math.PI) / CHAO.comprimento
  return (x) => [x, deslocamento + alturaDoChao(x), 1, CHAO.amplitude * k * Math.cos(k * x)]
}

/** O chão de x0 a x1. A fase depende só de x, então qualquer trecho cai em cima da linha inteira. */
export function caminhoDoChao(x0: number, x1: number) {
  const f = amostraDoChao(0)
  const passos = Math.max(1, Math.ceil(((x1 - x0) / CHAO.comprimento) * 8))
  return `M${num(x0)} ${num(f(x0)[1])}` + cubicas(f, x0, x1, passos)
}

/**
 * Máscara (uma onda, repetida em x) para a borda de baixo do busto: opaca acima da onda.
 * 2px opacos no topo para emendar com o resto da máscara sem fresta.
 */
export function mascaraDoChao() {
  const { amplitude: a, comprimento: l } = CHAO
  const alto = 2 * a + 2
  const f = amostraDoChao(a + 2)
  const d = `M0 0H${l}V${num(f(l)[1])}` + cubicas(f, l, 0, 8) + 'Z'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${alto}" viewBox="0 0 ${l} ${alto}"><path d="${d}"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/** Ponto do anel no ângulo θ (radianos; 0 = direita, crescendo no sentido horário). */
function amostraDoAnel(theta: number): ReturnType<Amostra> {
  const { caixa, raio, amplitude, ondas } = ANEL
  const c = caixa / 2
  const r = raio + amplitude * Math.sin(ondas * theta)
  const dr = amplitude * ondas * Math.cos(ondas * theta)
  const cos = Math.cos(theta)
  const sin = Math.sin(theta)
  return [c + r * cos, c + r * sin, dr * cos - r * sin, dr * sin + r * cos]
}

/** O anel fechado, começando no topo e indo no sentido horário (como o ponto do B). */
export function caminhoDoAnel() {
  const inicio = -Math.PI / 2
  const [x, y] = amostraDoAnel(inicio)
  return (
    `M${num(x)} ${num(y)}` +
    cubicas(amostraDoAnel, inicio, inicio + 2 * Math.PI, ANEL.ondas * 8) +
    'Z'
  )
}
