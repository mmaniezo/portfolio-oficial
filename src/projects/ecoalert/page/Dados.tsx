import { useId } from 'react'
import Phone from '../../../components/project/Phone'
import mapa from '../assets/page/mapa-clusters.webp'
import telaDados from '../assets/page/tela-3.webp'
import { GraficoAnos, GraficoOrigem } from './Graficos'
import l from './shared.module.css'
import s from './Dados.module.css'

/**
 * Data Science: a análise do passado e o mapa que aponta onde pode queimar de novo.
 * A ressalva fica no topo, à vista: a base é dos EUA, uma prova de conceito.
 */
export default function Dados() {
  const titulo = useId()
  return (
    <section id="dados" className={`${l.section} ${s.dados}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          Olhar para trás para ver adiante.
        </h2>
        <blockquote className={s.citacao}>
          <p>
            “Em vez de mostrar só o que já aconteceu, queremos mostrar onde pode acontecer de novo.”
          </p>
          <footer>Conclusão do notebook de Data Science</footer>
        </blockquote>
        <p className={s.ressalva}>
          Prova de conceito com uma base pública dos EUA: incêndios florestais de 1992 a 2020. A
          narrativa do projeto é brasileira.
        </p>
      </div>

      <div className={s.graficos}>
        <GraficoAnos />
        <div className={s.coluna}>
          <GraficoOrigem />
          <p className={s.fatos}>
            A Califórnia tem mais incêndios (74.373). O Alasca tem as maiores áreas queimadas (a
            maior, 245.630 ha), quase todas de causa natural.
          </p>
        </div>
      </div>

      <div className={s.mapa}>
        <figure className={s.mapaFigura}>
          <img
            src={mapa}
            alt="Mapa da América do Norte com círculos que agrupam incêndios naturais (com a contagem de cada grupo) e cinco marcadores pretos com o ícone de fogo, um no centro de cada grupo: no Alasca, no noroeste, no oeste, no sudoeste e no sudeste dos EUA."
            width="867"
            height="571"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={l.legenda}>
            O mapa do notebook. Cada círculo junta incêndios naturais próximos; cada marcador de
            fogo é o centro de um dos 5 grupos.
          </figcaption>
        </figure>

        <div className={s.mapaTexto}>
          <h3 className={l.h3}>Do notebook para a aba Dados</h3>
          <p>
            O algoritmo KMeans separou uma amostra de 1.000 incêndios naturais em 5 grupos. O centro
            de cada grupo virou um marcador: “Previsão: Alto risco de queimada natural”.
          </p>
          <p className={s.honesto}>
            É um agrupamento do que já queimou, “sem usar modelos climáticos complexos”, como o
            próprio notebook avisa.
          </p>
          <Phone
            src={telaDados}
            width="min(14rem, 60vw)"
            alt="Tela Dados do EcoAlert: Mapa de Queimadas dos EUA com círculos e marcadores de fogo, uma explicação de como ler o mapa e uma tabela de estados."
          />
        </div>
      </div>
    </section>
  )
}
