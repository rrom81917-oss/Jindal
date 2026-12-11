/* ==========================================================================
   showcase.js  -  Home page sections:
     #buyers          B2C / B2B / Export buying paths with MOQ guidance
     #certifications  Quality standards, documents, MTC
     #brands          Metal brands we deal in (national and international)
     #reach           Pan-India supply and worldwide export reach
     #engineering     Engineering and project showcase with filters
   Content comes from business-config.js (BIZ). Loaded after rfq.js.
   ========================================================================== */
(function () {
  "use strict";
  var B = BIZ, el = function (id) { return document.getElementById(id); };
  var img = function (k) { var u = "images/" + k + ".jpg"; return window.__A ? __A.img(u) : u; };
  var catLabel = {}; B.projectFilters.forEach(function (f) { catLabel[f[0]] = f[1]; });

  /* ---------- Buyer paths ---------- */
  function buyers() {
    var s = el("buyers"); if (!s) return;
    var rows = [["ready", "Ready stock"], ["mto", "Made to order"], ["eng", "Fabrication"]];
    s.innerHTML = '<div class="w"><p class="stag">B2B · B2C · Export</p><h2 class="sec">Bulk, Retail &amp; Export Supply: Buy the Way That Suits You</h2>' +
      '<p class="rq-lead">Tell us who you are and we guide quantity, documents and delivery. Retail pieces, bulk lots and export consignments from our Gujarat works each have their own approach, with ready stock and custom fabrication on request.</p>' +
      '<div class="rq-paths">' + Object.keys(B.buyers).map(function (b) {
        var x = B.buyers[b];
        return '<article class="rq-path ' + b + '"><span class="bd by ' + b + '">' + x.short + "</span><h3>" + x.label + '</h3><p class="who">' + x.who + "</p><ul>" +
          rows.map(function (r) { return "<li><b>" + r[1] + ":</b> " + B.moq[r[0]][b] + "</li>"; }).join("") + "</ul>" +
          '<div class="row"><button class="btn alt" type="button" data-rq-start="' + b + '">Start RFQ as ' + x.short + "</button>" +
          '<button class="btn sm wa" type="button" data-rq-wa="' + b + '">Ask on WhatsApp</button></div></article>';
      }).join("") + "</div>" +
      '<div class="rq-strip"><a href="#technical">Technical charts &amp; weight chart</a><span>Spec sheet on every product page</span><button type="button" data-rq-mtc>Request sample MTC (EN 10204 3.1)</button><button type="button" data-rq-calc>Metal weight calculator</button></div></div>';
  }

  /* ---------- Certifications ---------- */
  function certs() {
    var s = el("certifications"); if (!s) return;
    var lic = B.licenses.length
      ? '<h3 class="xc">Certificates &amp; registrations</h3><div class="rq-lic">' + B.licenses.map(function (l) {
          return "<figure>" + (l.img ? '<img class="tbi" src="' + esc(l.img) + '" alt="' + esc(l.title) + '" data-t="' + esc(l.title) + '" loading="lazy">' : "") +
            "<figcaption><b>" + esc(l.title) + "</b>" + (l.issuer ? "<br>" + esc(l.issuer) : "") + (l.no ? "<br>No. " + esc(l.no) : "") + "</figcaption></figure>";
        }).join("") + "</div>"
      : "";
    s.innerHTML = '<div class="w"><p class="stag">Quality &amp; Documents</p><h2 class="sec">ASTM / ASME &amp; IS Standards, EN 10204 3.1 MTC &amp; Quality Certification</h2>' +
      '<div class="rq-certs">' + B.certs.map(function (c) {
        var cta = c.link ? '<a href="' + c.link[0] + '">' + esc(c.link[1]) + " »</a>" : c.action ? '<button type="button" class="btn sm out" data-rq-mtc>' + esc(c.action[1]) + "</button>" : "";
        return '<article class="rq-cert"><span class="rq-ci" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg></span>' +
          '<div><small>' + esc(c.tag) + "</small><h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" + cta + "</div></article>";
      }).join("") + "</div>" + lic +
      '<div class="row rq-cta"><button class="btn alt" type="button" data-rq-mtc>Request sample MTC on WhatsApp</button><a class="btn out" href="#technical">Check Technical Charts &amp; Weight Calculator</a></div></div>';
  }


  /* ---------- Brands we deal in ---------- */
  function brands() {
    var s = el("brands"); if (!s || !B.brands) return;
    s.innerHTML = '<div class="w"><p class="stag">National &amp; International Brands</p><h2 class="sec">Metal Brands We Deal In: Stainless, Steel, Pipe, Valve &amp; Fitting Makes</h2>' +
      '<p class="rq-lead">Genuine material from leading national and international mills and makers, supplied as ready stock or against order, in bulk or retail, with EN 10204 3.1 MTC on request. Tell us the make you prefer and we confirm availability in your quote.</p>' +
      B.brands.map(function (g) {
        return '<div class="brd"><h3>' + esc(g.group) + (g.note ? " <small>" + esc(g.note) + "</small>" : "") + '</h3><ul class="brd-l">' +
          g.items.map(function (n) { return '<li><button type="button" data-rq-brand="' + esc(n) + '" title="Ask for ' + esc(n) + ' material">' + esc(n) + "</button></li>"; }).join("") + "</ul></div>";
      }).join("") +
      '<p class="note brd-n">' + esc(B.brandsNote || "") + '</p>' +
      '<div class="row rq-cta"><button class="btn wa" type="button" data-rq-brand="">Ask for a specific brand on WhatsApp</button><a class="btn out" href="#products">Explore Ready-Stock Specs</a></div></div>';
  }

  /* ---------- Pan-India supply and worldwide export ---------- */
  function reach() {
    var s = el("reach"); if (!s || !B.reach) return;
    var R = B.reach;
    s.innerHTML = '<div class="w"><p class="stag">Domestic Hubs &amp; Export Markets</p><h2 class="sec">Pan-India Supply &amp; Worldwide Export from Gujarat</h2>' +
      '<p class="rq-lead">Dispatch from GIDC Ankleshwar to buyers in every Indian state, with regular supply to ' + esc(R.hubs) + ', and export consignments to the Gulf, the USA and Europe with export packing, documents and EN 10204 3.1 MTC.</p>' +
      '<h3 class="xc">Export markets</h3><div class="rch-g">' + R.export.map(function (e) {
        return '<div class="rch-c"><b>' + esc(e[0]) + "</b><span>" + esc(e[1]) + "</span></div>";
      }).join("") + "</div>" +
      '<h3 class="xc">Domestic supply: states and major cities</h3>' + R.india.map(function (r) {
        return '<div class="rch-r"><h4>' + esc(r[0]) + '</h4><div class="rch-g">' + r[1].map(function (st) {
          return '<div class="rch-c"><b>' + esc(st[0]) + "</b><span>" + esc(st[1]) + "</span></div>";
        }).join("") + "</div></div>";
      }).join("") +
      '<div class="row rq-cta"><button class="btn wa" type="button" data-rq-start="Export">Start an Export RFQ</button><button class="btn alt" type="button" data-rq-start="B2B">Get Bulk Quote for My City</button></div></div>';
  }

  /* ---------- Engineering and projects ---------- */
  function cards(f) {
    return B.projects.filter(function (p) { return f === "all" || p.cat === f; }).map(function (p) {
      var has = p.product && PI[p.product] != null, t = img(p.img);
      return '<figure class="rq-pc"><img class="tbi" src="' + t + '" alt="' + esc(p.title) + '" data-t="' + esc(p.title) + '" loading="lazy">' +
        '<figcaption><span class="bd eng">' + esc(catLabel[p.cat] || p.cat) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.desc) + "</p><small><b>Scope:</b> " + esc(p.scope) + "</small>" +
        '<div class="row">' + (has ? '<button class="btn sm alt" type="button" data-rq-add="' + esc(p.product) + '">Add to RFQ</button>' : "") +
        '<button class="btn sm wa" type="button" data-rq-eng="' + esc(p.title) + '" data-rq-scope="' + esc(p.scope) + '">' + (has ? "WhatsApp" : "Enquire on WhatsApp") + "</button></div></figcaption></figure>";
    }).join("");
  }
  function engineering() {
    var s = el("engineering"); if (!s) return;
    s.innerHTML = '<div class="w"><p class="stag">Engineering &amp; Projects</p><h2 class="sec">Engineering, Custom Fabrication &amp; Project Showcase</h2>' +
      '<p class="rq-lead">From pipeline material to fabricated headers, bends, expansion bellows and structures made to your drawing, with ready stock for standard sizes. Pick a similar job, add it to your RFQ or send us your drawing for a factory quote.</p>' +
      '<div class="rq-filters" role="group" aria-label="Filter projects">' + B.projectFilters.map(function (f, i) { return '<button type="button" class="rq-chip' + (i ? "" : " on") + '" data-rq-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<div class="rq-pg" id="rqPg">' + cards("all") + "</div>" +
      '<h3 class="xc">How an engineering enquiry works</h3><ol class="rq-steps">' + B.workflow.map(function (w) { return "<li><b>" + esc(w[0]) + "</b><span>" + esc(w[1]) + "</span></li>"; }).join("") + "</ol>" +
      '<div class="row rq-cta"><button class="btn wa" type="button" data-rq-eng="Engineering / fabrication enquiry" data-rq-scope="Drawing or sample will be shared">Send drawing on WhatsApp</button>' +
      '<a class="btn out" href="mailto:' + B.email + "?subject=" + encodeURIComponent("Engineering enquiry - drawing attached") + '">Email drawing</a></div></div>';
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target, x;
    if ((x = t.closest("[data-rq-start]"))) { RFQ.start(x.dataset.rqStart); return; }
    if ((x = t.closest("[data-rq-wa]"))) {
      var b = B.buyers[x.dataset.rqWa];
      RFQ.waGeneral("Hello " + B.company + ",\nI am a " + b.label + " buyer (" + b.who.toLowerCase() + ").\nPlease share price list, MOQ and lead time for:\n\nProduct / grade / size / quantity:\nDelivery location:");
      return;
    }
    if (t.closest("[data-rq-mtc]")) {
      RFQ.waGeneral("Hello " + B.company + ",\nPlease share a sample Mill Test Certificate (MTC) for:\n\nProduct / grade:\nStandard:\n\nName:\nCompany / City:");
      return;
    }
    if ((x = t.closest("[data-rq-brand]"))) {
      var bn = x.dataset.rqBrand;
      RFQ.waGeneral("Hello " + B.company + ",\nI need " + (bn ? bn + " make " : "branded ") + "material. Please confirm availability, price and lead time.\n\nProduct / grade / size / quantity:\nStandard:\nMTC required (EN 10204 3.1 / 3.2):\nBuyer type (B2B / B2C / Export):\nDelivery location:");
      return;
    }
    if (t.closest("[data-rq-calc]")) { var c = el("calcBtn"); if (c) c.click(); return; }
    if ((x = t.closest("[data-rq-add]"))) { openPM(x.dataset.rqAdd); return; }
    if ((x = t.closest("[data-rq-eng]"))) {
      RFQ.waGeneral("Hello " + B.company + ",\nEngineering / fabrication enquiry: " + x.dataset.rqEng + "\nScope: " + (x.dataset.rqScope || "-") + "\n\nI will share the drawing or sample.\nMaterial / grade:\nSize / quantity:\nBuyer type (B2B / B2C / Export):\nDelivery location:");
      return;
    }
    if ((x = t.closest("[data-rq-f]"))) {
      [].forEach.call(x.parentNode.children, function (c) { c.classList.toggle("on", c === x); });
      el("rqPg").innerHTML = cards(x.dataset.rqF);
    }
  });

  buyers(); certs(); brands(); reach(); engineering();
})();
