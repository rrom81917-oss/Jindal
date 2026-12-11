/* ==========================================================================
   showcase.js  -  Home page sections:
     #buyers          B2C / B2B / Export buying paths with MOQ guidance
     #certifications  Quality standards, documents, MTC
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
    s.innerHTML = '<div class="w"><p class="stag">B2B · B2C · Export</p><h2 class="sec">Buy the Way That Suits You</h2>' +
      '<p class="rq-lead">Tell us who you are and we guide quantity, documents and delivery. Retail pieces, bulk lots and export consignments each have their own approach.</p>' +
      '<div class="rq-paths">' + Object.keys(B.buyers).map(function (b) {
        var x = B.buyers[b];
        return '<article class="rq-path ' + b + '"><span class="bd by ' + b + '">' + x.short + "</span><h3>" + x.label + '</h3><p class="who">' + x.who + "</p><ul>" +
          rows.map(function (r) { return "<li><b>" + r[1] + ":</b> " + B.moq[r[0]][b] + "</li>"; }).join("") + "</ul>" +
          '<div class="row"><button class="btn alt" type="button" data-rq-start="' + b + '">Start RFQ as ' + x.short + "</button>" +
          '<button class="btn sm wa" type="button" data-rq-wa="' + b + '">Ask on WhatsApp</button></div></article>';
      }).join("") + "</div>" +
      '<div class="rq-strip"><a href="#technical">Technical charts</a><span>Spec sheet on every product page</span><button type="button" data-rq-mtc>Request sample MTC</button><button type="button" data-rq-calc>Weight calculator</button></div></div>';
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
    s.innerHTML = '<div class="w"><p class="stag">Quality &amp; Documents</p><h2 class="sec">Quality Standards &amp; Certifications</h2>' +
      '<div class="rq-certs">' + B.certs.map(function (c) {
        var cta = c.link ? '<a href="' + c.link[0] + '">' + esc(c.link[1]) + " »</a>" : c.action ? '<button type="button" class="btn sm out" data-rq-mtc>' + esc(c.action[1]) + "</button>" : "";
        return '<article class="rq-cert"><span class="rq-ci" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg></span>' +
          '<div><small>' + esc(c.tag) + "</small><h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" + cta + "</div></article>";
      }).join("") + "</div>" + lic +
      '<div class="row rq-cta"><button class="btn alt" type="button" data-rq-mtc>Request sample MTC on WhatsApp</button><a class="btn out" href="#technical">Technical Catalogue</a></div></div>';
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
    s.innerHTML = '<div class="w"><p class="stag">Engineering &amp; Projects</p><h2 class="sec">Engineering &amp; Project Showcase</h2>' +
      '<p class="rq-lead">From pipeline material to fabricated headers, bends and structures made to your drawing. Pick a similar job, add it to your RFQ or send us your drawing.</p>' +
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

  buyers(); certs(); engineering();
})();
