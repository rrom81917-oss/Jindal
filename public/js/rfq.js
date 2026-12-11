/* ==========================================================================
   rfq.js  -  Multi-item RFQ, product WhatsApp inquiry, availability / MOQ
   guidance, technical charts, spec sheets and MTC requests.

   Works on top of app.js (same enq[] list and SP{} spec store), so the old
   Enquiry flow, PDF quotation, hero buttons and admin tools keep working.
   Loaded AFTER app.js and BEFORE showcase.js. Settings live in business-config.js.
   ========================================================================== */
(function () {
  "use strict";
  var B = BIZ, KEY = "jsp_rfq_v1";
  var st = { buyer: B.defaultBuyer, chosen: false, dest: "", ref: "" };
  var el = function (id) { return document.getElementById(id); };

  /* ---------- helpers ---------- */
  function hay(n) {
    var k = PI[n];
    if (k == null) return n;
    var p = P[k];
    return D[p.c][0] + " | " + D[p.c][2][p.s][0] + " | " + n;
  }
  function kind(n) {
    if (B.stockOverride[n] && B.stockKinds[B.stockOverride[n]]) return B.stockOverride[n];
    var h = hay(n);
    for (var i = 0; i < B.stockRules.length; i++) if (B.stockRules[i][1].test(h)) return B.stockRules[i][0];
    return "ready";
  }
  function info(n) { var k = kind(n), o = B.stockKinds[k]; return { key: k, label: o.label, tip: o.tip }; }
  function moq(n, b) { return B.moq[kind(n)][b]; }
  function badge(n) { var i = info(n); return '<span class="bd ' + i.key + '" title="' + esc(i.tip) + '">' + esc(i.label) + "</span>"; }
  function buyerBadge(b) { return '<span class="bd by ' + esc(b) + '">' + esc(B.buyers[b] ? B.buyers[b].short : b) + "</span>"; }
  function mtcLabel(v) { for (var i = 0; i < B.mtc.length; i++) if (B.mtc[i][0] === v && v !== "none") return B.mtc[i][1]; return ""; }
  function ensureRef() {
    if (!st.ref) {
      var d = new Date();
      st.ref = "RFQ-" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    }
    return st.ref;
  }
  function anyExport() { return st.buyer === "Export" || enq.some(function (n) { return (SP[n] || {}).buyer === "Export"; }); }
  function openWaText(t) { window.open("https://wa.me/" + B.phone + "?text=" + encodeURIComponent(t), "_blank", "noopener"); }
  function slug(s) { return String(s).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60); }

  /* ---------- persistence (cart survives reload) ---------- */
  function save() {
    if (!enq.length) st.ref = "";
    try { localStorage.setItem(KEY, JSON.stringify({ enq: enq, SP: SP, buyer: st.buyer, chosen: st.chosen, dest: st.dest, ref: st.ref })); } catch (e) {}
  }
  function load() {
    try {
      var j = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!j) return;
      (j.enq || []).forEach(function (n) {
        if (PI[n] != null && enq.indexOf(n) < 0) { enq.push(n); if (j.SP && j.SP[n]) SP[n] = j.SP[n]; }
      });
      if (B.buyers[j.buyer]) st.buyer = j.buyer;
      st.chosen = !!j.chosen; st.dest = j.dest || ""; st.ref = enq.length ? (j.ref || "") : "";
    } catch (e) {}
  }

  /* ---------- toast ---------- */
  var tt;
  function toast(m) {
    var t = el("rqToast");
    if (!t) { t = document.createElement("div"); t.id = "rqToast"; t.className = "rq-toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = m; t.classList.add("on"); clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove("on"); }, 2600);
    var b = el("enqBtn"); if (b) { b.classList.remove("rq-pulse"); void b.offsetWidth; b.classList.add("rq-pulse"); }
  }

  /* ---------- product card / detail fragments (called from app.js templates) ---------- */
  function cardInfo(p) {
    var n = p.n, k = kind(n), m = B.moq[k];
    return '<div class="rq-tags">' + badge(n) + "</div>" +
      '<p class="rq-moq"><b>MOQ:</b> <span><i>Retail</i> ' + esc(m.B2C) + "</span> <span><i>Bulk</i> " + esc(m.B2B) + "</span> <span><i>Export</i> " + esc(m.Export) + "</span></p>";
  }
  function cardBtns(k) {
    return '<button class="btn sm wa" type="button" data-act="wa" data-i="' + k + '">WhatsApp Price &amp; Specs</button>';
  }
  function detailInfo(n, i) {
    var o = info(n);
    return '<div class="rq-panel"><div class="rq-tags">' + badge(n) + '</div><p class="note">' + esc(o.tip) + "</p>" +
      '<div class="rq-buy">' + Object.keys(B.buyers).map(function (b) {
        var x = B.buyers[b];
        return '<div class="rq-bc ' + b + '"><b>' + esc(x.label) + "</b><small>" + esc(x.who) + "</small><span>" + esc(moq(n, b)) +
          '</span><button class="btn sm out" type="button" data-act="rfq:' + b + '" data-i="' + i + '">Start RFQ as ' + esc(x.short) + "</button></div>";
      }).join("") + "</div></div>";
  }
  function detailTools(i) {
    return '<div class="row rq-docs"><button class="btn sm out" type="button" data-act="ssPdf" data-i="' + i + '">Download Spec Sheet (PDF)</button>' +
      '<button class="btn sm out" type="button" data-act="ssPrint" data-i="' + i + '">Print Spec Sheet</button>' +
      '<button class="btn sm out" type="button" data-act="mtc" data-i="' + i + '">Request MTC</button>' +
      '<button class="btn sm out" type="button" data-act="charts" data-i="' + i + '">Technical Charts</button></div>';
  }
  function chartKeys(n) {
    var h = hay(n), out = [];
    B.chartRules.forEach(function (r) {
      if (r[0].test(h)) r[1].forEach(function (k) { if (typeof TI !== "undefined" && TI[k] && out.indexOf(k) < 0) out.push(k); });
    });
    return out.slice(0, 6);
  }
  /* soFar = detail html already built, used to skip charts the page already shows */
  function charts(n, soFar) {
    var ks = chartKeys(n).filter(function (k) { return !soFar || soFar.indexOf(TI[k][1]) < 0; });
    if (!ks.length) return '<div id="rqCharts"></div>';
    return '<div class="dsec" id="rqCharts"><h2>Technical charts</h2><p class="note">Tap a chart to zoom. Full set is in the <a href="#technical">Technical Catalogue</a>.</p><div class="rq-charts">' +
      ks.map(function (k) {
        var t = TI[k];
        return '<figure><img class="tbi" src="' + esc(t[1]) + '" alt="' + esc(t[0]) + '" data-t="' + esc(t[0]) + '" loading="lazy"><figcaption>' + esc(t[0]) + "</figcaption>" + (window.TSUM ? TSUM.html(k, { table: false }) : "") + "</figure>";
      }).join("") + "</div></div>";
  }

  /* ---------- WhatsApp: price and specs for one product ---------- */
  function waText(n) {
    var k = PI[n], p = P[k], c = D[p.c], s = c[2][p.s], d = det(n), o = info(n), sel = sp(n);
    var L = ["Hello " + B.company + ",", "I would like price and specs for:", "",
      "Product: " + n, "Category: " + c[0] + " > " + s[0], "Material / Grade: " + d.mat, "Standard: " + d.std,
      "Size range: " + d.size, "Availability: " + o.label];
    if (sel.length) { L.push("", "My requirement:"); sel.forEach(function (x) { L.push("- " + x); }); }
    else { L.push("", "My requirement (grade, size, quantity):"); if (st.chosen) L.push("Buyer type: " + st.buyer); }
    L.push("", "Link: " + (window.SEO ? SEO.urlFor(k) : location.origin + location.pathname + "#item-" + k), "", "Please share price, MOQ, lead time and MTC availability.");
    return L.join("\n");
  }
  function openWA(n) { openWaText(waText(n)); }

  /* ---------- RFQ message, CSV, drawer ---------- */
  function itemLines(n, i) {
    var k = PI[n], p = P[k], c = D[p.c], s = c[2][p.s], x = SP[n] || {}, L = [], a = [], b = [];
    L.push((i + 1) + ") " + n);
    L.push("   Category: " + c[0] + " > " + s[0]);
    if (x.grade) a.push("Grade: " + x.grade);
    if (x.size) a.push("Size: " + x.size);
    if (x.sch) a.push("Sch / Thk / Class: " + x.sch);
    if (a.length) L.push("   " + a.join(" | "));
    if (x.qty) b.push("Qty: " + x.qty + " " + x.unit);
    b.push("Buyer type: " + (x.buyer || st.buyer));
    if (mtcLabel(x.mtc)) b.push("MTC: " + mtcLabel(x.mtc));
    L.push("   " + b.join(" | "));
    if (x.note) L.push("   Note: " + x.note);
    L.push("   Availability: " + info(n).label);
    return L;
  }
  function types() {
    var t = [];
    enq.forEach(function (n) { var b = (SP[n] || {}).buyer || st.buyer; if (t.indexOf(b) < 0) t.push(b); });
    return t.length ? t : [st.buyer];
  }
  function text() {
    var v = function (id) { var e = el(id); return (e && e.value.trim()) || "-"; };
    var L = ["REQUEST FOR QUOTATION (RFQ) - " + B.company, "Ref: " + ensureRef() + " | Date: " + new Date().toLocaleDateString("en-GB"), "",
      "Name: " + v("n"), "Mobile: " + v("mo"), "Company / City: " + v("ci"), "Buyer type: " + types().join(", ")];
    if (anyExport() || st.dest) L.push("Export destination (country / port): " + (st.dest || "-"));
    L.push("", "ITEMS (" + enq.length + ")");
    if (!enq.length) L.push("-");
    enq.forEach(function (n, i) { if (PI[n] != null) L = L.concat(itemLines(n, i)); });
    var d = el("d"); d = d && d.value.trim();
    if (d) L.push("", "Additional requirement: " + d);
    L.push("", "Please share best price, availability / lead time, MOQ and payment terms.");
    return L.join("\n");
  }
  function csv() {
    var r = [["RFQ Ref", "Product", "Category", "Sub-category", "Grade", "Size", "Schedule / Thickness / Class", "Quantity", "Unit", "Buyer type", "MTC", "Availability", "Note"]];
    enq.forEach(function (n) {
      var k = PI[n]; if (k == null) return;
      var p = P[k], x = SP[n] || {};
      r.push([ensureRef(), n, D[p.c][0], D[p.c][2][p.s][0], x.grade || "", x.size || "", x.sch || "", x.qty || "", x.qty ? x.unit : "", x.buyer || st.buyer, mtcLabel(x.mtc), info(n).label, x.note || ""]);
    });
    return "\ufeff" + r.map(function (row) { return row.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
  }
  function downloadCsv() {
    if (!enq.length) return;
    dlPDF(new Blob([csv()], { type: "text/csv;charset=utf-8" }), "Jindal-" + ensureRef() + ".csv");
  }
  function list() {
    if (!enq.length) return '<i class="rq-empty">Your RFQ is empty. Tap "+ Add to RFQ" on any product, set grade, size and quantity, then send it from here.</i>';
    return enq.map(function (n, i) {
      var x = SP[n] || {}, m = mtcLabel(x.mtc), l = [];
      if (x.grade) l.push(x.grade); if (x.size) l.push("Size " + x.size); if (x.sch) l.push(x.sch); if (x.qty) l.push(x.qty + " " + x.unit);
      return '<div class="rq-it"><div class="rq-ith"><b>' + (i + 1) + ". " + esc(n) + '</b><span><button type="button" class="ed" data-ed="' + i + '" aria-label="Edit ' + esc(n) + '">✎</button><button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(n) + '">✕</button></span></div>' +
        '<div class="rq-tags">' + buyerBadge(x.buyer || st.buyer) + badge(n) + (m ? '<span class="bd mt">MTC ' + esc(m) + "</span>" : "") + "</div>" +
        (l.length ? "<small>" + esc(l.join(" · ")) + "</small>" : '<small class="rq-warn">Add grade, size and quantity (tap ✎)</small>') +
        (x.note ? "<small>Note: " + esc(x.note) + "</small>" : "") + "</div>";
    }).join("");
  }
  function drawList() {
    el("el").innerHTML = list();
    var has = enq.length > 0;
    ["sq", "wa", "em2", "cpy", "rfqCsv", "rfqClr"].forEach(function (id) { var e = el(id); if (e) e.style.display = has ? "" : "none"; });
    var c = el("rfqCount"); if (c) c.textContent = enq.length + (enq.length === 1 ? " item" : " items");
    var sg = el("rfqSeg"); if (sg) [].forEach.call(sg.children, function (b) { b.classList.toggle("on", b.dataset.b === st.buyer); b.setAttribute("aria-pressed", b.dataset.b === st.buyer); });
    var g = el("rfqMoq"); if (g) g.textContent = B.buyers[st.buyer].who + ". " + B.moq.ready[st.buyer];
    var w = el("rfqDestWrap"); if (w) w.hidden = !anyExport();
    var dd = el("rfqDest"); if (dd && dd !== document.activeElement) dd.value = st.dest;
    updWA();
    var big = el("rfqBig"); if (big) big.hidden = encodeURIComponent($("pv").value).length < 3800;
  }
  function setBuyerAll(b) {
    if (!B.buyers[b]) return;
    st.buyer = b; st.chosen = true;
    enq.forEach(function (n) { SP[n] = SP[n] || {}; SP[n].buyer = b; });
    save(); drawList(); if (cur >= 0) refresh();
  }

  /* ---------- per-item popup (pm) helpers ---------- */
  function pmHint(n) {
    var b = el("pmb").value, h = el("pmh");
    if (!h || !n) return;
    h.innerHTML = '<div class="rq-tags">' + badge(n) + buyerBadge(b) + "</div><p>" + esc(moq(n, b)) + "</p>" + (b === "Export" ? "<p>Add destination country / port in the RFQ cart.</p>" : "");
  }
  function pmOpen(n) {
    var s = SP[n] || {};
    el("pmb").value = s.buyer || st.buyer;
    el("pmm").value = s.mtc || "none";
    var g = el("pmGc"), gv = (el("pmg").value || "").trim().toLowerCase();
    g.innerHTML = B.grades.map(function (x) { return '<button type="button" class="rq-chip' + (x.toLowerCase() === gv ? " on" : "") + '" data-g="' + esc(x) + '">' + esc(x) + "</button>"; }).join("");
    pmHint(n);
  }
  function picked(n) {
    var s = SP[n] || {};
    if (B.buyers[s.buyer]) { st.buyer = s.buyer; st.chosen = true; }
    toast("Added to RFQ (" + enq.length + (enq.length === 1 ? " item)" : " items)"));
  }

  /* ---------- spec sheet (shared data for PDF and print) ---------- */
  function sheetData(n) {
    var k = PI[n], p = P[k], c = D[p.c], s = c[2][p.s], d = det(n), o = info(n), S = [];
    var spec = [["Material / Grade", d.mat], ["Standard", d.std], ["Size range", d.size]];
    if (d.feat) spec.push(["Features", d.feat]);
    if (d.use) spec.push(["Applications", d.use]);
    spec.push(["Price", PR(n, "On request. Send an RFQ for the latest rate.")]);
    S.push({ h: "Specification", rows: spec });
    var keys = (typeof gk === "function") ? gk(n) : [];
    if (keys.length) S.push({ h: "Chemical composition and strength (typical)", note: "Typical limits per ASTM A240 / A312 / B677. Chemistry in weight %, strength in MPa.",
      rows: keys.map(function (g) { var a = GC[g]; return ["SS " + g, "UNS " + a[0] + "; C " + a[1] + "; Cr " + a[2] + "; Ni " + a[3] + "; Mo " + a[4] + "; Tensile " + a[5] + "; Yield " + a[6]]; }) });
    if (typeof OV !== "undefined" && !OV[n] && typeof isSSPipe === "function" && isSSPipe(n))
      S.push({ h: "Pipe sizes and wall thickness (ASME B36.19M, mm)", rows: PS.map(function (r) { return ["NPS " + r[0] + " in (OD " + r[1] + " mm)", "Sch 10S " + r[2] + "; Sch 40S " + r[3] + "; Sch 80S " + r[4]]; }) });
    S.push({ h: "Supply terms", rows: [
      ["Availability", o.label + ". " + o.tip],
      ["MOQ guide: " + B.buyers.B2C.label, moq(n, "B2C")],
      ["MOQ guide: " + B.buyers.B2B.label, moq(n, "B2B")],
      ["MOQ guide: " + B.buyers.Export.label, moq(n, "Export")],
      ["Test certificate", "MTC EN 10204 3.1 or 3.2 can be requested with the RFQ. Type and lot availability are confirmed in the quotation."]] });
    S.push({ h: "Contact", rows: [["Company", B.company], ["Address", B.address], ["Phone / WhatsApp", B.phoneShow], ["Email", B.email]] });
    return { title: n, sub: c[0] + " > " + s[0], date: new Date().toLocaleDateString("en-GB"), sections: S,
      note: "Values are typical. The governing standard and your purchase order apply for contract use.",
      charts: chartKeys(n).map(function (x) { return { t: TI[x][0], src: TI[x][1] }; }) };
  }
  function sheetBlocks(d) {
    var b = [{ t: d.title, s: 15, b: 1, gap: 2 }, { t: d.sub + "    Date: " + d.date, s: 9.5, col: "0.35 0.35 0.35", gap: 6 }];
    d.sections.forEach(function (s) {
      b.push({ rule: 1 }, { t: s.h, s: 12, b: 1, gap: 4 });
      s.rows.forEach(function (r) { b.push({ t: r[0] + ": " + r[1], s: 9.5, gap: 3 }); });
      if (s.note) b.push({ t: s.note, s: 8.5, col: "0.35 0.35 0.35", gap: 2 });
    });
    if (d.charts.length) b.push({ rule: 1 }, { t: "Related technical charts (see website Technical Catalogue)", s: 10, b: 1, gap: 3 }, { t: d.charts.map(function (c) { return c.t; }).join("; "), s: 9, gap: 3 });
    b.push({ rule: 1 }, { t: d.note, s: 8.5, col: "0.35 0.35 0.35" });
    return b;
  }
  function downloadSheet(n) {
    dlPDF(buildPDF(sheetBlocks(sheetData(n)), "PRODUCT SPEC SHEET"), "Jindal-SpecSheet-" + slug(n) + ".pdf");
  }
  function sheetHtml(d) {
    var abs = function (u) { return new URL(u, location.href).href; };
    return '<!doctype html><html><head><meta charset="utf-8"><title>' + esc(d.title) + ' - Spec Sheet</title><style>' +
      "body{font:13px/1.5 Arial,sans-serif;color:#111;margin:22px}header{display:flex;align-items:center;gap:14px;border-bottom:3px solid #1f4e9c;padding-bottom:10px;margin-bottom:12px}" +
      "header img{height:52px}header b{font-size:18px}header small{display:block;color:#555}h1{font-size:21px;margin:6px 0 0}.sub{color:#555;margin:0 0 10px}" +
      "h2{font-size:14px;margin:16px 0 6px;color:#1f4e9c}table{width:100%;border-collapse:collapse}td{border:1px solid #ccc;padding:5px 8px;vertical-align:top}td:first-child{width:28%;font-weight:700;background:#f3f6fa}" +
      ".n{color:#555;font-size:11px;margin:4px 0}figure{margin:12px 0;page-break-inside:avoid}figure img{width:100%}figcaption{font-size:11px;color:#555}@media print{h2{break-after:avoid}}" +
      '</style></head><body><header><img src="' + esc(abs("images/logo.png")) + '" alt=""><div><b>' + esc(B.company) + "</b><small>Product Specification Sheet · " + esc(d.date) + "</small></div></header>" +
      "<h1>" + esc(d.title) + '</h1><p class="sub">' + esc(d.sub) + "</p>" +
      d.sections.map(function (s) {
        return "<h2>" + esc(s.h) + "</h2><table>" + s.rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>" + (s.note ? '<p class="n">' + esc(s.note) + "</p>" : "");
      }).join("") +
      (d.charts.length ? "<h2>Related technical charts</h2>" + d.charts.map(function (c) { return '<figure><img src="' + esc(abs(c.src)) + '" alt=""><figcaption>' + esc(c.t) + "</figcaption></figure>"; }).join("") : "") +
      '<p class="n">' + esc(d.note) + "</p></body></html>";
  }
  function printSheet(n) {
    var f = document.createElement("iframe"), done = false;
    f.className = "rq-pf"; f.setAttribute("aria-hidden", "true"); document.body.appendChild(f);
    var w = f.contentWindow, doc = w.document;
    doc.open(); doc.write(sheetHtml(sheetData(n))); doc.close();
    var go = function () {
      if (done) return; done = true;
      try { w.focus(); w.onafterprint = function () { f.remove(); }; w.print(); } catch (e) {}
      setTimeout(function () { if (f.parentNode) f.remove(); }, 60000);
    };
    var imgs = [].slice.call(doc.images), left = imgs.length;
    if (!left) return go();
    imgs.forEach(function (im) { var d = function () { if (--left === 0) go(); }; if (im.complete) d(); else { im.onload = d; im.onerror = d; } });
    setTimeout(go, 3000);
  }

  /* ---------- general WhatsApp helpers used by showcase.js ---------- */
  function waGeneral(t) { openWaText(t); }
  function start(b) {
    if (!B.buyers[b]) return;
    st.buyer = b; st.chosen = true; save();
    toast("Buyer type set to " + B.buyers[b].label + ". Add products to your RFQ.");
    if (location.hash !== "#products") location.hash = "products";
  }

  /* ---------- click dispatcher for data-act buttons added by this module ---------- */
  function act(a, n) {
    if (a === "wa") return openWA(n);
    if (a === "ssPdf") return downloadSheet(n);
    if (a === "ssPrint") return printSheet(n);
    if (a === "mtc") { openPM(n); if (el("pmm").value === "none") el("pmm").value = "31"; pmHint(n); return; }
    if (a === "charts") { var e = el("rqCharts"); if (e) e.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (a.indexOf("rfq:") === 0) { var b = a.slice(4); if (B.buyers[b]) { st.buyer = b; st.chosen = true; openPM(n); el("pmb").value = b; pmHint(n); } }
  }

  /* ---------- one-time wiring ---------- */
  function fill(id, rows) { var e = el(id); if (e) e.innerHTML = rows.map(function (r) { return '<option value="' + esc(r[0]) + '">' + esc(r[1]) + "</option>"; }).join(""); }
  function init() {
    fill("pmb", Object.keys(B.buyers).map(function (k) { return [k, B.buyers[k].label]; }));
    fill("pmm", B.mtc);
    var all = el("rfqMtcAll");
    if (all) all.innerHTML = '<option value="">Set MTC for all items…</option>' + B.mtc.map(function (r) { return '<option value="' + esc(r[0]) + '">' + esc(r[1]) + "</option>"; }).join("");
    var sg = el("rfqSeg");
    if (sg) {
      sg.innerHTML = Object.keys(B.buyers).map(function (k) { return '<button type="button" data-b="' + k + '">' + esc(B.buyers[k].label) + "</button>"; }).join("");
      sg.addEventListener("click", function (e) { var b = e.target.closest("[data-b]"); if (b) setBuyerAll(b.dataset.b); });
    }
    if (all) all.addEventListener("change", function () {
      var v = all.value; if (!v) return;
      enq.forEach(function (n) { SP[n] = SP[n] || {}; SP[n].mtc = v; });
      all.value = ""; save(); drawList();
    });
    var dd = el("rfqDest"); if (dd) dd.addEventListener("input", function () { st.dest = dd.value.trim(); updWA(); save(); });
    el("pmb").addEventListener("change", function () { pmHint(pmCur); });
    el("pmGc").addEventListener("click", function (e) {
      var c = e.target.closest("[data-g]"); if (!c) return;
      el("pmg").value = c.dataset.g;
      [].forEach.call(el("pmGc").children, function (x) { x.classList.toggle("on", x === c); });
    });
    el("pmg").addEventListener("input", function () {
      var v = this.value.trim().toLowerCase();
      [].forEach.call(el("pmGc").children, function (x) { x.classList.toggle("on", x.dataset.g.toLowerCase() === v); });
    });
    var csvB = el("rfqCsv"); if (csvB) csvB.addEventListener("click", downloadCsv);
    var x = el("rfqX"); if (x) x.addEventListener("click", closeM);
    var clr = el("rfqClr");
    if (clr) clr.addEventListener("click", function () {
      if (!enq.length || !confirm("Remove all items from your RFQ?")) return;
      enq.length = 0; Object.keys(SP).forEach(function (k) { delete SP[k]; });
      st.ref = ""; save(); drawList(); refresh();
    });
    load();
    refresh();
  }

  window.RFQ = { state: st, cfg: B, save: save, drawList: drawList, text: text, info: info, kind: kind, badge: badge,
    cardInfo: cardInfo, cardBtns: cardBtns, detailInfo: detailInfo, detailTools: detailTools, charts: charts,
    act: act, pmOpen: pmOpen, picked: picked, toast: toast, start: start, waGeneral: waGeneral, openWA: openWA, setBuyerAll: setBuyerAll };
  init();
})();
