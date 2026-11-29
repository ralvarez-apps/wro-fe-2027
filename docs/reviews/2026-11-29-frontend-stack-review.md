---
status: done
project: wro-fe-2027
date: 2026-11-29
related: [backlog/wro-fe-2027.md]
---

# Frontend stack review: the visualiser

Scope: the Three.js visualiser against the frontend baseline from the 2026-11-29 cross-project stack survey. Checked
against the working tree (branch `feat/rapier-physics`).

## Findings

- **medium** No linter: `"lint": "tsc --noEmit"` in `package.json` only type-checks, and there is no Biome or ESLint
  config. The queue's bundle-split item proposes adding ESLint; the other projects lint with Biome.
- **low** `tsconfig.json` sets `strict` and `noUncheckedIndexedAccess` but not `exactOptionalPropertyTypes`.

The rest fits: React Three Fiber and drei over `three`, `@dimforge/rapier3d-compat`, zustand, Vite 8, TypeScript 7,
Vitest 5. No server state, so no TanStack Query.

## Corrections to the survey

- None for the matrix row. The survey did not mention the missing `exactOptionalPropertyTypes`.

## Follow-ups

- Added to [the queue](../backlog/wro-fe-2027.md), `Later`, P2: add Biome and point `pnpm lint` at it (replaces the
  "add eslint" half of the bundle-split item), with `exactOptionalPropertyTypes` in the same pass.
