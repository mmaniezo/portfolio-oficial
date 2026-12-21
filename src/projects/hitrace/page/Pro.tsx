import { useId } from 'react'
import proBanner from '../assets/page/pro-banner.webp'
import { Check } from './Icones'
import l from './shared.module.css'
import s from './Pro.module.css'

/** Os dois planos da página PRO (components/Pro/index.jsx), com o texto do código. */
const PLANOS = [
  {
    nome: 'O Básico',
    preco: 'R$ 8,90',
    escopo: 'Aplicável a somente uma modalidade.',
    vantagens: [
      'Acesso ao bot',
      'Estatísticas exclusivas durante as corridas',
      'Ganhe upgrades semanalmente (ex.: token de 2x pontos)',
      'Jogue sem anúncios',
    ],
    tom: 'azul',
  },
  {
    nome: 'Todas as vantagens',
    preco: 'R$ 24,99',
    escopo: 'Tudo que está incluso no Básico, além de:',
    vantagens: [
      'Bot e estatísticas para todas as modalidades',
      'Transmissão ao vivo das corridas',
      'Chance de receber prêmios exclusivos de acordo com a colocação no ranking',
    ],
    tom: 'preto',
  },
] as const

/** O modelo PRO, no amarelo do botão "HitRace PRO" do app. */
export default function Pro() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.pro}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <h2 id={titulo} className={l.h2}>
          O modelo PRO.
        </h2>
        <p className={l.lead}>
          Uma assinatura com dois planos, proposta no protótipo. Não havia cobrança, bot nem
          transmissão de verdade: a transmissão era um GIF.
        </p>
      </div>

      <img
        className={s.banner}
        src={proBanner}
        alt='Banner da página PRO: fundo azul-escuro com estrelas amarelas, "Desbloqueie um Mundo de Vantagens com o PRO" e "Plano a partir de R$ 8,90/mês. Cancele a qualquer momento".'
        width="800"
        height="500"
        loading="lazy"
        decoding="async"
      />

      <ul className={s.planos}>
        {PLANOS.map((plano) => (
          <li key={plano.nome} className={`${s.plano} ${s[plano.tom]}`}>
            <h3 className={s.nome}>{plano.nome}</h3>
            <p className={s.preco}>
              {plano.preco}
              <span className={s.mes}> / mês</span>
            </p>
            <p className={s.escopo}>{plano.escopo}</p>
            <ul className={s.vantagens}>
              {plano.vantagens.map((v) => (
                <li key={v}>
                  <Check className={s.check} />
                  {v}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
