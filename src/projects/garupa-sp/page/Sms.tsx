import { useId, useState } from 'react'
import Hora from './Hora'
import l from './layout.module.css'
import s from './Sms.module.css'

/*
 * Exemplo do SMS de socorro com o modelo real do app (src/domain/sms.ts, textoSmsSocorro),
 * preenchido com os dados fictícios dos prints (Léo, 15:06) e um ponto qualquer do mapa.
 */
const MAPA = 'https://www.google.com/maps/search/?api=1&query=-23.55052,-46.63331'
const SEM_ACENTOS = `SOS Garupa SP: Leo pediu socorro as 15:06 (queda de moto). Mapa: ${MAPA} Ligue para ele(a) ou 192.`
const COM_ACENTOS = `SOS Garupa SP: Léo pediu socorro às 15:06 (queda de moto). Mapa: ${MAPA} Ligue para ele(a) ou 192.`

/** Sem acento: GSM-7, 160 caracteres por SMS. Com acento: UCS-2, só 70 por parte. */
function partes(texto: string, porParte: number) {
  const lista: string[] = []
  for (let i = 0; i < texto.length; i += porParte) lista.push(texto.slice(i, i + porParte))
  return lista
}

/** Oito setas que viram uma: 8 reenvios simultâneos, 1 SOS na API. */
function OitoParaUm() {
  return (
    <svg className={s.merge} viewBox="0 0 220 90" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => {
        const y = 8 + i * 10.5
        return <path key={i} d={`M0 ${y} H60 C110 ${y} 110 45 150 45`} />
      })}
      <path className={s.mergeOut} d="M150 45 H204" />
      <circle className={s.mergeDot} cx="208" cy="45" r="6" />
    </svg>
  )
}

/** "SMS não depende de internet.": o texto real, a escolha sem acentos e o SOS que não duplica. */
export default function Sms() {
  const [acentos, setAcentos] = useState(false)
  const titulo = useId()
  const texto = acentos ? COM_ACENTOS : SEM_ACENTOS
  const porParte = acentos ? 70 : 160
  const lista = partes(texto, porParte)

  return (
    <section className={`${l.section} ${s.sms}`} aria-labelledby={titulo}>
      <div className={s.text}>
        <div className={l.moment}>
          <Hora h="15:06" />
          <h2 id={titulo} className={l.h2}>
            SMS não depende de internet.
          </h2>
        </div>
        <p className={l.lead}>
          O SMS sai na hora, sem esperar a API. Vai sem acentos de propósito: “com acento o SMS vira
          UCS-2 e cabe só 70 caracteres por parte; sem, cabe 160”.
        </p>
        <ul className={s.facts}>
          <li>
            Leva só o nome, o que aconteceu, a hora e o mapa. Nunca a ficha médica nem o telefone.
          </li>
          <li>O SOS é gravado primeiro no celular e reenviado sem duplicar.</li>
        </ul>
        <figure className={s.mergeFig}>
          <OitoParaUm />
          <figcaption>
            Na API, um teste dispara <strong>8 reenvios simultâneos</strong> e confere que sai
            exatamente <strong>1 SOS</strong>.
          </figcaption>
        </figure>
      </div>

      <figure className={s.phone}>
        <p className={s.to}>O que Ana (irmã) recebe</p>
        <p className={s.bubble} lang="pt-BR">
          {lista.map((parte, i) => (
            <span key={i} className={s.part} data-parte={lista.length > 1 ? i + 1 : undefined}>
              {parte}
            </span>
          ))}
        </p>
        <p className={s.count} aria-live="polite">
          {texto.length} caracteres:{' '}
          <strong>
            {lista.length} {lista.length > 1 ? 'partes' : 'SMS'}
          </strong>{' '}
          de até {porParte}
        </p>
        <div className={s.toggle} role="group" aria-label="Texto do SMS (o app manda sem acentos)">
          <button type="button" aria-pressed={!acentos} onClick={() => setAcentos(false)}>
            Sem acentos
          </button>
          <button type="button" aria-pressed={acentos} onClick={() => setAcentos(true)}>
            Com acentos
          </button>
        </div>
        <figcaption className={s.example}>
          Exemplo com o modelo real do app (<code>src/domain/sms.ts</code>). Léo, Ana, 15:06 e o
          ponto no mapa são fictícios.
        </figcaption>
      </figure>
    </section>
  )
}
