import { LADDER } from '../data/content'
import Bars from './Bars'
import shared from './shared.module.css'
import styles from './SourceLadder.module.css'

/**
 * A hierarquia de fontes do prompt v2, desenhada como luz que perde intensidade a
 * cada degrau: da rampa azul do app (#001881 até #DCE8FF) até o tracejado vazio
 * das fontes que "não existem" para o relatório.
 */
export default function SourceLadder() {
  return (
    <div className={styles.ladder}>
      <h3 className={shared.h3}>A escada de fontes</h3>
      <p className={styles.intro}>
        O modelo desce um degrau só com os campos que o degrau de cima não cobriu.
      </p>

      <ol className={styles.steps}>
        {LADDER.map((step, i) => (
          <li key={step.level} className={styles.step} data-step={i + 1}>
            <span className={styles.level}>{step.level}</span>
            <span className={styles.sources}>{step.sources}</span>
            <span className={styles.tag}>
              <Bars lit={step.bars} color="currentColor" className={styles.bars} />
              <code className={shared.code}>{step.tag}</code>
            </span>
          </li>
        ))}
      </ol>

      <div className={`${styles.step} ${styles.outside}`}>
        <span className={styles.level}>Fora da escada</span>
        <span className={styles.sources}>
          Redes sociais, fóruns, classificados, wikis e agregadores
        </span>
        <span className={styles.tag}>Não existe para o relatório</span>
      </div>

      {/* Regras literais do prompt; a primeira em caixa alta, como está escrita no V8. */}
      <ul className={styles.stamps}>
        <li>VÍDEO NUNCA É OFFICIAL.</li>
        <li>Vídeo confirma presença, não ausência.</li>
        <li>Fonte estrangeira detectada = fonte descartada.</li>
      </ul>
      <p className={shared.source}>
        V8__prompt_vehicle_spec_search.sql e docs/pesquisa-de-specs.md
      </p>
    </div>
  )
}
