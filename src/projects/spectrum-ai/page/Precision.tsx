import { FAILURES } from '../data/content'
import Inline from './Inline'
import shared from './shared.module.css'
import styles from './Precision.module.css'

/**
 * O princípio do prompt v2 e as falhas do teste real que o geraram: cada falha
 * riscada, ao lado da regra que entrou no prompt para corrigi-la.
 */
export default function Precision() {
  return (
    <section className={`${shared.sheet} ${shared.section}`} aria-labelledby="precisao-titulo">
      <div className={shared.wrap}>
        <h2 id="precisao-titulo" className={`${shared.h2} ${styles.title}`}>
          Precisão acima de cobertura aparente.
        </h2>
        <div className={styles.intro}>
          <p className={shared.lede}>
            A ficha pode acabar num material comercial. E o prompt trata o dado de outra versão, de
            outro ano-modelo ou de outro país como “um erro grave — pior do que um campo
            honestamente marcado como não encontrado”.
          </p>
          <cite className={shared.source}>V8__prompt_vehicle_spec_search.sql</cite>
        </div>

        <div className={styles.ledger}>
          <h3 className={styles.caption}>
            O que o teste real mostrou e a regra que entrou no prompt
          </h3>
          <div className={styles.head} aria-hidden="true">
            <span>Teste real, prompt v1</span>
            <span>Regra no prompt v2</span>
          </div>
          <ul className={styles.rows}>
            {FAILURES.map(({ failure, rule }) => (
              <li key={failure} className={styles.row}>
                <p className={styles.failure}>
                  <span className={shared.srOnly}>Falha: </span>
                  <s>
                    <Inline text={failure} />
                  </s>
                </p>
                <span className={styles.link} aria-hidden="true" />
                <p className={styles.rule}>
                  <span className={shared.srOnly}>Regra: </span>
                  <Inline text={rule} />
                </p>
              </li>
            ))}
          </ul>
          <p className={shared.source}>
            Falhas e correções listadas no cabeçalho da migration V8 da API.
          </p>
        </div>
      </div>
    </section>
  )
}
