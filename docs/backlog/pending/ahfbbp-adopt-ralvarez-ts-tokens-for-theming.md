---
title: Adopt @ralvarez-ts/tokens for theming
priority: p3
section: wro-fe-2027
topics:
    - frontend
    - ui
---
## Why

wro-fe-2027 has zero estate dependencies; the app ships its own colors and typography while
every console and site in the estate uses `@ralvarez-ts/tokens`.

## Work

Add `@ralvarez-ts/tokens` and map the visualiser UI chrome to it; add `ui-landing` only if
landing chrome grows. Note: the 3D scene's states/parts/ports model overlaps the PlantTalk 3D
conventions - align when component specs are touched.
