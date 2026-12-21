import { useId } from 'react'
import VideoYoutube from '../../../components/project/VideoYoutube'
import { ARTIGO } from '../data/artigo'
import l from './layout.module.css'
import s from './Pesquisa.module.css'

/** As quatro tabelas que o código dos apps lê e grava no Supabase. */
const TABELAS = [
  { nome: 'pontos', papel: 'Posição de cada ponto e o QR do evento.' },
  { nome: 'visitantes', papel: 'Cadastro e se já ganhou prêmio.' },
  { nome: 'recompensas', papel: 'Prêmios, raridade, chance e estoque.' },
  { nome: 'premios_resgatados', papel: 'Quem resgatou qual prêmio.' },
]

/** A pesquisa: o artigo no Zenodo como uma ficha, e o que roda por baixo. */
export default function Pesquisa() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          A pesquisa.
        </h2>
        <p className={l.lead}>
          O projeto nasceu da dificuldade de achar estandes em feiras e exposições. O artigo vê
          potencial também em universidades, museus e centros de convenções.
        </p>
      </div>

      <article className={s.ficha} aria-label="Artigo publicado">
        <p className={s.fonte}>
          Zenodo, <time dateTime="2025-12-14">14/12/2025</time>
        </p>
        <h3 className={s.artigo}>{ARTIGO.titulo}</h3>
        <dl className={s.dados}>
          <div>
            <dt>Autores</dt>
            <dd>{ARTIGO.autores}</dd>
          </div>
          <div>
            <dt>Orientação</dt>
            <dd>{ARTIGO.orientador}</dd>
          </div>
          <div>
            <dt>Palavras-chave</dt>
            <dd>WebXR, Interatividade, Aplicações Web</dd>
          </div>
          <div>
            <dt>DOI</dt>
            <dd className={l.num}>{ARTIGO.doi}</dd>
          </div>
        </dl>
        <p className={s.resumo}>
          Roda direto no navegador. Ao escanear um QR Code, busca os dados no banco e mostra pontos
          3D posicionados no espaço. Foi aplicado em eventos, com uma dinâmica de recompensas.
        </p>
        <a className={s.ler} href={ARTIGO.url} target="_blank" rel="noreferrer">
          Ler o artigo no Zenodo<span className={l.srOnly}> (abre em nova aba)</span>
        </a>
      </article>

      <div className={s.porBaixo}>
        <h3 className={l.h3}>Por baixo</h3>
        <p className={s.stack}>React, Three.js, WebXR com hit-test, jsQR, Supabase e Vite.</p>
        <ul className={s.tabelas} aria-label="Tabelas do banco">
          {TABELAS.map((t) => (
            <li key={t.nome}>
              <code>{t.nome}</code>
              <span>{t.papel}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* O pitch de protótipo da IC: o LocalizAR numa maquete em RA e numa cidade em RV. */}
      <figure className={s.filme}>
        <VideoYoutube id="jjSfKoGDOYM" title="IC Pitch - Protótipo" duration="2 min 44 s" />
        <figcaption className={s.filmeLegenda}>
          No pitch de protótipo da Iniciação Científica, a ideia aparece em dois formatos: uma
          maquete 3D de um mercado em realidade aumentada e uma cidade em realidade virtual, com
          pontos como bombeiros, cafés e mercados.
        </figcaption>
      </figure>
    </section>
  )
}
