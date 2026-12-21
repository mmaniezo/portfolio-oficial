import { useId, useState } from 'react'
import Phone from '../../../components/project/Phone'
import riscoAlto from '../assets/screen-3.webp'
import riscoMedio from '../assets/screen-4.webp'
import riscoBaixo from '../assets/screen-5.webp'
import { AGRICULTOR, LAVOURAS, RISCO, gerarOrientacao, num } from '../data/lavouras'
import type { Lavoura, Risco } from '../data/lavouras'
import NdviMapa from './NdviMapa'
import { IconeRisco } from './IconeRisco'
import { useFala } from './useFala'
import l from './shared.module.css'
import s from './Semaforo.module.css'

/** O print real do app para cada lavoura, com o que ele mostra. */
const TELA: Record<Risco, { src: string; alt: string }> = {
  alto: {
    src: riscoAlto,
    alt: 'Tela de diagnóstico da Lavoura do Córrego (café, 3 ha): semáforo no vermelho, “Risco crítico — ação imediata”, o mapa da propriedade quase todo vermelho e a orientação “Seu João, a terra tá pedindo água!”.',
  },
  moderado: {
    src: riscoMedio,
    alt: 'Tela de diagnóstico do Sítio Boa Esperança (milho, 4 ha): semáforo no amarelo, “Sinais precoces de estresse”, o mapa em mosaico de vermelho, amarelo e verde e a orientação sobre a chuva rareando.',
  },
  baixo: {
    src: riscoBaixo,
    alt: 'Tela de diagnóstico da Roça do Feijão (feijão, 2 ha): semáforo no verde, “Plantação saudável”, o mapa em tons de verde e a orientação “Seu João, tá tudo tranquilo por aqui!”.',
  },
}

/** Ordem das luzes, da esquerda para a direita, como no app. */
const LUZES: Risco[] = ['baixo', 'moderado', 'alto']

/** As três luzes. A acesa ganha cor e o símbolo do risco; as outras ficam apagadas. */
function Luzes({ risco, tamanho }: { risco: Risco; tamanho: 'mini' | 'grande' }) {
  return (
    <span className={`${s.luzes} ${s[tamanho]}`} aria-hidden="true">
      {LUZES.map((luz) => (
        <span key={luz} className={s.luz} data-cor={luz} data-acesa={luz === risco}>
          {tamanho === 'grande' && <IconeRisco risco={luz} className={s.simbolo} />}
        </span>
      ))}
    </span>
  )
}

function IconeSom({ falando }: { falando: boolean }) {
  return falando ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" strokeLinejoin="round" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" strokeLinecap="round" />
    </svg>
  )
}

/**
 * O momento da página: as três lavouras de demonstração do app. Escolher uma acende o
 * semáforo, pinta o mapa de vigor e traz a orientação, que dá para ouvir de verdade.
 */
export default function Semaforo() {
  const titulo = useId()
  const [atual, setAtual] = useState<Lavoura>(LAVOURAS[2])
  const { suporta, falando, falar, parar } = useFala()
  const info = RISCO[atual.risco]
  const orientacao = gerarOrientacao(atual)
  const tela = TELA[atual.risco]

  function escolher(lavoura: Lavoura) {
    parar()
    setAtual(lavoura)
  }

  return (
    <section
      id="semaforo"
      className={`${l.section} ${s.semaforo}`}
      aria-labelledby={titulo}
      data-risco={atual.risco}
    >
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          Simples como um semáforo.
        </h2>
        <p className={l.lead}>
          “Verde, amarelo ou vermelho. Você vê na hora se a plantação está bem ou precisa de
          cuidado.” Escolha uma das lavouras de demonstração do app.
        </p>
      </div>

      <ul className={s.picker} aria-label="Lavouras de demonstração">
        {LAVOURAS.map((lavoura) => {
          const ativa = lavoura.id === atual.id
          return (
            <li key={lavoura.id}>
              <button
                type="button"
                className={s.card}
                data-cor={lavoura.risco}
                aria-pressed={ativa}
                onClick={() => escolher(lavoura)}
              >
                <span className={s.cardText}>
                  <span className={s.cardName}>{lavoura.nome}</span>
                  <span className={s.cardInfo}>
                    {lavoura.cultura}, {lavoura.areaHa} ha
                    <span className={l.srOnly}>
                      , semáforo {RISCO[lavoura.risco].semaforo.toLowerCase()}
                    </span>
                  </span>
                </span>
                <Luzes risco={lavoura.risco} tamanho="mini" />
              </button>
            </li>
          )
        })}
      </ul>

      <div className={s.stage}>
        <article className={s.diag} aria-label={`Diagnóstico: ${atual.nome}`}>
          <div className={s.signal}>
            <Luzes risco={atual.risco} tamanho="grande" />
            <div className={s.estado}>
              <p className={s.estadoNome}>{info.semaforo}</p>
              <p className={s.estadoResumo}>{info.resumo}</p>
            </div>
          </div>

          <div className={s.body}>
            <NdviMapa lavoura={atual} />

            {/* Como na tela do app: depois do mapa vem a orientação; os números ficam embaixo. */}
            <div className={s.side}>
              <div className={s.orientacao}>
                <h3 className={s.orientacaoTitulo}>Orientação para você</h3>
                <p className={s.orientacaoTexto}>{orientacao}</p>
                {suporta && (
                  <button
                    type="button"
                    className={l.button}
                    onClick={() => (falando ? parar() : falar(orientacao))}
                  >
                    <IconeSom falando={falando} />
                    {falando ? 'Parar' : 'Ouvir orientação'}
                  </button>
                )}
              </div>

              <dl className={s.metricas}>
                <div>
                  <dt>NDVI médio</dt>
                  <dd>{num(atual.ndvi)}</dd>
                </div>
                <div>
                  <dt>Temp. média</dt>
                  <dd>{num(atual.tempC, 1)} °C</dd>
                </div>
                <div>
                  <dt>Chuva em 30 dias</dt>
                  <dd>{num(atual.chuvaMm, atual.chuvaMm % 1 ? 1 : 0)} mm</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        <figure className={s.app}>
          <Phone src={tela.src} alt={tela.alt} width="var(--app-phone)" />
          <figcaption className={s.appCaption}>A mesma lavoura no app.</figcaption>
        </figure>
      </div>

      <p className={s.note}>
        Dados de demonstração do app ({AGRICULTOR.nome}, {AGRICULTOR.municipio}). No protótipo, o
        risco e os números são simulados.
      </p>

      <p className={l.srOnly} aria-live="polite">
        {atual.nome}: semáforo {info.semaforo.toLowerCase()}, {info.resumo}.
      </p>
    </section>
  )
}
