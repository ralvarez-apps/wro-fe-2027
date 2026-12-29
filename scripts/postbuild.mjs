// Copies deploy/_headers to dist/_headers: the platform reads it from the asset root, not from dist/fe/2027.
// When SITE_URL (or SITE_HOST) is set, also injects canonical/og:url and writes robots.txt + sitemap.xml.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const distRoot = new URL("../dist/", import.meta.url);
const sitePath = (process.env.SITE_PATH ?? "/fe/2027").trim().replace(/\/+$/, "");
const appRoot = new URL(`../dist${sitePath}/`, import.meta.url);

copyFileSync(new URL("../deploy/_headers", import.meta.url), new URL("_headers", distRoot));

const rawHost = (process.env.SITE_HOST ?? "").trim().toLowerCase();
const origin = (process.env.SITE_URL ?? (rawHost ? `https://${rawHost}` : "")).trim().replace(/\/+$/, "");
if (origin) {
  const pageUrl = `${origin}${sitePath}/`;
  const sitemapUrl = `${origin}/sitemap.xml`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${pageUrl}</loc></url>\n</urlset>\n`;
  writeFileSync(new URL("robots.txt", distRoot), robots);
  writeFileSync(new URL("sitemap.xml", distRoot), sitemap);
  writeFileSync(new URL("robots.txt", appRoot), robots);
  writeFileSync(new URL("sitemap.xml", appRoot), sitemap);

  const htmlFile = new URL("index.html", appRoot);
  const html = readFileSync(htmlFile, "utf8");
  const ogImage = `${pageUrl}og.png`;
  const tags = [
    `<link rel="canonical" href="${pageUrl}" />`,
    `    <meta property="og:url" content="${pageUrl}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    "  </head>",
  ].join("\n");
  writeFileSync(htmlFile, html.replace("</head>", tags));
}
