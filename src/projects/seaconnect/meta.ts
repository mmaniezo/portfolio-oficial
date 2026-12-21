import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/700.css'
import type { ProjectMeta } from '../types'
import logo from './assets/logo.svg'
import symbol from './assets/symbol.svg'
import site from './assets/site.webp'

export const meta: ProjectMeta = {
  slug: 'seaconnect',
  name: 'SeaConnect',
  year: 2024,
  kind: 'Global Solution',
  topic: 'Blue Future',
  // Sem `team`: esta GS foi de Caio, Leandro e Rafael (não da CLIRV inteira); os créditos ficam na página.
  tagline: 'Unidos pelo mar.',
  logo,
  symbol,
  media: {
    kind: 'browser',
    url: 'mmaniezo.github.io/gs-bluefuture_landing-page',
    screens: [site],
    scroll: true,
  },
  theme: {
    background: '#000f3b',
    foreground: '#ffffff',
    accent: '#1877f2',
    onAccent: '#ffffff',
    fontFamily: "'DM Sans', sans-serif",
  },
  site: 'https://mmaniezo.github.io/gs-bluefuture_landing-page/',
  repos: [
    'https://github.com/mmaniezo/gs-bluefuture_landing-page',
    'https://github.com/mmaniezo/gs-bluefuture_python',
    'https://github.com/mmaniezo/gs-bluefuture_edge',
  ],
}
