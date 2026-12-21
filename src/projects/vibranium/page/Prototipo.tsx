import { useId } from 'react'
import VideoYoutube from '../../../components/project/VideoYoutube'
import { CODIGO, COMPONENTES, LINHA_FORMULA } from '../data/conteudo'
import { REFERENCIAS, linhaSerial, volts } from '../data/placa'
import l from './shared.module.css'
import s from './Prototipo.module.css'

/** Destaque simples do C++ do Arduino: palavras-chave e números, o resto como está. */
const TOKENS = /(#define|\bvoid\b|\bint\b|\bfloat\b)|(\b\d+(?:\.\d+)?\b)/g

function destacar(linha: string) {
  const partes: { texto: string; tipo?: 'chave' | 'literal' }[] = []
  let ultimo = 0
  for (const m of linha.matchAll(TOKENS)) {
    const i = m.index ?? 0
    if (i > ultimo) partes.push({ texto: linha.slice(ultimo, i) })
    partes.push({ texto: m[0], tipo: m[1] ? 'chave' : 'literal' })
    ultimo = i + m[0].length
  }
  if (ultimo < linha.length) partes.push({ texto: linha.slice(ultimo) })
  return partes
}

/**
 * O protótipo de verdade: as peças do README e o Vibranium.ino inteiro, com a linha da conta
 * em destaque e a conta feita nos dois extremos e no meio do ADC.
 */
export default function Prototipo() {
  const titulo = useId()
  const codigoId = useId()

  return (
    <section className={`${l.section} ${s.prototipo}`} aria-labelledby={titulo}>
      <div className={s.topo}>
        <h2 id={titulo} className={l.h2}>
          Papelão, 15 discos e um ESP32.
        </h2>
        <p className={l.lead}>
          No protótipo, os piezos foram colados dentro de uma caixa de papelão. O código do ESP32
          cabe numa tela.
        </p>
      </div>

      {/* A caixa de verdade: no vídeo do canal do Rafael, o multímetro sobe quando a caixa vibra. */}
      <figure className={s.filme}>
        <VideoYoutube
          id="GOvKuxUUxu0"
          title="Vibranium, a eletricidade por vibração na sua mão!"
          duration="3 min 28 s"
        />
        <figcaption className={l.legenda}>
          A caixa de papelão funcionando: a cada batida, a tensão sobe no multímetro e aparece no
          Vibranium BI.
        </figcaption>
      </figure>

      <div className={s.colunas}>
        <div className={s.pecas}>
          <h3 className={l.h3}>Componentes físicos</h3>
          <ul className={s.lista}>
            {COMPONENTES.map((c) => (
              <li key={c.nome}>
                <span className={`${s.qtd} ${l.num}`}>{c.qtd ? `${c.qtd}×` : ''}</span>
                <span>
                  <strong className={s.nome}>{c.nome}</strong>
                  {c.detalhe ? <span className={s.detalhe}>{c.detalhe}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <p className={l.legenda}>
            Lista do README do repositório Edge; o pino 34 vem do Vibranium.ino. A caixa aparece no
            vídeo acima; o desenho da placa, mais no começo, segue a descrição do README.
          </p>
        </div>

        <figure className={s.arquivo}>
          <figcaption id={codigoId} className={s.arquivoNome}>
            <span className={l.mono}>Vibranium.ino</span>
            <span>o código inteiro do ESP32</span>
          </figcaption>
          <pre className={`${s.codigo} ${l.mono}`} aria-labelledby={codigoId} tabIndex={0}>
            <code>
              {CODIGO.map((linha, i) => {
                const n = i + 1
                return (
                  <span
                    key={n}
                    className={n === LINHA_FORMULA ? `${s.linha} ${s.formula}` : s.linha}
                  >
                    <span className={s.numero} aria-hidden="true">
                      {n}
                    </span>
                    {destacar(linha).map((p, k) => (
                      <span key={k} className={p.tipo ? s[p.tipo] : undefined}>
                        {p.texto}
                      </span>
                    ))}
                    {'\n'}
                  </span>
                )
              })}
            </code>
          </pre>

          <div className={s.extremos}>
            <p className={s.extremosTitulo}>
              A conta da linha {LINHA_FORMULA}, nos extremos e no meio
            </p>
            <table className={`${s.tabela} ${l.num}`}>
              <thead>
                <tr>
                  <th scope="col">rawValue</th>
                  <th scope="col">Serial imprime</th>
                  <th scope="col">Tensão</th>
                </tr>
              </thead>
              <tbody>
                {REFERENCIAS.map((r) => (
                  <tr key={r.raw}>
                    <td className={l.mono}>{r.raw}</td>
                    <td className={l.mono}>{linhaSerial(r.volts)}</td>
                    <td>{volts(r.volts)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      </div>
    </section>
  )
}
