import BackLink from '../../../components/BackLink'
import golfinho from '../assets/page/logo_golfinho.svg'
import logo from '../assets/page/logo_seaconnect.svg'
import { meta } from '../meta'
import Onda from './Onda'
import l from './shared.module.css'
import s from './Abertura.module.css'

/**
 * Abertura: o marinho da landing, o logo e a frase que junta as duas metades do projeto
 * (a boia e a rede). O golfinho do logo aparece grande, com o sinal que a boia mandaria;
 * a onda no pé leva para a próxima seção, clara.
 */
export default function Abertura() {
  return (
    <header className={s.hero}>
      <div className={s.topo}>
        <BackLink to={`/#projeto-${meta.slug}`} />
      </div>

      <div className={s.corpo}>
        <div className={s.texto}>
          <img
            className={s.logo}
            src={logo}
            alt="SeaConnect, unidos pelo mar"
            width="370"
            height="114"
          />
          <p className={s.contexto}>
            Global Solution {meta.year} da FIAP: {meta.topic}
          </p>
          <h1 className={s.titulo}>
            <span className={s.frase}>Uma boia mede o mar.</span>{' '}
            <span className={`${s.frase} ${s.segunda}`}>Uma rede cuida dele.</span>
          </h1>
          <p className={s.apoio}>
            O SeaConnect propõe juntar os dados de boias sobre a qualidade da água a uma rede social
            em que moradores e empresas do litoral registram e resolvem focos de poluição.
          </p>
          <a className={l.botao} href="#boia">
            Mexer na boia
          </a>
        </div>

        <div className={s.marca} aria-hidden="true">
          <Sinal className={s.sinal} />
          <img className={s.golfinho} src={golfinho} alt="" width="105" height="110" />
        </div>
      </div>

      <Onda className={s.onda} />
    </header>
  )
}

/** Três arcos, como o sinal que sai da boia no diagrama da landing. Desenho parado. */
function Sinal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" focusable="false">
      {[120, 158, 196].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={i === 0 ? undefined : `${r * 0.9} ${r * 0.35}`}
          opacity={0.5 - i * 0.14}
        />
      ))}
    </svg>
  )
}
