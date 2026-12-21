/**
 * Números do notebook de Data Science da GS (analise_de_incencios_gs.ipynb), tirados das
 * saídas salvas. A base é pública e dos EUA (1992 a 2020): uma prova de conceito.
 * O notebook não roda de novo aqui (o wildfires.csv não veio no zip).
 */

/** Incêndios registrados por ano, depois da limpeza. */
export const POR_ANO: { ano: number; total: number }[] = [
  { ano: 1992, total: 12225 },
  { ano: 1993, total: 10453 },
  { ano: 1994, total: 14790 },
  { ano: 1995, total: 20355 },
  { ano: 1996, total: 23936 },
  { ano: 1997, total: 16917 },
  { ano: 1998, total: 21582 },
  { ano: 1999, total: 26308 },
  { ano: 2000, total: 43822 },
  { ano: 2001, total: 40391 },
  { ano: 2002, total: 36488 },
  { ano: 2003, total: 32288 },
  { ano: 2004, total: 30569 },
  { ano: 2005, total: 37625 },
  { ano: 2006, total: 40799 },
  { ano: 2007, total: 33591 },
  { ano: 2008, total: 26291 },
  { ano: 2009, total: 35515 },
  { ano: 2010, total: 42122 },
  { ano: 2011, total: 51382 },
  { ano: 2012, total: 44108 },
  { ano: 2013, total: 41986 },
  { ano: 2014, total: 45510 },
  { ano: 2015, total: 49240 },
  { ano: 2016, total: 51428 },
  { ano: 2017, total: 51488 },
  { ano: 2018, total: 54309 },
  { ano: 2019, total: 38205 },
  { ano: 2020, total: 37018 },
]

/** Registros depois da limpeza, por origem (soma 1.010.741). */
export const ORIGEM = [
  { id: 'humana', rotulo: 'Causa humana', total: 734796 },
  { id: 'natural', rotulo: 'Causa natural', total: 244654 },
  { id: 'sem-dado', rotulo: 'Sem dado', total: 31291 },
] as const

export const TOTAL_REGISTROS = ORIGEM.reduce((soma, o) => soma + o.total, 0)

/** 74373 → "74.373" */
export const milhar = (n: number) => n.toLocaleString('pt-BR')

/** Parte do total em %, com uma casa: "72,7%". */
export const pct = (n: number) =>
  `${((n / TOTAL_REGISTROS) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`
