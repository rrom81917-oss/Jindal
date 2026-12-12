/* ==========================================================================
   seo-core.js - pure SEO logic shared by the browser (window.SEOCore) and the Node build scripts
   (require). It never touches the DOM: it takes plain catalogue data in and gives titles,
   descriptions, canonical paths and JSON-LD out, so the page the browser updates at run time and
   the page the build prerenders can never disagree.

   What lives here
     - slug rules          (categories, sub-categories, products)
     - route <-> hash <-> path mapping
     - title / meta description / Open Graph / Twitter tags
     - JSON-LD: Organization, WebSite, BreadcrumbList, CollectionPage + ItemList, Product, WebPage

   Prices and ratings are NEVER emitted. Add them only when you can publish verified values.
   ========================================================================== */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SEOCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var BRAND = "Jindal Steel & Pipe Fitting";
  var LOCALE = "en_IN";

  /* Pop-up pages (modals). hash = what the address bar shows, path = prerendered page. */
  var PAGES = {
    technical: {
      hash: "#technical", path: "technical-catalogue/", name: "Technical Catalogue",
      title: "Technical Charts & Weight Chart: Pipe Schedules, Flanges, ASTM / ASME & IS Standards",
      desc: "Stainless steel grade chemistry, pipe schedules and wall thickness, IS 1239 and IS 3589 tubes, ASTM, BS and JIS standards, plus flange, butt-weld and fastener dimension and weight charts."
    },
    calculator: {
      hash: "#calculator", path: "metal-weight-calculator/", name: "Metal Weight Calculator",
      title: "Metal Weight Calculator & Weight Chart: Pipe, Sheet, Plate, Bar & Hollow Section",
      desc: "Online calculator for the theoretical weight of pipes, sheets, plates, round, square, flat and hex bars and hollow sections in stainless steel, mild steel, alloy steel, aluminium and copper."
    },
    about: {
      hash: "#about", path: "about-us/", name: "About Us",
      title: "About Jindal Steel & Pipe Fitting: Manufacturer, Supplier & Exporter",
      desc: "Manufacturer, bulk & retail supplier, stock holder and global exporter of ferrous and non-ferrous metal products from GIDC Ankleshwar, Gujarat. Custom sizes and grades against your drawing."
    },
    quality: {
      hash: "#quality", path: "quality/", name: "Quality",
      title: "Quality: Genuine Material Checked for Grade, Size & Standard",
      desc: "Genuine stainless, carbon and alloy steel in the correct grade and size, checked before dispatch. ASTM / ASME, IS, DIN and EN standards and IBR-approved material as per your order."
    },
    industries: {
      hash: "#industries", path: "industries-we-serve/", name: "Industries We Serve",
      title: "Industries We Serve: Oil & Gas, Power, Chemical, Pharma & More",
      desc: "Stainless steel, carbon steel and alloy steel pipes, fittings, flanges and valves for oil and gas, power, chemical, pharma, food, marine, water treatment and other process industries."
    },
    projects: {
      hash: "#projects", path: "projects/", name: "Projects",
      title: "Pipeline Projects & Fabrication",
      desc: "Pipeline, plant piping, industrial headers, miter bends, spools and structure fabrication supplied from GIDC Ankleshwar, Gujarat. Send your drawing for a quote."
    }
  };

  var HOME = {
    title: "Pipes, Flanges & Valves Manufacturer & Exporter, Gujarat | Jindal Steel & Pipes",
    desc: "Manufacturer, bulk & retail supplier and exporter of SS, MS & GI pipes, flanges, valves, bellows, dairy fittings. ASTM / ASME & IS, EN 10204 3.1 MTC. Gujarat."
  };

  /* ---------------------------------------------------------------- slugs */
  function slugify(s, max) {
    s = String(s == null ? "" : s);
    if (s.normalize) s = s.normalize("NFKD").replace(/[̀-ͯ]/g, "");
    s = s.toLowerCase().replace(/&/g, " and ").replace(/\+/g, " plus ").replace(/[×]/g, " x ")
      .replace(/[°º'’"`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    max = max || 80;
    if (s.length > max) { s = s.slice(0, max); var i = s.lastIndexOf("-"); if (i > max * 0.6) s = s.slice(0, i); }
    return s || "item";
  }
  function uniq(slug, used) {
    var out = slug, n = 2;
    while (used[out]) out = slug + "-" + n++;
    used[out] = 1;
    return out;
  }

  /* D = [[catName, gujarati, [[subName, "item|item"]]]], P = [{n, c, s}] (same shapes app.js uses).
     Slugs depend only on names and order, so build time and run time agree. */
  function buildIndex(D, P) {
    var usedC = {};
    var cats = D.map(function (c) {
      var usedS = {};
      return {
        name: c[0], gu: c[1], slug: uniq(slugify(c[0], 60), usedC), products: [],
        subs: c[2].map(function (s) { return { name: s[0], slug: uniq(slugify(s[0], 70), usedS), products: [] }; })
      };
    });
    var usedP = {}, bySlug = {};
    var products = P.map(function (p, i) {
      var slug = uniq(slugify(p.n, 80), usedP);
      bySlug[slug] = i;
      if (cats[p.c]) { cats[p.c].products.push(i); if (cats[p.c].subs[p.s]) cats[p.c].subs[p.s].products.push(i); }
      return { i: i, n: p.n, c: p.c, s: p.s, slug: slug };
    });
    var ix = { cats: cats, products: products, bySlug: bySlug };
    ix.catIndex = function (slug) { for (var i = 0; i < cats.length; i++) if (cats[i].slug === slug) return i; return -1; };
    ix.subIndex = function (c, slug) { var s = cats[c] && cats[c].subs; if (!s) return -1; for (var i = 0; i < s.length; i++) if (s[i].slug === slug) return i; return -1; };
    return ix;
  }

  /* ---------------------------------------------------------------- routes
     view = {type:"home"} | {type:"products"} | {type:"category", c, s} | {type:"product", i} | {type:"page", key} */
  function routePath(v, ix) {
    switch (v.type) {
      case "products": return "products/";
      case "category": var c = ix.cats[v.c]; return "category/" + c.slug + "/" + (v.s >= 0 && c.subs[v.s] ? c.subs[v.s].slug + "/" : "");
      case "product": return "product/" + ix.products[v.i].slug + "/";
      case "page": return PAGES[v.key].path;
      default: return "";
    }
  }
  function routeHash(v, ix) {
    switch (v.type) {
      case "products": return "#products";
      case "category": var c = ix.cats[v.c]; return "#/category/" + c.slug + (v.s >= 0 && c.subs[v.s] ? "/" + c.subs[v.s].slug : "");
      case "product": return "#/product/" + ix.products[v.i].slug;
      case "page": return PAGES[v.key].hash;
      default: return "#home";
    }
  }
  function parseHash(h) {
    h = h || "";
    var m = /^#\/product\/([^\/?#]+)/.exec(h);
    if (m) return { type: "product", slug: decodeURIComponent(m[1]) };
    m = /^#\/category\/([^\/?#]+)(?:\/([^\/?#]+))?/.exec(h);
    if (m) return { type: "category", cat: decodeURIComponent(m[1]), sub: m[2] ? decodeURIComponent(m[2]) : "" };
    for (var k in PAGES) if (PAGES[k].hash === h) return { type: "page", key: k };
    if (h === "#products") return { type: "products" };
    return null;
  }

  /* ---------------------------------------------------------------- text helpers */
  function clip(s, max) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    if (s.length <= max) return s;
    var c = s.slice(0, max - 1), i = c.lastIndexOf(" ");
    if (i > max * 0.6) c = c.slice(0, i);
    return c.replace(/[\s,;:\/(–\-]+$/, "") + "…";
  }
  function generic(v) { return !v || /^as per\b|^custom sizes/i.test(String(v).trim()); }
  function lowerFirst(s) { s = String(s || ""); return /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  function pickTitle(cands, max) {
    for (var i = 0; i < cands.length; i++) if (cands[i].length <= max) return cands[i];
    return clip(cands[cands.length - 1], max);
  }
  function abs(site, rel) { return /^https?:\/\//i.test(rel) ? rel : site + String(rel || "").replace(/^\.?\//, ""); }

  function productInfo(i, env) {
    var p = env.ix.products[i], c = env.ix.cats[p.c], s = c.subs[p.s], d = env.det(p.n) || {};
    var facts = [];
    if (!generic(d.std)) facts.push("Standard: " + d.std);
    if (!generic(d.size)) facts.push("Size: " + d.size);
    var use = d.use ? String(d.use).split(/ · Grade suits:/)[0] : "";
    return { p: p, cat: c, sub: s, d: d, facts: facts, use: use };
  }

  /* ---------------------------------------------------------------- describe(): metadata for one view */
  function describe(v, env) {
    var ix = env.ix, site = env.site, crumbs = [{ name: "Home", path: "" }], m = {};
    var home = { type: "website", image: "images/logo.png" };
    switch (v.type) {
      case "product": {
        var f = productInfo(v.i, env), n = f.p.n;
        crumbs.push({ name: "Products", path: "products/" }, { name: f.cat.name, path: routePath({ type: "category", c: f.p.c, s: -1 }, ix) },
          { name: f.sub.name, path: routePath({ type: "category", c: f.p.c, s: f.p.s }, ix) }, { name: n, path: routePath(v, ix) });
        var bits = [n + "."].concat(f.facts.map(function (x) { return x + "."; }));
        bits.push("Manufacturer, supplier & exporter, Ankleshwar, Gujarat. Ready stock, MTC 3.1. Get a quote.");
        if (f.use) bits.push("Used in " + lowerFirst(f.use) + ".");
        m = {
          title: pickTitle([n + " – Supplier & Exporter | " + BRAND, n + " | " + BRAND, n], 78),
          description: clip(bits.join(" "), 158), type: "product",
          image: (env.imageFor && env.imageFor(v.i)) || home.image
        };
        break;
      }
      case "category": {
        var c = ix.cats[v.c], s = v.s >= 0 ? c.subs[v.s] : null;
        crumbs.push({ name: "Products", path: "products/" }, { name: c.name, path: routePath({ type: "category", c: v.c, s: -1 }, ix) });
        if (s) crumbs.push({ name: s.name, path: routePath(v, ix) });
        var names = (s ? s.products : c.products).slice(0, 4).map(function (i) { return ix.products[i].n.replace(/\s*\([^)]*\)\s*/g, " ").trim(); });
        var lead = s ? s.name + " (" + c.name + ")" : c.name;
        m = {
          title: pickTitle(s ? [s.name + " – " + c.name + " | " + BRAND, s.name + " | " + BRAND, s.name] : [c.name + " – Manufacturer & Exporter, Gujarat | " + BRAND, c.name + " – Supplier & Exporter | " + BRAND, c.name + " | " + BRAND, c.name], 78),
          description: clip(lead + " manufacturer, bulk & retail supplier and exporter, Ankleshwar, Gujarat: " + names.join(", ") + " and more. Ready stock, EN 10204 3.1 MTC. Get a quote.", 158),
          type: "website", image: home.image
        };
        break;
      }
      case "products":
        crumbs.push({ name: "Products", path: "products/" });
        m = {
          title: "All Products: Pipes, Fittings, Flanges, Valves, Sheets & Fasteners | " + BRAND,
          description: clip("Browse " + ix.products.length + " products in " + ix.cats.length + " categories: " + ix.cats.slice(0, 6).map(function (c) { return c.name; }).join(", ") + " and more. Request a quote for your grade, size and standard.", 158),
          type: "website", image: home.image
        };
        m.title = pickTitle(["All Products: Pipes, Fittings, Flanges & Valves | " + BRAND, "All Products | " + BRAND], 78);
        break;
      case "page": {
        var pg = PAGES[v.key];
        crumbs.push({ name: pg.name, path: pg.path });
        m = { title: pickTitle([pg.title + " | " + BRAND, pg.title], 78), description: clip(pg.desc, 158), type: "website", image: home.image };
        break;
      }
      default:
        m = { title: HOME.title, description: clip(HOME.desc, 158), type: "website", image: home.image };
    }
    m.path = routePath(v, ix);
    m.hash = routeHash(v, ix);
    m.url = site + m.path;
    m.imageUrl = abs(site, m.image);
    m.crumbs = crumbs;
    m.view = v;
    m.graph = graph(v, m, env);
    return m;
  }

  /* ---------------------------------------------------------------- JSON-LD */
  function organization(env) {
    var site = env.site, b = env.biz || {}, ix = env.ix;
    var phone = "+" + String(b.phone || "919712537663").replace(/\D/g, "");
    var buyers = b.buyers || {};
    var who = ["B2B", "B2C", "Export"].map(function (k) { return buyers[k] ? (buyers[k].label.replace(/ \/ .*/, "") + " buyers (" + buyers[k].who.toLowerCase() + ")") : ""; }).filter(Boolean);
    var org = {
      "@type": "Organization", "@id": site + "#organization",
      name: b.company || BRAND, alternateName: "Jindal Steel & Pipes", url: site,
      logo: { "@type": "ImageObject", url: site + "images/logo.png" }, image: site + "images/logo.png",
      description: "Manufacturer, bulk and retail supplier, importer, stock holder and global exporter of stainless steel, mild steel, carbon steel, alloy steel and GI pipes, fittings, flanges, valves, expansion bellows, dairy fittings, sheets, plates, bars and fasteners from GIDC Ankleshwar, Gujarat, to ASTM / ASME and IS standards with EN 10204 3.1 MTC. We serve B2B / bulk project buyers, B2C / retail and workshop buyers, and export customers" + (who.length ? ": " + who.join("; ") : "") + ". Custom sizes and grades are supplied against your drawing or requirement.",
      address: { "@type": "PostalAddress", streetAddress: "Plot No. 307, 308 to 311, Nr. Ramdev Chokdi, GIDC", addressLocality: "Ankleshwar", addressRegion: "Gujarat", postalCode: "393002", addressCountry: "IN" },
      telephone: phone, email: b.email || "jindalpipefitting@gmail.com",
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: phone, email: b.email || "jindalpipefitting@gmail.com", areaServed: ["IN", "Worldwide"] }],
      areaServed: ["India", "United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "United States", "Europe", "Worldwide"],
      knowsAbout: ix.cats.map(function (c) { return c.name; }).concat(["ASTM / ASME standards", "IS standards", "EN 10204 3.1 MTC", "Export of pipes, flanges and valves"])
    };
    org.hasOfferCatalog = {
      "@type": "OfferCatalog", name: "Product range",
      itemListElement: ix.cats.map(function (c, ci) { return { "@type": "OfferCatalog", name: c.name, url: site + routePath({ type: "category", c: ci, s: -1 }, ix) }; })
    };
    return org;
  }

  function breadcrumb(m, site) {
    return {
      "@type": "BreadcrumbList", "@id": m.url + "#breadcrumb",
      itemListElement: m.crumbs.map(function (c, i) { return { "@type": "ListItem", position: i + 1, name: c.name, item: site + c.path }; })
    };
  }

  function graph(v, m, env) {
    var site = env.site, ix = env.ix, g = [organization(env)];
    g.push({ "@type": "WebSite", "@id": site + "#website", url: site, name: BRAND, inLanguage: "en-IN", publisher: { "@id": site + "#organization" } });
    var page = { "@id": m.url + "#webpage", url: m.url, name: m.title, description: m.description, inLanguage: "en-IN", isPartOf: { "@id": site + "#website" }, about: { "@id": site + "#organization" } };

    if (v.type === "product") {
      var f = productInfo(v.i, env), d = f.d, props = [];
      if (!generic(d.mat)) props.push(["Material / grade", d.mat]);
      if (!generic(d.std)) props.push(["Standard", d.std]);
      if (!generic(d.size)) props.push(["Size range", d.size]);
      if (f.use) props.push(["Applications", f.use]);
      /* Deliberately "Thing", not "Product": Google's Product snippets require offers (price), review or
         aggregateRating, and this is a quote-only catalogue with none of those. Typing it as Product
         raised the Search Console critical issue "Either 'offers', 'review' or 'aggregateRating' should be
         specified". Switch back to "Product" only once real, verifiable prices or reviews are added. */
      var prod = {
        "@type": "Thing", "@id": m.url + "#product", name: f.p.n, url: m.url,
        description: clip([d.feat, f.use ? "Applications: " + f.use + "." : ""].filter(Boolean).join(". ").replace(/\.\./g, "."), 480) || f.p.n,
        category: f.cat.name + " > " + f.sub.name,
        image: [m.imageUrl],
        mainEntityOfPage: { "@id": m.url + "#webpage" }
      };
      if (!generic(d.mat)) prod.material = d.mat;
      if (props.length) prod.additionalProperty = props.map(function (x) { return { "@type": "PropertyValue", name: x[0], value: x[1] }; });
      page["@type"] = "ItemPage"; page.mainEntity = { "@id": prod["@id"] };
      g.push(page, prod);
    } else if (v.type === "category" || v.type === "products") {
      var list, label;
      if (v.type === "products") { list = ix.cats.map(function (c, ci) { return { name: c.name, url: site + routePath({ type: "category", c: ci, s: -1 }, ix) }; }); label = "Product categories"; }
      else {
        var cc = ix.cats[v.c], ss = v.s >= 0 ? cc.subs[v.s] : null;
        list = (ss ? ss.products : cc.products).map(function (i) { return { name: ix.products[i].n, url: site + routePath({ type: "product", i: i }, ix) }; });
        label = ss ? ss.name : cc.name;
      }
      page["@type"] = "CollectionPage";
      page.mainEntity = {
        "@type": "ItemList", name: label, numberOfItems: list.length,
        itemListElement: list.slice(0, 100).map(function (x, k) { return { "@type": "ListItem", position: k + 1, url: x.url, name: x.name }; })
      };
      g.push(page);
    } else if (v.type === "page") {
      if (v.key === "calculator") {
        page["@type"] = ["WebPage"]; g.push(page, { "@type": "WebApplication", "@id": m.url + "#app", name: "Metal Weight Calculator", url: m.url, applicationCategory: "BusinessApplication", operatingSystem: "Any", description: PAGES.calculator.desc, publisher: { "@id": site + "#organization" } });
      } else if (v.key === "about") { page["@type"] = "AboutPage"; g.push(page); }
      else if (v.key === "technical") {
        page["@type"] = "CollectionPage";
        var TI = env.TI || {}, parts = Object.keys(TI).map(function (k) {
          var img = { "@type": "ImageObject", name: TI[k][0], contentUrl: abs(site, TI[k][1].replace(/\.webp$/, ".jpg")) };
          var lead = env.TSUM && env.TSUM.lead && env.TSUM.lead(k);
          if (lead) img.description = lead;
          return img;
        });
        if (parts.length) page.hasPart = parts;
        g.push(page);
      } else { page["@type"] = "WebPage"; g.push(page); }
    } else {
      page["@type"] = "WebPage";
      g.push(page, {
        "@type": "ItemList", "@id": site + "#categories", name: "Product categories",
        itemListElement: ix.cats.map(function (c, ci) { return { "@type": "ListItem", position: ci + 1, name: c.name, url: site + routePath({ type: "category", c: ci, s: -1 }, ix) }; })
      });
    }
    if (m.crumbs.length > 1) g.push(breadcrumb(m, site));
    return g;
  }

  function ldString(g) {
    return JSON.stringify({ "@context": "https://schema.org", "@graph": g })
      .replace(/</g, "\\u003c").replace(new RegExp("\\u2028", "g"), "\\u2028").replace(new RegExp("\\u2029", "g"), "\\u2029");
  }

  /* ---------------------------------------------------------------- <head> tags
     Returns descriptors [{tag, attrs}] so the same list can be written as HTML (build) or applied to the DOM (browser).
     Every managed tag carries data-seo so it can be found and replaced. */
  function headTags(m, env, opts) {
    opts = opts || {};
    var robots = opts.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";
    var t = [];
    var meta = function (k, key, val, content) { var a = {}; a[k] = key; a.content = content; a["data-seo"] = ""; t.push({ tag: "meta", attrs: a }); };
    meta("name", "description", 0, m.description);
    meta("name", "robots", 0, robots);
    t.push({ tag: "link", attrs: { rel: "canonical", href: m.url, "data-seo": "" } });
    meta("property", "og:type", 0, m.type);
    meta("property", "og:site_name", 0, BRAND);
    meta("property", "og:locale", 0, LOCALE);
    meta("property", "og:title", 0, m.title);
    meta("property", "og:description", 0, m.description);
    meta("property", "og:url", 0, m.url);
    meta("property", "og:image", 0, m.imageUrl);
    meta("property", "og:image:alt", 0, m.view && m.view.type === "product" ? m.crumbs[m.crumbs.length - 1].name : BRAND + " logo");
    meta("name", "twitter:card", 0, "summary");
    meta("name", "twitter:title", 0, m.title);
    meta("name", "twitter:description", 0, m.description);
    meta("name", "twitter:image", 0, m.imageUrl);
    return t;
  }

  return {
    BRAND: BRAND, PAGES: PAGES, HOME: HOME,
    slugify: slugify, buildIndex: buildIndex, routePath: routePath, routeHash: routeHash, parseHash: parseHash,
    describe: describe, headTags: headTags, ldString: ldString, organization: organization,
    clip: clip, generic: generic, abs: abs, productInfo: productInfo
  };
});
