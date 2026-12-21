import { useCallback, useEffect, useState } from 'react'
import { GRID, PASSO_MS, PASSOS, simularCorrida, type Ordem } from '../data/jogo'

export type EstadoCorrida = 'largada' | 'correndo' | 'fim'

/**
 * Toca a corrida do ClassPilotos: sorteia as 60 trocas de uma vez e mostra uma a cada 500 ms.
 * Com movimento reduzido, a largada já mostra o resultado, sem as trocas no meio.
 */
export function useCorrida(reduzido: boolean) {
  const [ordens, setOrdens] = useState<Ordem[]>([GRID])
  const [passo, setPasso] = useState(0)
  const [estado, setEstado] = useState<EstadoCorrida>('largada')
  /** Conta as largadas: cada uma recomeça o intervalo do zero. */
  const [largadas, setLargadas] = useState(0)

  const largar = useCallback(() => {
    setLargadas((n) => n + 1)
    setOrdens(simularCorrida(Math.random))
    if (reduzido) {
      setPasso(PASSOS)
      setEstado('fim')
    } else {
      setPasso(0)
      setEstado('correndo')
    }
  }, [reduzido])

  const verResultado = useCallback(() => {
    setPasso(PASSOS)
    setEstado('fim')
  }, [])

  // Um passo a cada 500 ms enquanto a corrida roda; no 60º (30 s) ela acaba. O intervalo some
  // ao parar (Ver resultado) ou ao desmontar a página.
  useEffect(() => {
    if (estado !== 'correndo') return
    let atual = 0
    const intervalo = window.setInterval(() => {
      atual += 1
      setPasso(atual)
      if (atual >= PASSOS) setEstado('fim')
    }, PASSO_MS)
    return () => window.clearInterval(intervalo)
  }, [estado, largadas])

  return {
    ordem: ordens[Math.min(passo, ordens.length - 1)],
    passo,
    estado,
    largadas,
    largar,
    verResultado,
  }
}
