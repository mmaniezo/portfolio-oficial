import { useId } from 'react'
import type { ReactNode } from 'react'
import topologia from '../assets/page/redes-topologia.webp'
import sites from '../assets/page/redes-sites.webp'
import l from './shared.module.css'
import s from './Frentes.module.css'

/** Épicos do backlog (AGILE/Backlog.xlsx), na ordem da planilha. */
const EPICOS = [
  'Receber alertas',
  'Orientações',
  'Visualização de Mapa',
  'Permissões',
  'Cadastro',
  'Denúncia de queimada',
  'Receber relatórios',
  'Funcionamento offline',
]

/** Entidades do modelo lógico e relacional (DATA BASE), com os nomes dos diagramas. */
const ENTIDADES = [
  'Usuario',
  'DenunciaQueimada',
  'AreaRisco',
  'PrevisaoQueimada',
  'AgenteCombate',
  'Notificacao',
]

/** As três versões de analisarRisco, como estão em AnaliseRegiao.java. */
const JAVA = `analisarRisco(temperatura)
analisarRisco(temperatura, umidade)
analisarRisco(temperatura, umidade, vento)`

/** O menu do simulador, literal (gs_principal.py). */
const PYTHON = `=== Sistema de Monitoramento de Ocorrências de Queimadas ===

Selecione uma opção:
[1] Ver todas as ocorrências (Ordem alfabética)
[2] Atualizar status de uma ocorrência para 'Concluída'
[3] Ver ocorrências concluídas
[4] Buscar ocorrência por nome
[5] Buscar ocorrência com alta prioridade
[6] Adicionar nova ocorrência
[0] Sair
Digite a escolha -> `

interface Frente {
  nome: string
  texto: ReactNode
  visual: ReactNode
  /** Visual largo (imagens): ocupa a linha inteira embaixo do texto. */
  largo?: boolean
}

const FRENTES: Frente[] = [
  {
    nome: 'Agile',
    texto: (
      <>
        O documento da solução: problema, público, persona e mapa de empatia, 16 requisitos
        funcionais e 9 regras de negócio. O backlog tem 8 épicos. E o vídeo pitch.
      </>
    ),
    visual: (
      <ul className={s.etiquetas} aria-label="Os 8 épicos do backlog">
        {EPICOS.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    ),
  },
  {
    nome: 'Java',
    texto: (
      <>
        Um protótipo em janelas (JOptionPane): o medidor desta página, um cadastro que confere o
        e-mail e o telefone (11 dígitos) e uma ficha de denúncia.
      </>
    ),
    visual: (
      <figure className={s.codigo}>
        <pre>
          <code>{JAVA}</code>
        </pre>
        <figcaption>Uma versão da regra para cada conjunto de dados (sobrecarga).</figcaption>
      </figure>
    ),
  },
  {
    nome: 'Python',
    texto: (
      <>
        Um simulador de resposta a queimadas no terminal. Ocorrências com prioridade e cidade,
        ordenadas por bubble sort e achadas por busca binária.
      </>
    ),
    visual: (
      <figure className={`${s.codigo} ${s.terminal}`}>
        <pre>
          <code>{PYTHON}</code>
        </pre>
        <figcaption>O menu do simulador.</figcaption>
      </figure>
    ),
  },
  {
    nome: 'Banco de Dados',
    texto: (
      <>
        O modelo lógico e relacional, com seis entidades. A previsão guarda temperatura, umidade,
        vento, probabilidade e a região analisada.
      </>
    ),
    visual: (
      <ul className={`${s.etiquetas} ${s.entidades}`} aria-label="Entidades do modelo">
        {ENTIDADES.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    ),
  },
  {
    nome: 'Redes',
    texto: (
      <>
        Uma rede resiliente no Packet Tracer, inspirada no incêndio do data center da OVHcloud em
        2021. Cerrado (Brasília), Pantanal (Corumbá) e um Backup (Goiânia), com roteamento de
        contingência. Os servidores do Cerrado e do Pantanal hospedam um site do EcoAlert cada; o de
        Backup assume se um deles cair.
      </>
    ),
    largo: true,
    visual: (
      <div className={s.imagens}>
        <figure>
          <img
            src={topologia}
            alt="Topologia no Packet Tracer: a área Cerrado em ciano e a Pantanal em verde, cada uma com roteador, switch, servidor e computadores, ligadas entre si e a uma área Backup em laranja, com roteador, switch e servidor."
            width="1289"
            height="589"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={l.legenda}>Os três sites e as ligações entre eles.</figcaption>
        </figure>
        <figure>
          <img
            src={sites}
            alt="Duas janelas do navegador do Packet Tracer: o site EcoAlert - Pantanal, “Prevenção de Queimadas no Maior Pantanal do Mundo”, e o site EcoAlert - Cerrado."
            width="1396"
            height="891"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={l.legenda}>
            Os sites “EcoAlert - Pantanal” e “EcoAlert - Cerrado”, servidos na rede simulada.
          </figcaption>
        </figure>
      </div>
    ),
  },
  {
    nome: 'Data Science',
    texto: (
      <>
        A análise da base de incêndios e o mapa de grupos{' '}
        <a className={s.link} href="#dados">
          da seção acima
        </a>
        .
      </>
    ),
    visual: null,
  },
]

/** Uma Global Solution: o que cada disciplina construiu, numa lista editorial. */
export default function Frentes() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.frentes}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          O protótipo, disciplina por disciplina.
        </h2>
        <p className={l.lead}>Cada disciplina do semestre entregou um pedaço do EcoAlert.</p>
      </div>

      <ul className={s.lista}>
        {FRENTES.map((f) => (
          <li key={f.nome} className={s.frente} data-largo={f.largo ?? false}>
            <h3 className={s.nome}>{f.nome}</h3>
            <div className={s.conteudo}>
              <p className={s.texto}>{f.texto}</p>
              {f.visual && <div className={s.visual}>{f.visual}</div>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
