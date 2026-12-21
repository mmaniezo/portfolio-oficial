import { useEffect, useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { AGUA_BOA, CICLO_MS, SENSORES, VALORES_DO_PRINT, estadoDe } from '../data/boia'
import type { Leituras, SensorId } from '../data/boia'
import Controle from './Controle'
import Display from './Display'
import l from './shared.module.css'
import s from './Boia.module.css'

/** "pH: RUIM. Salinidade: OK." só para os sensores que mudaram de estado. */
function mudancas(antes: Leituras, depois: Leituras): string {
  return SENSORES.filter((x) => estadoDe(x, antes[x.id]) !== estadoDe(x, depois[x.id]))
    .map((x) => `${x.nome}: ${estadoDe(x, depois[x.id])}.`)
    .join(' ')
}

/**
 * O momento da página: a boia do Wokwi refeita com a lógica do `main.ino`.
 * Os controles leem na hora (é o `analogRead` + `map` + `if`); o display só redesenha
 * no próximo ciclo de 2 s, como o `delay(2000)` do código. Com movimento reduzido não há
 * ciclo animado: o display acompanha os controles na hora.
 */
export default function Boia() {
  const titulo = useId()
  const reduzir = usePrefersReducedMotion()
  const [leituras, setLeituras] = useState<Leituras>(VALORES_DO_PRINT)
  const [tela, setTela] = useState<Leituras>(VALORES_DO_PRINT)
  const [ciclo, setCiclo] = useState(0)
  const [aviso, setAviso] = useState('')

  // O intervalo lê sempre o valor mais novo dos controles e da tela, sem reiniciar o ciclo.
  const atual = useRef(leituras)
  const telaAtual = useRef(tela)
  useEffect(() => {
    atual.current = leituras
  }, [leituras])

  useEffect(() => {
    if (reduzir) return
    const id = window.setInterval(() => {
      const nova = atual.current
      const msg = mudancas(telaAtual.current, nova)
      telaAtual.current = nova
      setTela(nova)
      setCiclo((c) => c + 1)
      if (msg) setAviso(msg)
    }, CICLO_MS)
    return () => window.clearInterval(id)
  }, [reduzir])

  function mudar(novas: Leituras) {
    if (reduzir) {
      // Sem ciclo: o display muda junto, e o aviso sai na hora.
      const msg = mudancas(telaAtual.current, novas)
      telaAtual.current = novas
      setTela(novas)
      if (msg) setAviso(msg)
    }
    setLeituras(novas)
  }

  const mudarUm = (id: SensorId, valor: number) => mudar({ ...leituras, [id]: valor })

  return (
    <section id="boia" className={`${l.section} ${s.boia}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          Mexa na boia.
        </h2>
        <p className={l.lead}>
          É a simulação do Wokwi refeita aqui: os sensores eram potenciômetros, e a boia não chegou
          a ir para o mar. A conta e as faixas de OK são as do código.
        </p>
      </div>

      <div className={s.bancada}>
        <div className={s.controles}>
          <div className={s.atalhos} role="group" aria-label="Valores prontos">
            <button type="button" className={l.botao} onClick={() => mudar(VALORES_DO_PRINT)}>
              Valores do print
            </button>
            <button
              type="button"
              className={`${l.botao} ${l.vazado}`}
              onClick={() => mudar(AGUA_BOA)}
            >
              Ajustar para água boa
            </button>
          </div>

          {SENSORES.map((sensor) => (
            <Controle
              key={sensor.id}
              sensor={sensor}
              leitura={leituras[sensor.id]}
              onChange={(v) => mudarUm(sensor.id, v)}
            />
          ))}

          <p className={s.nota}>
            O trecho verde do trilho é onde o código diz OK. O <code>map()</code> do Arduino corta
            as casas decimais, e a temperatura vai para um <code>int</code>: 27,5 °C vira 27.
          </p>
        </div>

        <figure className={s.display}>
          <div className={s.moldura}>
            <Display leituras={reduzir ? leituras : tela} />
          </div>
          <figcaption className={s.ciclo}>
            {reduzir ? null : (
              <span className={s.barra} aria-hidden="true">
                {/* A chave reinicia a animação a cada redesenho do display. */}
                <span
                  key={ciclo}
                  className={s.enche}
                  style={{ animationDuration: `${CICLO_MS}ms` }}
                />
              </span>
            )}
            <span>
              <code className={l.mono}>delay(2000)</code>: a boia redesenha a tela a cada 2 s.
              {reduzir ? ' Aqui, com movimento reduzido, a tela acompanha na hora.' : null}
            </span>
          </figcaption>
        </figure>
      </div>

      {/* Só as mudanças de estado (OK ↔ RUIM), quando aparecem no display. */}
      <p className={l.srOnly} aria-live="polite">
        {aviso}
      </p>
    </section>
  )
}
