# Portfólio Oficial

Portfólio de apresentação de Rafael Maniezo, estudante de Engenharia de Software na FIAP. Poucas palavras e muito visual: cada projeto tem uma página própria, nas cores e fontes do projeto original.

**Site:** [portfolio-oficial-one.vercel.app](https://portfolio-oficial-one.vercel.app)

## Projetos

| Ano  | Projeto     | Tipo                      | Em uma frase                                               |
| ---- | ----------- | ------------------------- | ---------------------------------------------------------- |
| 2026 | Garupa SP   | Global Solution           | Que toda entrega termine em casa.                          |
| 2026 | Arandu      | Global Solution           | A tecnologia dos satélites no bolso do pequeno agricultor. |
| 2026 | Spectrum AI | Challenge (Ford)          | Análise competitiva automotiva com IA.                     |
| 2025 | LocalizAR   | Iniciação Científica      | Realidade aumentada para se localizar em grandes eventos.  |
| 2025 | MacroVision | Challenge (Dasa)          | Visão computacional para a macroscopia em patologia.       |
| 2025 | EcoAlert    | Global Solution           | Aviso de risco de queimadas por região.                    |
| 2024 | Vibranium   | Global Solution           | Transformando vibrações em energia.                        |
| 2024 | HitRace     | Challenge (Tech Mahindra) | O fantasy game da Fórmula E.                               |
| 2024 | SeaConnect  | Global Solution           | Unidos pelo mar.                                           |

Os projetos foram feitos em equipe; os créditos estão na página de cada um.

## Tecnologias

React 19, TypeScript, Vite, React Router e CSS Modules. Publicado na Vercel.

## Rodar localmente

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão de produção em dist/
```

## Como o projeto está organizado

```
src/
├── main.tsx              Ponto de entrada
├── app/                  Rotas e a moldura comum das páginas
├── pages/
│   ├── Home/             Apresentação + índice + vitrine dos projetos
│   ├── Project/          Abre a página exclusiva de cada projeto
│   └── NotFound/         Página 404
├── projects/
│   ├── registry.ts       Lista de projetos (ordem da Home)
│   ├── types.ts          Formato dos dados de um projeto
│   └── _template/        Modelo para criar um projeto novo
├── components/           Peças reutilizadas entre páginas
├── data/profile.ts       Textos da apresentação (nome, bio, links)
├── assets/profile/       Fotos de perfil
└── styles/               Estilo global e variáveis (cores, fontes, espaços)
```

Rotas:

- `/`: Home
- `/projetos/<slug>`: página exclusiva de cada projeto

## Adicionar um projeto

Cada projeto tem uma página única, com fontes e cores próprias, então cada um mora na própria pasta.

1. Copie `src/projects/_template` para `src/projects/<slug>` (ex.: `src/projects/meu-projeto`).
2. Em `meta.ts`, preencha nome, ano, tipo (Challenge ou Global Solution), frase, cores, fonte e repositórios.
3. Monte a página em `Page.tsx` e `Page.module.css`. Imagens do projeto ficam em `assets/`.
4. Importe o projeto em `src/projects/registry.ts` e adicione-o na lista `projects`.

A página de cada projeto só é baixada quando alguém a abre, então as imagens de um projeto não pesam na Home.

As fontes originais de cada projeto vêm do [Fontsource](https://fontsource.org) (`npm install @fontsource/<fonte>`) e são importadas no `meta.ts` do projeto. Ficam hospedadas junto com o site, sem depender do Google Fonts.

Enquanto um projeto não tem página própria, o `Page.tsx` dele usa a página provisória `components/ProjectPlaceholder.tsx`.

## Publicação (Vercel)

Importe o repositório na Vercel; ela detecta o Vite sozinha. O `vercel.json` faz as rotas `/projetos/...` funcionarem quando a página é recarregada.
