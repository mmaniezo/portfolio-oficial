import '@fontsource-variable/lexend'
import type { ProjectMeta } from '../types'
import logo from './assets/logo-navy.png'
import symbol from './assets/symbol.png'
import inicio from './assets/app-inicio.webp'
import cadastro from './assets/app-cadastro.webp'
import calibrar from './assets/app-calibrar.webp'
import pontos from './assets/app-pontos.webp'
import palco from './assets/palco-faixa.webp'

// Fundo claro com o azul-marinho e o verde do logo original (logo_localizar.png da landing page).
// Telas: a versão final do app (github.com/mmaniezo/localizar_app, no ar em localizar-app.vercel.app),
// rodada localmente com um banco falso: visitante e pontos de exemplo, sem dado real.
// Foto: a placa do grupo no FIAP NEXT 2025, do LinkedIn do Rafael.
export const meta: ProjectMeta = {
  slug: 'localizar',
  name: 'LocalizAR',
  year: 2025,
  kind: 'Iniciação Científica',
  // Sem `team`: a IC foi de Leandro, Caio e Rafael, com orientação do Prof. Lucas Sousa,
  // não da equipe CLIRV inteira. Os créditos ficam na página do projeto.
  highlight: 'FIAP NEXT 2025',
  tagline: 'Realidade aumentada para se localizar em grandes eventos.',
  logo,
  symbol,
  media: {
    kind: 'phone',
    screens: [inicio, cadastro, calibrar, pontos],
    photo: {
      src: palco,
      alt: 'A placa "Nº 12 LocalizAR" com o QR Code de votação, sob o telão do FIAP NEXT 2025.',
    },
  },
  theme: {
    background: '#f4f6fb',
    foreground: '#080450',
    accent: '#05d545',
    onAccent: '#080450',
    fontFamily: "'Lexend Variable', sans-serif",
  },
  site: 'https://landing-page-localizar.vercel.app',
  repos: [
    'https://github.com/Leandrns/landing-page_LocalizAR',
    'https://github.com/Leandrns/app_user_localizAR',
    'https://github.com/Leandrns/app_admin_localizAR',
    'https://github.com/mmaniezo/localizar_app',
  ],
}
