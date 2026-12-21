import { useId } from 'react'
import type { CSSProperties } from 'react'
import medida from '../assets/page/tela-nova-medida.webp'
import aberto from '../assets/page/tela-relatorio-aberto.webp'
import relatorios from '../assets/page/tela-relatorios.webp'
import Janela from './Janela'
import l from './shared.module.css'
import s from './NoApp.module.css'

/** As listas do formulário, como estão no NovaAnalise.jsx. */
const PECAS = ['Coração', 'Pulmão', 'Pâncreas', 'Estômago', 'Fígado']
const TIPOS = ['Biópsia', 'Peça Cirúrgica', 'Imuno-histoquímica', 'Citologia', 'Histopatologia']

/** O caminho de uma análise no app, na ordem dos botões. */
const ETAPAS = [
  {
    nome: 'Nova análise',
    texto: 'Médico, CRM, paciente, data, a peça e o tipo de análise.',
  },
  {
    nome: 'Conectar câmera',
    texto: 'O app lista as câmeras do computador e testa a escolhida.',
  },
  {
    nome: 'Fazer análise dimensional',
    texto:
      '8 capturas. A média das válidas vira largura e comprimento; a foto anotada vai para a nuvem (AWS S3).',
  },
  {
    nome: 'Enviar análise',
    texto: 'Os dados e o endereço da foto vão para o banco (Supabase).',
  },
  {
    nome: 'Relatórios',
    texto: 'A lista das análises, com filtros por data, paciente e tipo.',
  },
]

/**
 * Áreas marcadas na tela da análise feita, em px do print (1600 × 1000). O rótulo fica dentro
 * do contorno, para não cobrir os títulos do próprio app; as dimensões já têm título na tela.
 */
const DESTAQUES: { chave: string; rotulo?: string; x: number; y: number; w: number; h: number }[] =
  [
    { chave: 'foto', rotulo: 'foto anotada', x: 380, y: 265, w: 500, h: 376 },
    { chave: 'dimensoes', x: 968, y: 676, w: 584, h: 206 },
  ]

function area(d: (typeof DESTAQUES)[number]): CSSProperties {
  return {
    left: `${(d.x / 1600) * 100}%`,
    top: `${(d.y / 1000) * 100}%`,
    width: `${(d.w / 1600) * 100}%`,
    height: `${(d.h / 1000) * 100}%`,
  }
}

/** Do formulário ao relatório: o fluxo no app, com a tela da análise feita como protagonista. */
export default function NoApp() {
  const titulo = useId()

  return (
    <section className={`${l.section} ${s.noApp}`} aria-labelledby={titulo}>
      <div>
        <h2 id={titulo} className={l.h2}>
          Da peça ao relatório.
        </h2>
        <p className={l.lead}>
          No app, o médico preenche a análise, conecta a câmera e mede. A foto anotada e as medidas
          ficam guardadas juntas.
        </p>
      </div>

      <div className={s.fluxo}>
        <ol className={s.etapas}>
          {ETAPAS.map((etapa, i) => (
            <li key={etapa.nome}>
              <span className={`${l.mono} ${s.n}`} aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <strong className={s.etapaNome}>{etapa.nome}</strong>
                <p>{etapa.texto}</p>
                {i === 0 && (
                  <dl className={s.listas}>
                    <div>
                      <dt>Peças</dt>
                      <dd>{PECAS.join(', ')}</dd>
                    </div>
                    <div>
                      <dt>Tipos</dt>
                      <dd>{TIPOS.join(', ')}</dd>
                    </div>
                  </dl>
                )}
              </div>
            </li>
          ))}
        </ol>

        <figure className={s.principal}>
          <Janela
            src={medida}
            endereco="MacroVision: Nova Análise"
            alt="Tela Nova Análise depois de medir: a imagem de teste anotada com os retângulos de referência e da peça, a mensagem “OK: Análise concluída! 8 capturas válidas.” e as dimensões Largura 6.2 cm e Comprimento 3.8 cm."
          >
            {DESTAQUES.map((d) => (
              <span key={d.chave} className={s.destaque} style={area(d)} aria-hidden="true">
                {d.rotulo && <span className={s.destaqueRotulo}>{d.rotulo}</span>}
              </span>
            ))}
          </Janela>
          <figcaption className={s.legenda}>
            A análise feita, com a foto anotada e as dimensões em destaque. Telas do app rodando no
            computador, com back-end e banco simulados e dados de exemplo; a medida é a da imagem de
            teste, processada uma vez pelo código.
          </figcaption>
        </figure>
      </div>

      <div className={s.apoio}>
        <figure>
          <Janela
            src={relatorios}
            endereco="MacroVision: Relatórios"
            alt="Tela Relatórios: filtros por data, nome do paciente e tipo, e uma tabela com três análises de exemplo (Paciente Exemplo A, B e C) e os botões ver, editar, PDF e excluir."
          />
          <figcaption className={s.legenda}>
            Relatórios, com filtros por data, paciente e tipo.
          </figcaption>
        </figure>
        <figure>
          <Janela
            src={aberto}
            endereco="MacroVision: Relatórios"
            alt="Uma análise aberta na lista de relatórios: médico, paciente, data e hora, peça analisada (Pulmão) e tipo de análise (Peça Cirúrgica), com dados de exemplo."
          />
          <figcaption className={s.legenda}>
            Uma análise aberta, com médico, peça e tipo.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
