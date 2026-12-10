---
title: 'Replace the tsc-only lint script with Biome in wro-fe-2027'
priority: p2
section: wro-fe-2027
topics:
    - lint
    - typescript
---
`wro-fe-2027` calls itself linted, but its `lint` script is `tsc --noEmit`; there is no real linter and no modernise rules.

Current setup:
- `package.json`: `dev`, `build`, `typecheck` and `lint: tsc --noEmit`; 35 TS files; `pnpm-lock.yaml`.
- No `.github/workflows/`.
- No `biome.json`, ESLint or oxlint configuration.

Proposed change:
1. Add `@biomejs/biome@2.6.9` and a `biome.json` covering `src/`, excluding `dist/`.
2. Change the scripts to `lint: biome check .`, `lint:fix: biome check --write .`, and keep `typecheck: tsc --noEmit`; make `build` call both.
3. Add a CI workflow that runs `pnpm lint` and `pnpm typecheck`.

Done when: `pnpm lint` runs Biome (not `tsc`), `pnpm typecheck` still passes, and CI runs both.
