import '@fontsource/outfit/400.css'
import '@fontsource/outfit/700.css'
import type { ProjectMeta } from '../types'
import logo from './assets/wordmark-dark.svg'
import symbol from './assets/symbol-dark.svg'
import bi from './assets/bi.webp'
import device from './assets/device.webp'

// Amarelo e preto são a identidade da Vibranium (logo e painel BI); o verde era do tema da GS.
export const meta: ProjectMeta = {
  slug: 'vibranium',
  name: 'Vibranium',
  year: 2024,
  kind: 'Global Solution',
  topic: 'Green Energy',
  // Sem `team`: esta GS foi de Caio, Leandro e Rafael (não da CLIRV inteira); os créditos ficam na página.
  tagline: 'Transformando vibrações em energia.',
  logo,
  symbol,
  media: {
    kind: 'browser',
    url: 'vibranium-bi',
    screens: [bi],
    overlay: device,
  },
  theme: {
    background: '#ffcd3c',
    foreground: '#0e0c0c',
    accent: '#0e0c0c',
    onAccent: '#ffcd3c',
    fontFamily: "'Outfit', sans-serif",
  },
  site: 'https://web-gs-green-energy.vercel.app',
  repos: [
    'https://github.com/Leandrns/web_gs_green-energy',
    'https://github.com/caio-alex/Edge_Green_Energy_Vibranium',
    'https://github.com/caio-alex/Python-GlobalSolution_GreenEnergy',
  ],
}
