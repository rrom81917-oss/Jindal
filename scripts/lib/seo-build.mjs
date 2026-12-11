/* Build-time SEO: routes, sitemap.xml, robots.txt and prerendered HTML pages.
   Used by scripts/generate-seo.mjs (writes public/sitemap.xml + public/robots.txt) and by the Vite
   build (writes dist/ pages). Titles, descriptions and JSON-LD come from public/js/seo-core.js, the
   same file the browser uses, so prerendered pages and live pages always agree. */
import fs from "node:fs";
import path from "node:path";
import { loadCatalog } from "./catalog.mjs";

export const PLACEHOLDER_SITE = "https://www.example.com/";

/* ------------------------------------------------------------------ configuration */
/* process.env wins, then .env.<mode>.local, .env.<mode>, .env.local, .env (same order Vite uses) */
function readEnv(root, mode) {
  const out = {};
  for (const f of [".env", ".env.local", ".env." + mode, ".env." + mode + ".local"]) {
    const fp = path.join(root, f);
    if (!fs.existsSync(fp)) continue;
    for (const line of fs.readFileSync(fp, "utf8").split(/\r?\n/)) {
      const m = /^\s*(?:export\s+)?([A-Za-z_][\w]*)\s*=\s*(.*?)\s*$/.exec(line);
      if (m && !line.trim().startsWith("#")) out[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
    }
  }
  return { ...out, ...process.env };
}

/* SITE_URL comes from the environment or a .env / .env.production file (VITE_SITE_URL also works).
   It may include a sub-folder (https://example.com/jindal/). */
export function resolveSite(root, mode = "production") {
  const env = readEnv(root, mode);
  let raw = (env.SITE_URL || env.VITE_SITE_URL || "").trim();
  const placeholder = !raw;
  if (!raw) raw = PLACEHOLDER_SITE;
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  const u = new URL(raw);
  const site = (u.origin + u.pathname).replace(/\/*$/, "/");
  return { site, basePath: u.pathname.replace(/\/*$/, "/"), placeholder, noindex: /^(1|true|yes)$/i.test(env.SEO_NOINDEX || "") };
}

/* ------------------------------------------------------------------ catalogue + routes */
export function makeContext(root, site) {
  const cat = loadCatalog(root);
  const { SEOCore: C } = cat;
  const ix = C.buildIndex(cat.D, cat.P);
  const imageFor = (i) => {
    try {
      const p = ix.products[i], m = /<img[^>]+src="([^"]+)"/.exec(cat.TH(cat.icn(p.n, p.c), p.n) || "");
      return m && !/^data:/i.test(m[1]) ? m[1].replace(/\.webp(\?|$)/i, ".jpg$1") : "";
    } catch { return ""; }
  };
  const env = { site, ix, det: cat.det, biz: cat.BIZ, imageFor, TI: cat.TI, TSUM: cat.TSUM };
  return { cat, C, ix, env };
}

export function allRoutes(ctx) {
  const { ix, C } = ctx, r = [{ type: "home" }, { type: "products" }];
  ix.cats.forEach((c, ci) => {
    r.push({ type: "category", c: ci, s: -1 });
    c.subs.forEach((s, si) => r.push({ type: "category", c: ci, s: si }));
  });
  ix.products.forEach((p) => r.push({ type: "product", i: p.i }));
  Object.keys(C.PAGES).forEach((key) => r.push({ type: "page", key }));
  return r;
}

/* ------------------------------------------------------------------ sitemap + robots */
const x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));

