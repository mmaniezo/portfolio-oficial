import '@fontsource-variable/merriweather/standard.css'
import type { ProjectMeta } from '../types'
import logo from './assets/logo-dark.png'
import cover from './assets/cover.webp'
import onboarding from './assets/screen-1.webp'
import painel from './assets/screen-2.webp'
import riscoAlto from './assets/screen-3.webp'
import riscoMedio from './assets/screen-4.webp'
import riscoBaixo from './assets/screen-5.webp'
import historico from './assets/screen-6.webp'

// Verde primário, texto escuro e amarelo de destaque, como o tema do app (src/theme/index.ts).
// Telas: o app do repositório rodado localmente, com os dados de demonstração dele.
export const meta: ProjectMeta = {
  slug: 'arandu',
  name: 'Arandu',
  year: 2026,
  kind: 'Global Solution',
  topic: 'Space Connect',
  team: 'Aevum Systems',
  tagline: 'A tecnologia dos satélites no bolso do pequeno agricultor.',
  logo,
  cover,
  media: {
    kind: 'phone',
    screens: [painel, riscoAlto, riscoMedio, riscoBaixo, historico, onboarding],
  },
  theme: {
    background: '#60c77b',
    foreground: '#1f2a24',
    accent: '#1f2a24',
    onAccent: '#f6f8f5',
    fontFamily: "'Merriweather Variable', serif",
  },
  repos: [
    'https://github.com/Leandrns/projeto-arandu-mobile',
    'https://github.com/Leandrns/projeto-arandu-soa',
    'https://github.com/mmaniezo/projeto-arandu-ia-ml',
  ],
}
