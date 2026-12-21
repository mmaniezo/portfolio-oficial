/**
 * A placa e o caminho da energia, em funções puras.
 *
 * A conversão é a do `Vibranium.ino` (repositório caio-alex/Edge_Green_Energy_Vibranium):
 *   int rawValue = analogRead(ADC_PIN);                    // pino 34, 12 bits: 0 a 4095
 *   float voltage = ((rawValue / 4095.0) * 3.3) + 0.10;
 *   Serial.println(voltage);
 *   delay(500);
 *
 * A forma da onda, a carga do capacitor e as tensões são SIMULADAS: não há medições
 * reais de tensão nos repositórios. Os números de hardware vêm do README do mesmo repositório.
 */

/** Hardware do protótipo (README): 15 piezos de 27 mm, 3 fileiras de 5, em paralelo. */
export const PLACA = { fileiras: 3, porFileira: 5, diametroMm: 27 } as const

export const PINO_ADC = 34
/** `delay(500)` no fim do `loop()`. */
export const INTERVALO_MS = 500
/** `Serial.begin(115200)`. */
export const BAUD = 115200
/** O ADC do ESP32 tem 12 bits: a leitura vai de 0 a 4095. */
export const ADC_MAX = 4095
/** Faixa que o pino lê (0 a 3,3 V) e o 0,10 que o código soma no fim. */
export const VREF = 3.3
export const SOMA = 0.1

/** A linha 11 do Vibranium.ino, sem tirar nem pôr. */
export function tensaoDoCodigo(rawValue: number): number {
  return (rawValue / 4095.0) * 3.3 + 0.1
}

/** O que `analogRead` devolveria para uma tensão no pino (inteiro de 0 a 4095). */
export function leituraAdc(volts: number): number {
  const raw = Math.round((volts / VREF) * ADC_MAX)
  return Math.min(ADC_MAX, Math.max(0, raw))
}

/** `Serial.println(float)` do Arduino imprime duas casas, com ponto: "1.75". */
export function linhaSerial(volts: number): string {
  return volts.toFixed(2)
}

/** Espaço sem quebra entre número e unidade. */
export const NB = '\u00a0'

/** Número no jeito brasileiro: 1,75. */
export function br(valor: number, casas = 2): string {
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
}

export function volts(valor: number): string {
  return `${br(valor)}${NB}V`
}

/** Uma linha do monitor serial. */
export interface Leitura {
  n: number
  /** Hora do computador, como o monitor serial do Arduino mostra com "Show timestamp". */
  hora: string
  raw: number
  volts: number
}

/** Hora com milissegundos: 14:32:05.512. */
export function horaSerial(d: Date): string {
  const dois = (n: number) => String(n).padStart(2, '0')
  return `${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}.${String(d.getMilliseconds()).padStart(3, '0')}`
}

/** Leituras de referência para conferir a fórmula: o mínimo, o meio e o máximo do ADC. */
export const REFERENCIAS = [0, 2048, 4095].map((raw) => ({ raw, volts: tensaoDoCodigo(raw) }))

/* ------------------------------------------------------------------------------------------ */
/* Simulação do sinal                                                                           */
/* ------------------------------------------------------------------------------------------ */

/** Estado do sinal num instante. Tensões em volts. */
export interface Sinal {
  /** Tempo da simulação, em segundos. */
  t: number
  /** Quanto a placa ainda vibra: 1 com o pé em cima, caindo depois que o pé sai. */
  amplitude: number
  /** Saída dos piezos: sobe e desce (corrente alternada). */
  ca: number
  /** Depois da ponte de diodos: a metade negativa vira positiva. */
  retificada: number
  /** Tensão no capacitor, que é o que chega ao pino 34. */
  capacitor: number
}

export const PARADO: Sinal = { t: 0, amplitude: 0, ca: 0, retificada: 0, capacitor: 0 }

/*
 * Constantes da simulação, escolhidas para a onda ficar legível na tela (não são medidas).
 * A frequência real de uma pisada nos piezos é outra; aqui ela é lenta para dar para ver.
 */
