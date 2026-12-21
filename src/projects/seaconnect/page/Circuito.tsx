import { useId } from 'react'
import circuito from '../assets/page/boia-circuito.webp'
import displayReal from '../assets/page/boia-display.webp'
import editor from '../assets/page/boia-wokwi.webp'
import { COMPONENTES, LINKS } from '../data/conteudo'
import l from './shared.module.css'
import s from './Circuito.module.css'

/** O original: o circuito, o display e o editor do Wokwi, com a lista de peças do README. */
export default function Circuito() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.circuito}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          O original, no Wokwi.
        </h2>
        <p className={`${l.lead} ${s.lead}`}>
          Cinco potenciômetros fazem o papel dos sensores de água, da direita para a esquerda. Um
          DS18B20 mede a temperatura.
        </p>

        <ul className={s.pecas}>
          {COMPONENTES.map((c) => (
            <li key={c.nome}>
              <span className={s.qtd}>{c.qtd}</span>
              {c.nome}
            </li>
          ))}
        </ul>

        <a className={l.botao} href={LINKS.wokwi} target="_blank" rel="noreferrer">
          Abrir a simulação no Wokwi
          <span className={l.srOnly}> (abre em nova aba)</span>
        </a>
      </div>

      <figure className={s.placa}>
        <img
          src={circuito}
          alt="Circuito no Wokwi: cinco potenciômetros e o sensor DS18B20 numa protoboard, ligados por jumpers coloridos a um Arduino Uno, e o display ILI9341 mostrando SEA CONNECT e os seis indicadores."
          width="737"
          height="548"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <figure className={s.editor}>
        <img
          src={editor}
          alt="Editor do Wokwi com o arquivo sketch.ino aberto à esquerda (as bibliotecas DallasTemperature, OneWire e Adafruit ILI9341 e os pinos A0 a A4) e o circuito parado à direita, com uma seta vermelha no botão de play."
          width="1232"
          height="622"
          loading="lazy"
          decoding="async"
        />
        <figcaption className={l.legenda}>O código e o circuito lado a lado no Wokwi.</figcaption>
      </figure>

      <figure className={s.real}>
        <img
          src={displayReal}
          alt="O display real no Wokwi: SEA CONNECT em ciano; Oxigenio 7mg/L OK, pH 3 RUIM, Turbidez 66NTU OK, Salinidade 48% RUIM, Microplasticos 596g RUIM e Temperatura 26 graus C OK."
          width="246"
          height="351"
          loading="lazy"
          decoding="async"
        />
        <figcaption className={l.legenda}>
          O display no print do README. São os valores do botão “Valores do print”.
        </figcaption>
      </figure>
    </section>
  )
}
