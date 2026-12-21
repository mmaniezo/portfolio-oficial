/**
 * Os quatro repositórios do Arandu. O do console C# não está no meta.ts, mas é do projeto
 * (mesma equipe no README). Ser dono do repositório não diz quem fez o quê: sem papéis.
 */
export const REPOS = [
  {
    nome: 'projeto-arandu-mobile',
    dono: 'Leandrns',
    url: 'https://github.com/Leandrns/projeto-arandu-mobile',
    papel: 'App mobile',
    doRafael: false,
  },
  {
    nome: 'projeto-arandu-soa',
    dono: 'Leandrns',
    url: 'https://github.com/Leandrns/projeto-arandu-soa',
    papel: 'API de diagnósticos',
    doRafael: false,
  },
  {
    nome: 'projeto-arandu-ia-ml',
    dono: 'mmaniezo',
    url: 'https://github.com/mmaniezo/projeto-arandu-ia-ml',
    papel: 'Modelo de risco',
    doRafael: true,
  },
  {
    nome: 'Projeto-Arandu-Csharp',
    dono: 'caio-alex',
    url: 'https://github.com/caio-alex/Projeto-Arandu-Csharp',
    papel: 'Console em C#',
    doRafael: false,
  },
] as const

/** Integrantes. Vinicius é "Panucci" (confirmado pelo Rafael; os READMEs escrevem com um "n" a mais e um "c" a menos). */
export const EQUIPE = [
  'Caio Alexandre dos Santos',
  'Leandro do Nascimento Souza',
  'Rafael de Mônaco Maniezo',
  'Vinicius Rozas Panucci de Paula Cont',
]
