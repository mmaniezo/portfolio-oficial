import { useId } from 'react'
import ProjectNav from '../../../components/project/ProjectNav'
import clirv from '../assets/page/logo-clirv.png'
import { meta } from '../meta'
import l from './shared.module.css'
import s from './Fim.module.css'

/** A equipe, na grafia confirmada pelo Rafael (o README escreve "Pannuci"). Sem papéis. */
const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Italo Caliari Silva',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
  'Vinicius Rozas Panucci de Paula Cont',
]

/** O que cada repositório do meta.ts guarda, e de quem é a conta. */
const REPOS: Record<string, { o: string; dono: string }> = {
  'Leandrns/hitrace_formula-e': { o: 'O app em React', dono: 'Leandro' },
  'Leandrns/server_hitrace': { o: 'O servidor do chat (Node e Socket.IO)', dono: 'Leandro' },
  'mmaniezo/python-challenge': { o: 'A escalação em Python', dono: 'Rafael' },
  'mmaniezo/edge-challenge': { o: 'O protótipo no Wokwi', dono: 'Rafael' },
}

const WOKWI = 'https://wokwi.com/projects/400696539916996609'

/** Fim no preto do rodapé do app: quem fez, os links e os projetos vizinhos. */
export default function Fim() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.fim}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        Quem fez.
      </h2>

      <div className={s.colunas}>
        <div className={s.bloco}>
          <img
            className={s.clirv}
            src={clirv}
            alt={meta.team}
            width="508"
            height="102"
            loading="lazy"
          />
          <ul className={s.pessoas}>
            {EQUIPE.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
          <p className={s.nota}>1º ano de Engenharia de Software, FIAP.</p>
          {meta.partner && (
            <p className={s.parceiro}>
              <span>Challenge {meta.year} com</span>
              <img
                src={meta.partner.logo}
                alt={meta.partner.name}
                width="618"
                height="175"
                loading="lazy"
              />
            </p>
          )}
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Ver o projeto</h3>
          <ul className={s.links}>
            <li>
              <a className={s.link} href={meta.site} target="_blank" rel="noreferrer">
                <span className={s.linkNome}>{meta.site?.replace('https://', '')}</span>
                <span className={s.linkSobre}>
                  O app publicado na Vercel. O chat depende de um servidor que pode estar fora do
                  ar.
                  <span className={l.srOnly}> (abre em nova aba)</span>
                </span>
              </a>
            </li>
            <li>
              <a className={s.link} href={WOKWI} target="_blank" rel="noreferrer">
                <span className={s.linkNome}>A simulação no Wokwi</span>
                <span className={s.linkSobre}>
                  O circuito de Edge, para rodar no navegador.
                  <span className={l.srOnly}> (abre em nova aba)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className={s.bloco}>
          <h3 className={s.h3}>Código</h3>
          <ul className={s.links}>
            {meta.repos.map((url) => {
              const nome = url.replace('https://github.com/', '')
              const info = REPOS[nome]
              return (
                <li key={url}>
                  <a className={s.link} href={url} target="_blank" rel="noreferrer">
                    <span className={s.linkNome}>{nome}</span>
                    {info && (
                      <span className={s.linkSobre}>
                        {info.o}. Conta do <strong>{info.dono}</strong>.
                      </span>
                    )}
                    <span className={l.srOnly}> (abre em nova aba)</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className={s.pager}>
        <ProjectNav slug={meta.slug} />
      </div>
    </section>
  )
}
