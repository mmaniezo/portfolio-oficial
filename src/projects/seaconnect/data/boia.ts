/**
 * A boia do SeaConnect em funções puras: a mesma lógica do `main.ino`
 * (repositório mmaniezo/gs-bluefuture_edge, simulação no Wokwi).
 *
 * No código, cada potenciômetro é lido com `analogRead` (0 a 1023), convertido com o `map()`
 * do Arduino e comparado com uma faixa; a temperatura vem do DS18B20 e vai para um `int`.
 * O display ILI9341 (240×320, em pé) é redesenhado a cada 2 s (`delay(2000)` + `fillScreen`).
 */

export type Estado = 'OK' | 'RUIM'

export type SensorId =
  'oxigenio' | 'ph' | 'turbidez' | 'salinidade' | 'microplasticos' | 'temperatura'

/** `delay(2000)` no fim do `loop()`. */
export const CICLO_MS = 2000

/** O conversor analógico do Uno tem 10 bits: `analogRead` vai de 0 a 1023. */
export const ANALOG_MAX = 1023

/**
 * O `map()` do Arduino, com a aritmética inteira dele (`long`): a divisão corta as casas
 * decimais em vez de arredondar. Por isso 1022 em 0–10 dá 9, e só 1023 chega a 10.
 */
export function arduinoMap(
  x: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  return Math.trunc(((x - inMin) * (outMax - outMin)) / (inMax - inMin)) + outMin
}

/** `int valorTemp = sensors.getTempCByIndex(0);` — o float vira int cortando os decimais. */
export function paraInt(celsius: number): number {
  return Math.trunc(celsius)
}

interface Base {
  id: SensorId
  /** Nome por extenso, para a página. */
  nome: string
  /** Pino do Arduino. */
  pino: string
  /** Rótulo como o código escreve no display (sem acento). */
  rotuloTela: string
  /** Unidade colada ao número no display (o pH não tem). */
  unidadeTela: string
  /** Unidade para ler em voz alta e para a página. */
  unidade: string
  /** Faixa OK, em palavras, como o `if` do código. */
  faixaTexto: string
  /** O `if` do código: true quando o valor convertido está OK. */
  ok: (valor: number) => boolean
}

/** Os cinco potenciômetros: o valor lido passa pelo `map()` de 0 a `max`. */
export interface Potenciometro extends Base {
  tipo: 'pot'
  max: number
}

/** O DS18B20: o controle da página é em °C, com meio grau, e o código guarda só o inteiro. */
export interface Termometro extends Base {
  tipo: 'temp'
  min: number
  max: number
  passo: number
}

export type Sensor = Potenciometro | Termometro

/** Na ordem em que o `loop()` lê e desenha. */
export const SENSORES: readonly Sensor[] = [
  {
    id: 'oxigenio',
    tipo: 'pot',
    nome: 'Oxigênio dissolvido',
    pino: 'A0',
    rotuloTela: 'Oxigenio:',
    unidadeTela: 'mg/L',
    unidade: 'mg/L',
    max: 10,
    faixaTexto: 'de 5 a 7 mg/L',
    ok: (v) => v >= 5 && v <= 7,
  },
  {
    id: 'ph',
    tipo: 'pot',
    nome: 'pH',
    pino: 'A1',
    rotuloTela: 'pH:',
    unidadeTela: '',
    unidade: '',
    max: 14,
    faixaTexto: 'de 8 a 9',
    ok: (v) => v >= 8 && v <= 9,
  },
  {
    id: 'turbidez',
    tipo: 'pot',
    nome: 'Turbidez',
    pino: 'A2',
    rotuloTela: 'Turbidez:',
    unidadeTela: 'NTU',
    unidade: 'NTU',
    max: 1000,
    faixaTexto: 'até 100 NTU',
    ok: (v) => v <= 100,
  },
  {
    id: 'salinidade',
    tipo: 'pot',
    nome: 'Salinidade',
    pino: 'A3',
    rotuloTela: 'Salinidade:',
    unidadeTela: '%',
    unidade: '%',
    max: 100,
    faixaTexto: 'de 33 a 37%',
    ok: (v) => v >= 33 && v <= 37,
  },
  {
    id: 'microplasticos',
    tipo: 'pot',
    nome: 'Microplásticos',
    pino: 'A4',
    rotuloTela: 'Microplasticos:',
    unidadeTela: 'g',
    unidade: 'g',
    max: 10000,
    faixaTexto: 'até 500 g',
    ok: (v) => v <= 500,
  },
  {
    id: 'temperatura',
    tipo: 'temp',
    nome: 'Temperatura',
    pino: 'D2',
    rotuloTela: 'Temperatura:',
    // O código imprime o caractere 9 da fonte do display, um pequeno círculo de grau.
    unidadeTela: '°C',
    unidade: '°C',
    min: 0,
    max: 40,
    passo: 0.5,
    faixaTexto: 'de 25 a 27 °C',
    ok: (v) => v >= 25 && v <= 27,
  },
]

/** O que cada controle está "lendo" agora: 0–1023 nos potenciômetros, °C no termômetro. */
export type Leituras = Record<SensorId, number>

