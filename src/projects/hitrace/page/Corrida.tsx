import { useLayoutEffect, useRef } from 'react'
import {
  PASSOS,
  VOLTAS,
  bateria,
  escolhida,
  num,
  piloto,
  pontosDaPosicao,
  pontuacao,
  volta,
  type Conta,
  type Escalacao,
  type Ordem,
  type Vaga,
} from '../data/jogo'
import { Raio } from './Icones'
import type { EstadoCorrida } from './useCorrida'
import l from './shared.module.css'
import s from './Corrida.module.css'

interface Props {
  ordem: Ordem
  passo: number
  estado: EstadoCorrida
  escalacao: Escalacao
  /** Anima as trocas de posição (desligado com movimento reduzido). */
  animar: boolean
  onLargar: () => void
  onVerResultado: () => void
}

/** A corrida: o quadro do E-prix (voltas, bateria, largada) e a classificação viva. */
export default function Corrida({
  ordem,
  passo,
  estado,
  escalacao,
  animar,
  onLargar,
  onVerResultado,
}: Props) {
  const nivel = bateria(passo)

  return (
    <div className={s.corrida}>
      <div className={s.quadro}>
        <div className={s.prova}>
          <p className={s.provaNome}>E-prix de São Paulo</p>
          <p className={s.provaDados}>
            <span>
              Voltas{' '}
              <strong>
                {volta(passo)}/{VOLTAS}
              </strong>
            </span>
            <span className={s.bateriaTexto}>
              <Raio className={s.raio} /> Bateria <strong>{Math.round(nivel)}%</strong>
            </span>
          </p>
          <div className={s.bateria} aria-hidden="true">
            <span style={{ width: `${nivel}%` }} />
          </div>
        </div>
        <div className={s.controles}>
          {estado === 'correndo' ? (
            <button type="button" className={`${l.botao} ${s.claro}`} onClick={onVerResultado}>
              Ver resultado
            </button>
          ) : (
            <button type="button" className={`${l.botao} ${l.amarelo}`} onClick={onLargar}>
              {estado === 'fim' ? 'Largar de novo' : 'Largar'}
            </button>
          )}
          <p className={s.status}>
            {estado === 'largada' && 'Grid de largada: a ordem da lista do app.'}
            {estado === 'correndo' && `Troca ${passo} de ${PASSOS}`}
            {estado === 'fim' && 'Bandeirada: resultado final.'}
          </p>
        </div>
      </div>

      <Classificacao ordem={ordem} escalacao={escalacao} animar={animar} />
    </div>
  )
}

/**
 * Classificação viva. Cada troca anima só a posição (técnica FLIP): mede onde cada linha
 * estava, deixa o React reordenar e desliza do lugar antigo para o novo.
 */
function Classificacao({
  ordem,
  escalacao,
  animar,
}: {
  ordem: Ordem
  escalacao: Escalacao
  animar: boolean
}) {
  const linhas = useRef(new Map<number, HTMLLIElement>())
  const antes = useRef(new Map<number, number>())

  useLayoutEffect(() => {
    const agora = new Map<number, number>()
    linhas.current.forEach((el, id) => agora.set(id, el.offsetTop))
    if (animar) {
      agora.forEach((topo, id) => {
        const velho = antes.current.get(id)
        const el = linhas.current.get(id)
        if (velho === undefined || !el || velho === topo) return
        el.animate([{ transform: `translateY(${velho - topo}px)` }, { transform: 'none' }], {
          duration: 380,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        })
      })
    }
    antes.current = agora
  }, [ordem, animar])

  const marca = (id: number) =>
    escalacao.piloto1 === id ? 'P1' : escalacao.piloto2 === id ? 'P2' : null

  return (
    <div className={s.classificacao}>
      <h3 className={s.h3}>Classificação</h3>
      <ol className={s.linhas}>
        {ordem.map((id, indice) => {
          const p = piloto(id)
          const seu = marca(id)
          return (
            <li
              key={id}
              ref={(el) => {
                if (el) linhas.current.set(id, el)
                else linhas.current.delete(id)
              }}
              className={`${s.linha} ${seu ? s.seu : ''}`}
            >
              <span className={s.pos}>{indice + 1}</span>
              <span className={s.piloto}>
                <span className={s.nome}>{p.nome}</span>
                {seu && <span className={s.selo}>seu {seu}</span>}
              </span>
              <span className={s.pts}>
                {pontosDaPosicao(indice)}
                <span className={s.ptsUn}> pts</span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const ROTULO: Record<Vaga, string> = {
  piloto1: 'Piloto 1',
  piloto2: 'Piloto 2',
  equipe: 'Equipe',
  motor: 'Motor',
  tecnico: 'Chefe',
}

/** A pontuação da escalação, parte por parte, com a conta que o ClassPilotos faz. */
export function Placar({ ordem, escalacao }: { ordem: Ordem; escalacao: Escalacao }) {
  const { partes, total } = pontuacao(ordem, escalacao)
  return (
    <div className={s.placar}>
      <h3 className={s.h3}>Sua pontuação</h3>
      <p className={s.total}>
        {num(total, 2)}
        <span className={s.totalUn}> pontos</span>
      </p>
      <ul className={s.partes}>
        {partes.map(({ vaga, conta }) => {
          const opcao = escolhida(escalacao, vaga)
          const casas = vaga === 'tecnico' ? 2 : 0
          return (
            <li key={vaga} className={s.parte}>
              <span className={s.parteRotulo}>{ROTULO[vaga]}</span>
              <span className={s.parteNome}>{opcao ? opcao.nome : 'Não selecionado'}</span>
              <span className={s.parteValor}>{num(conta?.pontos ?? 0, casas)}</span>
              {conta && opcao && (
                <span className={s.conta}>{explicar(vaga, conta, ordem, opcao.id)}</span>
              )}
            </li>
          )
        })}
      </ul>
      <p className={s.regra}>
        Equipe soma os pilotos dela; motor soma as equipes que o usam; chefe soma a equipe dele e
        divide por 3. Do 11º lugar em diante, 0.
      </p>
    </div>
  )
}

/** A conta de uma parte em texto curto: "Porsche 33 ÷ 3", "Envision fora da lista 0"… */
function explicar(vaga: Vaga, conta: Conta, ordem: Ordem, id: number): string {
  if (vaga === 'piloto1' || vaga === 'piloto2') {
    const posicao = ordem.indexOf(id) + 1
    return `${posicao}º lugar`
  }
  if (conta.parcelas.length === 0) return 'nenhuma equipe da lista'
  const soma = conta.parcelas
    .map((p) => `${p.nome}${p.fora ? ' (fora da lista)' : ''} ${num(p.pontos)}`)
    .join(' + ')
  return conta.divisor === 1 ? soma : `(${soma}) ÷ ${conta.divisor}`
}
