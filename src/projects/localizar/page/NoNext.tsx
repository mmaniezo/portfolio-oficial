import { useId } from 'react'
import bancada from '../assets/next-bancada.webp'
import palco from '../assets/palco.webp'
import quatro from '../assets/next-quatro.webp'
import selfie from '../assets/next-selfie.webp'
import tres from '../assets/next-tres.webp'
import l from './layout.module.css'
import s from './NoNext.module.css'

interface Foto {
  area: string
  src: string
  w: number
  h: number
  alt: string
  legenda: string
}

/** Fotos do FIAP NEXT 2025, legendadas pelo que se vê (sem dizer quem é quem). */
const FOTOS: Foto[] = [
  {
    area: 'palco',
    src: palco,
    w: 800,
    h: 892,
    alt: 'O pavilhão do FIAP NEXT 2025: o telão com o logo do evento e, pendurada à frente, a placa rosa "Nº 12 LocalizAR" com o QR Code "Escaneie para votar no grupo". Outras placas numeradas aparecem ao fundo.',
    legenda: 'A placa do grupo, Nº 12, na área Future Makers.',
  },
  {
    area: 'selfie',
    src: selfie,
    w: 1280,
    h: 720,
    alt: 'Selfie de três integrantes no meio do público do evento. Um deles mostra o celular com a tela verde do LocalizAR aberta.',
    legenda: 'O LocalizAR aberto no celular, no meio do público.',
  },
  {
    area: 'tres',
    src: tres,
    w: 480,
    h: 852,
    alt: 'Três integrantes no estande, dois com camisetas brancas do LocalizAR. Atrás deles, a placa Nº 12 com o QR Code.',
    legenda: 'No estande, com as camisetas do projeto.',
  },
  {
    area: 'bancada',
    src: bancada,
    w: 480,
    h: 853,
    alt: 'A bancada do estande: um integrante de camiseta do LocalizAR mexe no notebook, com pessoas em volta olhando o celular. Ao fundo, o letreiro da Mechtech Arena.',
    legenda: 'A bancada, com o notebook e o público em volta.',
  },
  {
    area: 'quatro',
    src: quatro,
    w: 1280,
    h: 574,
    alt: 'Selfie de quatro pessoas no evento, duas com camisetas brancas do LocalizAR e uma com a camiseta Future Makers. A foto marca a data 08/11/2025.',
    legenda: 'Selfie no evento, 08/11/2025.',
  },
]

/** O evento real: o mural de fotos, o número da seleção e a frase do Rafael. */
export default function NoNext() {
  const titulo = useId()
  return (
    <section className={`${l.section} ${s.secao}`} aria-labelledby={titulo}>
      <div className={s.texto}>
        <h2 id={titulo} className={l.h2}>
          No FIAP NEXT 2025.
        </h2>
        <p className={s.selecao}>
          <span className={`${s.numero} ${l.num}`}>30</span>
          <span>
            grupos selecionados, entre mais de 350 na competição, para apresentar a Iniciação
            Científica no evento, depois de cinco fases eliminatórias. O LocalizAR foi um deles.
          </span>
        </p>
        <blockquote className={s.citacao}>
          <p>
            “…ele foi usado no próprio NEXT! Como tudo roda direto no navegador usando WebXR,
            qualquer pessoa pôde testar a AR no celular sem instalar nada.”
          </p>
          <footer>Rafael, no LinkedIn</footer>
        </blockquote>
      </div>

      {FOTOS.map((f) => (
        <figure key={f.area} className={s.foto} data-area={f.area} style={{ gridArea: f.area }}>
          <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
          <figcaption>{f.legenda}</figcaption>
        </figure>
      ))}
    </section>
  )
}
