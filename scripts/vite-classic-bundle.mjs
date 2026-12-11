/* Vite plugin: this site's scripts and styles live in public/ as classic (non-module) files, which
   Vite copies untouched. After the build this step
     - merges the head scripts into one file and the body scripts into another (same order, same
       global scope, so behaviour is identical),
     - minifies them and the merged stylesheet with esbuild (already installed with Vite),
     - gives them content-hashed names in dist/assets/ (safe long-term caching),
     - rewrites root-absolute /css /js /images URLs in index.html to relative ones, so the build
       works on a domain root and in a sub-folder.
   If anything fails the plain build is left untouched. You can also run it by hand:
       node scripts/vite-classic-bundle.mjs dist                                                */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);
const P = "(?:\\.\\/|\\/)?";

async function minifier() {
  try { const { transform } = await import("esbuild"); return transform; }
  catch { console.warn("[classic-bundle] esbuild not found, files are merged but not minified."); return null; }
}

export async function bundleDist(dist) {
  const htmlPath = path.join(dist, "index.html");
  let html = fs.readFileSync(htmlPath, "utf8");
  const transform = await minifier();
  const merged = new Set(), outDir = path.join(dist, "assets");
  fs.mkdirSync(outDir, { recursive: true });
  const before = { js: 0, css: 0 }, after = { js: 0, css: 0 };

  /* the admin defaults JSON must be in the page before the scripts that read it */
  const jsonRe = /<script id="ad-default"[^>]*>[\s\S]*?<\/script>\s*/;
  const json = (html.match(jsonRe) || [""])[0];
  html = html.replace(jsonRe, "");

  /* ---- scripts: each run of consecutive <script src="js/..."> becomes one file ---- */
  const runRe = new RegExp(`(?:<script src="${P}js/[^"]+\\.js"></script>\\s*)+`, "g");
  let runNo = 0;
  const runs = [...html.matchAll(runRe)];
  for (const m of runs.reverse()) {                       /* reverse keeps indexes valid while replacing */
    const files = [...m[0].matchAll(new RegExp(`src="${P}js/([^"]+\\.js)"`, "g"))].map((x) => x[1]);
    let code = files.map((f) => fs.readFileSync(path.join(dist, "js", f), "utf8")).join("\n;\n");
    before.js += Buffer.byteLength(code);
    if (transform) code = (await transform(code, { minify: true, target: "es2018", legalComments: "none", charset: "utf8" })).code;
    after.js += Buffer.byteLength(code);
    const name = `site-${files.includes("app.js") ? "main" : "boot"}.${hash(code)}.js`;
    fs.writeFileSync(path.join(outDir, name), code);
    files.forEach((f) => merged.add(path.join(dist, "js", f)));
    const tag = `<script src="./assets/${name}"></script>\n`;
    html = html.slice(0, m.index) + (files.includes("app.js") ? json : "") + tag + html.slice(m.index + m[0].length);
    runNo++;
  }
  if (json && !html.includes('id="ad-default"')) html = html.replace("</body>", json + "</body>");

  /* ---- stylesheets ---- */
  const cssRe = new RegExp(`<link rel="stylesheet" href="${P}css/([^"]+\\.css)">\\s*`, "g");
  const cssFiles = [...html.matchAll(cssRe)].map((m) => m[1]);
  if (cssFiles.length) {
    let css = cssFiles.map((f) => fs.readFileSync(path.join(dist, "css", f), "utf8")).join("\n");
    before.css = Buffer.byteLength(css);
    if (transform) css = (await transform(css, { loader: "css", minify: true, legalComments: "none" })).code;
    after.css = Buffer.byteLength(css);
    const name = `site.${hash(css)}.css`;
    fs.writeFileSync(path.join(outDir, name), css);
    cssFiles.forEach((f) => merged.add(path.join(dist, "css", f)));
    let first = true;
    html = html.replace(cssRe, () => { if (first) { first = false; return `<link rel="stylesheet" href="./assets/${name}">\n`; } return ""; });
  }

  /* ---- relative URLs for whatever is left (logo, favicon) ---- */
  html = html.replace(/(src|href)="\/(images|assets)\//g, '$1="$2/');

  fs.writeFileSync(htmlPath, html);
  merged.forEach((f) => { try { fs.unlinkSync(f); } catch {} });
  for (const d of ["js", "css"]) { const p = path.join(dist, d); if (fs.existsSync(p) && !fs.readdirSync(p).length) fs.rmdirSync(p); }
  const k = (n) => (n / 1024).toFixed(0) + " KB";
  console.log(`[classic-bundle] JS ${k(before.js)} -> ${k(after.js)} | CSS ${k(before.css)} -> ${k(after.css)} | ${merged.size} files merged into dist/assets`);
}

/* options.after(distDir): runs once bundling has finished (used by the SEO prerender, which must see the final dist/index.html) */
export default function classicBundle(options = {}) {
  let out;
  return {
    name: "classic-bundle", apply: "build", enforce: "post",
    configResolved(c) { out = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      try { await bundleDist(out); }
      catch (e) { console.warn("[classic-bundle] skipped, plain build kept:", e.message); }
      if (options.after) await options.after(out);
    }
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  await bundleDist(path.resolve(process.argv[2] || "dist"));
}
