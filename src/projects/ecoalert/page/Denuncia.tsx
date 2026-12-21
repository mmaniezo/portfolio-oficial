import { useId } from 'react'
import Phone from '../../../components/project/Phone'
import telaDenuncia from '../assets/page/tela-4.webp'
import telaValidacao from '../assets/page/tela-5.webp'
import { Seta } from './Icones'
import l from './shared.module.css'
import s from './Denuncia.module.css'

/** Os dois lados da denúncia, com as regras de negócio do documento (pasta AGILE). */
const PASSOS = [
  {
    quem: 'Quem viu',
    titulo: 'Envia a denúncia',
    tela: {
      src: telaDenuncia,
      alt: 'Tela Denúncia: escolha entre perfil cadastrado ou anônimo (anônimo marcado), cidade, estado, data, horário, a foto de uma queimada no campo, a descrição e o botão Enviar Denúncia.',
    },
    regras: [
      { codigo: 'RN09', texto: 'Pode ser anônima, e aí não guarda nenhum dado pessoal.' },
      {
        codigo: 'RN02',
        texto: 'Precisa de duas evidências: a localização e uma foto ou um comentário.',
      },
      { codigo: 'RN06', texto: 'No máximo 5 denúncias a cada 12 horas.' },
    ],
  },
  {
    quem: 'Um agente verificado',
    titulo: 'Valida',
    tela: {
      src: telaValidacao,
      alt: 'Tela Denúncia de queimada pendente: usuário de exemplo, cidade Corumbá, estado MS, data, horário, a foto enviada, a descrição e os botões Confirmado e Alarme Falso.',
    },
    regras: [
      { codigo: 'RF14', texto: 'Marca a denúncia como Confirmado ou Alarme Falso.' },
      {
        codigo: 'RN08',
        texto: 'Só agentes e ONGs com documentação oficial validada podem validar.',
      },
    ],
  },
]

/** Viu fogo? O fluxo da denúncia em dois lados: quem viu envia, um agente valida. */
export default function Denuncia() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.denuncia}`} aria-labelledby={titulo}>
      <div className={s.head}>
        <h2 id={titulo} className={l.h2}>
          Viu fogo? Denuncie.
        </h2>
        <p className={l.lead}>
          Qualquer pessoa manda foto, local e descrição. Um agente verificado confirma ou descarta.
        </p>
      </div>

      <ol className={s.fluxo}>
        {PASSOS.map((p, i) => (
          <li key={p.quem} className={s.passo}>
            {i > 0 && <Seta className={s.seta} />}
            <div className={s.tela}>
              <Phone src={p.tela.src} alt={p.tela.alt} width="min(15rem, 64vw)" />
            </div>
            <div className={s.texto}>
              <p className={s.quem}>
                <span className={s.numero}>{i + 1}</span>
                {p.quem}
              </p>
              <h3 className={l.h3}>{p.titulo}</h3>
              <ul className={s.regras}>
                {p.regras.map((r) => (
                  <li key={r.codigo}>
                    <span className={s.codigo}>{r.codigo}</span>
                    <span>{r.texto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <p className={l.legenda}>Telas do protótipo. Nome, datas e descrição são de exemplo.</p>
    </section>
  )
}
