# jonathasoliveira.com.br

Portfólio pessoal de Jonathas Oliveira — Next.js 16 (App Router), CSS Modules e tema claro/escuro.

## Rodando

Requer Node 24+ (`.node-version` usa o 26) e [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

## Onde editar

- `src/data/site.ts` — apresentação, experiência, desenvolvimento com IA, stack e redes.
- `src/data/projects.ts` — projetos, estudos de caso, prints e quem usa cada produto.
- `public/assets/logos` — logos dos projetos.

## Scripts

- `bun run build` — build de produção (inclui typecheck).
- `bun run lint` — ESLint.
- `bun run format` — Prettier.
- `bun scripts/generate-icons.mjs` — regenera favicon, `icon.svg`, ícones do manifest e os arquivos da marca em `public/brand` (SVG, PNG e JPG) a partir de `src/components/logo-paths.ts`.
