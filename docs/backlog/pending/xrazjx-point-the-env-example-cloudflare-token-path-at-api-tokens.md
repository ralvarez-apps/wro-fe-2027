---
title: Point the .env.example Cloudflare token path at api-tokens/
priority: p3
section: wro-fe-2027
topics:
    - secrets
    - tech-debt
---
The Cloudflare API tokens moved under `$SECRETS_DIR/personal/cloudflare/api-tokens/` (dns, redirects, tunnels, workers), but .env.example still shows the old `~/Secrets/personal/cloudflare/workers/<token-file>` path.

Update the example to `~/Secrets/personal/cloudflare/api-tokens/workers/<token-file>` (or the actual token file name) so new setups do not point at a directory that no longer exists. Keep any real token out of the repo; check for other old-looking `cloudflare/workers` references in docs/templates in the same pass.

Done when no tracked file in this repo references the old `personal/cloudflare/workers/` path (historical docs/backlog entries excluded).
