import type { ComponentType, LazyExoticComponent } from 'react'

export type ProjectKind = 'Challenge' | 'Global Solution' | 'Iniciação Científica'

/** Identidade visual do projeto: usada na vitrine da Home e na página dele. */
export interface ProjectTheme {
  background: string
  foreground: string
  accent: string
  /** Cor do texto sobre a cor de destaque (botões). */
  onAccent: string
  /** Fonte principal usada no projeto original. */
  fontFamily: string
}

/** Empresa parceira do Challenge, mostrada ao lado da logo do projeto. */
export interface Partner {
  name: string
  /** Logo já na cor que aparece sobre o fundo do projeto. */
  logo: string
}

/**
 * O que a vitrine mostra do projeto em si.
 * - phone: telas do app num celular, trocando sozinhas (ou um vídeo).
 * - browser: telas do site numa janela de navegador; com `scroll`, uma página
 *   inteira que desce devagar. `overlay` é uma imagem por cima (ex.: o dispositivo).
 */
/** Foto real, presa sobre a mídia como uma foto impressa. */
export type PinnedPhoto = { src: string; alt: string }

export type ProjectMedia =
  | {
      kind: 'phone'
      screens: string[]
      video?: string
      /** Foto real presa ao lado do celular, ex.: a equipe do LocalizAR no FIAP NEXT. */
      photo?: PinnedPhoto
    }
  | {
      kind: 'browser'
      screens: string[]
      url: string
      scroll?: boolean
      /** Imagem recortada (fundo transparente) sobreposta à janela, ex.: o dispositivo do Vibranium. */
      overlay?: string
      /** Foto real presa sobre a janela, ex.: o equipamento do MacroVision. */
      photo?: PinnedPhoto
    }

export interface ProjectMeta {
  /** Usado na URL: /projetos/<slug> */
  slug: string
  name: string
  year: number
  kind: ProjectKind
  partner?: Partner
  /** Tema da Global Solution (ex.: Space Connect). */
  topic?: string
  /** Equipe que desenvolveu (ex.: CLIRV Technologies). */
  team?: string
  /** Conquista em destaque (ex.: FIAP NEXT 2025). */
  highlight?: string
  /** Frase curta que aparece na vitrine da Home. */
  tagline: string
  /** Logo do projeto, na cor que aparece sobre o fundo dele. */
  logo?: string
  /** Símbolo quadrado, usado no índice da Home. Sem ele, usa a logo. */
  symbol?: string
  /** Logo em texto, para projeto sem arquivo de logo: a 1ª parte na cor de destaque. */
  wordmark?: [string, string]
  /** Foto de fundo da seção do projeto na Home. */
  cover?: string
  /**
   * Fundo discreto da seção na Home (desenho ou textura do próprio projeto), sem o véu da
   * `cover`: fica atrás de tudo e não disputa atenção com a mídia.
   */
  backdrop?: string
  media?: ProjectMedia
  theme: ProjectTheme
  /** Site do projeto no ar, se houver. */
  site?: string
  /** Repositórios do GitHub ligados ao projeto. */
  repos: string[]
}

export interface Project {
  meta: ProjectMeta
  /** Página exclusiva do projeto, carregada só quando alguém a abre. */
  Page: LazyExoticComponent<ComponentType>
}
