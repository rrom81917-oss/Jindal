/* Vite hook: after the bundle is built, prerender one HTML page per category, sub-category, product and
   info page into dist/, plus dist/sitemap.xml and dist/robots.txt. Called from vite.config.mjs. */
import path from "node:path";
import { resolveSite, prerender } from "./lib/seo-build.mjs";

export default function seoPrerender(root, mode) {
  return async function after(dist) {
    const cfg = resolveSite(root, mode);
    const { pages } = prerender(dist, root, { ...cfg, lastmod: process.env.SEO_LASTMOD || "" });
    console.log(`[seo] prerendered ${pages} pages, sitemap.xml and robots.txt (site: ${cfg.site}${cfg.noindex ? ", NOINDEX" : ""})`);
    if (cfg.placeholder) console.warn(`[seo] WARNING: SITE_URL is not set, canonical URLs and the sitemap use ${cfg.site}. Set SITE_URL (see .env.example) before deploying.`);
    if (process.env.SEO_STRICT && cfg.placeholder) throw new Error("SEO_STRICT: SITE_URL must be set");
  };
}
