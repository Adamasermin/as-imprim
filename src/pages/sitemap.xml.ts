import type { APIRoute } from "astro";

const PAGES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/services", priority: "0.9", changefreq: "monthly" },
  { path: "/materiels", priority: "0.9", changefreq: "monthly" },
  { path: "/realisations", priority: "0.8", changefreq: "weekly" },
  { path: "/about", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", priority: "0.8", changefreq: "monthly" },
];

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site ? site.origin.replace(/\/$/, "") : "";
  const lastmod = new Date().toISOString().split("T")[0];

  const body = siteUrl
    ? [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...PAGES.map(
          ({ path, priority, changefreq }) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
        ),
        "</urlset>",
        "",
      ].join("\n")
    : [
        '<?xml version="1.0" encoding="UTF-8"?>',
        "<!-- Définissez `site` dans astro.config.mjs ou la variable d'environnement SITE_URL pour générer les URLs absolues du sitemap. -->",
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "</urlset>",
        "",
      ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
