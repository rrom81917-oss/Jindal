/* ==========================================================================
   assets.js  -  image reliability + loading polish. Loaded first (in <head>).
   - __A.img(src): serves .webp when the browser supports it AND a twin exists
     (list comes from webp-manifest.js), otherwise the original .jpg.
   - Global image error fallback: .webp -> .jpg once, then a clean placeholder.
     No broken-image icon is ever shown.
   - Shimmer while an image loads, fade-in when it arrives.
   - __A.bg(el): lazy, safe loader for CSS background slides (hero).
   - __A.pulse(ids): small "value updated" animation (calculator).
   ========================================================================== */
(function () {
  "use strict";
  var ok = false;
  try { ok = document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp") === 0; } catch (e) {}
  var set = window.__WEBP || { has: function () { return false; } };

  var PH = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><rect width="160" height="120" fill="#e8edf2"/>' +
    '<g fill="none" stroke="#8795a3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="46" y="34" width="68" height="52" rx="6"/>' +
    '<circle cx="64" cy="52" r="6"/><path d="m50 80 20-18 14 12 10-8 16 14"/></g></svg>');

  function img(s) {
    if (!ok || typeof s !== "string") return s;
    var m = /^(\/?images\/)([^\/?#]+)\.jpe?g$/i.exec(s);
    return m && set.has(m[2]) ? m[1] + m[2] + ".webp" : s;
  }

  /* ---- broken image fallback (capture phase: error events do not bubble) ---- */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG") return;
    var s = t.getAttribute("src") || "";
    if (/\.webp(\?|$)/i.test(s) && !t.dataset.fb) { t.dataset.fb = "1"; t.src = s.replace(/\.webp/i, ".jpg"); return; }
    if (t.dataset.ph || s.indexOf("data:") === 0) { t.classList.remove("img-wait"); return; }
    t.dataset.ph = "1"; t.classList.remove("img-wait"); t.classList.add("img-broken");
    t.removeAttribute("srcset"); t.src = PH;
    if (!t.alt) t.alt = "Image not available";
  }, true);
  document.addEventListener("load", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG") { t.classList.remove("img-wait"); t.classList.add("ld"); }
  }, true);

  /* ---- shimmer for images that have not arrived yet ---- */
  function mark(n) {
    if (n.nodeType !== 1) return;
    var list = n.tagName === "IMG" ? [n] : n.getElementsByTagName("img");
    for (var i = 0; i < list.length; i++) {
      var im = list[i];
      if (im.getAttribute("src") && !im.complete && !im.classList.contains("ld")) im.classList.add("img-wait");
    }
  }
  function watch() {
    if (!window.MutationObserver) return;
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) mark(ms[i].addedNodes[j]);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  watch();

  /* ---- CSS background loader (hero slides): paints only once the file is really there ---- */
  function bg(el) {
    if (!el || !el.dataset || !el.dataset.bg) return;
    var u = el.dataset.bg; delete el.dataset.bg;
    var im = new Image(), tried = false;
    im.onload = function () { el.style.backgroundImage = "url('" + im.src + "')"; el.classList.add("hs-ok"); };
    im.onerror = function () {
      if (!tried && /\.webp(\?|$)/i.test(u)) { tried = true; im.src = u.replace(/\.webp/i, ".jpg"); return; }
      el.classList.add("hs-fail");
    };
    im.src = u;
  }

  /* ---- retrigger a CSS "value changed" animation ---- */
  function pulse(ids) {
    ids.forEach(function (id) {
      var e = document.getElementById(id);
      if (!e) return;
      e.classList.remove("val-upd"); void e.offsetWidth; e.classList.add("val-upd");
    });
  }

  /* ---- an unexpected error must never leave the UI in a "loading" state ---- */
  window.addEventListener("error", function (e) {
    if (e && e.target && e.target !== window) return;
    document.body && document.body.classList.remove("is-busy");
    [].forEach.call(document.querySelectorAll(".zm-loading,.is-loading-more"), function (x) { x.classList.remove("zm-loading", "is-loading-more"); });
  });

  window.__A = { img: img, bg: bg, pulse: pulse, PH: PH, webp: ok };
})();
