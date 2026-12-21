import ScanGrid from './ScanGrid'
import shared from './shared.module.css'
import styles from './Inside.module.css'

// Só o que existe no código (pom.xml, package.json). Redis, YouTube Data API e
// scraping aparecem no README da API, mas não no código, então ficam de fora.
const SERVICES = [
  { name: 'Google Gemini', detail: 'com Google Search' },
  { name: 'PostgreSQL', detail: 'no Supabase' },
  { name: 'Google Cloud Storage', detail: 'exportação CSV, link de 60 min' },
  { name: 'BigQuery', detail: 'para BI' },
]

// Números do código e da documentação (dossiê, "Números citados"); nenhum vem das telas de exemplo.
const FACTS: { pre?: string; num: string; label: string }[] = [
  { num: '14', label: 'categorias na ficha' },
  { pre: 'mais de', num: '250', label: 'campos' },
  { num: '4', label: 'níveis de fonte' },
  { pre: 'no mínimo', num: '4', label: 'buscas por pesquisa' },
  { num: '2 a 3', label: 'veículos lado a lado' },
]

const CRAFT = [
  {
    title: 'Isolamento por empresa',
    text: 'Uma camada da API intercepta toda busca por ID e esconde o que pertence a outra empresa.',
  },
  {
    title: 'Aceite da LGPD',
    text: 'A caixa nasce sempre desmarcada, porque “caixa pré-marcada não é aceite, é presunção”.',
  },
  {
    title: 'Tokens no cofre do aparelho',
    text: 'Access e refresh token ficam no Keychain/Keystore, e vários 401 dividem um só refresh.',
  },
  {
    title: 'Bolha líquida',
    text: 'Na navegação inferior, o item ativo salta da barra num entalhe em SVG movido na thread nativa.',
  },
]

/** Arquitetura redesenhada a partir do código, o prompt versionado no banco e detalhes de ofício. */
export default function Inside() {
  return (
    <section
      className={`${shared.lab} ${shared.section} ${styles.inside}`}
      aria-labelledby="dentro-titulo"
    >
      <ScanGrid />
      <div className={shared.wrap}>
        <h2 id="dentro-titulo" className={`${shared.h2} ${styles.title}`}>
          Por dentro
        </h2>
        <p className={`${shared.lede} ${styles.intro}`}>
          Um app e uma API própria. O app fala com a API só por HTTPS/JSON e acompanha cada pesquisa
          por SSE, enquanto a API conversa com o Gemini, o banco e a nuvem do Google.
        </p>

        <figure className={styles.diagram}>
          <div className={styles.flow}>
            <div className={styles.node}>
              <p className={styles.nodeName}>App mobile</p>
              <p className={styles.nodeTech}>React Native + Expo</p>
            </div>

            <div className={styles.wire}>
              <span className={styles.wireLabel}>HTTPS/JSON + SSE</span>
            </div>

            <div className={`${styles.node} ${styles.api}`}>
              <p className={styles.nodeName}>API REST</p>
              <p className={styles.nodeTech}>Java 21 + Spring Boot</p>
            </div>

            <ul className={styles.services}>
              {SERVICES.map((service) => (
                <li key={service.name}>
                  <span className={styles.serviceName}>{service.name}</span>
                  <span className={styles.serviceDetail}>{service.detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className={shared.srOnly}>
            O app mobile fala com a API REST por HTTPS/JSON e SSE. A API usa o Google Gemini com
            Google Search, o PostgreSQL no Supabase, o Google Cloud Storage para a exportação em CSV
            e o BigQuery para BI.
          </figcaption>
        </figure>

        <div className={styles.prompt}>
          <h3 className={styles.promptTitle}>
            O prompt mora no banco: regra nova é uma migration, não um deploy.
          </h3>
          <p className={styles.promptText}>
            O texto que guia o Gemini fica versionado na tabela prompt_templates, com uma versão
            ativa por vez. O prompt v2 entrou assim, desligando o v1:
          </p>
          {/* Trecho real da migration V8 (o corpo do prompt foi cortado). */}
          <pre className={styles.sql}>
            <code>
              {`UPDATE prompt_templates
SET active = FALSE
WHERE name = 'vehicle_spec_search';

INSERT INTO prompt_templates (id, name, version, body, active, description)
VALUES (
    uuid_generate_v4(),
    'vehicle_spec_search',
    2,
    $prompt$Você é um pesquisador automotivo sênior…`}
            </code>
          </pre>
          <p className={shared.source}>V8__prompt_vehicle_spec_search.sql</p>
        </div>

        <ul className={styles.facts} aria-label="Números do projeto">
          {FACTS.map((fact) => (
            <li key={fact.label}>
              <span className={styles.pre}>{fact.pre}</span>
              <span className={styles.num}>{fact.num}</span>{' '}
              <span className={styles.label}>{fact.label}</span>
            </li>
          ))}
        </ul>

        <div className={styles.craft}>
          <h3 className={shared.h3}>Detalhes de ofício</h3>
          <dl className={styles.craftList}>
            {CRAFT.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
