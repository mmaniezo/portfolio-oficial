import { useId } from 'react'
import l from './layout.module.css'
import s from './PorDentro.module.css'

interface Parada {
  nome: string
  detalhe: string
  /** Como esta parada fala com a seguinte (rótulo do trecho da linha). */
  trecho?: string
  /** O app: a parte do sistema que mora no repositório do Rafael. */
  app?: boolean
}

/**
 * O caminho do dado, como uma linha de ônibus: do dado aberto até o celular. A ordem é
 * a da visão do sistema nos READMEs (W: README.md e docs/arquitetura.svg).
 */
const LINHA: Parada[] = [
  {
    nome: 'Dados abertos',
    detalhe: 'Sinistros do Infosiga e chuva do INMET',
    trecho: 'treino offline',
  },
  { nome: 'Modelo de risco', detalhe: 'XGBoost, treinado uma vez', trecho: 'gera' },
  { nome: 'risco_celula.csv', detalhe: '73.584 linhas', trecho: 'carregar-risco' },
  { nome: 'API', detalhe: '.NET 10 e PostgreSQL, publicada no Railway', trecho: 'REST, /api/v1' },
  {
    nome: 'App',
    detalhe: 'Expo e React Native, com 3 módulos nativos em Kotlin',
    app: true,
  },
]

/** Quem mais fala com a API: ramais que saem dela. */
const RAMAIS = [
  { nome: 'Pulseira', detalhe: 'ESP32. Troca alertas com a API em filas, a cada 2 s.' },
  { nome: 'Contato', detalhe: 'Abre o link de acompanhamento, uma página sem login.' },
]

const PRIVACIDADE = [
  '5 consentimentos separados, e dá para revogar cada um.',
  'Ficha médica criptografada (AES-256-GCM). Nenhum endpoint a devolve.',
  'Logs sem dado pessoal, e um teste que garante isso.',
]

const QUALIDADE: [string, string][] = [
  ['122', 'testes no app'],
  ['58 + 1', 'testes na API (funcionais e de desempenho)'],
  ['92,99%', 'cobertura de linhas, Domain'],
  ['99,17%', 'cobertura de linhas, Application'],
]

/** Por dentro: o caminho do dado, a infra que se levanta sozinha, privacidade e testes. */
export default function PorDentro() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.inside}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        Por dentro
      </h2>
      <p className={`${l.lead} ${s.intro}`}>
        Cinco repositórios, quatro deles públicos. O app é o centro: lê o risco, roda a detecção e
        pede socorro.
      </p>

      <div className={s.grid}>
        {/* A linha: cada parada é um passo real do caminho do dado. */}
        <ol className={s.route}>
          {LINHA.map((p) => (
            <li key={p.nome} className={s.stop} data-app={p.app || undefined}>
              <span className={s.node} aria-hidden="true" />
              <p className={s.stopName}>{p.nome}</p>
              <p className={s.stopDetail}>{p.detalhe}</p>
              {p.app && <p className={s.mine}>Repositório do Rafael</p>}
              {p.nome === 'API' && (
                <ul className={s.branches} aria-label="Também falam com a API">
                  {RAMAIS.map((r) => (
                    <li key={r.nome}>
                      <span className={s.branchNode} aria-hidden="true" />
                      <p className={s.stopName}>{r.nome}</p>
                      <p className={s.stopDetail}>{r.detalhe}</p>
                    </li>
                  ))}
                </ul>
              )}
              {p.trecho && (
                <p className={s.leg}>
                  <span className={l.srOnly}>Daqui para a próxima parada: </span>
                  {p.trecho}
                </p>
              )}
            </li>
          ))}
        </ol>

        <div className={s.notes}>
          <article className={s.privacy}>
            <h3 className={l.h3}>“Só o distrito, nunca o seu endereço.”</h3>
            <p className={s.body}>
              O cadastro pede até 5 dos 96 distritos. Privacidade é regra de produto:
            </p>
            <ul className={s.ticks}>
              {PRIVACIDADE.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>

          <article className={s.sensor}>
            <p className={s.zero} aria-hidden="true">
              0
            </p>
            <h3 className={s.noteTitle}>leituras em 13 minutos</h3>
            <p className={s.body}>
              Foi o primeiro teste em segundo plano: o <code>expo-sensors</code> desligava o
              acelerômetro quando o app saía da frente. Por isso o grupo escreveu um módulo nativo,{' '}
              <code>sensor-queda</code>, que lê o sensor numa thread própria.
            </p>
          </article>

          <article className={s.infra}>
            <h3 className={s.noteTitle}>Volta sozinha.</h3>
            <p className={s.body}>
              Na VM AlmaLinux da disciplina de Sistemas Operacionais, a API morta com{' '}
              <code>kill -9</code> voltou em 5 s com outro PID. Só o Nginx fala com o mundo, por um
              túnel da Cloudflare.
            </p>
          </article>

          <article className={s.quality}>
            <h3 className={s.noteTitle}>Testes</h3>
            <dl className={s.log}>
              {QUALIDADE.map(([n, t]) => (
                <div key={t}>
                  <dt>{n}</dt>
                  <dd>{t}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  )
}
