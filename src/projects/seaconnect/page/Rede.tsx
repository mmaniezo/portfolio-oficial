import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { SESSOES } from '../data/conteudo'
import type { Sessao } from '../data/conteudo'
import l from './shared.module.css'
import s from './Rede.module.css'

/**
 * A rede, do jeito que existiu: um programa em Python no terminal. Três abas mostram três
 * caminhos do `main.py` com o texto literal do código (as entradas são exemplos).
 */
export default function Rede() {
  const titulo = useId()
  const base = useId()
  const [ativa, setAtiva] = useState<Sessao['id']>('cadastro')
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const sessao = SESSOES.find((x) => x.id === ativa) ?? SESSOES[0]

  // Setas e Home/End andam entre as abas (padrão de abas do WAI-ARIA).
  function teclado(e: KeyboardEvent<HTMLDivElement>) {
    const i = SESSOES.findIndex((x) => x.id === ativa)
    const n = SESSOES.length
    const destino =
      e.key === 'ArrowRight'
        ? (i + 1) % n
        : e.key === 'ArrowLeft'
          ? (i - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null
    if (destino === null) return
    e.preventDefault()
    setAtiva(SESSOES[destino].id)
    abas.current[destino]?.focus()
  }

  return (
    <section className={`${l.section} ${s.rede}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          A rede, no terminal.
        </h2>
        <p className={l.lead}>
          A parte social existiu como um programa em Python. Moradores abrem reports de poluição;
          pessoas e empresas marcam quando vão resolver.
        </p>
        <p className={s.citacao}>
          Resolvendo reports, as empresas montam um “portfólio de contribuições ao cuidado dos
          oceanos”.
        </p>
        <p className={s.nota}>
          Entradas de exemplo. Os três reports pendentes já vêm escritos no código, e a página de
          dados mostra quatro cidades com valores fictícios.
        </p>
      </div>

      <div className={s.janela}>
        <div className={s.barra}>
          <span className={s.bolinhas} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={`${s.arquivo} ${l.mono}`}>python main.py</span>
        </div>

        <div
          className={s.abas}
          role="tablist"
          aria-label="Caminhos do programa"
          onKeyDown={teclado}
        >
          {SESSOES.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                abas.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-aba-${x.id}`}
              aria-selected={x.id === ativa}
              aria-controls={`${base}-painel`}
              tabIndex={x.id === ativa ? 0 : -1}
              className={s.aba}
              onClick={() => setAtiva(x.id)}
            >
              {x.aba}
            </button>
          ))}
        </div>

        <div
          id={`${base}-painel`}
          role="tabpanel"
          aria-labelledby={`${base}-aba-${sessao.id}`}
          tabIndex={0}
          className={s.painel}
        >
          <p className={s.resumo}>{sessao.resumo}</p>
          <pre className={`${s.terminal} ${l.mono}`}>
            {sessao.linhas.map((linha, i) => (
              <span key={i} className={s[linha.tipo]}>
                {linha.tipo === 'entrada' ? (
                  <>
                    <span className={s.seta}>-&gt; </span>
                    {linha.texto}
                  </>
                ) : linha.tipo === 'omitido' ? (
                  <>
                    <span className={l.srOnly}>Trecho omitido: </span>[…] {linha.texto}
                  </>
                ) : (
                  linha.texto || ' '
                )}
                {'\n'}
              </span>
            ))}
          </pre>
        </div>
      </div>
    </section>
  )
}
