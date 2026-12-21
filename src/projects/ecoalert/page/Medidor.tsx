import { useId, useState } from 'react'
import notificacoes from '../assets/page/tela-2.webp'
import { CIDADES, NB, analisarRisco, br, faixas } from '../data/risco'
import type { Cidade, Dados, Entrada } from '../data/risco'
import Controle from './Controle'
import { Barras } from './Icones'
import Resultado from './Resultado'
import l from './shared.module.css'
import s from './Medidor.module.css'

const DADOS: { id: Dados; rotulo: string }[] = [
  { id: 'temperatura', rotulo: 'Só temperatura' },
  { id: 'temperatura-umidade', rotulo: 'Temperatura e umidade' },
  { id: 'todos', rotulo: 'Os três' },
]

/** Começa em Jundiaí (risco médio): dá vontade de mexer para ver o alto. */
const INICIAL = CIDADES[1]

/**
 * O momento da página: o medidor roda a mesma regra do protótipo em Java.
 * Escolher uma cidade de exemplo preenche os valores e escolhe a versão da regra
 * (o Java decide pelo que a cidade informou); mexer num slider vira uma conta livre.
 */
export default function Medidor() {
  const titulo = useId()
  const cidadesId = useId()
  const dadosId = useId()
  const [entrada, setEntrada] = useState<Entrada>(INICIAL)
  const [cidade, setCidade] = useState<string | null>(INICIAL.nome)
  const r = analisarRisco(entrada)
  const temUmidade = entrada.dados !== 'temperatura'
  const temVento = entrada.dados === 'todos'
  const ponto = (fator: 'temperatura' | 'umidade' | 'vento') =>
    r.pontos.find((p) => p.fator === fator)

  function escolherCidade(c: Cidade) {
    setCidade(c.nome)
    // O que a cidade não informou fica como estava: o slider só desliga.
    setEntrada((atual) => ({
      dados: c.dados,
      temperatura: c.temperatura,
      umidade: c.dados === 'temperatura' ? atual.umidade : c.umidade,
      vento: c.dados === 'todos' ? c.vento : atual.vento,
    }))
  }

  function mudar(parte: Partial<Entrada>) {
    setCidade(null)
    setEntrada((atual) => ({ ...atual, ...parte }))
  }

  return (
    <section id="medidor" className={`${l.section} ${s.medidor}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          O risco, antes.
        </h2>
        <p className={l.lead}>
          Esta é a regra do protótipo em Java: uma soma de pontos por faixa de temperatura, umidade
          e vento. A previsão com IA e dados do INPE estava nos requisitos e não foi construída.
        </p>
      </div>

      <div className={s.bancada}>
        {/* A caixa mede a largura; o painel dentro dela decide se fica em duas colunas. */}
        <div className={s.caixa}>
          <div className={s.painel}>
            <div className={s.controles}>
              <div role="group" aria-labelledby={cidadesId} className={s.grupo}>
                <p id={cidadesId} className={s.grupoNome}>
                  Cidades de exemplo do protótipo
                </p>
                <ul className={s.botoes}>
                  {CIDADES.map((c) => (
                    <li key={c.nome}>
                      <button
                        type="button"
                        className={s.chip}
                        aria-pressed={cidade === c.nome}
                        onClick={() => escolherCidade(c)}
                      >
                        {c.nome}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className={s.nota}>Valores fixos no código, não medições reais.</p>
              </div>

              <div role="group" aria-labelledby={dadosId} className={s.grupo}>
                <p id={dadosId} className={s.grupoNome}>
                  Dados informados
                </p>
                <ul className={`${s.botoes} ${s.segmentos}`}>
                  {DADOS.map((d) => (
                    <li key={d.id}>
                      <button
                        type="button"
                        className={s.segmento}
                        aria-pressed={entrada.dados === d.id}
                        onClick={() => mudar({ dados: d.id })}
                      >
                        {d.rotulo}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className={s.nota}>
                  O Java tem uma versão da regra para cada caso, com faixas e limites próprios. Lá,
                  umidade ou vento em 0 quer dizer “não informado”; por isso os controles começam em
                  1.
                </p>
              </div>

              <div className={s.sliders}>
                <Controle
                  rotulo="Temperatura"
                  unidade="°C"
                  min={0}
                  max={45}
                  step={0.5}
                  valor={entrada.temperatura}
                  informado
                  ponto={ponto('temperatura')}
                  faixa={faixas(entrada.dados, 'temperatura')}
                  onChange={(v) => mudar({ temperatura: v })}
                />
                <Controle
                  rotulo="Umidade"
                  unidade="%"
                  min={1}
                  max={100}
                  step={1}
                  valor={entrada.umidade}
                  informado={temUmidade}
                  ponto={ponto('umidade')}
                  faixa={faixas(entrada.dados, 'umidade')}
                  onChange={(v) => mudar({ umidade: v })}
                />
                <Controle
                  rotulo="Vento"
                  unidade="km/h"
                  min={1}
                  max={60}
                  step={1}
                  valor={entrada.vento}
                  informado={temVento}
                  ponto={ponto('vento')}
                  faixa={faixas(entrada.dados, 'vento')}
                  onChange={(v) => mudar({ vento: v })}
                />
              </div>

              {/*
                Resumo preso ao pé da tela enquanto se mexe nos sliders, só quando o painel
                está numa coluna (o resultado completo fica lá embaixo). O leitor de tela já
                ouve o resultado pela região "ao vivo", então este fica escondido dele.
              */}
              <p className={s.resumo} data-nivel={r.nivel} aria-hidden="true">
                <Barras nivel={r.nivel} className={s.resumoBarras} />
                <span>
                  Risco <strong>{r.nivel}</strong>
                </span>
                <span className={s.resumoConta}>
                  {r.pontos.length
                    ? `${r.pontos.map((p) => p.pontos).join(' + ')} = ${r.soma}`
                    : `${br(r.soma)}${NB}°C`}
                </span>
              </p>
            </div>

            <Resultado r={r} />
          </div>
        </div>

        {/* A prova: o mesmo cartão de notificações, recortado da tela real do protótipo. */}
        <figure className={s.prova}>
          <div className={s.recorte}>
            <img
              src={notificacoes}
              alt="Recorte da tela de notificações do EcoAlert: risco baixo, risco médio em laranja e risco alto em vermelho, com as mesmas mensagens do código Java."
              width="780"
              height="1688"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className={l.legenda}>
            As mesmas três mensagens, na tela de notificações do protótipo. Datas de exemplo.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
