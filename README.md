# jonathasoliveira.com.br

Portfólio pessoal de Jonathas Oliveira — Next.js 16 (App Router), CSS Modules e tema claro/escuro.

## Rodando

```bash
yarn
yarn dev
```

## Onde editar

- `src/data/site.ts` — apresentação, experiência, desenvolvimento com IA, stack e redes.
- `src/data/projects.ts` — projetos, estudos de caso, prints e quem usa cada produto.
- `public/assets/logos` — logos dos projetos.

## Scripts

- `yarn build` — build de produção (inclui typecheck).
- `yarn lint` — ESLint.
- `yarn format` — Prettier.
- `node scripts/generate-icons.mjs` — regenera favicon, ícones do app e `icon.svg` a partir de `src/components/logo-paths.ts`.
