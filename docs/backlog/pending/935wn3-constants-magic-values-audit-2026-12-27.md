---
title: Constants & magic values (audit 2026-12-27)
priority: p2
section: tech-debt
topics:
    - audit-2026-12-27
---
Audit 2026-12-27 — Constants & magic values.

- `scripts/screenshot.mjs:7` — `"http://localhost:4173/fe/2027/"` — base path also defaults in `scripts/deploy.mjs` (`SITE_PATH "/fe/2027"`) — share one constant/config.
- `scripts/screenshot.mjs:26,31,38,44` — fixed `waitForTimeout` 700/1500/600 ms — wait on condition (element/state), not time.
- `src/rules/field.ts:150-178` — 29 `game(...)` rule texts hardcode dimensions as strings ("2362 × 2286 mm") duplicating `FIELD`/`RACK` consts — derive strings from constants.
- `src/scene/ConceptMast.tsx:13` — `BOX_LEN = 100` duplicates `BOX.lengthMm` (`src/rules/field.ts:27`; ConceptGantry uses `BOX`) — use `BOX.lengthMm`.
- `src/scene/ConceptGantry.tsx:104`, `ConceptMast.tsx` + `field.ts:33-36` — color literals `#00d072`, `#cbd5e1`, `#22d3ee` repeated — add to `C` palette (`src/scene/conceptParts.tsx`).

Source: repo-audit-2026-12-27/cluster reports
