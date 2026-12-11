/* Checks that every file the site refers to really exists.
   npm run verify            checks the source (index.html, public/js, public/css vs public/)
   npm run verify:dist       checks the production build in dist/ after `npm run build`
   Exits with code 1 if anything is missing, so it can gate a deploy. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = process.argv.includes("--dist");
const base = dist ? path.join(root, "dist") : path.join(root, "public");
const htmlFile = dist ? path.join(base, "index.html") : path.join(root, "index.html");
if (!fs.existsSync(htmlFile)) { console.error("Missing " + htmlFile + (dist ? "  (run npm run build first)" : "")); process.exit(1); }

const read = (f) => fs.readFileSync(f, "utf8");
const walk = (d, ext) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => path.join(d, f)) : []);
const sources = [htmlFile, ...walk(path.join(base, "js"), ".js"), ...walk(path.join(base, "css"), ".css"), ...walk(path.join(base, "assets"), ".js"), ...walk(path.join(base, "assets"), ".css")];

const problems = [], warnings = [];
const imgDir = path.join(base, "images");
const have = new Set(fs.existsSync(imgDir) ? fs.readdirSync(imgDir) : []);

/* 1. every images/<file> mentioned anywhere */
const refs = new Map();
for (const f of sources) {
  for (const m of read(f).matchAll(/images\/([A-Za-z0-9_\-.]+\.(?:jpe?g|png|webp|gif|svg))/g)) {
    if (!refs.has(m[1])) refs.set(m[1], new Set());
    refs.get(m[1]).add(path.relative(root, f));
  }
}
for (const [name, where] of refs) if (!have.has(name)) problems.push(`missing image  images/${name}   used in ${[...where].join(", ")}`);

/* 2. local scripts and stylesheets named in index.html */
for (const m of read(htmlFile).matchAll(/<(?:script|link)[^>]+(?:src|href)="((?:\.\/|\/)?(?:js|css|assets|images)\/[^"#?]+)"/g)) {
  const rel = m[1].replace(/^\.?\//, "");
  if (!fs.existsSync(path.join(base, rel))) problems.push(`missing file   ${rel}   referenced in index.html`);
}
if (dist && /(?:src|href)="\/(?:js|css|images)\//.test(read(htmlFile))) warnings.push("dist/index.html still has root-absolute paths (/js, /css, /images). Fine on a domain root, breaks in a sub-folder.");

/* 3. WebP manifest points at real files */
const mf = path.join(base, "js/webp-manifest.js");
if (fs.existsSync(mf)) {
  const list = JSON.parse((read(mf).match(/new Set\((\[.*?\])\)/s) || [, "[]"])[1]);
  for (const b of list) {
    if (!have.has(b + ".webp")) problems.push(`manifest lists ${b}.webp but the file is missing`);
    if (!have.has(b + ".jpg") && !have.has(b + ".jpeg")) warnings.push(`${b}.webp has no .jpg fallback`);
  }
  console.log(`WebP manifest: ${list.length} entries`);
} else if (!dist) warnings.push("public/js/webp-manifest.js not found");

/* 4. heavy files */
let total = 0;
for (const f of have) {
  const s = fs.statSync(path.join(imgDir, f)).size; total += s;
  if (s > 400 * 1024) warnings.push(`large image ${f} (${Math.round(s / 1024)} KB)`);
}
console.log(`Images: ${have.size} files, ${(total / 1048576).toFixed(1)} MB | references checked: ${refs.size} | mode: ${dist ? "dist" : "source"}`);
warnings.forEach((w) => console.warn("warn:", w));
if (problems.length) { problems.forEach((p) => console.error("FAIL:", p)); console.error(`\n${problems.length} problem(s) found.`); process.exit(1); }
console.log("OK: no broken asset references.");
