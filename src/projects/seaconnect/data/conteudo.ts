/**
 * Textos e links da página do SeaConnect. Tudo vem do dossiê (docs/conteudo/seaconnect.md)
 * e dos três repositórios; o que é exemplo está marcado como exemplo.
 */

export const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
] as const

export const LINKS = {
  landing: 'https://mmaniezo.github.io/gs-bluefuture_landing-page/',
  wokwi: 'https://wokwi.com/projects/399868046436115457',
  repoLanding: 'https://github.com/mmaniezo/gs-bluefuture_landing-page',
  repoPython: 'https://github.com/mmaniezo/gs-bluefuture_python',
  repoEdge: 'https://github.com/mmaniezo/gs-bluefuture_edge',
} as const

/** Componentes da simulação, como o README do Edge lista. */
export const COMPONENTES = [
  { qtd: '1', nome: 'Arduino Uno Rev3' },
  { qtd: '1', nome: 'Display ILI9341 de 2,8"' },
  { qtd: '1', nome: 'Sensor de temperatura DS18B20' },
  { qtd: '5', nome: 'Potenciômetros' },
  { qtd: '1', nome: 'Resistor de 1 kΩ' },
  { qtd: '28', nome: 'Jumpers' },
] as const

/** Os benefícios da landing (script.js e index.html), em poucas palavras. */
export const BENEFICIOS = [
  'Conversar com quem também quer cuidar do mar',
  'Ver quantas pessoas estão ajudando',
  'Saber com quais empresas contar',
  'Dados da boia sobre a poluição do mar',
  'Entrar numa comunidade',
  'Ganhar visibilidade num ranking',
] as const

/**
 * Uma linha do terminal: o que o programa imprime, o que a pessoa digita (depois do "-> " que o
 * código põe em todo `input`) ou um trecho omitido para caber.
 */
export type LinhaTerminal =
  | { tipo: 'saida'; texto: string }
  | { tipo: 'entrada'; texto: string }
  | { tipo: 'omitido'; texto: string }

export interface Sessao {
  id: 'cadastro' | 'report' | 'solucionar'
  aba: string
  resumo: string
  linhas: LinhaTerminal[]
}

const sai = (texto: string): LinhaTerminal => ({ tipo: 'saida', texto })
const digita = (texto: string): LinhaTerminal => ({ tipo: 'entrada', texto })
const pula = (texto: string): LinhaTerminal => ({ tipo: 'omitido', texto })

/**
 * Três caminhos do `main.py`, com o texto literal do código. As entradas (nome de usuário,
 * report, data, colaboradores) são exemplos; os três reports pendentes já vêm escritos no código.
 */
export const SESSOES: Sessao[] = [
  {
    id: 'cadastro',
    aba: 'Cadastro',
    resumo:
      'Pessoa ou empresa. O programa confere usuário, e-mail, telefone ou CNPJ e senha antes de seguir.',
    linhas: [
      sai('====== Seja bem-vindo(a) ao Sea Connect! ======'),
      sai('Tipos de cadastro:'),
      sai('1 - Pessoa Física'),
      sai('2 - Empresa'),
      sai('Digite o número referente ao seu tipo de cadastro:'),
      digita('1'),
      sai('Qual seu nome completo?'),
      digita('Pessoa de Exemplo'),
      sai('Qual nome de usuário você quer usar na plataforma?'),
      digita('mar'),
      sai('O nome de usuário deve ter pelo menos 5 caracteres.'),
      sai('Qual nome de usuário você quer usar na plataforma?'),
      digita('praiano'),
      pula('e-mail, telefone, senha e confirmação'),
      sai('Cadastro realizado com sucesso! :)'),
      sai('Mergulhando no Sea Connect...'),
      sai('1 - Criar Report'),
      sai('2 - Solucionar Report'),
      sai('3 - Acessar dados sobre os oceanos'),
      sai('O que deseja fazer, praiano?'),
    ],
  },
  {
    id: 'report',
    aba: 'Criar report',
    resumo:
      'Título, local, descrição e mídia (simbólica). Dá para revisar e editar antes de enviar.',
    linhas: [
      sai('O que deseja fazer, praiano?'),
      digita('1'),
      sai('Bem-vindo(a) à página de Criar Reports'),
      sai('Você deseja continuar nessa página? [sim][não]'),
      digita('sim'),
      sai('Digite um título para o seu report:'),
      digita('Redes de pesca na areia'),
      sai('Qual o local/endereço do seu report?'),
      digita('Canto esquerdo da praia'),
      sai('Escreva uma descrição para o seu report:'),
      digita('Redes velhas presas nas pedras'),
      sai('Insira uma imagem ou vídeo:'),
      digita('foto.jpg'),
      sai('Seu report será visto assim:'),
      sai('Título: Redes de pesca na areia'),
      sai('Local: Canto esquerdo da praia'),
      sai('Descrição: Redes velhas presas nas pedras'),
      sai('Mídia: foto.jpg'),
      sai(''),
      sai('Deseja editar algum dado? [sim][não]'),
      digita('não'),
      pula('o report final, com os mesmos campos'),
      sai('Obrigado por ajudar os oceanos, praiano!'),
    ],
  },
  {
    id: 'solucionar',
    aba: 'Solucionar report',
    resumo: 'Pessoa ou empresa escolhe um report, marca a data e diz quantos vão ajudar.',
    linhas: [
      sai('1 - Solucionar Report'),
      sai('2 - Acessar dados sobre os oceanos'),
      sai('O que deseja fazer, Empresa Exemplo?'),
      digita('1'),
      sai('Bem-vindo(a) à página de Solucionar Reports'),
      sai('Você deseja continuar nessa página? [sim][não]'),
      digita('sim'),
      sai(''),
      sai('Report 1'),
      sai('Título: Lixo na praia em Peruíbe'),
      sai('Local: Praia do Guaraú, em Peruíbe, em frente ao quiosque Mar Azul'),
      sai('Descrição: Muitas garrafas de vidro, cigarros e embalagens plásticas jogadas na areia'),
      pula('reports 2 e 3, em Santos e Caraguatatuba'),
      sai('Digite o número do report que deseja solucionar:'),
      digita('1'),
      sai('Em qual data você pretende resolver esse report?'),
      digita('15/06'),
      sai('Quantos colaboradores estarão presentes?'),
      digita('12'),
      sai('Você irá resolver o Report 1, na data 15/06, com 12 colaboradores!'),
      sai('Obrigado por ajudar os oceanos, Empresa Exemplo!'),
    ],
  },
]
