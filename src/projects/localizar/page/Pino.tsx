import { useSvgId } from './useSvgId'

/** Gota com furo, como o modelo 3D `map_pointer_3d_icon.glb` que o app põe em AR (48 × 64, ponta embaixo). */
export const PINO_D =
  'M24 0C10.7 0 0 10.6 0 23.6 0 40.4 24 64 24 64S48 40.4 48 23.6C48 10.6 37.3 0 24 0ZM24 13.8a9.4 9.4 0 1 1 0 18.8 9.4 9.4 0 0 1 0-18.8Z'

/** Degradê do pino: luz à esquerda, sombra à direita, para parecer o volume do modelo 3D. */
export function PinoDegrade({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#3fe873" />
      <stop offset="0.5" stopColor="#05d545" />
      <stop offset="1" stopColor="#03a637" />
    </linearGradient>
  )
}

/** As formas do pino, para desenhar dentro de outro SVG (o degradê vem de fora). */
export function PinoFormas({ fill }: { fill: string }) {
  return (
    <>
      <path d={PINO_D} fill={fill} fillRule="evenodd" />
      {/* A parede interna do furo, mais escura embaixo: dá espessura ao pino. */}
      <path d="M33.1 25.6a9.4 9.4 0 0 1-18.2 0" fill="none" stroke="#029a32" strokeWidth="1.6" />
    </>
  )
}

/** O pino verde sozinho, decorativo. */
export default function Pino({ className }: { className?: string }) {
  const id = useSvgId('pino')
  return (
    <svg className={className} viewBox="0 0 48 64" aria-hidden="true" focusable="false">
      <defs>
        <PinoDegrade id={id} />
      </defs>
      <PinoFormas fill={`url(#${id})`} />
    </svg>
  )
}
