/* ==========================================================================
   business-config.js
   One place for everything the owner may want to edit without touching logic:
   contact details, grades, buyer types, MOQ wording, stock rules, chart
   mapping, certifications and project showcase.
   Loaded BEFORE app.js (classic script, so BIZ is a global).
   ========================================================================== */
const BIZ = {
  company: "Jindal Steel & Pipe Fitting",
  phone: "919712537663",
  phoneShow: "+91 97125 37663",
  email: "jindalpipefitting@gmail.com",
  address: "Plot No. 307, 308 to 311, Nr. Ramdev Chokdi, GIDC Ankleshwar 393002, Gujarat",

  /* Quick-pick material grades shown as chips in the RFQ form (user can still type any grade) */
  grades: ["SS 304", "SS 304L", "SS 316", "SS 316L", "Duplex 2205", "MS", "GI"],

  /* Buyer types: key is stored in the RFQ and printed in the message */
  buyers: {
    B2B:    { label: "B2B / Bulk",   short: "B2B",    who: "Manufacturers, contractors, suppliers, project buyers" },
    B2C:    { label: "B2C / Retail", short: "B2C",    who: "Workshops, shops, small jobs, individual buyers" },
    Export: { label: "Export",       short: "Export", who: "Overseas importers, traders and EPC contractors" }
  },
  defaultBuyer: "B2B",

  /* MTC (Mill Test Certificate) choices for the RFQ. Final type and lot availability are confirmed in our quotation. */
  mtc: [
    ["none", "Not required"],
    ["31",   "EN 10204 3.1"],
    ["32",   "EN 10204 3.2 (third-party inspection)"]
  ],

  /* Availability kinds shown as badges on cards and detail pages */
  stockKinds: {
    ready: { label: "Ready Stock",            tip: "Standard sizes and grades, usually dispatched ex-stock. Stock changes, so we confirm availability in the quote." },
    mto:   { label: "Made to Order",          tip: "Special grade, size or finish. Supplied against order with lead time confirmed in the quote." },
    eng:   { label: "Engineering Fabrication", tip: "Fabricated to your drawing, sample or isometric. Send the drawing with your RFQ." }
  },

  /* First matching rule wins. Tested against "Category | Sub-category | Product name". Default = ready. */
  stockRules: [
    ["eng", /\| (Fabrication & Specialty Fittings|Engineering Items|Structure Fabrication & Railings) \|/],
    ["eng", /Custom Fabricated|Spool|Manifold|Fabricated|Bellow|Dismantling|Expansion Joint|Lined/i],
    ["mto", /Duplex|Monel|Inconel|Hastelloy|Cupro|Titanium|P11|P22|P91|Hardox|Abrasion|Orifice|Spectacle|Electroforged|Special Purpose|Specialized Flange|Mirror|Custom/i]
  ],
  /* Force a status for a specific product (exact catalogue name): { "Product name": "ready" | "mto" | "eng" } */
  stockOverride: {},

  /* MOQ guidance by availability kind and buyer type. Add real numbers here when you decide them. */
  moq: {
    ready: {
      B2C:    "Single pieces and cut lengths on standard sizes.",
      B2B:    "Full lengths, boxes and lot quantities. Better rates on bulk.",
      Export: "Container or full-lot basis, export packing and documents."
    },
    mto: {
      B2C:    "Small quantity only if the grade or size is available. Confirm first.",
      B2B:    "Lot quantity as per mill or batch. Lead time in the quote.",
      Export: "Mill or batch lot, export packing and documents."
    },
    eng: {
      B2C:    "Single piece or sample jobs on drawing. Job charges may apply.",
      B2B:    "Batch or project quantity against drawing and BOQ.",
      Export: "Project or batch lot against drawing, with inspection and documents."
    }
  },

  /* Technical charts (t_*.jpg already in public/images, defined in product-data.js as TI).
     Every rule that matches is added (max 6). Tested against "Category | Sub-category | Product name". */
  chartRules: [
    [/^Pipes & Tubes \| Stainless/,                                 ["t_sched1", "t_sched2", "t_weight_chart", "t_astm_std", "t_tolerance"]],
    [/^Pipes & Tubes \| Carbon/,                                    ["t_sched1", "t_sched2", "t_astm_std", "t_tolerance", "t_weight_chart"]],
    [/^Pipes & Tubes \| Mild Steel/,                                ["t_is1239", "t_weight_chart", "t_tolerance"]],
    [/^IBR Fittings/,                                               ["t_astm_std", "t_sched1", "t_tolerance"]],
    [/^Pipe Fittings & Bends \| (Stainless Steel Buttweld|Carbon Steel & Alloy Steel Buttweld|Butt-Weld)/, ["t_buttweld", "t_sched1"]],
    [/^Pipe Fittings & Bends \| (Socket|Branch)/,                   ["t_forged"]],
    [/^Flanges/,                                                    ["t_fl_150_300", "t_fl_600_900", "t_fl_bs10", "t_dim_tol"]],
    [/^Nut, Bolt & Washer/,                                         ["t_fasteners"]],
    [/^Angles \/ Channels \/ Beams|MS Plates|Chequ|Galvanized \(GP|Mild Steel (Equal|Unequal)|MS Gratings/i, ["t_ms_weight"]],
    [/\bSS\b|Stainless/,                                            ["t_chem"]]
  ],

  /* Quality standards and documents. Written from what the catalogue already states.
     Do not add a certificate here unless you hold it. */
  certs: [
    { tag: "Standards", title: "International Standards",
      text: "Material supplied to ASTM / ASME, IS, DIN, EN, BS and JIS standards, as per your order. See the Technical Catalogue for dimension and tolerance charts.",
      link: ["#technical", "Open Technical Catalogue"] },
    { tag: "Boiler", title: "IBR-Approved Material",
      text: "Premium, reliable IBR-approved pipes, tubes and fittings for boiler and steam applications.",
      link: ["#quality", "Quality details"] },
    { tag: "Checks", title: "Pre-Dispatch Checks",
      text: "Every order is checked for grade, size and finish before dispatch.",
      link: null },
    { tag: "Documents", title: "Mill Test Certificate (MTC)",
      text: "Select MTC EN 10204 3.1 or 3.2 in your RFQ. We confirm the certificate type and heat / lot availability in the quotation.",
      action: ["mtc", "Request sample MTC"] },
    { tag: "Inspection", title: "Third-Party Inspection",
      text: "Mention your inspection agency and requirement in the RFQ. We confirm feasibility and schedule with the quote.",
      link: null },
    { tag: "Export", title: "Export Documentation",
      text: "Tell us your destination and document needs in the RFQ. Packing and paperwork are planned per order.",
      link: null }
  ],

  /* Your own certificates / registrations (ISO, GST, IEC, UDYAM, etc.). Leave empty to hide the block.
     Example: { title: "ISO 9001:2015", issuer: "Certification body", no: "Certificate no.", img: "your-certificate.jpg" } */
  licenses: [],

  /* Engineering & project showcase. product = exact catalogue name (shows "Add to RFQ" when it exists). */
  projectFilters: [["all", "All"], ["pipeline", "Pipeline & Process"], ["fab", "Engineering Fabrication"], ["struct", "Structure & Railings"], ["plant", "Plant & Facility"]],
  projects: [
    { cat: "pipeline", img: "ind_proj1", title: "Pipeline projects", desc: "Process, utility and plant piping supplied and fabricated to project specification.", scope: "Pipes, fittings, flanges, valves, spools" },
    { cat: "pipeline", img: "pl_oilgas", title: "Oil & gas piping", desc: "Material for oil and gas lines in the grades and standards the project demands.", scope: "CS / SS / alloy pipes, flanges, fittings" },
    { cat: "pipeline", img: "pl_racks", title: "Industrial pipe racks", desc: "Water, chemical and heating networks laid on engineered pipe racks.", scope: "Pipes, supports, clamps, hangers" },
    { cat: "pipeline", img: "ind_pipeline_refinery", title: "Refinery & process lines", desc: "Insulated and cladded process piping for plants.", scope: "Pipes, bends, flanges" },
    { cat: "fab", img: "eng_header", title: "Industrial header", desc: "Fluid and air distribution headers with multiple outlets, made to drawing.", scope: "SS / MS / GI, as per drawing", product: "Industrial Header" },
    { cat: "fab", img: "eng_miter", title: "Miter bends", desc: "Direction change in large-diameter fabricated lines.", scope: "SS / MS / GI, as per drawing", product: "Miter Bend" },
    { cat: "fab", img: "eng_fabpipe", title: "Fabricated pipe", desc: "Large-diameter custom piping and ducting rolled and welded to size.", scope: "Plate to pipe, as per drawing", product: "Fabricated Pipe" },
    { cat: "fab", img: "eng_matchflange", title: "Customized matching flanges", desc: "Flanges made to match existing equipment and drawings.", scope: "SS / CS, as per drawing or sample", product: "Customized Matching Flanges" },
    { cat: "fab", img: "eng_puddle", title: "Puddle flanges", desc: "Wall and slab pipe penetrations with water stop.", scope: "As per drawing", product: "Puddle Flanges" },
    { cat: "fab", img: "eng_millscreen", title: "Mill screens", desc: "Mill and process screening items made to customer drawing.", scope: "SS / MS, as per drawing", product: "Mill Screen" },
    { cat: "fab", img: "eng_perfpipe", title: "Perforated pipe", desc: "Filtration, screening and distribution pipes.", scope: "Hole size and pitch as required", product: "Perforated Pipe" },
    { cat: "fab", img: "eng_baseplate", title: "Base plates", desc: "Column, equipment and machinery base support plates.", scope: "Cut and drilled to drawing", product: "Base Plate" },
    { cat: "struct", img: "struct_2", title: "Structure fabrication", desc: "Industrial, commercial and infrastructure steel structures.", scope: "Fabrication and erection support" },
    { cat: "struct", img: "struct_3", title: "Industrial frames", desc: "Frames, supports and platforms for plants and sheds.", scope: "MS / GI sections, as per drawing" },
    { cat: "struct", img: "rail_2", title: "MS railings", desc: "Safety railings for plants, walkways and platforms.", scope: "Custom design and fabrication" },
    { cat: "struct", img: "rail_3", title: "SS railings", desc: "Polished and brushed stainless railings for buildings and facilities.", scope: "SS 304 / 316, custom design" },
    { cat: "plant", img: "hero_factory", title: "Our works, GIDC Ankleshwar", desc: "Stock yard and fabrication facility at GIDC Ankleshwar, Gujarat.", scope: "Stock holding, cutting, fabrication" },
    { cat: "plant", img: "smart_factory", title: "Smart factory", desc: "Modern machining and fabrication set-up for precision work.", scope: "Cutting, rolling, welding, finishing" }
  ],

  /* Engineering workflow steps */
  workflow: [
    ["Share drawing or spec", "Send the drawing, isometric, sample or BOQ with grade, size and quantity."],
    ["Review and quote", "We check the material, dimensions and standard, then send price and lead time."],
    ["Fabricate and check", "Cutting, rolling, welding and finishing, with checks before dispatch."],
    ["Dispatch with documents", "Packing and paperwork as agreed. Select MTC in the RFQ if you need it."]
  ],

  /* Metal brands we deal in. Plain text names only (no logos). EDIT THIS LIST: keep only the brands you
     really stock or source, and remove any you do not. Brand names belong to their owners; listing a name
     here must not imply you are an authorised dealer unless you hold that authorisation. */
  brandsNote: "Brand names are trademarks of their respective owners and are shown only to indicate the makes we supply. Make, origin and mill-test documents are confirmed on your quotation and MTC.",
  brands: [
    { group: "National brands (India)", note: "Steel, stainless, pipe, tube and valve makers", items: [
      "Jindal Stainless", "Jindal Saw", "SAIL", "Tata Steel", "JSW Steel", "APL Apollo", "Welspun Corp", "Ratnamani Metals & Tubes",
      "Maharashtra Seamless", "Venus Pipes & Tubes", "Surya Roshni", "Prakash Steelage", "Suraj Limited", "Mukand", "Viraj Profiles",
      "Hindalco", "Hindustan Copper", "L&T Valves", "Kirloskar Brothers", "Audco", "Leader Valves", "Zoloto"
    ] },
    { group: "International brands", note: "Stainless, alloy, tube, valve and fitting makers", items: [
      "Outokumpu", "Aperam", "Acerinox", "POSCO", "Nippon Steel", "JFE Steel", "Sandvik", "Tubacex", "Tenaris", "Vallourec",
      "Salzgitter", "Butting", "ArcelorMittal", "Walsin Lihwa", "Yieh United Steel (YUSCO)", "TISCO / Baowu", "Swagelok", "Parker", "Alfa Laval", "KITZ", "Velan", "KSB"
    ] }
  ],
  brandKeys: ["brand", "brands", "make", "makes", "dealer", "authorised dealer", "authorized dealer", "mill", "mills"],

  /* Export and domestic supply reach. Used for the "Pan-India Supply & Worldwide Export" section and
     so that place names typed into search (e.g. "pipe supplier ahmedabad") are understood. */
  reach: {
    export: [
      ["UAE", "Dubai, Abu Dhabi, Sharjah, Jebel Ali"],
      ["Saudi Arabia", "Riyadh, Jeddah, Dammam, Jubail"],
      ["Qatar", "Doha, Ras Laffan"],
      ["Oman", "Muscat, Sohar, Salalah"],
      ["USA", "Houston, New York, Los Angeles"],
      ["Europe", "Germany, Italy, UK, Netherlands, Spain"],
      ["Also", "Kuwait, Bahrain, Africa, South-East Asia and other countries on request"]
    ],
    india: [
      ["West India", [
        ["Gujarat", "Ankleshwar, Ahmedabad, Surat, Vadodara, Bharuch, Rajkot, Dahej, Vapi, Gandhinagar"],
        ["Maharashtra", "Mumbai, Pune, Nagpur, Thane, Nashik"],
        ["Rajasthan", "Jaipur, Jodhpur, Udaipur, Kota"],
        ["Goa", "Panaji, Vasco da Gama"]
      ]],
      ["South India", [
        ["Karnataka", "Bengaluru, Mysuru, Mangaluru, Hubballi"],
        ["Tamil Nadu", "Chennai, Coimbatore, Madurai, Hosur"],
        ["Telangana", "Hyderabad, Warangal"],
        ["Andhra Pradesh", "Visakhapatnam, Vijayawada, Tirupati"],
        ["Kerala", "Kochi, Thiruvananthapuram, Kozhikode"]
      ]],
      ["North India", [
        ["Delhi NCR", "New Delhi, Gurugram, Noida, Faridabad, Ghaziabad"],
        ["Uttar Pradesh", "Lucknow, Kanpur, Agra, Varanasi"],
        ["Punjab", "Ludhiana, Amritsar, Jalandhar"],
        ["Haryana", "Panipat, Sonipat, Ambala"],
        ["Uttarakhand", "Dehradun, Haridwar, Rudrapur"],
        ["Himachal Pradesh", "Baddi, Shimla, Solan"],
        ["Jammu & Kashmir", "Jammu, Srinagar"],
        ["Chandigarh", "Chandigarh, Mohali"]
      ]],
      ["East & Central India", [
        ["West Bengal", "Kolkata, Howrah, Durgapur, Siliguri"],
        ["Odisha", "Bhubaneswar, Rourkela, Paradeep"],
        ["Jharkhand", "Jamshedpur, Ranchi, Bokaro"],
        ["Bihar", "Patna, Gaya"],
        ["Madhya Pradesh", "Indore, Bhopal, Pithampur"],
        ["Chhattisgarh", "Raipur, Bhilai, Korba"],
        ["North-East", "Guwahati and other cities in Assam, Tripura, Meghalaya, Manipur, Mizoram, Nagaland, Arunachal Pradesh, Sikkim"]
      ]]
    ],
    hubs: "Ahmedabad, Ankleshwar, Surat, Vadodara, Mumbai, Bengaluru, Chennai, Hyderabad"
  }
};
