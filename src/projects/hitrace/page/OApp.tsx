import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import appChat from '../assets/page/app-chat.webp'
import appEntenda from '../assets/page/app-entenda.webp'
import appEscalacao from '../assets/page/app-escalacao.webp'
import appRanking from '../assets/page/app-ranking.webp'
import estatisticas from '../assets/screen-2.webp'
import type { Recorte } from './Janela'
import l from './shared.module.css'
import s from './OApp.module.css'

interface Tela {
  id: string
  /** O texto do botão no menu lateral do app. */
  menu: string
  src: string
  alt: string
  rota: string
  texto: string
  /** Áreas do print com imagem de terceiros (em px de 1440 × 900): ficam cobertas. */
  cobrir?: Recorte[]
}

/** A área de conteúdo que aparece do print (sem o menu de 280 px e o cabeçalho de 80 px). */
const AREA = { x: 280, y: 80, largura: 1160, altura: 820 }

/** Posição de uma área coberta, em % da área recortada. */
function posicao({ x, y, largura, altura }: Recorte): CSSProperties {
  return {
    left: `${((x - AREA.x) / AREA.largura) * 100}%`,
    top: `${((y - AREA.y) / AREA.altura) * 100}%`,
    width: `${(largura / AREA.largura) * 100}%`,
    height: `${(altura / AREA.altura) * 100}%`,
  }
}

/*
 * As telas do app publicado (prints de 2026-12-20; Estatísticas vem dos prints antigos do
 * portfólio, na mesma proporção). O PRO tem seção própria logo abaixo. O menu lateral e o cabeçalho foram recortados: o menu desta
 * seção faz o papel do menu do app.
 */
const TELAS: Tela[] = [
  {
    id: 'escalacao',
    menu: 'Escale sua equipe',
    src: appEscalacao,
    alt: 'Tela Escale sua equipe preenchida: o quadro do 2024 E-Prix São Paulo (coberto aqui, porque o fundo era uma foto de terceiros), o aviso "Mercado Fechado!", o botão Limpar escolhas e os cartões Piloto 1, Piloto 2 e Chefe de equipe com nome, preço e estrela; as fotos aparecem quebradas.',
    rota: '/escalacao',
    cobrir: [{ x: 486, y: 97, largura: 424, altura: 137 }],
    texto:
      'Cinco cartões com o preço em créditos e o botão Limpar escolhas. As fotos dos pilotos vinham do site oficial da Fórmula E e hoje não carregam.',
  },
  {
    id: 'estatisticas',
    menu: 'Estatísticas',
    src: estatisticas,
    alt: 'Tela Estatísticas: o mapa da pista (coberto aqui, porque era uma animação de terceiros), o quadro do E-prix de São Paulo na volta 9 de 37, a pontuação total 0.00 com as cinco vagas não selecionadas e a classificação da corrida.',
    rota: '/estatisticas',
    // O print tem 1200 × 750; as medidas estão na escala de 1440 × 900, como os outros.
    cobrir: [{ x: 350, y: 96, largura: 618, altura: 274 }],
    texto:
      'A corrida simulada do E-prix de São Paulo, com a classificação ao vivo e a pontuação da sua escalação.',
  },
  {
    id: 'conversas',
    menu: 'Conversas',
    src: appChat,
    alt: 'Tela Conversas: um cartão azul "Entre no Chat ao vivo do HitRace!" com o campo Nome de usuário e o botão Entrar.',
    rota: '/conversas',
    texto:
      'Chat ao vivo: as mensagens passam por um servidor Node com Socket.IO, hospedado no Render. O servidor não respondeu quando estes prints foram feitos.',
  },
  {
    id: 'entenda',
    menu: 'Entenda o jogo',
    src: appEntenda,
    alt: 'Tela Entenda o jogo: texto de apresentação do HitRace e as seções Escale sua equipe, Estatísticas e Ranking explicadas em parágrafos.',
    rota: '/entendaojogo',
    texto:
      'As regras explicadas ao jogador: dois pilotos, uma equipe, um motor e um técnico, com 100 créditos para começar.',
  },
  {
    id: 'ranking',
    menu: 'Ranking',
    src: appRanking,
    alt: 'Tela Ranking Brasil: uma tabela com 15 linhas, de user1 a user15, todas com 000pts na melhor rodada e 0000pts no total.',
    rota: '/ranking',
    texto: 'O Ranking Brasil, com 15 linhas de exemplo: de user1 a user15, todos com zero.',
  },
]

/** O app, tela por tela. O menu lateral cinza do app vira as abas (teclado: setas, Home, End). */
export default function OApp() {
  const titulo = useId()
  const base = useId()
  const [atual, setAtual] = useState(0)
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const tela = TELAS[atual]

  function irPara(indice: number) {
    const i = (indice + TELAS.length) % TELAS.length
    setAtual(i)
    abas.current[i]?.focus()
  }

  function teclas(e: KeyboardEvent<HTMLDivElement>) {
    const mapa: Record<string, number> = {
      ArrowDown: atual + 1,
      ArrowRight: atual + 1,
      ArrowUp: atual - 1,
      ArrowLeft: atual - 1,
      Home: 0,
      End: TELAS.length - 1,
    }
    if (!(e.key in mapa)) return
    e.preventDefault()
    irPara(mapa[e.key])
  }

  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <span className={l.faixa} aria-hidden="true" />
        <h2 id={titulo} className={l.h2}>
          O protótipo, tela por tela.
        </h2>
        <p className={l.lead}>
          Um app em React publicado na Vercel. Use o menu, como no app, para ver cada tela.
        </p>
      </div>

      <div className={s.app}>
        <div className={s.topo} aria-hidden="true">
          <span className={s.endereco}>hitrace-formula-e.vercel.app{tela.rota}</span>
        </div>

        <div className={s.menu}>
          <div role="tablist" aria-label="Telas do app" className={s.abas} onKeyDown={teclas}>
            {TELAS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  abas.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${base}-aba-${t.id}`}
                aria-selected={i === atual}
                aria-controls={`${base}-painel`}
                tabIndex={i === atual ? 0 : -1}
                className={s.aba}
                onClick={() => setAtual(i)}
              >
                {t.menu}
              </button>
            ))}
          </div>
        </div>

        <div
          className={s.painel}
          role="tabpanel"
          id={`${base}-painel`}
          aria-labelledby={`${base}-aba-${tela.id}`}
          tabIndex={0}
        >
          <div className={s.recorte}>
            <img
              key={tela.id}
              src={tela.src}
              alt={tela.alt}
              width="1440"
              height="900"
              loading="lazy"
              decoding="async"
            />
            {tela.cobrir?.map((area) => (
              <span
                key={`${area.x}-${area.y}`}
                className={s.coberto}
                style={posicao(area)}
                aria-hidden="true"
              >
                Imagem de terceiros omitida
              </span>
            ))}
          </div>
          <p className={s.texto}>{tela.texto}</p>
        </div>
      </div>
    </section>
  )
}
