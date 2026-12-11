/* ==========================================================================
   seo.js - run-time SEO for the single-page catalogue.
   Loaded BEFORE app.js (app.js calls window.SEO from route(), the category clicks and the pop-ups).

   Every time the visitor (or a crawler that runs JavaScript) changes view - home, a category, a
   sub-category, a product, the Technical Catalogue, the calculator... - this file updates:
     <title>, meta description, robots, canonical, Open Graph and Twitter tags,
     and the JSON-LD block (#seo-jsonld): Organization, WebSite, BreadcrumbList,
     CollectionPage + ItemList (categories) or Product (products).
   The text itself comes from seo-core.js, the same file the build uses to prerender pages.

   Hash routes:   #/product/<slug>   #/category/<cat>[/<sub>]   #products   #home
                  #technical  #calculator  #about  #quality  #industries  #projects
   Canonical URL of each view is the real prerendered path (/product/<slug>/ ...), because search
   engines ignore #fragments.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.SEOCore;
  if (!C) return;
  var doc = document, ix = null, ixKey = "", siteUrl = "", skip = false;
  var openKey = null, lastBase = { type: "home" }, baseHash = "", noindex = null;

  doc.documentElement.classList.add("js");

  /* ---------- site URL: <meta name="seo-site"> written by the build; falls back to where the page is served */
  function site() {
    if (siteUrl) return siteUrl;
    var m = doc.querySelector('meta[name="seo-site"]'), v = m && m.getAttribute("content");
    if (!v || !/^https?:\/\//i.test(v)) v = location.href.replace(/[#?].*$/, "").replace(/[^\/]*$/, "");
    siteUrl = v.replace(/\/*$/, "/");
    return siteUrl;
  }

  /* ---------- slug index (rebuilt when the catalogue changes, e.g. after an admin edit) */
  function index() {
    var key = P.length + "\u0001" + (P.length ? P[0].n + "\u0001" + P[P.length - 1].n : "");
    if (!ix || key !== ixKey) { ix = C.buildIndex(D, P); ixKey = key; }
    return ix;
  }

  /* ---------- environment handed to seo-core */
  function imageFor(i) {
    try {
      var p = P[i], m = /<img[^>]+src="([^"]+)"/.exec(TH(icn(p.n, p.c), p.n) || "");
      if (!m || /^data:/i.test(m[1])) return "";
      return m[1].replace(/\.webp(\?|$)/i, ".jpg$1");
    } catch (e) { return ""; }
  }
  function env() {
    return {
      site: site(), ix: index(), det: det, imageFor: imageFor,
      biz: typeof BIZ !== "undefined" ? BIZ : null,      /* const globals are not window properties */
      TI: typeof TI !== "undefined" ? TI : null, TSUM: window.TSUM
    };
  }

  /* ---------- write tags into <head> */
  function upsert(d) {
    var a = d.attrs, sel = d.tag === "link" ? 'link[rel="' + a.rel + '"]' : a.name ? 'meta[name="' + a.name + '"]' : 'meta[property="' + a.property + '"]';
    var el = doc.head.querySelector(sel);
    if (!el) { el = doc.createElement(d.tag); doc.head.appendChild(el); }
    for (var k in a) el.setAttribute(k, a[k]);
  }
  function jsonLd() {
    var el = doc.getElementById("seo-jsonld");
    if (!el) { el = doc.createElement("script"); el.type = "application/ld+json"; el.id = "seo-jsonld"; doc.head.appendChild(el); }
    return el;
  }
  function isNoindex() {
    if (noindex === null) { var r = doc.head.querySelector('meta[name="robots"]'); noindex = !!(r && /noindex/i.test(r.getAttribute("content") || "")); }
    return noindex;
  }
  function dropStatic() { var s = doc.getElementById("seo-static"); if (s && s.parentNode) s.parentNode.removeChild(s); }

  /* footer category links: the build writes them into the HTML; this fills them in dev / unprerendered pages */
  function fillCats() {
    var n = doc.getElementById("seoCats");
    if (!n || n.children.length) return;
    var i = index();
    n.innerHTML = i.cats.map(function (c, ci) {
      var v = { type: "category", c: ci, s: -1 };
      return '<a href="' + C.routePath(v, i) + '" data-h="' + C.routeHash(v, i) + '">' + c.name.replace(/&/g, "&amp;") + "</a>";
    }).join("");
  }

  /* view: {type:"home"|"products"} | {type:"category",c,s} | {type:"product",i} | {type:"page",key}
     opts.url: also rewrite the address bar hash to the clean slug form (used for old #item-N links) */
  function sync(v, opts) {
    var m = null;
    try {
      var e = env();
      m = C.describe(v, e);
      doc.title = m.title;
      C.headTags(m, e, { noindex: isNoindex() }).forEach(upsert);
      jsonLd().textContent = C.ldString(m.graph);
      if (v.type !== "page") { lastBase = v; baseHash = location.hash; }
      if (opts && opts.url && m.hash && location.hash !== m.hash) {
        history.replaceState(history.state, "", location.pathname + location.search + m.hash);
        baseHash = m.hash;
      }
      dropStatic();
      fillCats();
    } catch (err) { if (window.console) console.warn("[seo]", err); }
    return m;
  }

  /* ---------- API used by app.js */
  window.SEO = {
    sync: sync,
    invalidate: function () { ix = null; },
    parseHash: C.parseHash,
    productIndex: function (slug) { var i = index().bySlug[slug]; return i == null ? -1 : i; },
    catIndex: function (slug) { return index().catIndex(slug); },
    subIndex: function (c, slug) { return index().subIndex(c, slug); },
    hashFor: function (i) { return index().products[i] ? C.routeHash({ type: "product", i: i }, index()) : "#products"; },
    pathFor: function (i) { return index().products[i] ? C.routePath({ type: "product", i: i }, index()) : ""; },
    /* absolute canonical URL, used for share links in the RFQ message */
    urlFor: function (i) { return site() + this.pathFor(i); },
    takeSkip: function () { var s = skip; skip = false; return s; },

    /* a category / sub-category was chosen with a click: put it in the URL (hash route) */
    pick: function (c, s, scroll) {
      var v = c >= 0 ? { type: "category", c: c, s: s } : { type: "products" };
      var h = C.routeHash(v, index());
      if (location.hash === h) {
        sync(v);
        if (scroll) { var pr = doc.getElementById("products"); if (pr) pr.scrollIntoView({ behavior: "smooth" }); }
        return true;
      }
      skip = !scroll;
      location.hash = h;          /* hashchange -> route() renders, scrolls (if asked) and calls sync() */
      return true;
    },

    /* pop-up pages (Technical Catalogue, calculator, About ...) */
    popupByHash: function (h) {
      for (var k in C.PAGES) if (C.PAGES[k].hash === h) { this.popup(k); return; }
    },
    popup: function (key) {
      if (key) {
        if (!openKey) { baseHash = location.hash && !/^#(technical|calculator|about|quality|industries|projects)$/.test(location.hash) ? location.hash : baseHash; }
        openKey = key;
        sync({ type: "page", key: key });
        try { history.replaceState(history.state, "", location.pathname + location.search + C.PAGES[key].hash); } catch (e) {}
      } else if (openKey) {
        openKey = null;
        try { history.replaceState(history.state, "", location.pathname + location.search + baseHash); } catch (e) {}
        sync(lastBase);
      }
    }
  };
})();
