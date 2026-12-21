import '@fontsource-variable/sora'
import ford from '../../assets/partners/ford.svg'
import type { ProjectMeta } from '../types'
import backdrop from './assets/home-fundo.svg'
import logo from './assets/logo.png'
import symbol from './assets/symbol.png'
import home from './assets/screen-home.webp'
import categories from './assets/screen-categories.webp'
import processing from './assets/screen-processing.webp'
import result from './assets/screen-result.webp'
import compare from './assets/screen-compare.webp'

// #001881 é o "Azul Spectrum" e #83c0ff o segundo tom oficial (src/styles/theme.ts do app).
export const meta: ProjectMeta = {
  slug: 'spectrum-ai',
  name: 'Spectrum AI',
  year: 2026,
  kind: 'Challenge',
  partner: { name: 'Ford', logo: ford },
  team: 'Aevum Systems',
  tagline: 'Análise competitiva automotiva com IA.',
  logo,
  symbol,
  backdrop,
  media: { kind: 'phone', screens: [home, categories, processing, result, compare] },
  theme: {
    background: '#001881',
    foreground: '#ffffff',
    accent: '#83c0ff',
    onAccent: '#001881',
    fontFamily: "'Sora Variable', sans-serif",
  },
  repos: [
    'https://github.com/caio-alex/spectrum-ia-mobile',
    'https://github.com/Leandrns/spectrum-ai-api-rest',
  ],
}
