/* Writes public/sitemap.xml and public/robots.txt from the catalogue in public/js/product-data.js.
   Run:  npm run seo        (also runs automatically before `npm run build`)
   Site URL: set SITE_URL (env var, or in .env.production). See .env.example. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveSite, makeContext, sitemapXml, robotsTxt, llmsTxt, allRoutes } from "./lib/seo-build.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = resolveSite(root);
const ctx = makeContext(root, cfg.site);
const lastmod = process.env.SEO_LASTMOD || "";           // optional YYYY-MM-DD; omitted by default

fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemapXml(ctx, cfg.site, lastmod));
fs.writeFileSync(path.join(root, "public/robots.txt"), robotsTxt(cfg.site, cfg.noindex));
fs.writeFileSync(path.join(root, "public/llms.txt"), llmsTxt(ctx, cfg.site));
console.log(`[seo] ${allRoutes(ctx).length} URLs -> public/sitemap.xml, public/robots.txt, public/llms.txt  (site: ${cfg.site}${cfg.noindex ? ", NOINDEX" : ""})`);
if (cfg.placeholder) console.warn(`[seo] WARNING: SITE_URL is not set, using the placeholder ${cfg.site}. Set SITE_URL before deploying (see .env.example).`);
