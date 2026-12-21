import type { CSSProperties } from 'react'
import { profile } from '../../../data/profile'
import styles from './Hero.module.css'
import { AnelOndulado, ChaoOndulado } from './LinhaOndulada'
import { CHAO, mascaraDoChao } from './onda'

/** Tamanho do recorte, para o navegador reservar o espaço antes de a foto chegar. */
const PHOTO_WIDTH = 960
const PHOTO_HEIGHT = 1153

/* A onda do chão vai para o CSS daqui, para a borda do busto e a linha terem o mesmo desenho. */
const onda = {
  '--onda-a': `${CHAO.amplitude}px`,
  '--onda-l': `${CHAO.comprimento}px`,
  '--onda-mascara': mascaraDoChao(),
} as CSSProperties

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.stage} style={onda}>
        <h1 className={styles.name}>
          <span className={styles.first}>{profile.firstName}</span>
          <span className={styles.last}>{profile.lastName}</span>
        </h1>

        <figure className={styles.portrait}>
          {/* Desktop: o disco e a linha ondulada em volta, atrás da foto (a cabeça sai do disco). */}
          <div className={styles.orbit} aria-hidden="true">
            <div className={styles.disc} />
            <AnelOndulado className={styles.ring} />
          </div>
          {profile.photo ? (
            <>
              {/* O recorte fica no invólucro e só a foto se move: ela sobe do chão sem nunca passar dele. */}
              <div className={styles.cutout}>
                <img
                  src={profile.photo}
                  alt={`Foto de ${profile.firstName} ${profile.lastName}`}
                  width={PHOTO_WIDTH}
                  height={PHOTO_HEIGHT}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {/* Celular, na entrada, uma vez: a detecção "trava" no rosto e some. */}
              <span className={styles.lock} aria-hidden="true">
                <span className={styles.tag}>rafael 0,99</span>
              </span>
            </>
          ) : (
            <span className={styles.monogram} aria-hidden="true">
              RM
            </span>
          )}
        </figure>

        {/* Celular: o chão ondulado onde o busto se apoia; o ponto corre por ele. */}
        <ChaoOndulado className={styles.ground} />

        <div className={styles.intro}>
          <p className={styles.lede}>{profile.intro}</p>
          <div className={styles.meta}>
            <p>{profile.role}</p>
            <a href="#projetos" className={styles.cue}>
              Ver os projetos
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
