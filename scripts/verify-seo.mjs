/* Checks dist/ after `npm run build`: every sitemap URL has a prerendered page whose canonical,
   title, description and JSON-LD are present and valid. Usage: npm run verify:seo [-- dist] */
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(process.argv[2] || "dist");
const errors = [], warns = [], titles = new Map(), descs = new Map();
const err = (m) => errors.push(m), warn = (m) => warns.push(m);

if (!fs.existsSync(path.join(dist, "sitemap.xml"))) { console.error("dist/sitemap.xml missing: run npm run build first"); process.exit(1); }
const xml = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const basePath = new URL(locs[0]).pathname.replace(/\/*$/, "/");
if (/example\.com/.test(locs[0])) warn("sitemap still uses the placeholder domain example.com: set SITE_URL");

const robots = fs.existsSync(path.join(dist, "robots.txt")) ? fs.readFileSync(path.join(dist, "robots.txt"), "utf8") : "";
if (!robots) err("robots.txt missing");
else if (!/^Sitemap:/mi.test(robots) && !/Disallow:\s*\/\s*$/m.test(robots)) err("robots.txt has no Sitemap line");

for (const loc of locs) {
  const rel = new URL(loc).pathname.slice(basePath.length);
  const file = path.join(dist, rel, "index.html");
  if (!fs.existsSync(file)) { err("no page for " + loc); continue; }
  const h = fs.readFileSync(file, "utf8");
  const dec = (t) => t.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const one = (re, what) => { const m = h.match(re); if (!m) err(`${loc}: ${what} missing`); return m && dec(m[1]); };
  const title = one(/<title>([^<]*)<\/title>/, "title");
  const desc = one(/<meta name="description" content="([^"]*)"/, "meta description");
  const canon = one(/<link rel="canonical" href="([^"]*)"/, "canonical");
  one(/<meta property="og:title" content="([^"]*)"/, "og:title");
  if ((h.match(/<title>/g) || []).length !== 1) err(loc + ": expected exactly one <title>");
  if (canon && canon !== loc) err(`${loc}: canonical is ${canon}`);
  if (desc && (desc.length < 70 || desc.length > 170)) warn(`${loc}: description length ${desc.length}`);
  if (title && title.length > 80) warn(`${loc}: title length ${title.length}`);
  const ld = h.match(/<script type="application\/ld\+json" id="seo-jsonld">([\s\S]*?)<\/script>/);
  if (!ld) err(loc + ": JSON-LD missing");
  else try {
    const g = JSON.parse(ld[1])["@graph"], types = g.flatMap((n) => [].concat(n["@type"]));
    if (!types.includes("Organization")) err(loc + ": no Organization in JSON-LD");
    if (/\/product\//.test(loc) && !g.some((n) => n["@id"] && n["@id"].endsWith("#product"))) err(loc + ": no product entity in JSON-LD");
    if (types.includes("Product")) err(loc + ": JSON-LD uses type Product without offers/review/aggregateRating (Search Console critical issue)");
    if (JSON.stringify(g).match(/"(price|offers|aggregateRating|review)"/)) err(loc + ": JSON-LD contains price/offers/rating");
  } catch (e) { err(loc + ": JSON-LD is not valid JSON"); }
  if (/\/(product|category)\//.test(loc) && !h.includes('id="seo-static"')) err(loc + ": crawlable block missing");
  if (title) titles.set(title, (titles.get(title) || []).concat(loc));
  if (desc) descs.set(desc, (descs.get(desc) || []).concat(loc));
}
for (const [t, l] of titles) if (l.length > 1) warn(`duplicate title on ${l.length} pages: ${t}`);
for (const [t, l] of descs) if (l.length > 1) warn(`duplicate description on ${l.length} pages: ${t.slice(0, 60)}...`);

warns.slice(0, 25).forEach((w) => console.warn("warn:", w));
if (warns.length > 25) console.warn(`... ${warns.length - 25} more warnings`);
errors.slice(0, 40).forEach((e) => console.error("ERROR:", e));
console.log(`[verify:seo] ${locs.length} URLs checked, ${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
