import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ANEL, CHAO, caminhoDoAnel, caminhoDoChao } from './onda'
import styles from './LinhaOndulada.module.css'

/*
  O ponto anda pela própria linha com CSS (offset-path com o mesmo "d" do traço e offset-distance
  animada). Não é SMIL: no Chrome, um <animateMotion> num SVG que o React insere depois do load
  fica congelado. E, por ser CSS, o movimento reduzido (inclusive se mudar com a página aberta)
  é só uma media query: o ponto para num lugar visível da linha (--repouso).
*/

/* Desenho calculado uma vez: o anel tem tamanho fixo no viewBox e escala com o disco. */
const anel = caminhoDoAnel()
const pontoDoAnel = {
  offsetPath: `path('${anel}')`,
  // Parado, o ponto fica de lado, como no B (e não escondido atrás da cabeça).
  '--repouso': `${(ANEL.repousoGraus / 360) * 100}%`,
} as CSSProperties

/** Desktop: a linha ondulada em volta do disco, com o ponto dando a volta por ela. */
export function AnelOndulado({ className }: { className: string }) {
  return (
    <svg
      className={`${styles.anel} ${className}`}
      viewBox={`0 0 ${ANEL.caixa} ${ANEL.caixa}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className={styles.linha} d={anel} vectorEffect="non-scaling-stroke" />
      <circle
        className={`${styles.ponto} ${styles.volta}`}
        r={ANEL.raioPonto}
        style={pontoDoAnel}
      />
    </svg>
  )
}

/* Altura do SVG do chão: a onda e o ponto inteiros, centrados na linha média. */
const alturaDoChao = 2 * (CHAO.amplitude + CHAO.raioPonto) + 2

/**
 * Celular: o chão ondulado de margem a margem, com o ponto indo e voltando por ele.
 * A largura é medida (ResizeObserver) e o SVG fica em px, sem esticar: a onda não deforma.
 */
export function ChaoOndulado({ className }: { className: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [medida, setMedida] = useState({ largura: 0, repouso: 0 })

  // Antes do primeiro paint: o chão já sai junto com o busto (o SVG é absolute, não mexe no layout).
  useLayoutEffect(() => {
    const chao = ref.current
    if (!chao) return
    const medir = () => {
      const largura = Math.round(chao.getBoundingClientRect().width * 100) / 100
      // --dot-x é registrada como <length>, então chega aqui já em px.
      const repouso = parseFloat(getComputedStyle(chao).getPropertyValue('--dot-x')) || 0
      setMedida((m) => (m.largura === largura && m.repouso === repouso ? m : { largura, repouso }))
    }
    medir()
    // O palco também: a altura da tela muda o tamanho do nome e, com ele, o repouso do ponto.
    const observador = new ResizeObserver(medir)
    observador.observe(chao)
    if (chao.parentElement) observador.observe(chao.parentElement)
    return () => observador.disconnect()
  }, [])

  const { largura, repouso } = medida
  const r = CHAO.raioPonto
  // O ponto não sai das pontas: o trilho dele é o mesmo chão, só que de r a largura - r.
  const percurso = largura - 2 * r
  const ponto = {
    offsetPath: `path('${caminhoDoChao(r, largura - r)}')`,
    // A onda é regular, então a fração do caminho acompanha a fração da largura.
    '--repouso': `${Math.min(Math.max((repouso - r) / percurso, 0), 1) * 100}%`,
  } as CSSProperties

  return (
    <span ref={ref} className={`${styles.chao} ${className}`} aria-hidden="true">
      {percurso > 0 && (
        <svg
          width={largura}
          height={alturaDoChao}
          viewBox={`0 ${-alturaDoChao / 2} ${largura} ${alturaDoChao}`}
          focusable="false"
        >
          <path className={styles.linha} d={caminhoDoChao(0, largura)} />
          <circle className={`${styles.ponto} ${styles.vaivem}`} r={r} style={ponto} />
        </svg>
      )}
    </span>
  )
}
