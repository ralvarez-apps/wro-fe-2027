---
title: "Add Biome (`@biomejs/biome`, `biome.json`) and point `pnpm lint` at `biome check .` instead of `tsc --noEmit`; it replaces the \"add eslint\" half of the bundle-split item below; turn on `exactOptionalPropertyTypes` in `tsconfig.json` in the same pass"
priority: p2
section: wro-fe-2027
topics:
    - threejs-visualiser
---

review: [review](../reviews/2026-11-29-frontend-stack-review.md)

Migrated from the legacy list `wro-fe-2027.md` (section: Later).

Done (2026-12-26):
- Verified `@biomejs/biome` (`2.6.9`), `biome.json`, and `"lint": "biome check ."` are already configured.
- Enabled `"exactOptionalPropertyTypes": true` in `tsconfig.json`.
- Verified `pnpm typecheck` (`tsc --noEmit`: 0 errors), `pnpm lint` (0 errors, 28 warnings), and `pnpm test` (105 passed, 10 expected fail).
