import '@fontsource-variable/instrument-sans/standard.css'
import dasa from '../../assets/partners/dasa.svg'
import type { ProjectMeta } from '../types'
import logo from './assets/logo.svg'
import symbol from './assets/symbol.svg'
import rig from './assets/rig.webp'
import entrada from './assets/page/tela-entrada.webp'
import novaMedida from './assets/page/tela-nova-medida.webp'
import relatorios from './assets/page/tela-relatorios.webp'

// Telas: o app web do repositório, rodado localmente com back-end e banco simulados e dados de
// exemplo (nenhum nome de pessoa real). A medida na tela é a da imagem de teste, processada pelo código.
// Foto: o equipamento (caixa de luz com a câmera no topo), da capa do vídeo do projeto no LinkedIn.
export const meta: ProjectMeta = {
  slug: 'macrovision',
  name: 'MacroVision',
  year: 2025,
  kind: 'Challenge',
  partner: { name: 'Dasa', logo: dasa },
  team: 'CLIRV Technologies',
  highlight: 'FIAP NEXT 2025',
  tagline: 'Visão computacional para a macroscopia em patologia.',
  logo,
  symbol,
  media: {
    kind: 'browser',
    url: 'macrovision',
    screens: [novaMedida, relatorios, entrada],
    photo: {
      src: rig,
      alt: 'O equipamento do MacroVision: caixa de luz com a câmera no topo e uma amostra embaixo.',
    },
  },
  theme: {
    background: '#0f0c6d',
    foreground: '#ffffff',
    accent: '#43abff',
    onAccent: '#0f0c6d',
    fontFamily: "'Instrument Sans Variable', sans-serif",
  },
  repos: ['https://github.com/Leandrns/app_macrovision'],
}
