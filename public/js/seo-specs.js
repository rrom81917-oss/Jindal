/* ==========================================================================
   seo-specs.js - crawlable text for the technical chart images (t_*.webp / t_*.jpg).

   Search engines cannot read numbers inside a picture. For every chart in TI (product-data.js) this
   file adds, next to the image, plain HTML text: what the chart covers, the standards and grades
   it refers to, and (in the Technical Catalogue) a real table built from the data that is already
   in the site: the dimension arrays in product-data.js and the grade / schedule tables in app.js.
   Nothing here is typed in by hand as new numbers.

   Loaded AFTER app.js (it uses GC / PS from there). When it loads it redraws the Technical
   Catalogue chart block (#tnew) so the summaries appear.
   ========================================================================== */
(function () {
  "use strict";
  var w = window;

  function h(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* first <div class="tw">...</div> of a section built by SEC(): just the table, no heading */
  function tableOf(sec) { var m = /<div class="tw">[\s\S]*?<\/table><\/div>/.exec(sec || ""); return m ? m[0] : ""; }
  function tw(head, rows) { return '<div class="tw">' + T2(head, rows) + "</div>"; }

  /* kg/m for stainless pipe: (OD - wall) x wall x 0.02491 (density 7.93 g/cm3, same as the calculator) */
  function ssWeight() {
    if (typeof PS === "undefined" || typeof kgm === "undefined") return "";
    return tw(["NPS (in)", "OD (mm)", "Sch 10S (kg/m)", "Sch 40S (kg/m)", "Sch 80S (kg/m)"],
      PS.map(function (r) { var od = +r[1]; return [r[0], r[1], kgm(od, +r[2], 0.02491), kgm(od, +r[3], 0.02491), kgm(od, +r[4], 0.02491)]; }));
  }
  function buttweld() {
    if (typeof NP === "undefined" || typeof A_LR === "undefined") return "";
    return tw(["NPS (in)", "OD (mm)", "90° LR elbow A (mm)", "45° elbow A (mm)", "Tee C = M (mm)", "Reducer H (mm)", "Cap E (mm)"],
      NP.map(function (n, i) { return [n, OD2[i], A_LR[i], A_45[i], C_TEE[i], H_RED[i], E_CAP[i]]; }));
  }
  function msWeight() {
    if (typeof ISMB === "undefined") return "";
    return tw(["Section", "Flange width (mm)", "Weight (kg/m)"], ISMB.map(function (r) { return ["ISMB " + r[0], r[1], r[2]]; }).concat(ISMC.map(function (r) { return ["ISMC " + r[0], r[1], r[2]]; })));
  }

  var STD_ASTM = function () { return typeof ASTML !== "undefined" ? ASTML.map(function (x) { return "ASTM " + x[0]; }) : ["ASTM"]; };

  /* key -> { lead, std[], grades[]?, tbl: fn -> html, cap: caption of the table }  */
  var DEF = {
    t_chem: {
      lead: "Typical chemical composition (carbon, chromium, nickel, molybdenum in weight %) and minimum tensile and yield strength in MPa for the stainless steel grades we supply, with UNS numbers.",
      std: ["ASTM A240", "ASTM A312", "ASTM B677"],
      grades: function () { return typeof GC !== "undefined" ? Object.keys(GC).map(function (k) { return "SS " + k; }) : []; }
    },
    t_sched1: {
      lead: "Pipe and tube schedule dimensions: nominal pipe size, outside diameter, wall thickness and weight by schedule number (part 1 of 2).",
      std: ["ASME B36.10M", "ASME B36.19M"]
    },
    t_sched2: {
      lead: "Pipe and tube schedule dimensions: nominal pipe size, outside diameter, wall thickness and weight by schedule number (part 2 of 2).",
      std: ["ASME B36.10M", "ASME B36.19M"],
      cap: "Carbon / alloy steel pipe: wall thickness and weight (ASME B36.10M), Sch 40 and Sch 80",
      tbl: function () { return typeof TB !== "undefined" && TB.pipeCS ? tableOf(TB.pipeCS()) : ""; }
    },
    t_astm_std: {
      lead: "ASTM specifications for seamless and welded pipes and tubes: allowable outside diameter variation, wall thickness, length and testing, with equivalent specifications.",
      std: STD_ASTM
    },
    t_is1239: {
      lead: "Black and galvanized steel tubes to IS 1239 (Part 1) in Light, Medium and Heavy classes, with ERW pipes to IS 3589 and hydro-test pressure tables.",
      std: ["IS 1239 (Part 1)", "IS 3589"]
    },
    t_weight_chart: {
      lead: "Weight and thickness chart of pipes: stainless steel pipe series (ANSI B36.10, B36.19) and SWG / BWG dimensions with weight per metre.",
      std: ["ASME B36.10M", "ASME B36.19M", "SWG", "BWG"],
      cap: "Theoretical weight of stainless steel pipe (kg/m) = (OD − wall) × wall × 0.02491",
      tbl: ssWeight
    },
    t_tolerance: {
      lead: "Tolerance chart for pipes and tubes: allowable variation in outside diameter and wall thickness to DIN and ASTM.",
      std: ["DIN 1626", "DIN 17457", "DIN 2463", "DIN 17458", "ASTM"]
    },
    t_buttweld: {
      lead: "Butt-weld pipe fitting dimensional standard: centre-to-end and overall dimensions of elbows, tees, reducers and caps by nominal pipe size.",
      std: ["ASME B16.9", "ASME B16.28"],
      cap: "Butt-weld fittings: key dimensions in mm (long radius elbow, 45° elbow, tee, reducer, cap)",
      tbl: buttweld
    },
    t_forged: {
      lead: "Dimensions in mm of forged screwed (threaded) and socket weld fittings, with pressure classes.",
      std: ["ASME B16.11"],
      cap: "Forged fitting classes (ASME B16.11)",
      tbl: function () { return typeof TB !== "undefined" && TB.sw ? tableOf(TB.sw()) : ""; }
    },
    t_fl_150_300: {
      lead: "Dimensions of Class 150 and Class 300 flanges: outside diameter, thickness, bolt circle and number of bolts by nominal pipe size.",
      std: ["ASME B16.5"],
      cap: "Flange dimensions in mm, Class 150 and Class 300",
      tbl: function () { return typeof TB !== "undefined" && TB.fl ? tableOf(TB.fl()) : ""; }
    },
    t_fl_600_900: {
      lead: "Dimensions of Class 600 and Class 900 flanges: outside diameter, thickness, bolt circle and bolting by nominal pipe size.",
      std: ["ASME B16.5"]
    },
    t_fl_bs10: {
      lead: "Dimensions of flanges to BS 10, Tables D, E, F and H. Tables D and E cover working steam pressure up to 50 and 100 lbs per sq. inch; Tables F and H cover higher pressures.",
      std: ["BS 10"]
    },
    t_dim_tol: {
      lead: "Dimension tolerances for flanges: threaded, socket-welding, slip-on, lap joint and blind flanges, and welding neck flanges.",
      std: []
    },
    t_ms_weight: {
      lead: "Weight chart for mild steel angles, beams and channels, chequered plates and galvanized sheets.",
      std: ["IS 808"],
      cap: "ISMB beam and ISMC channel: nominal weight (IS 808)",
      tbl: msWeight
    },
    t_fasteners: {
      lead: "Stainless steel fasteners: cross-reference of equivalent BIS, ISO, DIN, ASTM, ANSI and JIS standards for bolts, nuts, washers and screws.",
      std: ["BIS / IS", "ISO", "DIN", "ASTM", "ANSI", "JIS"],
      cap: "Bolt, nut and washer dimensions in mm",
      tbl: function () { return typeof TB !== "undefined" && TB.fast ? tableOf(TB.fast()) : ""; }
    }
  };

  function val(x) { return typeof x === "function" ? x() : x; }

  w.TSUM = {
    keys: function () { return Object.keys(DEF); },
    lead: function (k) { return DEF[k] ? DEF[k].lead : ""; },
    std: function (k) { return DEF[k] ? (val(DEF[k].std) || []) : []; },
    /* opt.table: include the data table (Technical Catalogue). Product pages pass false. */
    html: function (k, opt) {
      var d = DEF[k];
      if (!d) return "";
      opt = opt || {};
      var std = val(d.std) || [], gr = d.grades ? val(d.grades) : [], t = "";
      if (opt.table !== false && d.tbl) { try { t = d.tbl(); } catch (e) { t = ""; } }
      return '<div class="tsum"><p class="tsum-l">' + h(d.lead) + "</p>" +
        (std.length ? '<p class="tsum-s"><b>Standards:</b> ' + std.map(function (x) { return "<span>" + h(x) + "</span>"; }).join(" ") + "</p>" : "") +
        (gr.length ? '<p class="tsum-s"><b>Grades:</b> ' + gr.map(function (x) { return "<span>" + h(x) + "</span>"; }).join(" ") + "</p>" : "") +
        (t ? '<p class="tsum-c"><b>' + h(d.cap || "Key data") + "</b></p>" + t : "") + "</div>";
    }
  };

  /* Redraw the Technical Catalogue chart block now that the summaries exist. */
  if (typeof drawTnew === "function") { try { drawTnew(); } catch (e) {} }
})();
