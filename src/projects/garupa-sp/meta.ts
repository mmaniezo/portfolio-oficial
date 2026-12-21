import '@fontsource-variable/bricolage-grotesque/standard.css'
import type { ProjectMeta } from '../types'
import backdrop from './assets/home-fundo.svg'
import logo from './assets/logo.svg'
import boasVindas from './assets/screen-1.webp'
import mapa from './assets/screen-2.webp'
import turno from './assets/screen-3.webp'
import queda from './assets/screen-4.webp'
import pulseira from './assets/screen-5.webp'

export const meta: ProjectMeta = {
  slug: 'garupa-sp',
  name: 'Garupa SP',
  year: 2026,
  kind: 'Global Solution',
  topic: 'CitizenTech',
  team: 'Aevum Systems',
  tagline: 'Que toda entrega termine em casa.',
  logo,
  backdrop,
  media: { kind: 'phone', screens: [boasVindas, mapa, turno, queda, pulseira] },
  theme: {
    background: '#111417',
    foreground: '#f4f6f7',
    accent: '#099ba9',
    onAccent: '#ffffff',
    fontFamily: "'Bricolage Grotesque Variable', sans-serif",
  },
  repos: [
    'https://github.com/mmaniezo/garupa-sp-mobile',
    'https://github.com/caio-alex/garupa-sp-api',
    'https://github.com/Leandrns/garupa-sp-wearable',
    'https://github.com/Leandrns/garupa-sp-infra',
  ],
}
