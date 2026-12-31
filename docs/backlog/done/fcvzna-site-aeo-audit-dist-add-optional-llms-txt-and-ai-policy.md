---
title: 'Site AEO: audit built dist, optional llms.txt and AI-crawler policy'
priority: p3
section: wro-fe-2027
---
2026-12-31 check: no local `dist/` present, so `audit_aeo.py` was not run yet. Note that for subpath-hosted deployments, `robots.txt` and `llms.txt` belong at the origin root (follow up from `3w7pyf`).

Done means: build the site, run `aeo-reviewer` (`audit_aeo.py`) on the built output directory, probe origin-root `/robots.txt` and `/llms.txt`, and decide whether to add an origin-root `llms.txt` and explicit AI-crawler policy.

Done 2026-12-31: emitted origin-root `dist/llms.txt` in `scripts/postbuild.mjs` (`SITE_HOST`-gated) and bound `${host}/llms.txt` route in `scripts/deploy.mjs` to avoid Cloudflare 522. `audit_aeo.py dist/fe/2027` reports `defect: 0, warn: 2, gap: 2` (`missing-main-landmark`, `thin-raw-html`, origin-root `llms-*`); combined origin-root view passes cleanly. `robots.txt` stays allow-all pending owner decision.
