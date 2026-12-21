import { useId, useState } from 'react'
import circuito from '../assets/page/wokwi-circuito.webp'
import oled from '../assets/page/wokwi-oled.webp'
import l from './shared.module.css'
import s from './Edge.module.css'

const WOKWI = 'https://wokwi.com/projects/400696539916996609'

/** O map() do Arduino: conta inteira, sem arredondar (trunca), como no main.ino. */
function mapArduino(x: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  return Math.trunc(((x - inMin) * (outMax - outMin)) / (inMax - inMin)) + outMin
}

const LEDS = 10
/* As cores da barra de LEDs do circuito, da esquerda para a direita (5 verdes, 3 amarelos,
   2 vermelhos). No print da simulação, os LEDs acendem a partir do vermelho. */
const CORES = ['v', 'v', 'v', 'v', 'v', 'a', 'a', 'a', 'r', 'r'] as const

/** O protótipo de Edge Computing no Wokwi, com o potenciômetro da bateria para mexer. */
export default function Edge() {
  const titulo = useId()
  const controle = useId()
  // 819 dá "Bateria: 80%", o valor do print da simulação.
  const [leitura, setLeitura] = useState(819)
  const acesos = mapArduino(leitura, 0, 1023, 0, LEDS)
  const porcentagem = mapArduino(leitura, 0, 1023, 0, 100)

  return (
    <section className={`${l.section} ${s.edge}`} aria-labelledby={titulo}>
      <div className={s.cabeca}>
        <span className={l.faixa} aria-hidden="true" />
        <h2 id={titulo} className={l.h2}>
          O carro também conta.
        </h2>
        <p className={l.lead}>
          Na entrega de Edge Computing, um Arduino Mega no Wokwi simula a coleta de dados do carro
          em tempo real: bateria, posição e velocidade.
        </p>
      </div>

      <figure className={s.circuito}>
        <img
          src={circuito}
          alt="O circuito no Wokwi: um Arduino Mega 2560 ligado a um potenciômetro deslizante, uma barra de 10 LEDs com resistores numa protoboard, um módulo de GPS simulado e um display OLED que mostra bateria, latitude, longitude e velocidade."
          width="966"
          height="624"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          O potenciômetro faz as vezes do sensor de bateria e acende a barra de LEDs; o GPS simulado
          (frases NMEA) manda posição e velocidade para o display OLED.{' '}
          <a className={l.link} href={WOKWI} target="_blank" rel="noreferrer">
            Abrir a simulação no Wokwi<span className={l.srOnly}> (abre em nova aba)</span>
          </a>
        </figcaption>
      </figure>

      <div className={s.lado}>
        <div className={s.simulador}>
          <label className={s.rotulo} htmlFor={controle}>
            Potenciômetro: leitura {leitura} de 1023
          </label>
          <input
            id={controle}
            className={s.slider}
            type="range"
            min={0}
            max={1023}
            step={1}
            value={leitura}
            aria-valuetext={`Leitura ${leitura}, bateria ${porcentagem}%, ${acesos} de ${LEDS} LEDs acesos`}
            onChange={(e) => setLeitura(Number(e.target.value))}
          />
          <div className={s.barra} aria-hidden="true">
            {CORES.map((cor, i) => (
              <span key={i} className={`${s.led} ${s[cor]} ${i >= LEDS - acesos ? s.aceso : ''}`} />
            ))}
          </div>
          <p className={s.tela}>
            Bateria: {porcentagem}%
            <span className={s.telaPeq}>
              {acesos} de {LEDS} LEDs acesos
            </span>
          </p>
          <code className={s.codigo}>ledLevel = map(sensorReading, 0, 1023, 0, ledCount);</code>
        </div>

        <figure className={s.oled}>
          <img
            src={oled}
            alt="O display OLED da simulação: Bateria 80%, Latitude -23.46636581, Longitude -51.84015655, Velocidade 17.96 Km/h."
            width="519"
            height="293"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            O display na simulação: a bateria vem do potenciômetro; posição e velocidade, do GPS
            simulado.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
