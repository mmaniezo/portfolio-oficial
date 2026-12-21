import { useId } from 'react'
import l from './shared.module.css'
import s from './Lacunas.module.css'

/**
 * O que ficou só no README, lado a lado com o que o código publicado faz.
 * Curto e honesto: é a diferença entre o plano e o que está no repositório.
 */
export default function Lacunas() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.lacunas}`} aria-labelledby={titulo}>
      <h2 id={titulo} className={l.h2}>
        O que ficou só no README.
      </h2>

      <div className={s.lados}>
        <div className={s.lado}>
          <h3 className={s.h3}>O README descreve</h3>
          <ul className={s.lista}>
            <li>O ESP32 envia a tensão por MQTT para a Tago.io.</li>
            <li>
              Dashboards na Tago.io mostram a tensão em tempo real. O Node-RED também é citado.
            </li>
          </ul>
        </div>

        <div className={`${s.lado} ${s.codigo}`}>
          <h3 className={s.h3}>O código publicado faz</h3>
          <ul className={s.lista}>
            <li>Lê o pino 34 a cada 500 ms, converte e imprime a tensão na serial.</li>
            <li>Não tem Wi-Fi nem MQTT: o envio não está no repositório.</li>
          </ul>
        </div>
      </div>

      <p className={s.nota}>
        No vídeo do protótipo, a tensão do ESP32 aparece no Vibranium BI enquanto a caixa vibra; o
        código desse envio é que não foi publicado. Também não há medições de tensão salvas nos
        repositórios, e o da parte em Python está vazio.
      </p>
    </section>
  )
}
