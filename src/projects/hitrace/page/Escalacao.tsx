import { useId, type ReactNode } from 'react'
import {
  CREDITOS_INICIAIS,
  ESCALACAO_EXEMPLO,
  ESCALACAO_VAZIA,
  VAGAS,
  cabeNoSaldo,
  escolher,
  escolhida,
  gasto,
  opcoesDaVaga,
  saldo,
  type Escalacao as TipoEscalacao,
  type Opcao,
  type Vaga,
} from '../data/jogo'
import { Cadeado, Check, Moeda } from './Icones'
import l from './shared.module.css'
import s from './Escalacao.module.css'

/** Os títulos das listas, como no app ("Escolha seu Piloto 1"…). */
const TITULO_LISTA: Record<Vaga, string> = {
  piloto1: 'Escolha seu Piloto 1',
  piloto2: 'Escolha seu Piloto 2',
  equipe: 'Escolha sua Equipe',
  motor: 'Escolha seu Motor',
  tecnico: 'Escolha seu Chefe de Equipe',
}

interface Props {
  escalacao: TipoEscalacao
  onMudar: (escalacao: TipoEscalacao) => void
  vagaAberta: Vaga
  onAbrir: (vaga: Vaga) => void
  /** Algo logo abaixo das vagas (no celular, o atalho para a largada). */
  atalho?: ReactNode
}

/**
 * A escalação: o saldo, as cinco vagas (cartões cinza como os do app) e a lista da vaga aberta.
 * Escolha cara demais fica indisponível, como no CardOpcao, e diz quanto falta.
 */
export default function Escalacao({ escalacao, onMudar, vagaAberta, onAbrir, atalho }: Props) {
  const listaId = useId()
  const tituloLista = useId()
  const restante = saldo(escalacao)
  const vazia = VAGAS.every(({ vaga }) => escalacao[vaga] === null)

  return (
    <div className={s.escalacao}>
      <div className={s.topo}>
        <Saldo restante={restante} gastos={gasto(escalacao)} />
        <div className={s.acoes}>
          <button
            type="button"
            className={`${l.botao} ${l.contorno}`}
            onClick={() => onMudar(ESCALACAO_EXEMPLO)}
          >
            Escalação de exemplo
          </button>
          <button
            type="button"
            className={`${l.botao} ${l.contorno}`}
            // aria-disabled (e não disabled) para o foco não sumir depois do clique.
            onClick={() => onMudar(ESCALACAO_VAZIA)}
            aria-disabled={vazia || undefined}
          >
            Limpar escolhas
          </button>
        </div>
      </div>

      <ul className={s.vagas} aria-label="As cinco vagas">
        {VAGAS.map(({ vaga, titulo }) => {
          const opcao = escolhida(escalacao, vaga)
          const aberta = vaga === vagaAberta
          return (
            <li key={vaga}>
              <button
                type="button"
                className={`${s.vaga} ${aberta ? s.aberta : ''}`}
                aria-pressed={aberta}
                aria-controls={listaId}
                onClick={() => onAbrir(vaga)}
              >
                <span className={s.vagaTitulo}>{titulo}</span>
                <span className={s.vagaNome}>{opcao ? opcao.nome : 'Vazia'}</span>
                <span className={s.vagaPe}>
                  {opcao ? (
                    <>
                      <Moeda className={s.icone} /> {opcao.preco}
                      <span className={l.srOnly}> créditos</span>
                    </>
                  ) : (
                    'Escolher'
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {atalho}

      <div className={s.lista} id={listaId} role="group" aria-labelledby={tituloLista}>
        <h3 id={tituloLista} className={s.listaTitulo}>
          {TITULO_LISTA[vagaAberta]}
        </h3>
        <ul className={s.opcoes}>
          {opcoesDaVaga(escalacao, vagaAberta).map((opcao) => (
            <li key={`${vagaAberta}-${opcao.id}`}>
              <CartaoOpcao
                opcao={opcao}
                escolhido={escalacao[vagaAberta] === opcao.id}
                falta={cabeNoSaldo(escalacao, opcao.preco) ? 0 : opcao.preco - restante}
                onEscolher={() => onMudar(escolher(escalacao, vagaAberta, opcao.id))}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** O quadro "Créditos" do menu lateral do app, com uma barra do que já foi gasto. */
function Saldo({ restante, gastos }: { restante: number; gastos: number }) {
  return (
    <div className={s.saldo}>
      <p className={s.saldoRotulo}>Créditos</p>
      <p className={s.saldoValor}>
        {restante}
        <span className={s.saldoDe}> de {CREDITOS_INICIAIS}</span>
      </p>
      <div className={s.saldoBarra} aria-hidden="true">
        <span style={{ width: `${(gastos / CREDITOS_INICIAIS) * 100}%` }} />
      </div>
    </div>
  )
}

interface CartaoProps {
  opcao: Opcao
  escolhido: boolean
  /** Créditos que faltam para escolher (0 = dá para escolher). */
  falta: number
  onEscolher: () => void
}

/** Um cartão da lista. Indisponível continua focável (aria-disabled) para dizer o porquê. */
function CartaoOpcao({ opcao, escolhido, falta, onEscolher }: CartaoProps) {
  const bloqueado = !escolhido && falta > 0
  return (
    <button
      type="button"
      className={`${s.opcao} ${escolhido ? s.escolhido : ''} ${bloqueado ? s.bloqueado : ''}`}
      aria-pressed={escolhido}
      aria-disabled={bloqueado || undefined}
      onClick={bloqueado ? undefined : onEscolher}
    >
      <span className={s.opcaoNome}>{opcao.nome}</span>
      <span className={s.opcaoDetalhe}>{opcao.detalhe}</span>
      <span className={s.opcaoPe}>
        <span className={s.preco}>
          <Moeda className={s.icone} /> {opcao.preco}
          <span className={l.srOnly}> créditos</span>
        </span>
        {escolhido && (
          <span className={s.estado}>
            <Check className={s.icone} /> Escolhido
          </span>
        )}
        {bloqueado && (
          <span className={s.estado}>
            <Cadeado className={s.icone} /> Faltam {falta}
          </span>
        )}
      </span>
    </button>
  )
}
