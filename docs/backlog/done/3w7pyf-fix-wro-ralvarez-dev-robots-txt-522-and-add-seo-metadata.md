---
title: Fix wro.ralvarez.dev robots.txt 522 and add SEO metadata
priority: p0
section: wro-fe-2027
topics:
    - seo
    - deploy
---
Live audit on `https://wro.ralvarez.dev/fe/2027/` (2026-12-29):

- `https://wro.ralvarez.dev/robots.txt` and `/sitemap.xml` return HTTP **522** because the Worker route only covers `wro.ralvarez.dev/fe/2027*`. A `5xx` on `/robots.txt` pauses Google crawling for the entire host.
- `index.html` lacks `<meta name="description">`, canonical, Open Graph, Twitter card, JSON-LD, and `<h1>` in raw HTML (pure CSR shell).

Add SEO head metadata and `robots.txt`/`sitemap.xml` in `dist/`, and ensure the origin root serves `200 text/plain` for `/robots.txt` (not `522`).
