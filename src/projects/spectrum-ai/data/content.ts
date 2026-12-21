// Textos da página. Tudo sai de docs/conteudo/spectrum-ai.md ou dos arquivos que ele cita
// (os caminhos ficam em `source`, como o "De onde veio" do próprio app).
// Trechos entre crases viram <code> (são literais do prompt ou da API).

export type Level = 'official' | 'review' | 'estimated'

export interface Provenance {
  label: string
  /** Literal que a API grava no campo `source`. */
  tag: string
  /** Peso do campo na confiança (regra D6 do prompt v2). */
  weight: string
  /** Barras acesas no indicador de intensidade do app (Badge.tsx). */
  bars: 1 | 2 | 3
  /** O que fazer com o dado, em uma linha. */
  practice: string
  /** Título e texto reais da folha de detalhe do campo (FieldDetailScreen.tsx). */
  title: string
  text: string
  /** Texto e fundo do selo no app (theme.ts). */
  fg: string
  bg: string
}

export const LEVELS: Level[] = ['official', 'review', 'estimated']

export const PROVENANCE: Record<Level, Provenance> = {
  official: {
    label: 'Oficial',
    tag: 'OFFICIAL',
    weight: '1.0',
    bars: 3,
    practice: 'Pode ir para material comercial.',
    title: 'Dado de fonte oficial',
    text: 'Extraído de material publicado pela própria montadora (site oficial, catálogo ou press kit). É o nível mais alto de confiança e pode ser usado em material comercial.',
    fg: '#0B7A55',
    bg: '#E4F7F0',
  },
  review: {
    label: 'Review',
    tag: 'REVIEW',
    weight: '0.8',
    bars: 2,
    practice: 'Confira antes de publicar.',
    title: 'Dado de review especializado',
    text: 'Veio de imprensa automotiva ou testes independentes. Costuma ser confiável, mas pode divergir do catálogo oficial em detalhes de versão. Confira antes de publicar.',
    fg: '#0A28A8',
    bg: '#F0F5FF',
  },
  estimated: {
    label: 'Estimado',
    tag: 'ESTIMATED',
    weight: '0.4',
    bars: 1,
    practice: 'Valide com um especialista antes de usar.',
    title: 'Dado inferido pela IA',
    text: 'Não foi encontrado explicitamente nas fontes consultadas — a IA deduziu a partir de versões semelhantes. Trate como referência e valide com um especialista antes de usar.',
    fg: '#8F4308',
    bg: '#FDF3E4',
  },
}

/**
 * As falhas que o cabeçalho da migration V8 diz ter observado em teste real,
 * cada uma com o bloco do prompt v2 que a corrige. Pareamento conferido no V8.
 */
export const FAILURES: { failure: string; rule: string }[] = [
  {
    failure: 'A busca por Ranger 2026 trouxe dados de 2024.',
    rule: 'O ano-modelo é localizado dentro da fonte. Fonte oficial de outro ano vira `ESTIMATED`, com o ano de origem no valor.',
  },
  {
    failure: 'Dados do mercado americano vazando na ficha.',
    rule: 'Fonte estrangeira detectada = fonte descartada, nunca convertida.',
  },
  {
    failure: 'Todos os campos voltavam `OFFICIAL`, e a lista de fontes citava YouTube.',
    rule: 'A tag descreve a origem daquele campo. Entram o mapa numerado de fontes e a verificação antiuniformidade.',
  },
  {
    failure: 'Fontes sem curadoria, como o Facebook.',
    rule: 'Lista de fontes proibidas. Dado que só existe nelas é `NOT_FOUND`, nunca preenchido.',
  },
  {
    failure: '“Não encontrado” em massa, quando o certo era “Não”.',
    rule: 'Equipamento tem quatro respostas: Sim, Opcional, Não ou Não aplicável.',
  },
  {
    failure: '“Não achei” e “inferi” dividiam a mesma tag `ESTIMATED`.',
    rule: '`NOT_FOUND` vira tag própria, e `ESTIMATED` declara a base da inferência no valor.',
  },
  {
    failure: 'O prompt não dizia onde procurar.',
    rule: 'Hierarquia de fontes em quatro níveis, percorrida em ordem.',
  },
]

/** A escada de fontes do prompt v2 (V8 e docs/pesquisa-de-specs.md). */
export const LADDER: { level: string; sources: string; tag: string; bars: 0 | 2 | 3 }[] = [
  {
    level: 'Nível 1',
    sources: 'Montadora no Brasil, PBEV/INMETRO, PROCONVE/IBAMA, hubs de imprensa e manuais',
    tag: 'OFFICIAL',
    bars: 3,
  },
  { level: 'Nível 2', sources: 'carrosnaweb e Quatro Rodas', tag: 'REVIEW', bars: 2 },
  {
    level: 'Nível 3',
    sources: 'Reviews em vídeo da imprensa automotiva brasileira',
    tag: 'REVIEW',
    bars: 2,
  },
  { level: 'Nível 4', sources: 'Demais publicações brasileiras', tag: 'REVIEW', bars: 2 },
]

export const TEAM = [
  'Caio Alexandre dos Santos',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
  'Vinicius Rozas Panucci de Paula Cont',
]

/** Pilha de cada repositório (tabela de arquitetura do dossiê). */
export const STACKS: Record<string, { role: string; stack: string }> = {
  'spectrum-ia-mobile': {
    role: 'App mobile',
    stack: 'React Native, Expo, TypeScript, TanStack Query',
  },
  'spectrum-ai-api-rest': {
    role: 'API REST, IA, exportação e BI',
    stack: 'Java 21, Spring Boot, PostgreSQL, Gemini',
  },
}
