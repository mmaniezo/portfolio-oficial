import { useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import {
  ESCALACAO_VAZIA,
  num,
  pontuacao,
  type Escalacao as TipoEscalacao,
  type Vaga,
} from '../data/jogo'
import Corrida, { Placar } from './Corrida'
import Escalacao from './Escalacao'
import { useCabeNaTela } from './useCabeNaTela'
import { useCorrida } from './useCorrida'
import l from './shared.module.css'
import s from './EscaleLargue.module.css'

/**
 * O momento da página: a regra do jogo rodando de verdade. Escala com 100 créditos, larga a
 * corrida sorteada do protótipo e vê a pontuação de cada parte.
 */
export default function EscaleLargue() {
  const titulo = useId()
  const reduzido = usePrefersReducedMotion()
  const [escalacao, setEscalacao] = useState<TipoEscalacao>(ESCALACAO_VAZIA)
  const [vagaAberta, setVagaAberta] = useState<Vaga>('piloto1')
  const corrida = useCorrida(reduzido)
  // A corrida fica presa à vista enquanto se escolhe, mas só se couber inteira na tela.
  const areaCorrida = useRef<HTMLDivElement>(null)
  const presa = useCabeNaTela(areaCorrida)

  // Leitor de tela: só a largada e a bandeirada com o total, nunca cada troca. O texto é fixado
  // quando a corrida muda de estado (ou larga de novo): mexer na escalação depois da bandeirada
  // muda o placar na tela, mas não repete o aviso.
  const { estado, ordem, largadas } = corrida
  const momento = `${largadas}-${estado}`
  const [aviso, setAviso] = useState({ momento: '0-largada', texto: '' })
  if (aviso.momento !== momento) {
    setAviso({
      momento,
      texto:
        estado === 'correndo'
          ? 'Largada. A corrida dura 30 segundos.'
          : estado === 'fim'
            ? `Fim da corrida. Sua pontuação: ${num(pontuacao(ordem, escalacao).total, 2)} pontos.`
            : '',
    })
  }

  return (
    <section id="escale-e-largue" className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <span className={l.faixa} aria-hidden="true" />
        <h2 id={titulo} className={l.h2}>
          Escale e largue.
        </h2>
        <p className={l.lead}>
          Dois pilotos, uma equipe, um motor e um chefe de equipe, com 100 créditos. As regras e a
          pontuação são as do código do app.
        </p>
        <p className={s.honesto}>
          A corrida é sorteada, como no protótipo: as posições trocam ao acaso. A ideia era pontuar
          com o desempenho real dos pilotos.
        </p>
      </div>

      <div className={s.jogo}>
        <div className={s.areaEscalacao}>
          <Escalacao
            escalacao={escalacao}
            onMudar={setEscalacao}
            vagaAberta={vagaAberta}
            onAbrir={setVagaAberta}
            atalho={
              <a className={`${l.botao} ${l.amarelo} ${s.atalho}`} href="#largada">
                Ir para a largada
              </a>
            }
          />
        </div>
        <div
          id="largada"
          ref={areaCorrida}
          className={`${s.areaCorrida} ${presa ? s.presa : ''}`}
          tabIndex={-1}
        >
          <Corrida
            ordem={ordem}
            passo={corrida.passo}
            estado={estado}
            escalacao={escalacao}
            animar={!reduzido && estado === 'correndo'}
            onLargar={corrida.largar}
            onVerResultado={corrida.verResultado}
          />
        </div>
        <div className={s.areaPlacar}>
          <Placar ordem={ordem} escalacao={escalacao} />
        </div>
      </div>

      <p className={s.nota}>
        Como no app, a bateria cai igual para todos (até 4%) e a troca de posições acontece a cada
        meio segundo, por 30 segundos. No protótipo publicado, a conta começava com 80 créditos; as
        regras do jogo falam em 100.
      </p>

      <p className={l.srOnly} role="status" aria-live="polite">
        {aviso.texto}
      </p>
    </section>
  )
}
