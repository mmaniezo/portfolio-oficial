import neoassist from '../assets/experience/neoassist.svg'

/** Uma frente de trabalho dentro da experiência: o que eu faço, em uma frase. */
export interface Duty {
  title: string
  text: string
}

/**
 * Experiência profissional, mostrada na aba ao lado de Projetos.
 * Só funções exercidas, em termos genéricos: nada de cliente, dado pessoal ou recurso interno da empresa.
 */
export interface Experience {
  company: string
  role: string
  /** Ano de início, que agrupa a experiência no índice. */
  year: number
  /** Período por extenso, ao lado do ano. */
  period: string
  logo: string
  theme: { background: string; foreground: string }
  /** Uma frase sobre o papel no time. */
  summary: string
  duties: Duty[]
}

/** "e-mail" com word joiner (U+2060) em volta do hífen: a palavra não quebra em telas estreitas. */
const EMAIL = 'e\u2060-\u2060mail'

export const experiences: Experience[] = [
  {
    company: 'NeoAssist',
    role: 'Estagiário em Implantação',
    year: 2025,
    period: 'Desde novembro de 2025',
    logo: neoassist,
    theme: { background: '#16131c', foreground: '#f5f3ec' },
    summary:
      'No time de implantação, ajudo a deixar pronto o ambiente de atendimento de novos clientes.',
    duties: [
      {
        title: 'Configuração da plataforma',
        text: `A partir das planilhas de insumos dos novos clientes, configuro departamentos, categorias, formulários, regras de ${EMAIL}, horários de atendimento, pausas e operadores.`,
      },
      {
        title: 'Bots e agentes de IA',
        text: 'Monto fluxos de bot para WhatsApp e chat, pesquisas de satisfação e modelos de mensagem, e configuro agentes de IA de atendimento.',
      },
      {
        // Só as skills que estão no nome do Rafael; as do resto do time não entram aqui.
        title: 'Automações com IA',
        text: `Criei skills para o Claude que fazem cadastros repetitivos a partir dessas planilhas, como operadores, categorias, regras de ${EMAIL} e horários de atendimento, e que montam fluxos de bot a partir do material do cliente. Também uso as que outras pessoas do time criaram.`,
      },
    ],
  },
]