const FREQUENCIA = 4 // Hz
const PICO = 3.1 // V, pico da onda com o pé em cima (abaixo dos 3,3 V que o pino aguenta)
const ATAQUE = 0.04 // s, o pé bate e a placa vibra quase na hora
const RESSOA = 0.35 // s, a placa para de vibrar aos poucos depois que o pé sai
const CARGA = 0.02 // s, o capacitor enche rápido quando a onda passa da tensão dele
const DESCARGA = 0.8 // s, e esvazia devagar entre um pico e outro

/** A onda dos piezos: um seno com a força variando um pouco, como passos que não são iguais. */
export function ondaCA(t: number, amplitude: number): number {
  // Duas variações lentas e fora de compasso: a força muda sem um padrão óbvio.
  const forca =
    0.85 + 0.09 * Math.sin(2 * Math.PI * 0.37 * t) + 0.06 * Math.sin(2 * Math.PI * 0.61 * t + 1)
  return amplitude * PICO * forca * Math.sin(2 * Math.PI * FREQUENCIA * t)
}

/** Ponte de diodos (retificação de onda completa): o valor absoluto da onda. */
export function retificar(v: number): number {
  return Math.abs(v)
}

/** Avança a simulação `dt` segundos. Use passos pequenos (até 1/240 s) para a onda ficar lisa. */
export function avancar(s: Sinal, dt: number, pisando: boolean): Sinal {
  const t = s.t + dt
  const amplitude = pisando
    ? s.amplitude + (1 - s.amplitude) * (1 - Math.exp(-dt / ATAQUE))
    : s.amplitude * Math.exp(-dt / RESSOA)
  const ca = ondaCA(t, amplitude)
  const retificada = retificar(ca)
  // O capacitor só enche quando a onda retificada passa da tensão dele; senão, descarrega.
  let capacitor = s.capacitor * Math.exp(-dt / DESCARGA)
  if (retificada > capacitor) capacitor += (retificada - capacitor) * (1 - Math.exp(-dt / CARGA))
  return { t, amplitude, ca, retificada, capacitor: Math.min(capacitor, VREF) }
}

/** Ainda há sinal enquanto o pé está em cima, a placa vibra ou o capacitor tem carga. */
export function temSinal(s: Sinal, pisando: boolean): boolean {
  return pisando || s.amplitude > 0.02 || s.capacitor > 0.08
}

/* ------------------------------------------------------------------------------------------ */
/* Traços do osciloscópio                                                                       */
/* ------------------------------------------------------------------------------------------ */

export type Traco = 'ca' | 'retificada' | 'capacitor'

/** Área de desenho dos traços (viewBox do SVG). */
export const TELA = { largura: 300, altura: 90 } as const

/** Converte amostras (em volts) nos pontos de uma polyline. CA tem o zero no meio. */
export function pontos(amostras: readonly number[], traco: Traco): string {
  const { largura, altura } = TELA
  const margem = 6
  const util = altura - margem * 2
  const passo = largura / Math.max(1, amostras.length - 1)
  return amostras
    .map((v, i) => {
      const n = Math.max(-1, Math.min(1, v / VREF))
      const y = traco === 'ca' ? altura / 2 - (n * util) / 2 : altura - margem - n * util
      return `${(i * passo).toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

/**
 * Formas paradas para quem pediu menos movimento: a mesma simulação, com o pé em cima
 * por um tempo, e uma foto do último trecho. Sem animação, o resultado aparece inteiro.
 */
export function formasParadas(amostras = 150, janela = 1.5): Record<Traco, number[]> {
  const passo = janela / amostras
  let s = PARADO
  // Um segundo de pisada antes da foto, para o capacitor já estar carregado.
  for (let t = 0; t < 1; t += 1 / 240) s = avancar(s, 1 / 240, true)
  const ca: number[] = []
  const ret: number[] = []
  const cap: number[] = []
  for (let i = 0; i < amostras; i++) {
    for (let k = 0; k < 4; k++) s = avancar(s, passo / 4, true)
    ca.push(s.ca)
    ret.push(s.retificada)
    cap.push(s.capacitor)
  }
  return { ca, retificada: ret, capacitor: cap }
}
