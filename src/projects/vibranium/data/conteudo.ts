import biDispositivos from '../assets/page/bi-dispositivos.webp'
import biEstatisticas from '../assets/page/bi-estatisticas.webp'
import biHome from '../assets/page/bi-home-notebook.webp'

/** O Vibranium.ino inteiro, como está no repositório (16 linhas). A 11 é a conta. */
export const CODIGO = [
  '#define ADC_PIN 34',
  '',
  'void setup() {',
  '  Serial.begin(115200);',
  '  pinMode(ADC_PIN, INPUT);',
  '',
  '}',
  '',
  'void loop() {',
  '  int rawValue = analogRead(ADC_PIN);',
  '  float voltage = ((rawValue / 4095.0) * 3.3) + 0.10;',
  '',
  '  Serial.println(voltage);',
  '',
  '  delay(500);',
  '}',
] as const

/** Número (a partir de 1) da linha da fórmula, para o destaque. */
export const LINHA_FORMULA = 11

/** Componentes físicos, na ordem e com os dados do README do Edge (o pino 34 vem do .ino). */
export const COMPONENTES = [
  { qtd: '15', nome: 'Piezoelétricos de 27 mm', detalhe: '3 fileiras de 5, em paralelo' },
  { qtd: '', nome: 'Diodo 1N4007', detalhe: 'na ponte de retificação de onda completa' },
  { qtd: '', nome: 'Capacitor 47 µF / 16 V', detalhe: 'estabiliza a tensão' },
  { qtd: '', nome: 'ESP32', detalhe: 'lê a tensão no pino 34' },
  { qtd: '1', nome: 'Protoboard', detalhe: '' },
] as const

export type TelaBi = 'home' | 'estatisticas' | 'dispositivos'

/** As três telas do Vibranium BI (mockups num notebook, do repositório do site). */
export const TELAS_BI: {
  id: TelaBi
  menu: string
  src: string
  largura: number
  altura: number
  texto: string
  alt: string
}[] = [
  {
    id: 'home',
    menu: 'Home',
    src: biHome,
    largura: 640,
    altura: 390,
    texto:
      'A última atualização do Vibranium, dicas de instalação em quatro passos e a lista de atualizações do software.',
    alt: 'Notebook com a Home do Vibranium BI: menu lateral amarelo, banner com o dispositivo num túnel de metrô, dicas de instalação e três atualizações de software de novembro de 2024.',
  },
  {
    id: 'estatisticas',
    menu: 'Estatísticas',
    src: biEstatisticas,
    largura: 637,
    altura: 392,
    texto:
      'Energia total em kWh por mês e a economia de gastos energéticos em reais, com filtros de dia, mês e ano.',
    alt: 'Notebook com a tela Estatísticas do Vibranium BI: gráfico de barras amarelas “Energia Total” de janeiro a dezembro e gráfico de área “Economia de Gastos Energéticos”, com valores de exemplo.',
  },
  {
    id: 'dispositivos',
    menu: 'Meus dispositivos',
    src: biDispositivos,
    largura: 605,
    altura: 370,
    texto:
      'Localidades, os modelos VIBRANIUM 1.0 e VIBRANIUM 2.0 Plus e os dados de operação de cada placa.',
    alt: 'Notebook com a tela Meus dispositivos do Vibranium BI: abas Estação da Luz, Estação da Sé e Estação Brás, cartões dos dispositivos 1.0 e 2.0 Plus e um gráfico de geração de energia de exemplo.',
  },
]

/** Equipe desta Global Solution: os três READMEs trazem só estes nomes. */
export const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
] as const

export const LINKS = {
  site: 'https://web-gs-green-energy.vercel.app/vibranium/inicio',
  video: 'https://www.youtube.com/watch?v=GOvKuxUUxu0',
  repoSite: 'https://github.com/Leandrns/web_gs_green-energy',
  repoEdge: 'https://github.com/caio-alex/Edge_Green_Energy_Vibranium',
} as const
