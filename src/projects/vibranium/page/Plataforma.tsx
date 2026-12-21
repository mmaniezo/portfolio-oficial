import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { TELAS_BI } from '../data/conteudo'
import type { TelaBi } from '../data/conteudo'
import l from './shared.module.css'
import s from './Plataforma.module.css'

/**
 * Vibranium BI: as três telas desenhadas para a plataforma, trocadas por um menu igual ao da
 * barra lateral do próprio BI (Home, Estatísticas, Meus dispositivos). É um grupo de abas:
 * setas, Home e End andam entre elas.
 */
export default function Plataforma() {
  const titulo = useId()
  const base = useId()
  const [atual, setAtual] = useState<TelaBi>('estatisticas')
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const tela = TELAS_BI.find((t) => t.id === atual) ?? TELAS_BI[0]

  function aoTeclar(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const ultimo = TELAS_BI.length - 1
    const destino =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? i === ultimo
          ? 0
          : i + 1
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? i === 0
            ? ultimo
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? ultimo
              : null
    if (destino === null) return
    e.preventDefault()
    setAtual(TELAS_BI[destino].id)
    abas.current[destino]?.focus()
  }

  return (
    <section className={`${l.section} ${s.plataforma}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <h2 id={titulo} className={l.h2}>
          O painel desenhado.
        </h2>
        <p className={`${l.lead} ${s.lead}`}>
          “Acompanhe o funcionamento do software e visualize dados de vibração e energia gerada
          diretamente no dashboard.” Assim o site apresenta o Vibranium BI.
        </p>
      </div>

      <div className={s.bi}>
        <div className={s.menu}>
          <p className={s.marca} aria-hidden="true">
            VIBRANIUM <span>BI</span>
          </p>
          <div
            role="tablist"
            aria-label="Telas do Vibranium BI"
            aria-orientation="vertical"
            className={s.abas}
          >
            {TELAS_BI.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  abas.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${base}-aba-${t.id}`}
                aria-selected={t.id === atual}
                aria-controls={`${base}-painel`}
                tabIndex={t.id === atual ? 0 : -1}
                className={s.aba}
                onClick={() => setAtual(t.id)}
                onKeyDown={(e) => aoTeclar(e, i)}
              >
                {t.menu}
              </button>
            ))}
          </div>
        </div>

        <figure
          className={s.painel}
          role="tabpanel"
          id={`${base}-painel`}
          aria-labelledby={`${base}-aba-${tela.id}`}
        >
          <img
            key={tela.id}
            className={s.notebook}
            src={tela.src}
            alt={tela.alt}
            width={tela.largura}
            height={tela.altura}
            loading="lazy"
            decoding="async"
            // Os mockups são pequenos (cerca de 640 px): no máximo 1,25× o tamanho deles.
            style={{ maxWidth: `${Math.round(tela.largura * 1.25)}px` }}
          />
          <figcaption className={s.texto}>{tela.texto}</figcaption>
        </figure>
      </div>

      <p className={s.ressalva}>
        <strong>Mockups.</strong> São telas desenhadas para apresentar a plataforma: os números
        nelas são ilustrativos, não medições.
      </p>
    </section>
  )
}
