# wro-fe-2027

## Doing

## Next
- [ ] Choose a license for the code (MIT or Apache-2.0?) and add LICENSE; README says all rights reserved until then  #wro-fe-2027  P1
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Resolve assumed placements (charging-station offset, zone and order-area coordinates, cone squares, wall thickness) against the physical field or WRO Q&A  #wro-fe-2027  P1
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Add assertions to the Playwright smoke test (`scripts/screenshot.mjs` only takes screenshots and fails on page errors)  #wro-fe-2027  P2
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Model Secret Mission and Surprise Rule once their content is known  #wro-fe-2027  P2
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Add GitHub Actions: typecheck, test and build on PRs; manual-dispatch deploy like ralvaskills (secrets via environment)  #wro-fe-2027  P2
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)

## Later
- [ ] Add Biome (`@biomejs/biome`, `biome.json`) and point `pnpm lint` at `biome check .` instead of `tsc --noEmit`; it replaces the "add eslint" half of the bundle-split item below; turn on `exactOptionalPropertyTypes` in `tsconfig.json` in the same pass  #wro-fe-2027  P2
  review: [review](../reviews/2026-11-29-frontend-stack-review.md)
- [ ] Split the 1.2 MB bundle (dynamic import of the scene) and add eslint  #wro-fe-2027  P3
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Landing or redirect at wro.ralvarez.dev/ (currently 522: nothing behind the 100:: placeholder record)  #wro-fe-2027  P3
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Decide on a custom Three.js/r3f skill (`skill-builder`)  #wro-fe-2027  P3
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)
- [ ] Decide whether to publish a `.env`-free deploy workflow with the `ralvarez-dev-workers` token reference documented in docs/guides  #wro-fe-2027  P3
  plan: [plan](../plans/2026-11-07-threejs-visualiser.md)

## Someday