export function sitemapXml(ctx, site, lastmod) {
  const { C, ix, env, cat } = ctx;
  const rows = allRoutes(ctx).map((v) => {
    const loc = site + C.routePath(v, ix);
    let imgs = [];
    if (v.type === "product") { const im = env.imageFor(v.i); if (im) imgs = [C.abs(site, im)]; }
    if (v.type === "page" && v.key === "technical") imgs = Object.keys(cat.TI).map((k) => C.abs(site, cat.TI[k][1].replace(/\.webp$/, ".jpg")));
    return "  <url><loc>" + x(loc) + "</loc>" + (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") +
      imgs.map((u) => "<image:image><image:loc>" + x(u) + "</image:loc></image:image>").join("") + "</url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + rows.join("\n") + "\n</urlset>\n";
}

export function robotsTxt(site, noindex) {
  if (noindex) return "# Staging / pre-launch build: do not index\nUser-agent: *\nDisallow: /\n";
  return "User-agent: *\nAllow: /\n\nSitemap: " + site + "sitemap.xml\n";
}


/* llms.txt: plain-text site summary for AI assistants and agents (llmstxt.org format: one H1, a short
   summary, then link lists). Built from business-config.js and the catalogue, so it follows SITE_URL. */
export function llmsTxt(ctx, site) {
  const { C, ix, cat } = ctx, B = cat.BIZ, link = (name, v, note) => "- [" + name + "](" + site + C.routePath(v, ix).replace(/^\//, "") + ")" + (note ? ": " + note : "");
  const lines = [
    "# " + B.company, "",
    "> Manufacturer, bulk and retail supplier and global exporter of industrial pipes, flanges, valves, expansion bellows, dairy (TC / SMS) fittings, sheets, plates, bars and fasteners from GIDC Ankleshwar, Gujarat, India. Ready stock and custom fabrication to ASTM / ASME and IS standards, with EN 10204 3.1 MTC on request. Supplies buyers across India and exports to the UAE, Saudi Arabia, Qatar, Oman, USA and Europe.", "",
    "## Contact", "",
    "- Phone / WhatsApp: " + B.phoneShow, "- Email: " + B.email, "- Address: " + B.address, "",
    "## Product categories", ""
  ];
  ix.cats.forEach((c, ci) => lines.push(link(c.name, { type: "category", c: ci, s: -1 })));
  lines.push("", "## Technical information and tools", "");
  Object.keys(C.PAGES).forEach((key) => lines.push(link(C.PAGES[key].title.split(" | ")[0].split(":")[0], { type: "page", key })));
  lines.push("", "## How to buy", "", "- Add items to the RFQ cart on the site, or send grade, size, standard, quantity and delivery location by WhatsApp or email for a factory quote.", "- Buyer types served: B2B bulk, B2C retail and export consignments.", "");
  return lines.join("\n");
}

/* ------------------------------------------------------------------ prerendered pages */
const esc = x;
const attrs = (a) => Object.keys(a).map((k) => (a[k] === "" ? k : k + '="' + esc(a[k]) + '"')).join(" ");

function headHtml(m, ctx, site, noindex) {
  const tags = ctx.C.headTags(m, ctx.env, { noindex }).map((t) => "<" + t.tag + " " + attrs(t.attrs) + ">").join("\n");
  return "<title>" + esc(m.title) + "</title>\n" + tags + '\n<meta name="seo-site" content="' + esc(site) + '">\n<script type="application/ld+json" id="seo-jsonld">' + ctx.C.ldString(m.graph) + "</script>";
}

function catLinks(ctx, base) {
  return ctx.ix.cats.map((c, ci) => {
    const v = { type: "category", c: ci, s: -1 };
    return '<a href="' + base + ctx.C.routePath(v, ctx.ix) + '" data-h="' + ctx.C.routeHash(v, ctx.ix) + '">' + esc(c.name) + "</a>";
  }).join("\n");
}

function chartKeysFor(ctx, i) {
  const { cat, ix } = ctx, p = ix.products[i], hay = cat.D[p.c][0] + " | " + cat.D[p.c][2][p.s][0] + " | " + p.n, out = [];
  cat.BIZ.chartRules.forEach((r) => { if (r[0].test(hay)) r[1].forEach((k) => { if (cat.TI[k] && !out.includes(k)) out.push(k); }); });
  return out.slice(0, 6);
}

function staticBlock(v, m, ctx, base) {
  const { ix, C, cat } = ctx, L = (view, text) => '<a href="' + base + C.routePath(view, ix) + '">' + esc(text) + "</a>";
  const bc = '<nav class="seo-bc" aria-label="Breadcrumb">' + m.crumbs.map((c, k) => k === m.crumbs.length - 1 ? "<b>" + esc(c.name) + "</b>" : '<a href="' + base + c.path + '">' + esc(c.name) + "</a>").join(" / ") + "</nav>";
  const b = cat.BIZ, contact = '<p>Request a quote: ' + esc(b.phoneShow || b.phone || "") + (b.email ? " &middot; " + esc(b.email) : "") + ". " + esc(b.address || "") + "</p>";
  const prodList = (ids) => "<ul>" + ids.map((i) => "<li>" + L({ type: "product", i }, ix.products[i].n) + "</li>").join("") + "</ul>";
  let h = bc;

  if (v.type === "product") {
    const f = C.productInfo(v.i, ctx.env), d = f.d;
    const rows = [["Category", f.cat.name + " / " + f.sub.name], ["Material / grade", d.mat], ["Standard", d.std], ["Size range", d.size], ["Key features", d.feat], ["Applications", f.use]].filter((r) => r[1]);
    h += "<h1>" + esc(f.p.n) + "</h1><p>" + esc(m.description) + '</p><table class="seo-spec"><tbody>' + rows.map((r) => "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>").join("") + "</tbody></table>";
    try { h += cat.extra(f.p.n); } catch { /* product has no extra tables */ }
    const keys = chartKeysFor(ctx, v.i);
    if (keys.length) h += "<h2>Related technical charts</h2>" + keys.map((k) => '<figure><img src="' + base + cat.TI[k][1].replace(/\.webp$/, ".jpg") + '" alt="' + esc(cat.TI[k][0]) + '" loading="lazy"><figcaption>' + esc(cat.TI[k][0]) + "</figcaption>" + cat.TSUM.html(k, { table: false }) + "</figure>").join("");
    const rel = f.sub.products.filter((i) => i !== v.i).slice(0, 12);
    if (rel.length) h += "<h2>More in " + esc(f.sub.name) + "</h2>" + prodList(rel);
    h += "<p>" + L({ type: "category", c: f.p.c, s: f.p.s }, "All " + f.sub.name) + " &middot; " + L({ type: "category", c: f.p.c, s: -1 }, f.cat.name) + "</p>";
  } else if (v.type === "category") {
    const c = ix.cats[v.c], s = v.s >= 0 ? c.subs[v.s] : null;
    h += "<h1>" + esc(s ? s.name : c.name) + "</h1><p>" + esc(m.description) + "</p>";
    if (s) h += prodList(s.products);
    else c.subs.forEach((sub, si) => { h += "<h2>" + L({ type: "category", c: v.c, s: si }, sub.name) + "</h2>" + prodList(sub.products); });
  } else if (v.type === "products") {
    h += "<h1>All products</h1><p>" + esc(m.description) + "</p>";
    ix.cats.forEach((c, ci) => { h += "<h2>" + L({ type: "category", c: ci, s: -1 }, c.name) + "</h2><ul>" + c.subs.map((s, si) => "<li>" + L({ type: "category", c: ci, s: si }, s.name) + " (" + s.products.length + ")</li>").join("") + "</ul>"; });
  } else if (v.type === "page") {
    const pg = C.PAGES[v.key];
    h += "<h1>" + esc(pg.name) + "</h1><p>" + esc(pg.desc) + "</p>";
    if (v.key === "technical") {
      const wrap = (html) => (/^\s*<table/.test(html) ? html : '<table class="t">' + html + "</table>");
      const sec = [["gt", "Stainless steel grades: chemical composition and mechanical properties"], ["pt", "Stainless steel pipe schedules"], ["t1239", "IS 1239 steel tubes"], ["t3589", "IS 3589 ERW pipes"], ["ttol", "Pipe and tube tolerances"], ["tastm", "ASTM standards"], ["tbs", "BS standards"], ["tjis", "JIS standards"], ["texs", "Product line standards"]];
      sec.forEach(([id, t]) => { const html = cat.els[id] && cat.els[id].innerHTML; if (html) h += "<h2>" + esc(t) + '</h2><div class="tw">' + wrap(html) + "</div>"; });
      h += (cat.els.tnew && cat.els.tnew.innerHTML || "").replace(/(src=")(images\/)/g, "$1" + base + "$2");
    }
    h += "<h2>Browse products</h2><ul>" + ix.cats.map((c, ci) => "<li>" + L({ type: "category", c: ci, s: -1 }, c.name) + "</li>").join("") + "</ul>";
  }
  return '<div id="seo-static" class="w"><article>' + h + contact + "</article></div>";
}

/* template = final dist/index.html. Returns the html for one route. */
export function renderPage(template, v, ctx, opts) {
  const { site, basePath, noindex } = opts, { C, ix } = ctx;
  const m = C.describe(v, ctx.env);
  const depth = m.path ? m.path.split("/").filter(Boolean).length : 0;
  const base = depth ? basePath : "";            /* link prefix inside prerendered pages */
  let html = template;
  const rep = (re, fn) => { if (!re.test(html)) throw new Error("template marker missing: " + re); html = html.replace(re, fn); };

  rep(/<!--seo:head-->[\s\S]*?<!--\/seo:head-->/, () => "<!--seo:head-->\n" + headHtml(m, ctx, site, noindex) + "\n<!--/seo:head-->");
  rep(/<!--seo:cats-->/, () => catLinks(ctx, depth ? basePath : ""));
  if (v.type !== "home") rep(/<!--seo:static--><!--\/seo:static-->/, () => staticBlock(v, m, ctx, basePath));

  if (depth) {
    /* every asset URL becomes root-absolute so it resolves from /product/x/ */
    html = html.replace(/(\s(?:src|href)=")(?:\.\/|\/)?((?:assets|images|js|css)\/)/g, "$1" + basePath + "$2");
    const boot = '<script>(function(){try{var p=location.pathname.replace(/\\/$/,"").split("/");p.length-=' + depth + ';history.replaceState(null,"",p.join("/")+"/"+location.search+(location.hash||' + JSON.stringify(m.hash) + '))}catch(e){}})()</script>';
    html = html.replace("<!--/seo:head-->", "<!--/seo:head-->\n" + boot);
  }
  return { html, meta: m, depth };
}

/* ------------------------------------------------------------------ dist writer */
export function prerender(dist, root, opts) {
  const ctx = makeContext(root, opts.site);
  const tpl = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const routes = allRoutes(ctx);
  let n = 0;
  for (const v of routes) {
    const { html, meta } = renderPage(tpl, v, ctx, opts);
    const file = meta.path ? path.join(dist, meta.path, "index.html") : path.join(dist, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    n++;
  }
  fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemapXml(ctx, opts.site, opts.lastmod));
  fs.writeFileSync(path.join(dist, "robots.txt"), robotsTxt(opts.site, opts.noindex));
  return { pages: n, ctx };
}
