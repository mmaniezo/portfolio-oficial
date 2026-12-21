import shared from './shared.module.css'

/** Texto com trechos entre crases (`OFFICIAL`) virando <code>, como literais do prompt. */
export default function Inline({ text }: { text: string }) {
  return text.split('`').map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className={shared.code}>
        {part}
      </code>
    ) : (
      part
    ),
  )
}
