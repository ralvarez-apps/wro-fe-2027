---
title: Duplication -> reusable functions (audit 2026-12-27)
priority: p2
section: tech-debt
topics:
    - audit-2026-12-27
---
Audit 2026-12-27 — Duplication -> reusable functions.

- `src/scene/ConceptGantry.tsx:24-30` vs `ConceptMast.tsx:24-30` — identical turn-circle `useMemo` — helper/`<TurnCircle>` in conceptParts.
- `ConceptGantry.tsx:57-67` vs `ConceptMast.tsx:48-58` — identical wheel JSX — `<WheelPair>`.
- `ConceptGantry.tsx:85-96` vs `ConceptMast.tsx:79-90` — identical LiDAR (2 cylinders + beam circle) — `<Lidar>`.
- `ConceptGantry.tsx:68-73` vs `ConceptMast.tsx:59-64` — identical caster spheres — shared part.
- `src/scenarios/plan.ts:~181-193` vs `:~368-380` — `planRetrieval`/`planClassification` duplicate `laneId`/`startRoute` + verbatim "Leave the starting Charging Station" move — shared `leaveStation(b, base, setup, table)`.

Source: repo-audit-2026-12-27/cluster reports
