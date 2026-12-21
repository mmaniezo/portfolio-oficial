import '@fontsource-variable/oswald'
import type { ProjectMeta } from '../types'
import backdrop from './assets/home-fundo.svg'
import logo from './assets/logo.webp'
import inicio from './assets/screen-1.webp'
import alertas from './assets/screen-2.webp'
import mapa from './assets/screen-3.webp'
import denuncia from './assets/screen-4.webp'
import validacao from './assets/screen-5.webp'

// Sem código no GitHub. Logo, cores e telas tiradas do carrossel do projeto no LinkedIn
// (a logo foi recortada da tela inicial do app; o fundo é o verde exato do app).
// O desenho do fundo da Home vem do mapa do notebook de Data Science: os grupos de incêndios
// naturais, do tamanho da contagem, e os 5 centros encontrados.
// (a tela de perfil, com dados pessoais de exemplo, ficou de fora). A fonte (Oswald) é aproximada.
export const meta: ProjectMeta = {
  slug: 'ecoalert',
  name: 'EcoAlert',
  year: 2025,
  kind: 'Global Solution',
  topic: 'Protech the Future | Queimadas',
  // Sem `team`: esta GS foi de Caio, Italo e Rafael (não da CLIRV inteira); os créditos ficam na página.
  tagline: 'Aviso de risco de queimadas por região.',
  logo,
  wordmark: ['ECO', 'ALERT'],
  backdrop,
  media: { kind: 'phone', screens: [inicio, alertas, mapa, denuncia, validacao] },
  theme: {
    background: '#1e3201',
    foreground: '#ffffff',
    accent: '#3fd84a',
    onAccent: '#0b1a06',
    fontFamily: "'Oswald Variable', sans-serif",
  },
  repos: [],
}
