import type { CSSProperties } from 'react'
import Phone from '../../../components/project/Phone'
import sessionDetail from '../assets/page/sessiondetail.webp'
import compareTop from '../assets/page/compare-top.webp'
import shared from './shared.module.css'
import styles from './Compare.module.css'

// Matizes das categorias no app (theme.ts / Icon.tsx).
const CATEGORY_HUE: Record<string, string> = {
  'Motor e Transmissão': '#D9480F',
  Segurança: '#0E9F6E',
  'Tecnologia Avançada': '#C81E78',
  Iluminação: '#C07C00',
  Bancos: '#1C6E8C',
}

const RULES: { title: string; text: string; quote?: string; source: string }[] = [
  {
    title: 'Só o que é comum.',
    text: 'O app compara a interseção das categorias. O que só um dos carros pesquisou aparece à parte, no fim da tela.',
    source: 'compare.ts',
  },
  {
    title: 'Melhor valor, só quando é claro.',
    text: 'O destaque aparece só em campos de direção conhecida, como mais potência ou menos peso, e nunca quando um dos lados é Estimado.',
    source: 'CompareScreen.tsx',
  },
  {
    title: 'Sem nota inventada.',
    text: 'Não há pontuação geral da IA no topo, porque',
    quote: 'um ‘94/100’ inventado no topo derruba a credibilidade de tudo abaixo.',
    source: 'CompareScreen.tsx',
  },
]

function Chip({ name }: { name: string }) {
  return (
    <li className={styles.chip} style={{ '--hue': CATEGORY_HUE[name] } as CSSProperties}>
      {name}
    </li>
  )
}

/**
 * Ilustração da regra da interseção: duas chaves (uma por veículo) que se
 * sobrepõem só no meio, onde fica o que entra lado a lado.
 */
function Intersection() {
  return (
    <figure className={styles.diagram}>
      <div className={styles.venn}>
        <p className={`${styles.brace} ${styles.braceA}`}>
          <span>Ford Ranger</span>
        </p>
        <p className={`${styles.brace} ${styles.braceB}`}>
          <span>Toyota Hilux</span>
        </p>

        <div className={`${styles.zone} ${styles.onlyA}`}>
          <p className={styles.zoneName}>Só em Ranger</p>
          <ul className={styles.chips}>
            <Chip name="Iluminação" />
          </ul>
        </div>
        <div className={`${styles.zone} ${styles.both}`}>
          <p className={styles.zoneName}>Comparado lado a lado</p>
          <ul className={styles.chips}>
            <Chip name="Motor e Transmissão" />
            <Chip name="Segurança" />
            <Chip name="Tecnologia Avançada" />
          </ul>
        </div>
        <div className={`${styles.zone} ${styles.onlyB}`}>
          <p className={styles.zoneName}>Só em Hilux</p>
          <ul className={styles.chips}>
            <Chip name="Bancos" />
          </ul>
        </div>
      </div>
      <figcaption>
        Ilustração da regra, com as categorias da tela de exemplo. As pontas não entram lado a lado,
        mas continuam listadas no fim da tela.
      </figcaption>
    </figure>
  )
}

/** Comparação honesta: a sessão real, o topo da tela Comparar e as três regras do compare.ts. */
export default function Compare() {
  return (
    <section
      className={`${shared.sheet} ${shared.section} ${styles.compare}`}
      aria-labelledby="comparar-titulo"
    >
      <div className={shared.wrap}>
        <h2 id="comparar-titulo" className={`${shared.h2} ${styles.title}`}>
          Nada some em silêncio.
        </h2>
        <p className={`${shared.lede} ${styles.intro}`}>
          Duas ou três fichas lado a lado. A API não tem endpoint de comparativo: o app cruza os
          resultados no próprio aparelho, com regras escritas para não enganar.
        </p>

        <div className={styles.visuals}>
          <Phone
            className={styles.phone}
            src={sessionDetail}
            alt="Sessão “Picapes médias 2025” no app: Ford Ranger, Toyota Hilux e Chevrolet S10 analisadas para o comparativo de lançamento."
            width="var(--compare-phone)"
          />
          <figure className={styles.card}>
            <img
              src={compareTop}
              alt="Topo da tela Comparar: Ford Ranger e Toyota Hilux selecionadas, quantos campos cada uma tem só para si e o aviso “15 de 20 campos comparáveis”."
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <ul className={styles.rules}>
          {RULES.map((rule) => (
            <li key={rule.title}>
              <h3 className={styles.ruleTitle}>{rule.title}</h3>
              <p>
                {rule.text}
                {rule.quote && <> “{rule.quote}”</>}
              </p>
              <cite className={shared.source}>{rule.source}</cite>
            </li>
          ))}
        </ul>

        <Intersection />
      </div>
    </section>
  )
}
