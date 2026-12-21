import { useId } from 'react'
import l from './shared.module.css'
import s from './PorDentro.module.css'

/**
 * As peças do sistema, da esquerda para a direita. A seta só liga quem fala com quem: o
 * navegador chama a API, e a API grava a foto no S3. O Supabase não recebe nada da API nem do
 * S3: quem grava nele é o próprio navegador (supabase-js), por isso ele vem sem seta.
 */
const CAMADAS = [
  {
    onde: 'Navegador',
    nome: 'React + Vite',
    texto: 'O formulário, a câmera escolhida e a lista de relatórios.',
    seta: false,
  },
  {
    onde: 'No computador da câmera',
    nome: 'API Flask',
    texto: 'OpenCV e NumPy. Acha as câmeras, captura e mede.',
    seta: true,
  },
  {
    onde: 'Nuvem',
    nome: 'AWS S3',
    texto:
      'A foto anotada, enviada pela API na hora da medida. A API também gera links assinados de 1 h e tem uma rota para apagar imagens com mais de 30 dias.',
    seta: true,
  },
  {
    onde: 'Nuvem, direto do navegador',
    nome: 'Supabase',
    texto: 'O navegador grava aqui os dados da análise, com o endereço da foto.',
    seta: false,
  },
]

/** Os parâmetros do código, em mono, como aparecem no measurement_service.py e no camera_service.py. */
const PARAMETROS = [
  { valor: '8', rotulo: 'capturas por análise' },
  { valor: '10 cm', rotulo: 'largura da referência' },
  { valor: '7 × 7', rotulo: 'desfoque gaussiano' },
  { valor: '50 / 150', rotulo: 'limiares do Canny' },
  { valor: '< 100 px²', rotulo: 'contorno descartado' },
  { valor: '< 95%', rotulo: 'largura e altura da peça, em relação às da referência' },
  { valor: '10', rotulo: 'índices de câmera testados' },
]

/** Por dentro: as quatro peças do sistema numa linha só, e os parâmetros do código embaixo. */
export default function PorDentro() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.porDentro}`} aria-labelledby={titulo}>
      <div>
        <h2 id={titulo} className={l.h2}>
          Por dentro.
        </h2>
        <p className={l.lead}>
          A medição roda perto da câmera, numa API local. O resto fica na nuvem.
        </p>
      </div>

      <ol className={s.linha}>
        {CAMADAS.map((c) => (
          <li key={c.nome} className={`${s.camada} ${c.seta ? s.comSeta : ''}`}>
            <span className={s.onde}>{c.onde}</span>
            <strong className={s.nome}>{c.nome}</strong>
            <p className={s.texto}>{c.texto}</p>
          </li>
        ))}
      </ol>

      <div className={s.parametros}>
        <h3 className={`${l.h3} ${s.parametrosTitulo}`}>Os números do código</h3>
        <dl className={s.lista}>
          {PARAMETROS.map((p) => (
            <div key={p.rotulo}>
              <dt className={s.rotulo}>{p.rotulo}</dt>
              <dd className={`${l.mono} ${s.valor}`}>{p.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
