import { useId } from 'react'
import adminInicio from '../assets/page/admin-inicio.webp'
import visitanteCadastro from '../assets/page/visitante-cadastro.webp'
import visitanteInicio from '../assets/page/visitante-inicio.webp'
import l from './layout.module.css'
import s from './DoisApps.module.css'

interface Tela {
  src: string
  alt: string
}

interface App {
  nome: string
  papel: string
  telas: Tela[]
  passos: string[]
}

/** Os dois apps, com os passos tirados dos READMEs e dos componentes de cada um. */
const APPS: App[] = [
  {
    nome: 'Organizador',
    papel: 'App Admin',
    telas: [
      {
        src: adminInicio,
        alt: 'Painel Administrativo do LocalizAR: cartão "Modo Administrador" com o aviso "Calibração Necessária", a instrução para apontar a câmera para o QR Code do evento e o botão "Calibrar com QR Code".',
      },
    ],
    passos: [
      'Escaneia o QR Code do evento.',
      'Com o celular ainda no QR, entra em AR.',
      'Toca no retículo para criar cada ponto. O ponto vai para o Supabase, com cópia no celular.',
    ],
  },
  {
    nome: 'Visitante',
    papel: 'App Visitante',
    telas: [
      {
        src: visitanteInicio,
        alt: 'Tela inicial do app Visitante: o logo do LocalizAR sobre um degradê verde e azul-marinho, a frase "Sistema de realidade aumentada para navegação em eventos" e o botão "Modo Visitante".',
      },
      {
        src: visitanteCadastro,
        alt: 'Cadastro do visitante: "Bem-vindo ao LocalizAR!", campos de nome completo e telefone com DDD, o botão "Começar" e o aviso de que cada visitante pode ganhar apenas 1 prêmio por evento.',
      },
    ],
    passos: [
      'Faz um cadastro rápido: nome e telefone. Telefone já cadastrado recupera os dados.',
      'Escaneia o mesmo QR Code.',
      'Escolhe um ponto pelo nome, ou "Todos os pontos", e toca em Start AR.',
    ],
  },
]

/** Dois apps, um banco: os passos de cada lado e as telas reais, sem moldura de celular. */
export default function DoisApps() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          Dois apps, um banco.
        </h2>
        <p className={l.lead}>
          Os dois rodam no navegador e usam o mesmo banco no Supabase. O que o organizador marca, o
          visitante vê.
        </p>
      </div>

      <div className={s.lados}>
        {APPS.map((app) => (
          <article key={app.nome} className={s.lado} aria-label={`${app.nome} (${app.papel})`}>
            <div className={s.telas} data-quantas={app.telas.length}>
              {app.telas.map((t, i) => (
                <img
                  key={t.src}
                  className={s.tela}
                  src={t.src}
                  alt={t.alt}
                  width="780"
                  height="1688"
                  loading="lazy"
                  decoding="async"
                  style={{ zIndex: i + 1 }}
                />
              ))}
            </div>
            <div className={s.passos}>
              <h3 className={l.h3}>
                {app.nome}
                <span className={s.papel}>{app.papel}</span>
              </h3>
              <ol>
                {app.passos.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            </div>
          </article>
        ))}

        {/* O banco no meio: os pontos vão de um lado para o outro. */}
        <div className={s.banco}>
          <span className={s.bancoSeta} aria-hidden="true" />
          <p>
            <strong>Supabase</strong>
            <span>
              tabela <code>pontos</code>
            </span>
          </p>
        </div>
      </div>

      <p className={s.legenda}>
        Telas reais dos apps, abertos no navegador sem o banco conectado. As telas de AR dependem da
        câmera e de um celular com WebXR.
      </p>
    </section>
  )
}
