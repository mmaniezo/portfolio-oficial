import BackLink from '../../../components/BackLink'
import Phone from '../../../components/project/Phone'
import { describeProject } from '../../describe'
import { meta } from '../meta'
import login from '../assets/page/login.webp'
import ScanGrid from './ScanGrid'
import shared from './shared.module.css'
import styles from './Hero.module.css'

/**
 * Abertura no "laboratório": o mesmo banner escuro da tela de entrada do app,
 * com a malha, os arcos e a costura em degradê fechando a seção.
 */
export default function Hero() {
  return (
    <header className={styles.hero}>
      <ScanGrid arcs />

      <div className={`${shared.wrap} ${styles.inner}`}>
        <div className={styles.bar}>
          <BackLink to={`/#projeto-${meta.slug}`} />
          <p className={styles.context}>
            <span className={styles.partner}>
              {describeProject(meta)}
              {meta.partner && <img src={meta.partner.logo} alt="" />}
            </span>
            <span>Equipe {meta.team}</span>
          </p>
        </div>

        <div className={styles.copy}>
          <h1 className={styles.title}>
            <img className={styles.logo} src={meta.logo} alt={meta.name} />
            {/* Muitas fontes em traço fino; o dado único em traço cheio. */}
            <span className={styles.many}>Um espectro de fontes.</span>{' '}
            <span className={styles.one}>Um dado só.</span>
          </h1>
          <p className={styles.support}>
            IA que monta a ficha técnica de picapes e SUVs como são vendidos no Brasil e marca a
            procedência de cada campo.
          </p>
        </div>

        <div className={styles.device}>
          <Phone
            src={login}
            alt="Tela de entrada do app: banner azul com a malha e os arcos, a logo Spectrum AI, “Análise competitiva automotiva” e o formulário “Entrar na plataforma”."
            width="var(--hero-phone)"
            eager
          />
        </div>
      </div>

      <span className={`${shared.seam} ${styles.seam}`} aria-hidden="true" />
    </header>
  )
}
