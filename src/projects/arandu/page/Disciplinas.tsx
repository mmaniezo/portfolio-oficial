import { useId } from 'react'
import type { ReactNode } from 'react'
import { LAVOURAS, RISCO, avaliarClimaApi, avaliarNdviApi, num, pior } from '../data/lavouras'
import type { Risco } from '../data/lavouras'
import { REPOS } from '../data/repos'
import { IconeRisco } from './IconeRisco'
import Modelo from './Modelo'
import l from './shared.module.css'
import s from './Disciplinas.module.css'

/** Risco com símbolo e palavra, nunca só a cor. */
function Selo({ risco }: { risco: Risco }) {
  return (
    <span className={s.selo} data-risco={risco}>
      <IconeRisco risco={risco} className={s.seloIcone} />
      {RISCO[risco].nivel}
    </span>
  )
}

/** As lavouras do app passando pela regra da API: dois avaliadores, vale o pior. */
function RegraApi() {
  return (
    <table className={s.table}>
      <caption className={s.caption}>
        Se os números das três lavouras do app passassem pela regra da API
      </caption>
      <thead>
        <tr>
          <th scope="col">Lavoura</th>
          <th scope="col">Avaliador de NDVI</th>
          <th scope="col">Avaliador de clima</th>
          <th scope="col">Vale o pior</th>
        </tr>
      </thead>
      <tbody>
        {LAVOURAS.map((lv) => {
          const ndvi = avaliarNdviApi(lv.ndvi)
          const clima = avaliarClimaApi(lv.tempC, lv.chuvaMm)
          return (
            <tr key={lv.id}>
              <th scope="row">
                {lv.nome}
                <span className={s.rowInfo}>
                  NDVI {num(lv.ndvi)}, {num(lv.tempC, 1)} °C,{' '}
                  {num(lv.chuvaMm, lv.chuvaMm % 1 ? 1 : 0)} mm
                </span>
              </th>
              <td data-label="NDVI">
                <Selo risco={ndvi} />
              </td>
              <td data-label="Clima">
                <Selo risco={clima} />
              </td>
              <td className={s.final} data-label="Vale o pior">
                <Selo risco={pior(ndvi, clima)} />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

interface DisciplinaProps {
  nome: string
  repo: (typeof REPOS)[number]
  stack: string
  children: ReactNode
  destaque?: boolean
}

/** Uma linha do índice: o nome e o repositório à esquerda, o que ele faz à direita. */
function Disciplina({ nome, repo, stack, children, destaque = false }: DisciplinaProps) {
  return (
    <article className={s.item} data-destaque={destaque}>
      <div className={s.itemHead}>
        <h3 className={l.h3}>{nome}</h3>
        <p className={s.repo}>
          <a href={repo.url} target="_blank" rel="noreferrer">
            {repo.dono}/{repo.nome}
            <span className={l.srOnly}> (abre em nova aba)</span>
          </a>
          {repo.doRafael && <span className={s.rafael}>o repositório do Rafael</span>}
        </p>
        <p className={s.stack}>{stack}</p>
      </div>
      <div className={s.itemBody}>{children}</div>
    </article>
  )
}

/** Uma ideia, quatro disciplinas: os quatro repositórios, cada um com o que faz de fato. */
export default function Disciplinas() {
  const titulo = useId()
  const [app, api, ml, cs] = REPOS
  return (
    <section className={`${l.section} ${s.disciplinas}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        Uma ideia, quatro disciplinas.
      </h2>
      <p className={l.lead}>
        A Global Solution foi entregue em quatro repositórios, um por disciplina.
      </p>

      <div className={s.list}>
        <Disciplina nome="App mobile" repo={app} stack="Expo, React Native e TypeScript">
          <p>
            O protótipo que o agricultor usa: apresentação, painel com o semáforo de cada lavoura,
            desenho da propriedade, diagnóstico com voz e histórico.
          </p>
        </Disciplina>

        <Disciplina
          nome="API de diagnósticos"
          repo={api}
          stack="Java 21, Spring Boot, PostgreSQL e Flyway"
        >
          <p>
            Cadastra agricultores e fazendas e registra diagnósticos. Dois avaliadores olham os
            mesmos números, um pelo NDVI e outro pelo clima, e vale o pior resultado.
          </p>
          <RegraApi />
          <p className={s.small}>
            Risco alto: NDVI abaixo de 0,3, chuva abaixo de 20 mm ou calor acima de 35 °C. Risco
            moderado: NDVI abaixo de 0,5, chuva abaixo de 60 mm ou calor acima de 32 °C. A API
            também gera alertas de estresse hídrico, de estresse térmico e de quebra de safra.
          </p>
        </Disciplina>

        <Disciplina nome="Modelo de risco" repo={ml} stack="Python e scikit-learn" destaque>
          <p>
            Prevê o risco das próximas duas semanas (baixo, moderado ou alto) a partir de 7
            indicadores de satélite e clima. Quatro algoritmos foram comparados e a rede neural MLP
            venceu, passando da meta de 75% de acurácia.
          </p>
          <p className={s.aviso}>
            O treino usou 3.000 amostras sintéticas, geradas por regras agronômicas. O modelo ainda
            não viu uma lavoura de verdade.
          </p>
          <Modelo />
        </Disciplina>

        <Disciplina nome="Console em C#" repo={cs} stack="C# e .NET 8">
          <p>
            Lê um CSV de capturas de satélite, calcula o NDVI de cada leitura a partir das bandas e
            classifica em crítico, atenção ou OK, com filtros por satélite, região e data. É a regra
            que você testou em <a href="#ndvi">O que o satélite enxerga</a>.
          </p>
        </Disciplina>
      </div>

      <p className={s.closing}>
        Cada repositório foi uma disciplina; eles ainda não conversam entre si.
      </p>
    </section>
  )
}
