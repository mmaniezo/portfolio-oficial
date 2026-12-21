import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import Wordmark from '../../../components/Wordmark'
import { useCycle } from '../../../hooks/useCycle'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { describeProject, themeVars } from '../../../projects/describe'
import type { PinnedPhoto, ProjectMedia, ProjectMeta } from '../../../projects/types'
import styles from './Showcase.module.css'

type PhoneMedia = Extract<ProjectMedia, { kind: 'phone' }>
type BrowserMedia = Extract<ProjectMedia, { kind: 'browser' }>

/** Telas empilhadas: só a ativa aparece, com uma troca suave. */
function Screens({ screens, active }: { screens: string[]; active: number }) {
  return screens.map((src, i) => (
    <img
      key={src}
      src={src}
      alt=""
      className={styles.screen}
      data-active={i === active || undefined}
      loading={i === 0 ? 'eager' : 'lazy'}
    />
  ))
}

/** Foto real presa sobre a mídia, como uma foto impressa. */
function Photo({ photo }: { photo: PinnedPhoto }) {
  return (
    <figure className={styles.photo}>
      <img src={photo.src} alt={photo.alt} loading="lazy" />
    </figure>
  )
}

function Phone({ media, name, playing }: { media: PhoneMedia; name: string; playing: boolean }) {
  const reduced = usePrefersReducedMotion()
  const active = useCycle(media.screens.length, playing && !reduced)
  const video = useRef<HTMLVideoElement>(null)

  // O vídeo só roda enquanto o projeto está na tela.
  useEffect(() => {
    if (!video.current) return
    if (playing) video.current.play().catch(() => {})
    else video.current.pause()
  }, [playing])

  const phone = (
    <div className={styles.phone} role="img" aria-label={`Telas do app ${name}`}>
      {media.video && !reduced ? (
        <video
          ref={video}
          className={styles.screen}
          data-active
          src={media.video}
          poster={media.screens[0]}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <Screens screens={media.screens} active={active} />
      )}
    </div>
  )

  if (!media.photo) return phone
  return (
    <div className={styles.phoneWrap}>
      {phone}
      <Photo photo={media.photo} />
    </div>
  )
}

function Browser({
  media,
  name,
  playing,
}: {
  media: BrowserMedia
  name: string
  playing: boolean
}) {
  const reduced = usePrefersReducedMotion()
  const active = useCycle(media.screens.length, playing && !reduced)

  return (
    <div className={styles.browserWrap}>
      <div className={styles.browser} role="img" aria-label={`Telas do ${name}`}>
        <div className={styles.chrome} aria-hidden="true">
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>{media.url}</span>
        </div>
        <div
          className={`${styles.viewport} ${media.scroll ? styles.scroll : ''}`}
          data-playing={playing || undefined}
        >
          <Screens screens={media.screens} active={active} />
        </div>
      </div>
      {media.overlay && <img className={styles.overlay} src={media.overlay} alt="" />}
      {media.photo && <Photo photo={media.photo} />}
    </div>
  )
}

/** Projeto sem mídia ainda: a marca grande ocupa o lugar. */
function Identity({ meta }: { meta: ProjectMeta }) {
  const mark = meta.symbol ?? meta.logo
  if (mark) return <img className={styles.mark} src={mark} alt="" />
  if (meta.wordmark) return <Wordmark parts={meta.wordmark} className={styles.bigWordmark} />
  return null
}

/** Logo do projeto e, quando houver, a da empresa parceira: "HitRace × Tech Mahindra". */
function Lockup({ meta }: { meta: ProjectMeta }) {
  return (
    <p className={styles.lockup}>
      {meta.logo ? (
        <img className={styles.logo} src={meta.logo} alt={meta.name} />
      ) : meta.wordmark ? (
        <Wordmark parts={meta.wordmark} className={styles.lockupWordmark} />
      ) : null}
      {meta.partner && (
        <>
          <span className={styles.times} aria-hidden="true">
            ×
          </span>
          <img
            className={styles.partner}
            src={meta.partner.logo}
            alt={`com a ${meta.partner.name}`}
          />
        </>
      )}
    </p>
  )
}

const variantClass = {
  phone: styles.isPhone,
  browser: styles.isBrowser,
  photo: styles.isPhoto,
  identity: styles.isIdentity,
}

/**
 * Vitrine de um projeto: ocupa a tela inteira com a identidade dele.
 * As vitrines ficam empilhadas; a seguinte sobe por cima da anterior.
 */
export default function Showcase({ meta, playing }: { meta: ProjectMeta; playing: boolean }) {
  const { media } = meta
  const variant = media ? media.kind : meta.cover ? 'photo' : 'identity'
  const titleId = `titulo-${meta.slug}`

  return (
    <>
      {/*
       * Marcador fixo no início da vitrine: é o alvo dos links (#projeto-x) e do
       * "assentar" da rolagem. A seção em si fica presa no topo (sticky), então a
       * posição dela muda e não serve de alvo.
       */}
      <span id={`projeto-${meta.slug}`} className={styles.anchor} aria-hidden="true" />
      <section
        id={`vitrine-${meta.slug}`}
        className={`${styles.showcase} ${variantClass[variant]} ${meta.cover ? styles.hasCover : ''}`}
        style={themeVars(meta)}
        aria-labelledby={titleId}
      >
        {meta.backdrop && <img className={styles.backdrop} src={meta.backdrop} alt="" />}
        {meta.cover && <img className={styles.cover} src={meta.cover} alt="" />}

        <div className={styles.bar}>
          <Lockup meta={meta} />
          <a href="#projetos" className={styles.back}>
            <span className={styles.backLong}>Todos os projetos</span>
            <span className={styles.backShort}>Projetos</span>
          </a>
        </div>

        <div className={styles.content}>
          <p className={styles.context}>{describeProject(meta)}</p>
          <h2 id={titleId} className={styles.title}>
            {meta.name}
          </h2>
          <p className={styles.tagline}>{meta.tagline}</p>
          <div className={styles.actions}>
            <Link to={`/projetos/${meta.slug}`} className={styles.cta}>
              Ver o projeto
            </Link>
            {meta.highlight && <p className={styles.badge}>{meta.highlight}</p>}
          </div>
        </div>

        {variant !== 'photo' && (
          <div className={styles.media}>
            {media?.kind === 'phone' && <Phone media={media} name={meta.name} playing={playing} />}
            {media?.kind === 'browser' && (
              <Browser media={media} name={meta.name} playing={playing} />
            )}
            {!media && <Identity meta={meta} />}
          </div>
        )}
      </section>
    </>
  )
}
