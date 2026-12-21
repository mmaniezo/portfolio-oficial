/*
 * Os números do teste de bancada: o _process_frame real (backend/measurement_service.py)
 * rodou numa imagem sintética feita por nós (960 × 720 px). Não é uma peça real.
 * Os valores em pixels saíram do próprio OpenCV (boundingRect dos contornos).
 */

/** Tamanho da imagem de teste, em pixels (o viewBox das marcações por cima dela). */
export const IMAGEM = { largura: 960, altura: 720 }

/** Largura real do objeto de referência (padrão do código: reference_width_cm=10.0). */
export const REFERENCIA_CM = 10

/** Capturas por análise (padrão do código: num_captures=8). */
export const CAPTURAS = 8

/** Retângulo envolvente do maior contorno: a referência. Desenhada com 500 px, a borda deu 502. */
export const REFERENCIA_PX = { x: 229, y: 119, w: 502, h: 502 }

/** Retângulo envolvente do contorno da peça, dentro da referência. */
export const PECA_PX = { x: 324, y: 274, w: 311, h: 191 }

/** Contorno da peça como o findContours encontrou (simplificado com approxPolyDP, 1,2 px). */
export const CONTORNO_PECA =
  'M634 379L631 369L623 356L555 292L525 278L501 274L478 274L447 279L421 286L389 299L363 314L347 330L338 346L325 385L324 405L331 424L339 432L355 442L377 450L410 456L481 463L528 463L550 458L574 449L605 430L627 406L633 392Z'

/** A regra do código: pixels_por_cm = w_ref / reference_width_cm. */
export function pixelsPorCm(larguraRefPx: number, referenciaCm: number): number {
  return larguraRefPx / referenciaCm
}

/** A regra do código: largura_objeto_cm = w_obj / pixels_por_cm. */
export function emCm(px: number, pxPorCm: number): number {
  return px / pxPorCm
}

/** Número no jeito brasileiro (vírgula), com casas fixas. */
export function num(valor: number, casas: number): string {
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
}

export const ESCALA = pixelsPorCm(REFERENCIA_PX.w, REFERENCIA_CM)
export const LARGURA_CM = emCm(PECA_PX.w, ESCALA)
export const COMPRIMENTO_CM = emCm(PECA_PX.h, ESCALA)

/** O que aparece por cima da imagem em cada passo (desenhado em SVG, nas coordenadas dela). */
export type Marcacao = 'nenhuma' | 'contornos' | 'escala' | 'medida'

export interface Passo {
  /** Nome curto, no botão. */
  nome: string
  /** Uma ou duas frases. */
  texto: string
  /** A linha do código que faz o passo. */
  codigo: string
  /** Qual imagem real do teste aparece. */
  imagem: 'cena' | 'cinza' | 'desfoque' | 'bordas' | 'anotada'
  marcacao: Marcacao
  /** O que a imagem mostra, para leitor de tela. */
  alt: string
}

/** Os passos do _process_frame, na ordem em que o código faz. */
export const PASSOS: Passo[] = [
  {
    nome: 'Captura',
    texto:
      'A câmera fotografa a peça junto com um objeto de referência de 10 cm. Cada análise faz 8 capturas.',
    codigo: 'ret, img = cap.read()',
    imagem: 'cena',
    marcacao: 'nenhuma',
    alt: 'Imagem de teste: cartão branco quadrado sobre fundo cinza, com uma forma vermelho-escura irregular no meio.',
  },
  {
    nome: 'Cinza',
    texto: 'A cor sai. Para achar bordas, basta o brilho de cada pixel.',
    codigo: 'cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)',
    imagem: 'cinza',
    marcacao: 'nenhuma',
    alt: 'A mesma imagem em tons de cinza: cartão claro, peça cinza-escura, fundo cinza médio.',
  },
  {
    nome: 'Desfoque',
    texto: 'Um desfoque gaussiano de 7 × 7 pixels apaga o ruído miúdo antes da busca por bordas.',
    codigo: 'cv2.GaussianBlur(gray, (7, 7), 0)',
    imagem: 'desfoque',
    marcacao: 'nenhuma',
    alt: 'A imagem em cinza levemente desfocada, com as bordas suavizadas.',
  },
  {
    nome: 'Bordas',
    texto: 'O Canny marca onde o brilho muda de repente: a borda da referência e a borda da peça.',
    codigo: 'cv2.Canny(blur, 50, 150)',
    imagem: 'bordas',
    marcacao: 'nenhuma',
    alt: 'Fundo preto com duas linhas brancas finas: o quadrado do cartão e o contorno da peça.',
  },
  {
    nome: 'Contornos',
    texto:
      'As bordas viram contornos. Os menores que 100 px² ficam de fora. O maior é a referência.',
    codigo: 'cv2.findContours(edges, cv2.RETR_TREE, …)',
    imagem: 'bordas',
    marcacao: 'contornos',
    alt: 'As bordas com o quadrado marcado como referência e um contorno menor, dentro dele, em tracejado.',
  },
  {
    nome: 'Escala',
    texto:
      'A largura da referência em pixels, dividida pelos 10 cm reais, diz quantos pixels valem 1 cm.',
    codigo: 'pixels_por_cm = w_ref / self.reference_width_cm',
    imagem: 'cena',
    marcacao: 'escala',
    alt: 'A imagem original com uma régua de 10 cm desenhada sobre a largura do cartão.',
  },
  {
    nome: 'Medida',
    texto:
      'A peça é o contorno dentro da referência, com largura e altura menores que 95% das dela. O retângulo em volta da peça, dividido pela escala, vira centímetro. O código desenha tudo na foto que vai para o relatório.',
    codigo: 'largura_objeto_cm = w_obj / pixels_por_cm',
    imagem: 'anotada',
    marcacao: 'medida',
    alt: 'A saída do código: retângulo verde “Referencia” em volta do cartão e retângulo azul em volta da peça, com o rótulo “6.20x3.80 cm”.',
  },
]
