import type { CSSProperties } from 'react'
import BackLink from '../../../components/BackLink'
import appCorrida from '../assets/page/app-corrida.webp'
import logoHitrace from '../assets/page/logo_hitrace.svg'
import { meta } from '../meta'
import Janela from './Janela'
import s from './Abertura.module.css'

/** Abertura no azul do cabeçalho do app: o logo em amarelo, a frase do jogo e a corrida rodando. */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.bar}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.texto}>
        {/* O arquivo do logo é preto: aqui vira máscara pintada de amarelo, como no PRO do app. */}
        <span
          className={s.logo}
          role="img"
          aria-label="HitRace"
          // Com aspas: o Vite embute o SVG pequeno como data URI, que tem espaços.
          style={{ '--logo': `url("${logoHitrace}")` } as CSSProperties}
        />
        <p className={s.contexto}>
          <span>Challenge {meta.year} com</span>
          {meta.partner && (
            <img
              className={s.parceiro}
              src={meta.partner.logo}
              alt={meta.partner.name}
              width="618"
              height="175"
              loading="eager"
            />
          )}
          <span className={s.equipe}>Feito pela {meta.team}, na FIAP.</span>
        </p>
        <h1 className={s.titulo}>
          <span>Escale.</span> <span>Largue.</span> <span>Pontue.</span>
        </h1>
        <p className={s.apoio}>
          O fantasy game da Fórmula E: você monta uma equipe com créditos fictícios e pontua
          conforme a corrida.
        </p>
        <a className={s.cta} href="#escale-e-largue">
          Monte sua escalação
        </a>
      </div>

      <figure className={s.figura}>
        <Janela
          src={appCorrida}
          alt="Parte da tela Estatísticas do HitRace publicado: o título Estatísticas da Corrida!, o quadro Pontuação Total 26.67 com os pontos de cada parte da escalação (Mitch Evans, Edoardo Mortara, Mahindra Racing, motor Mahindra M9Electro e Frederic Bertrand) e, embaixo, o começo da Classificação da Corrida e da Pontuação das Equipes."
          endereco="hitrace-formula-e.vercel.app/estatisticas"
          // Só a área do jogo: o cabeçalho tem o logo oficial da Fórmula E e o mapa da pista é
          // de terceiros, então ficam de fora.
          recorte={{ x: 280, y: 372, largura: 1160, altura: 508 }}
          eager
        />
        <figcaption className={s.legenda}>
          O app publicado, com a corrida simulada rodando. Os números da tela são de exemplo.
        </figcaption>
      </figure>

      <div className={s.listras} aria-hidden="true">
        <span />
        <span />
      </div>
    </header>
  )
}
