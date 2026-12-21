import '@fontsource/michroma/400.css'
import techMahindra from '../../assets/partners/tech-mahindra.svg'
import type { ProjectMeta } from '../types'
import backdrop from './assets/home-fundo.svg'
import logo from './assets/logo.svg'
import escalacao from './assets/screen-1.webp'
import pro from './assets/screen-3.webp'

export const meta: ProjectMeta = {
  slug: 'hitrace',
  name: 'HitRace',
  year: 2024,
  kind: 'Challenge',
  partner: { name: 'Tech Mahindra', logo: techMahindra },
  team: 'CLIRV Technologies',
  tagline: 'O fantasy game da Fórmula E.',
  logo,
  // Sem `cover`: a foto do carro era de terceiros. Nos prints, o logo da Fórmula E e a foto de
  // imprensa do quadro do E-prix foram apagados; a tela de estatísticas (mapa da pista em GIF) saiu.
  // As duas listras inclinadas da abertura da página (amarela e ciano), no pé da seção.
  backdrop,
  media: {
    kind: 'browser',
    url: 'hitrace-formula-e.vercel.app',
    screens: [escalacao, pro],
  },
  theme: {
    background: '#0e29b4',
    foreground: '#ffffff',
    accent: '#ebc417',
    onAccent: '#0e0c0c',
    fontFamily: "'Michroma', sans-serif",
  },
  site: 'https://hitrace-formula-e.vercel.app',
  repos: [
    'https://github.com/Leandrns/hitrace_formula-e',
    'https://github.com/Leandrns/server_hitrace',
    'https://github.com/mmaniezo/python-challenge',
    'https://github.com/mmaniezo/edge-challenge',
  ],
}
