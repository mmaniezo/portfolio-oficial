import { useEffect, useRef, useState, type MouseEvent } from 'react'
import Phone from '../../../components/project/Phone'
import VideoYoutube from '../../../components/project/VideoYoutube'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import search from '../assets/page/search.webp'
import categories from '../assets/page/categories.webp'
import processing from '../assets/page/processing.webp'
import result from '../assets/page/result.webp'
import ScanGrid from './ScanGrid'
import shared from './shared.module.css'
import styles from './Steps.module.css'

interface Step {
  name: string
  text: string
  /** Citação literal no fim do texto, com o arquivo de onde veio. */
  quote?: { text: string; source: string }
  src: string
  alt: string
}

// Os quatro passos do stepper do app (src/navigation/index.tsx).
const STEPS: Step[] = [
  {
    name: 'Veículo',
    text: 'Marca, modelo, ano e versão, em seletores encadeados que vêm do catálogo da API. Carro fora do catálogo entra pela busca personalizada, em texto livre.',
    src: search,
    alt: 'Passo 1 de 4, “Qual veículo?”: seletores de sessão, marca, modelo, ano e versão, e o interruptor da busca personalizada.',
  },
  {
    name: 'Categorias',
    text: '14 categorias, mais de 250 campos. O analista escolhe o que a IA vai pesquisar.',
    src: categories,
    alt: 'Passo 2 de 4, “O que pesquisar?”: grade de categorias, cada uma com cor, ícone e número aproximado de campos.',
  },
  {
    name: 'Pesquisa',
    // O percentual do anel vem de um roteiro fixo (FakeProgressScheduler), então não se fala em progresso real.
    text: 'O Gemini pesquisa com o Google Search. Enquanto isso, o app recebe o status por SSE e mostra um anel e um cronômetro. É a única tela toda escura:',
    quote: {
      text: 'a espera vira um momento de marca, não um vazio.',
      source: 'ProcessingScreen.tsx',
    },
    src: processing,
    alt: 'Passo 3, a tela escura de processamento: anel de progresso, “IA em ação”, cronômetro e as categorias pesquisadas.',
  },
  {
    name: 'Resultado',
    text: 'A ficha chega por categoria, com a procedência marcada em cada campo e, no topo, quanto veio direto de fonte oficial.',
    src: result,
    alt: 'Passo 4, resultado da Ford Ranger: o cabeçalho com acurácia, tempo e campos, a barra “Procedência dos dados” e a ficha em acordeão por categoria.',
  },
]

const stepId = (i: number) => `passo-${i + 1}`

function Check() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path
        d="M2.5 6.4 4.9 8.7 9.5 3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * O stepper do app como índice: feito = ✓, atual = anel aqua.
 * Cada item leva ao passo correspondente.
 */
function Stepper({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const go = (i: number) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onPick(i)
  }
  return (
    <nav aria-label="Passos do fluxo">
      <ol className={styles.stepper}>
        {STEPS.map((step, i) => (
          <li
            key={step.name}
            data-done={i < active || undefined}
            data-current={i === active || undefined}
          >
            <a
              href={`#${stepId(i)}`}
              onClick={go(i)}
              aria-current={i === active ? 'step' : undefined}
            >
              <span className={styles.dot}>{i < active ? <Check /> : i + 1}</span>
              <span className={styles.label}>
                {step.name}
                {i < active && <span className={shared.srOnly}> (feito)</span>}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * Os quatro passos do fluxo. Em tela larga e alta, um celular fica preso ao lado
 * e troca de tela conforme o passo que está no meio da tela; em celular e em
 * tela baixa (zoom alto) nada fica preso e cada passo traz o próprio celular.
 */
export default function Steps() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLElement | null)[]>([])
  const reduced = usePrefersReducedMotion()

  // Ativo = o passo que cruza a faixa central da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const item of items.current) if (item) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  // O foco fica no link clicado (os passos não têm nada interativo); aria-current marca o passo.
  const pick = (i: number) => {
    const target = items.current[i]
    if (!target) return
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    setActive(i)
  }

  return (
    <section
      className={`${shared.lab} ${shared.section} ${styles.steps}`}
      aria-labelledby="passos-titulo"
    >
      <ScanGrid />
      <div className={shared.wrap}>
        <h2 id="passos-titulo" className={`${shared.h2} ${styles.title}`}>
          Do veículo à ficha, em quatro passos.
        </h2>
        <div className={styles.intro}>
          <p className={shared.lede}>
            O stepper fica no topo das telas do fluxo, porque “saber quantos passos faltam é o que
            impede o abandono no meio de um fluxo de quatro telas”.
          </p>
          <cite className={shared.source}>Stepper.tsx</cite>
        </div>

        <div className={styles.track}>
          <ol className={styles.list}>
            {STEPS.map((step, i) => (
              <li
                key={step.name}
                id={stepId(i)}
                ref={(el) => {
                  items.current[i] = el
                }}
                data-index={i}
                className={styles.step}
                data-current={i === active || undefined}
              >
                <div className={styles.copy}>
                  <p className={styles.number} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className={styles.name}>
                    <span className={shared.srOnly}>Passo {i + 1}: </span>
                    {step.name}
                  </h3>
                  <p className={styles.text}>
                    {step.text}
                    {step.quote && <> “{step.quote.text}”</>}
                  </p>
                  {step.quote && <cite className={shared.source}>{step.quote.source}</cite>}
                </div>
                <Phone
                  className={styles.inlinePhone}
                  src={step.src}
                  alt={step.alt}
                  width="var(--step-phone)"
                />
              </li>
            ))}
          </ol>

          {/* Cópia visual das telas: quem usa leitor de tela já lê os celulares de cada passo. */}
          <div className={styles.aside}>
            <Stepper active={active} onPick={pick} />
            <div className={styles.stack}>
              {STEPS.map((step, i) => (
                <div
                  key={step.name}
                  className={styles.layer}
                  data-on={i === active || undefined}
                  aria-hidden="true"
                >
                  <Phone src={step.src} alt="" width="var(--aside-phone)" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* O fluxo inteiro rodando no celular, do login à exportação. */}
        <figure className={styles.film}>
          <VideoYoutube
            id="WdIxLdxii3I"
            title="Spectrum AI - Challenge 2026"
            duration="5 min 52 s"
          />
          <figcaption className={styles.filmCaption}>
            A demonstração do Challenge, no celular: a busca, a ficha preenchida campo a campo com
            as tags de origem, a exportação e o comparador. O{' '}
            <a href="https://www.youtube.com/watch?v=2AXcyJUXbf4" target="_blank" rel="noreferrer">
              pitch do projeto
              <span className={shared.srOnly}> (abre em nova aba)</span>
            </a>{' '}
            conta o problema em três minutos.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
