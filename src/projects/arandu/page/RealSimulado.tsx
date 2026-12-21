import { useId } from 'react'
import Phone from '../../../components/project/Phone'
import historico from '../assets/screen-6.webp'
import l from './shared.module.css'
import s from './RealSimulado.module.css'

type Estado = 'real' | 'simulado' | 'visao'

/** O estado de cada parte, conferido no código do app (src/data, src/context, src/services). */
const GRUPOS: { estado: Estado; titulo: string; itens: string[] }[] = [
  {
    estado: 'real',
    titulo: 'Já funciona no celular',
    itens: [
      'Desenhar o contorno da propriedade tocando no mapa.',
      'Ouvir a orientação em voz alta, em português.',
      'Cadastro, lavouras e histórico de diagnósticos, guardados no próprio aparelho.',
    ],
  },
  {
    estado: 'simulado',
    titulo: 'Simulado no protótipo',
    itens: [
      'O risco é sorteado: 50% baixo, 35% moderado, 15% alto.',
      'NDVI, temperatura e chuva são gerados de acordo com o risco.',
      'A orientação sai de um texto-modelo, no lugar da IA generativa.',
      'O mapa de fundo é uma imagem fixa.',
      'O alerta aparece como um cartão no painel, no lugar da notificação push.',
    ],
  },
  {
    estado: 'visao',
    titulo: 'A visão do README, ainda fora do app',
    itens: [
      'Imagens de satélite do Copernicus/Sentinel-2, todos os dias.',
      'Dados de clima da NASA POWER.',
      'Risco calculado por machine learning (o modelo existe, em outro repositório).',
      'Orientação escrita por IA generativa.',
      'Notificação push quando o status muda para crítico.',
    ],
  },
]

/** Marca de cada estado: cheia (real), tracejada (simulado), vazada com órbita (visão). */
function Marca({ estado }: { estado: Estado }) {
  return (
    <svg className={s.marca} viewBox="0 0 24 24" aria-hidden="true">
      {estado === 'real' && (
        <>
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path
            d="m7.5 12.3 3 3 6-6.3"
            fill="none"
            stroke="var(--papel)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {estado === 'simulado' && (
        <>
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3.2 2.6"
          />
          <path
            d="M7.5 13c1.2-1.6 2.4-1.6 3.6-.6s2.4 1 3.6-.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      {estado === 'visao' && (
        <>
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <ellipse
            cx="12"
            cy="12"
            rx="10.5"
            ry="4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(-25 12 12)"
          />
        </>
      )}
    </svg>
  )
}

/** Seção honesta: o que é real, o que é simulado e o que ainda é plano. */
export default function RealSimulado() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.real}`} aria-labelledby={titulo}>
      <div className={s.intro}>
        <h2 id={titulo} className={l.h2}>
          O que já é real e o que ainda é simulação.
        </h2>
        <p className={l.lead}>
          O Arandu é um protótipo, e o próprio app avisa: “Protótipo — dados simulados, sem conexões
          externas.” A experiência já funciona no celular; os dados de satélite e de clima ainda são
          gerados pelo app.
        </p>
        <figure className={s.phone}>
          <Phone
            src={historico}
            alt="Tela de histórico do app: uma linha do tempo com os diagnósticos de cada lavoura, com data, selo de risco (moderado, baixo, alto), o começo da orientação e os valores de NDVI, temperatura e chuva."
            className={l.recorte}
            width="min(15rem, 62vw)"
          />
          <figcaption>O histórico: fica salvo no aparelho.</figcaption>
        </figure>
      </div>

      <div className={s.grupos}>
        {GRUPOS.map((grupo) => (
          <div key={grupo.estado} className={s.grupo} data-estado={grupo.estado}>
            <h3 className={s.grupoTitulo}>
              <Marca estado={grupo.estado} />
              {grupo.titulo}
            </h3>
            <ul className={s.itens}>
              {grupo.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