/** Valor que o código guarda no `int` depois de ler o sensor. */
export function converter(sensor: Sensor, leitura: number): number {
  return sensor.tipo === 'pot'
    ? arduinoMap(leitura, 0, ANALOG_MAX, 0, sensor.max)
    : paraInt(leitura)
}

export function estadoDe(sensor: Sensor, leitura: number): Estado {
  return sensor.ok(converter(sensor, leitura)) ? 'OK' : 'RUIM'
}

/** Menor leitura de 0 a 1023 que o `map()` transforma em `valor` (para os botões de valores). */
export function leituraPara(valor: number, max: number): number {
  return Math.ceil((valor * ANALOG_MAX) / max)
}

/**
 * Leitura vizinha (0 a 1023) em que o valor convertido muda uma unidade, para as setas do
 * teclado. Com step 1, uma seta mexe só uma contagem do analogRead, e o O₂ precisaria de
 * ~100 toques para passar de 7 a 8. Sobe para o começo do valor seguinte; desce para o
 * começo do anterior. Em 0–10000 cada contagem já muda o valor, e a seta anda uma contagem.
 */
export function passoPorValor(leitura: number, max: number, sobe: boolean): number {
  const valor = arduinoMap(leitura, 0, ANALOG_MAX, 0, max)
  const alvo = sobe
    ? Math.max(leitura + 1, leituraPara(valor + 1, max))
    : Math.min(leitura - 1, leituraPara(valor - 1, max))
  return Math.min(ANALOG_MAX, Math.max(0, alvo))
}

/**
 * Trecho do controle (de 0 a 1, ida e volta) em que o código diz OK, para desenhar a faixa
 * no trilho. Varre as leituras possíveis: é a conta exata do `map()`, sem aproximação.
 */
export function faixaOk(sensor: Sensor): [number, number] {
  if (sensor.tipo === 'temp') {
    // O int corta os decimais: de 25,0 até 27,5 (o passo do controle) ainda dá OK.
    const valores: number[] = []
    for (let t = sensor.min; t <= sensor.max; t += sensor.passo)
      if (sensor.ok(paraInt(t))) valores.push(t)
    const span = sensor.max - sensor.min
    return [(valores[0] - sensor.min) / span, (valores[valores.length - 1] - sensor.min) / span]
  }
  const ok: number[] = []
  for (let x = 0; x <= ANALOG_MAX; x++) if (sensor.ok(converter(sensor, x))) ok.push(x)
  return [ok[0] / ANALOG_MAX, ok[ok.length - 1] / ANALOG_MAX]
}

/** Monta as leituras a partir dos valores convertidos (o que aparece no display). */
function leiturasDe(valores: Record<SensorId, number>): Leituras {
  const l = {} as Leituras
  for (const s of SENSORES)
    l[s.id] = s.tipo === 'pot' ? leituraPara(valores[s.id], s.max) : valores[s.id]
  return l
}

/** Os valores do print do README (o display real do Wokwi). */
export const VALORES_DO_PRINT: Leituras = leiturasDe({
  oxigenio: 7,
  ph: 3,
  turbidez: 66,
  salinidade: 48,
  microplasticos: 596,
  temperatura: 26,
})

/** Um valor no meio de cada faixa OK do código. Escolhidos aqui, não medidos. */
export const AGUA_BOA: Leituras = leiturasDe({
  oxigenio: 6,
  ph: 8,
  turbidez: 20,
  salinidade: 35,
  microplasticos: 200,
  temperatura: 26,
})

/** Uma linha de texto do display: posição do cursor (`setCursor`), tamanho e cor. */
export interface LinhaTela {
  x: number
  y: number
  tamanho: 2 | 3
  partes: { texto: string; cor: 'ciano' | 'branco' | 'verde' | 'vermelho'; coluna: number }[]
}

/**
 * O que o `loop()` desenha, na ordem e nas posições do código: o título em ciano (tamanho 3),
 * o rótulo em branco, e na linha de baixo o valor, a unidade e "    OK" (verde) ou "    RUIM"
 * (vermelho). `coluna` conta caracteres a partir do cursor: a fonte do display é fixa.
 */
export function telaDa(leituras: Leituras): LinhaTela[] {
  const linhas: LinhaTela[] = [
    { x: 20, y: 5, tamanho: 3, partes: [{ texto: 'SEA CONNECT', cor: 'ciano', coluna: 0 }] },
  ]
  SENSORES.forEach((s, i) => {
    const y = 32 + i * 50
    const valor = `${converter(s, leituras[s.id])}${s.unidadeTela}`
    const estado = estadoDe(s, leituras[s.id])
    linhas.push({
      x: 5,
      y,
      tamanho: 2,
      partes: [{ texto: s.rotuloTela, cor: 'branco', coluna: 0 }],
    })
    linhas.push({
      x: 5,
      y: y + 20,
      tamanho: 2,
      partes: [
        { texto: valor, cor: 'branco', coluna: 0 },
        // `println("    OK")`: quatro espaços depois do valor.
        { texto: estado, cor: estado === 'OK' ? 'verde' : 'vermelho', coluna: valor.length + 4 },
      ],
    })
  })
  return linhas
}
