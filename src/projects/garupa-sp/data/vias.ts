// Nome de via legível, com a mesma regra do app (mmaniezo/garupa-sp-mobile: src/domain/via.ts).
// O Infosiga manda "AVENIDA DOS BANDEIRANTES"; fica "Avenida dos Bandeirantes". Rodovia e numeral
// romano continuam como são ("SP 270", "Pio XII"), e o espaço duplo volta a ser hífen.
// O acento a fonte não tem, e não dá para adivinhar.

const MINUSCULAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o'])
const ROMANO = /^(?=[IVX]+$)X{0,3}(IX|IV|V?I{0,3})$/
const SIGLA_UF = /^(SP|BR|MG|RJ|PR)$/

/** A mesma via escrita de dois jeitos na base: fica um nome só, para a lista não repetir. */
const MESMA_VIA: Record<string, string> = {
  'AVENIDA VINTE E TRES DE MAIO': 'AVENIDA 23 DE MAIO',
}

export function nomeDaVia(via: string): string {
  const base = via.trim().replace(/\s+/g, ' ')
  const limpo = (MESMA_VIA[base] ?? via.trim()).replace(/ {2,}/g, ' - ').replace(/\s+/g, ' ')
  if (!limpo || limpo !== limpo.toUpperCase()) return limpo
  return limpo
    .split(' ')
    .map((palavra, i) => {
      if (/\d/.test(palavra) || SIGLA_UF.test(palavra) || ROMANO.test(palavra) || palavra === '-')
        return palavra
      const p = palavra.toLowerCase()
      if (i > 0 && MINUSCULAS.has(p)) return p
      if (p === 'av') return 'Av.'
      return p.charAt(0).toUpperCase() + p.slice(1)
    })
    .join(' ')
}

/** Via sem nome na base (o Infosiga marca como "NAO DISPONIVEL"). */
export const viaDesconhecida = (via: string) => !via.trim() || /^NAO DISPONIVEL$/i.test(via.trim())
