/* Loads the product catalogue for build-time SEO work (sitemap, prerendered pages).
   The site keeps its data in classic browser scripts (public/js). Rather than copy that data, this
   file runs the same scripts inside a sandbox with a tiny fake `document`, so the sitemap and the
   prerendered pages always match what the browser shows.

   Scripts executed (same order as index.html):
     business-config.js, seo-specs.js, product-data.js, and the data section of app.js
     (everything above the list-renderer marker comment, which is pure data + det()).
   Nothing here touches the network or the real DOM. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export function loadCatalog(root) {
  const js = (f) => fs.readFileSync(path.join(root, "public/js", f), "utf8");

  /* fake DOM: getElementById always returns the same object per id, so we can read back the
     tables that product-data.js writes into the Technical Catalogue */
  const els = {};
  const document = {
    getElementById: (id) => (els[id] = els[id] || { id, innerHTML: "", textContent: "", style: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } }),
    querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
    createElement: () => ({ style: {}, getContext: () => null, toDataURL: () => "" })
  };
  const ctx = { document, console: { log() {}, warn() {}, error() {} }, setTimeout, clearTimeout, matchMedia: () => ({ matches: false }) };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const run = (code, name) => vm.runInContext(code, ctx, { filename: name });

  run(js("business-config.js"), "business-config.js");

  /* app.js: only the data section. It ends right before the product-list renderer. */
  const app = js("app.js");
  const marker = app.indexOf("/* list */");
  if (marker < 0) throw new Error('catalog: marker "/* list */" not found in public/js/app.js (needed to read the catalogue data)');
  /* product-data.js must come first: app.js calls mergeD() and uses GCX */
  run(js("product-data.js"), "product-data.js");
  run(app.slice(0, marker), "app.js[data]");
  run(js("seo-specs.js"), "seo-specs.js");

  /* export what the build needs */
  const api = run(`({
    D, P, PI, OV, TI, BIZ, GC, GH, PS, PH2, tbl, det, gk, isSSPipe, TH, icn, extra,
    TSUM: window.TSUM, TB, SEC, T2
  })`, "export");

  const SEOCore = require(path.join(root, "public/js/seo-core.js"));
  return { ...api, els, SEOCore };
}
