---
title: Create architecture diagrams from the design docs
priority: p3
section: diagrams
topics:
    - diagrams
---
Audit 2026-12-27 (`~/Dev/active` diagram coverage): this repo has 1 design doc, 1 ADR. Nothing visual describes the architecture: the design docs and
ADRs carry it as prose only.
Work:
- read the design docs and draw the system architecture plus the 2-3 most
  load-bearing flows in `docs/diagrams/` (`.mmd` for simple, `.d2` for complex);
  commit each `.svg` and add `docs/diagrams/README.md`;
- add the pipeline if missing (below).
- add the `docs:diagrams` task (copy from `ralvarez-studio/automation-labs-coding-agents-benchmarks`);
Done means: a reader can see the architecture and its main flows from
`docs/diagrams/` without reading the design docs.
