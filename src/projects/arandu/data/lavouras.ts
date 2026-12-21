/**
 * Dados e regras do Arandu, copiados dos repositórios para a página não inventar nada.
 * - Lavouras: as três de demonstração do app (src/data/mock.ts), com os valores do diagnóstico
 *   mais recente que aparecem nos prints (tela de histórico, 14 dez 2026).
 * - Orientação: a mesma função do app (src/data/orientacoes.ts), então o texto sai literal.
 * - Regras de risco: a da API Java (AvaliadorRiscoNdvi/Climatico) e a do console C#.
 */

export type Risco = 'baixo' | 'moderado' | 'alto'

export interface Lavoura {
  id: string
  nome: string
  cultura: string
  areaHa: number
  risco: Risco
  ndvi: number
  tempC: number
  chuvaMm: number
  /** Contorno da propriedade no mapa (0 a 100), desenhado a partir dos prints. */
  poligono: [number, number][]
}

/** Na ordem do painel do app: amarelo, verde, vermelho. */
export const LAVOURAS: Lavoura[] = [
  {
    id: 'faz_milho',
    nome: 'Sítio Boa Esperança',
    cultura: 'Milho',
    areaHa: 4,
    risco: 'moderado',
    ndvi: 0.51,
    tempC: 30.8,
    chuvaMm: 33,
    poligono: [
      [8, 52],
      [26, 18],
      [72, 20],
      [94, 54],
      [70, 86],
      [24, 82],
    ],
  },
  {
    id: 'faz_feijao',
    nome: 'Roça do Feijão',
    cultura: 'Feijão',
    areaHa: 2,
    risco: 'baixo',
    ndvi: 0.7,
    tempC: 25.9,
    chuvaMm: 104.9,
    poligono: [
      [14, 44],
      [36, 16],
      [80, 8],
      [92, 46],
      [70, 88],
      [26, 86],
    ],
  },
  {
    id: 'faz_cafe',
    nome: 'Lavoura do Córrego',
    cultura: 'Café',
    areaHa: 3,
    risco: 'alto',
    ndvi: 0.25,
    tempC: 35.9,
    chuvaMm: 11,
    poligono: [
      [12, 38],
      [44, 10],
      [80, 18],
      [92, 58],
      [64, 90],
      [28, 84],
      [8, 66],
    ],
  },
]

/** Como o app mostra cada risco (src/utils/risco.ts). */
export const RISCO: Record<Risco, { semaforo: string; resumo: string; nivel: string }> = {
  baixo: { semaforo: 'VERDE', resumo: 'Plantação saudável', nivel: 'Baixo' },
  moderado: { semaforo: 'AMARELO', resumo: 'Sinais precoces de estresse', nivel: 'Moderado' },
  alto: { semaforo: 'VERMELHO', resumo: 'Risco crítico — ação imediata', nivel: 'Alto' },
}

/** O usuário de demonstração do app. */
export const AGRICULTOR = { nome: 'Seu João', municipio: 'Patrocínio - MG' }

const HONORIFICOS = new Set([
  'seu',
  'sr',
  'sr.',
  'sra',
  'sra.',
  'dona',
  'dna',
  'dr',
  'dr.',
  'dra',
  'dra.',
])

/** Nome para saudação, igual ao app: mantém o pronome de tratamento ("Seu João"). */
function nomeSaudacao(nome: string): string {
  const partes = nome.trim().split(/\s+/)
  if (!partes[0]) return 'amigo'
  if (HONORIFICOS.has(partes[0].toLowerCase()) && partes[1]) return `${partes[0]} ${partes[1]}`
  return partes[0]
}

/** gerarOrientacao do app, palavra por palavra (o "mock da camada de IA Generativa"). */
export function gerarOrientacao(lavoura: Lavoura, nome = AGRICULTOR.nome): string {
  const n = nomeSaudacao(nome)
  const c = lavoura.cultura.toLowerCase()
  const chuva = Math.round(lavoura.chuvaMm)
  if (lavoura.risco === 'baixo') {
    return `${n}, tá tudo tranquilo por aqui! O ${c} está verdinho e bem hidratado, a chuva das últimas semanas deu conta do recado. Pode seguir o trato normal e aproveitar o bom momento da lavoura.`
  }
  if (lavoura.risco === 'moderado') {
    return `${n}, o ${c} ainda está firme, mas a chuva andou rareando e a terra começa a secar (só ${chuva} mm no último mês). Fique de olho nos próximos dias e, se puder, já deixe a irrigação pronta pra não deixar a planta sentir sede.`
  }
  return `${n}, a terra tá pedindo água! Faltou chuva (só ${chuva} mm em 30 dias) e o ${c} já começa a sofrer com o calor. Se puder molhar amanhã cedinho, antes do sol esquentar, ajuda muito a salvar a safra.`
}

/* ---------- Regras da API Java (projeto-arandu-soa) ---------- */

const ORDEM: Risco[] = ['baixo', 'moderado', 'alto']

/** AvaliadorRiscoNdvi: < 0,3 alto; < 0,5 moderado. */
export function avaliarNdviApi(ndvi: number): Risco {
  if (ndvi < 0.3) return 'alto'
  if (ndvi < 0.5) return 'moderado'
  return 'baixo'
}

/** AvaliadorRiscoClimatico: chuva < 20 mm ou > 35 °C alto; chuva < 60 mm ou > 32 °C moderado. */
export function avaliarClimaApi(tempC: number, chuvaMm: number): Risco {
  if (chuvaMm < 20 || tempC > 35) return 'alto'
  if (chuvaMm < 60 || tempC > 32) return 'moderado'
  return 'baixo'
}

/** DiagnosticoServiceImpl: os avaliadores rodam juntos e vale o pior. */
export function pior(a: Risco, b: Risco): Risco {
  return ORDEM.indexOf(a) >= ORDEM.indexOf(b) ? a : b
}

/* ---------- Regra do console C# (Projeto-Arandu-Csharp) ---------- */

/** NDVI = (NIR − Red) / (NIR + Red); com as duas bandas em zero, o console devolve 0. */
export function calcularNdvi(red: number, nir: number): number {
  return nir + red === 0 ? 0 : (nir - red) / (nir + red)
}

export type FaixaCsharp = 'critico' | 'atencao' | 'ok'

/** ClassifyByNdvi: < 0,2 crítico; < 0,5 atenção; o resto OK. */
export function faixaCsharp(ndvi: number): FaixaCsharp {
  if (ndvi < 0.2) return 'critico'
  if (ndvi < 0.5) return 'atencao'
  return 'ok'
}

/** As mensagens que o console imprime (OpticalData.Analysis.cs). */
export const MENSAGEM_CSHARP: Record<FaixaCsharp, string> = {
  critico: 'ALERTA CRÍTICO: Possível solo exposto ou degradação severa da lavoura.',
  atencao: 'ATENÇÃO: Cultura em estágio inicial ou sob estresse hídrico/nutricional.',
  ok: 'OK: Lavoura saudável com alta biomassa detectada.',
}

/** As três primeiras leituras do CSV do console (satélite fictício SAT-MT-01, Mato Grosso). */
export const LEITURAS_CSV = [
  { data: '26/05/2026', red: 0.06, nir: 0.82 },
  { data: '24/05/2026', red: 0.3, nir: 0.48 },
  { data: '17/05/2026', red: 0.62, nir: 0.11 },
]

/* ---------- Números em português ---------- */

export function num(valor: number, casas = 2): string {
  return valor
    .toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
    .replace('-', '−')
}
