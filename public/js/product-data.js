/* ===== Jindal: extended product data, per-product tables, catalogue tables ===== */
const RAW=`
@C Pipes & Tubes|પાઇપ્સ અને ટ્યુબ્સ
@S Stainless Steel (SS) Pipes & Tubes
SS 304 Seamless Pipe (ASTM A312)|1/2" to 24" NB; Sch 5S, 10S, 40S, 80S|Food processing, dairy equipment, architectural trims, general chemical transport|ASTM A312 / ASME SA312 TP304||No longitudinal weld, uniform strength all around the pipe body; supplied annealed and pickled|pipeSS,tol
SS 304 Welded ERW / EFW Pipe|1/2" to 48" NB; Sch 5S, 10S, 40S|Low-pressure liquid conveyance, handrails, structural supports|ASTM A312 / A358 TP304||Finish: annealed and pickled, or polished (grit 180 to 600)|pipeSS
SS 304L Seamless Precision Tube|OD 6 mm to 219 mm; thickness 0.5 mm to 12 mm|Heat exchangers, instrumentation lines, pharmaceutical piping|ASTM A213 / A269 TP304L; UNS S30403, EN 1.4307||Low carbon, precision tolerance, bright or pickled finish|tol
SS 316 Seamless Pipe (Marine Grade)|1/2" to 20" NB; Sch 5S–80S|Marine applications, coastal piping, chemical processing reactors|ASTM A312 / ASME SA312 TP316||Contains 2–3% molybdenum for better pitting resistance in chloride environments|pipeSS,tol
SS 316L Welded Pipe|2" to 36" NB; Sch 5S–40S|Offshore oil rigs, pharmaceutical manufacturing, pulp and paper mills|ASTM A312 / A358 TP316L||Low carbon content prevents carbide precipitation during welding|pipeSS
SS 321 Stabilized Seamless Tube|1/4" NB to 12" NB|Aircraft exhaust stacks, expansion joints, high-temperature steam lines|ASTM A213 / A312 TP321||Titanium stabilised against intergranular corrosion in the 430–815 °C (800–1500 °F) range|pipeSS,tol
SS 310 / 310S High-Temperature Tube|1/2" to 16" NB|Furnace components, radiant tubes, burner parts, heat treating equipment|ASTM A213 / A312 TP310S||Continuous service up to 1150 °C (2100 °F)|pipeSS
SS 904L Super Austenitic Pipe|1/2" to 8" NB|Pollution control equipment, seawater cooling systems, acid production plants|ASTM B677 / A312 UNS N08904||Exceptional resistance to sulphuric, phosphoric and acetic acids|pipeSS
SS 410 Martensitic Stainless Steel Tube|1/4" to 6" NB|Pump shafts, turbine blades, valve parts, cutlery components|ASTM A268 TP410||Heat treatment: quenched and tempered for high hardness and strength|
SS 316Ti Titanium-Stabilized Tubing|OD 6 mm to 114 mm|Chemical plants operating under fluctuating elevated temperatures|ASTM A213 / A249 TP316Ti; UNS S31635||Titanium stabilised 316 with good creep strength|tol
SS Square Hollow Section Pipes|15 × 15 mm up to 300 × 300 mm; thickness 1.0 to 12.0 mm|Structural frameworks, architectural facades, machinery frames|ASTM A554 / A500||Polished or mill finish, easy to fabricate|sqhs
SS Rectangular Hollow Section Tubes|20 × 10 mm up to 400 × 200 mm; thickness 1.0 to 12.0 mm|Heavy vehicle chassis, industrial conveyors, support gantries|ASTM A554 / A500||Polished or mill finish, easy to fabricate|sqhs
SS Capillary Tubing|OD 0.3 mm to 6.0 mm|Thermostats, medical catheters, pressure gauges|ASTM A269 / A632||Tolerance ± 0.02 mm; bright finish, seamless|
SS Duplex 2205 Seamless Pipe (UNS S31803 / S32205)|1/2" to 16" NB; Sch 20, 30, 40, STD, 80|Desalination plants, oil and gas subsea pipelines|ASTM A790 / ASME SA790; ASTM A789 (tube)||50-50 austenitic-ferritic microstructure with about double the yield strength of standard austenitic grades. Also supplied as ERW / welded duplex pipe (1/2" to 12" NB). Ends: plain, bevelled or threaded|pipeSS
SS Super Duplex 2507 Pipe (UNS S32750)|1/2" to 12" NB|Flue gas desulfurization (FGD) systems, offshore platforms|ASTM A790 / A928 UNS S32750||PREN above 42.5; very high strength and chloride resistance|pipeSS
SS Welded Pipes (ASTM A312 / A554 / A778 / A790)|1/8" NB to 48" NB; Sch 5S to Sch 80S; length as per requirement (max. up to 24 m)|Process piping, water treatment, chemical, food and architectural applications|ASTM A312, A554, A778, A790|Stainless steel grades 304/L/H/LN, 316/L/H/LN/Ti, 309, 310/L/H/S, 317/L/H, 321/H, 347/H; UNS S31500, UNS S31803, UNS S2205, UNS S32750, UNS S32760|Welded stainless pipe supplied up to 24 m length as per requirement|img=t_sched1,img=t_sched2,img=t_weight_chart,img=t_astm_std,img=t_tolerance,img=t_chem
SS Seamless Pipes (ASTM A312 / A790) Sch 10S to XXS|1/8" NB to 24" NB; Sch 10S to Sch XXS; length as per requirement (max. up to 24 m)|High-pressure and high-temperature process lines in chemical, petrochemical, oil and gas and power plants|ASTM A312, A790|Stainless steel grades 304/L/H/LN, 316/L/H/LN/Ti, 309, 310/L/H/S, 317/L/H, 321/H, 347/H; UNS S31500, UNS S31803, UNS S2205, UNS S32750, UNS S32760|Seamless stainless pipe supplied up to 24 m length as per requirement|img=t_sched1,img=t_sched2,img=t_weight_chart,img=t_astm_std,img=t_tolerance,img=t_chem
@S Carbon Steel & Alloy Steel Pipes
Carbon Steel Seamless Pipe ASTM A106 Grade B|1/8" to 26" NB; STD, XS, XXS, Sch 40 to Sch 160|High-temperature service in power plants, refineries, petrochemical plants|ASTM A106 Gr B / ASME SA106; ASME B36.10M|Carbon steel Gr B|Random length 4–7 m; black or varnished; also available with bevelled ends|pipeCS,ca=A106B
Carbon Steel Seamless Pipe ASTM A53 Gr. B|1/2" to 24" NB; Sch 40 / 80|Mechanical and pressure applications, steam, water, air and gas line transport|ASTM A53 Gr B (Type S seamless); ASME B36.10M|Carbon steel Gr B||pipeCS,ca=A53B
Low Temperature Carbon Steel (LTCS) Pipe ASTM A333 Gr. 6|1/2" to 24" NB; Sch 40 / 80 / 160|Cryogenic services, liquefied natural gas (LNG) transport, refrigeration plants|ASTM A333 Gr 6|Low-temperature carbon steel Gr 6|Impact tested at -45 °C (-50 °F)|pipeCS,ca=A333
Alloy Steel Seamless Pipe ASTM A335 Grade P11 (1.25Cr-0.5Mo)|1/2" to 24" NB|High-pressure boilers, superheater headers, power generation steam piping|ASTM A335 P11 / ASME SA335|Alloy steel P11||pipeCS,ca=P11
Alloy Steel Seamless Pipe ASTM A335 Grade P22 (2.25Cr-1Mo)|1/2" to 28" NB|Ultra-supercritical thermal power plants, high-temperature chemical reactions|ASTM A335 P22 / ASME SA335|Alloy steel P22||pipeCS,ca=P22
Alloy Steel Seamless Pipe ASTM A335 Grade P91 (9Cr-1Mo-V)|1/2" to 24" NB|High-efficiency thermal power stations, main steam lines|ASTM A335 P91 / ASME SA335|Alloy steel P91|Outstanding high-temperature creep strength|pipeCS,ca=P91
Carbon Steel ERW Line Pipe API 5L Grade B|2" to 24" NB|Oil and natural gas transmission pipelines|API 5L Gr B (PSL1 / PSL2)|Carbon steel Gr B||pipeCS,ca=API5LB
API 5L X42 / X52 / X60 / X70 High Yield Line Pipes|4" to 56" NB|Long-distance cross-country oil and gas pipelines|API 5L X42 / X52 / X60 / X70 (PSL1 / PSL2)|High-yield line pipe steel||ca=X42+X52+X60+X70
Carbon Steel Boiler Tubes ASTM A178 / A192 / A210|OD 12.7 mm to 127 mm|Fire-tube and water-tube boilers, heat exchangers, condensers|ASTM A178 / A192 / A210 A1|Carbon steel||ca=A192+A210
CS / Alloy Seamless Tubes (Cold Drawn / Heat Treated)|OD 6 mm to 323.9 mm; thickness 0.5 mm to 12 mm|Marine, petroleum plants, construction, fossil-fuel and nuclear power plants, transportation|ASTM A53, A106, A192, A213, A210, A335 (P1, P5, P9, P11, P22, P91, T11, T22, T9, T91), A334|Carbon steel / alloy steel (Gr 1, Gr 3, Gr 6)|Condition: hot finish / cold finish, heat treated and stress relieved, bright annealed. Bend radius 1.5 D to 2 D, DU bend. Length: random 4 to 7 m, fixed lengths up to 28 m|
@S Mild Steel (MS) & Galvanized Iron (GI) Pipes
MS Black ERW Round Pipes (IS 1239 / IS 3589)|15 mm to 400 mm NB; Light / Medium / Heavy|Water supply, fire fighting systems, agricultural irrigation, scaffolding|IS 1239 (Part 1) up to 150 NB; IS 3589 for 150–500 NB|Mild steel|Black finish; plain, screwed or socketed ends on request|is1239,is3589
MS Heavy Class Structural Pipes|Thickness 2.0 mm to 10.0 mm|Structural fabrication, industrial shed columns, automobile chassis|IS 1161 / IS 3589|Mild steel||is3589
Hot-Dip Galvanized Iron (GI) Pipes (IS 1239)|15 mm to 150 mm NB; Light / Medium / Heavy|Potable water distribution, outdoor plumbing, greenhouse framing|IS 1239 (Part 1) galvanised|Galvanised iron|Zinc coating minimum 70–100 microns, hot-dip process|is1239
MS Precision Steel Tubes (IS 3074 / DIN 2393)|OD 10 mm to 102 mm|Hydraulic cylinders, automotive shock absorbers, propeller shafts|IS 3074 / DIN 2393 / EN 10305|Mild steel|Tight OD and wall tolerance, bright finish|
MS Hollow Sections (SHS/RHS)
@S Copper, Brass, Special Alloy & Other Pipes
Copper Seamless Tubes (C12200 - DHP Grade)|OD 3 mm to 100 mm; wall thickness 0.4 mm to 6 mm|HVAC systems, refrigeration coils, plumbing, medical gas pipelines|ASTM B280 / B68 / B75; C12200 DHP|Copper C12200 (DHP)||
Copper Water & Gas Tubes (ASTM B88 / EN 1057)|1/2" to 2" nominal; Type K, L, M|Domestic water service, fuel gas distribution, underground water lines|ASTM B88 / EN 1057|Copper||cu
Brass Seamless Pipes (C36000 / C27000)|OD 4.76 mm to 75 mm; wall 0.5 mm to 6 mm|Condenser tubes, musical instruments, decorative architectural fittings, ammunition|ASTM B135 / BS 2871 / EN 12451|Brass C36000 / C27000||
Cupro-Nickel Pipes (90/10 - C70600 & 70/30 - C71500)|1/2" to 12" NB|Seawater cooling systems, desalination plants, marine heat exchangers|ASTM B111 / B466 / BS 2871 Part 3 / EN 12451|Cu-Ni 90/10 (C70600), 70/30 (C71500)|Extreme resistance to bio-fouling and seawater corrosion|
Titanium Seamless Pipes Grade 2 & Grade 5|1/2" to 6" NB|Aerospace hydraulic systems, chlorine chemical plants, marine exhaust setups|ASTM B338 / B861 Gr 2, Gr 5 (Ti-6Al-4V)|Titanium Gr 2 / Gr 5||
Inconel 600 / 625 Seamless Tubes|OD 6.35 mm to 254 mm; thickness 0.6 mm to 20 mm|Aerospace engine parts, chemical processing reactors, nuclear engineering|ASTM / ASME SB 167 UNS N06600; SB 444 / SB 705 UNS N06625|Inconel 600 (N06600) / 625 (N06625)|Forms: round, square, rectangle, coil, U-bend, hydraulic tube. Seamless, ERW and welded|
Monel 400 Alloy Pipes|1/2" to 12" NB|Hydrofluoric acid processing, marine engineering, alkylation units|ASTM / ASME SB 163 / SB 165 UNS N04400|Monel 400 (N04400)||
Hastelloy C276 Tubes|OD 6.35 mm to 114 mm|Flue gas cleaning, chemical waste processing, pulp bleaching equipment|ASTM / ASME SB 619 / SB 622 / SB 626 UNS N10276|Hastelloy C276 (N10276)||
Nickel 200 / 201 Pipes & Tubes|1/8" to 12" NB|Caustic soda plants, food processing, electronics|ASTM / ASME SB 163 / SB 161 UNS N02200 / N02201|Nickel 200 / 201||
Aluminium Round Seamless Tubes (Alloy 6063 / 6061-T6)|OD 10 mm to 150 mm|Pneumatic control lines, architectural scaffolding, ladder framing|ASTM B210 / B221; 6063, 6061-T6, 2024-O/T3, 5052-O|Aluminium 6063 / 6061-T6|Resistant to corrosion, abrasion resistant, good strength-to-weight ratio|
Ductile Iron (DI) Centrifugally Cast Water Pipes (ISO 2531 / EN 545)|80 mm to 2000 mm diameter|Municipal drinking water supply, sewage disposal mains|ISO 2531 / EN 545 / IS 8329|Ductile iron|Centrifugally spun cast; cement or resin lined; spigot and socket (push-on) or flanged|
Cast Iron (CI) Drain Pipes|50 mm to 300 mm|Soil, waste and rainwater drainage gravity systems in residential and commercial buildings|IS 1729 / IS 3989|Cast iron||
IBR Approved Boiler Tubes & Seamless Steam Pipes|1/2" to 24" NB; Sch 20 to XXS|High-pressure industrial steam boilers and power plants|Indian Boiler Regulations; IBR Form III-C; ASTM A312 / A213 TP304 / 304L / 316 / 316L / 321 / 310 / 347|Carbon steel or stainless steel|Seamless; plain end, bevelled end or threaded; single random, double random and cut length|pipeCS
Copper Bus Bars & Rods|Bus bar 6 mm width up to 200 mm × thickness 0.5 to 25 mm; rod 3 mm to 200 mm dia|Electrical panels, switchgear, earthing, machining|ASTM B187 / B133; grades DHP, DLP, ETP|Copper ETP / DHP||
Brass Rods & Bars|Dia 3 mm to 200 mm|Fasteners, valves, machined parts, electrical terminals|ASTM B16 / B135 / IS 319; C36000 / C27000|Brass||
Copper, Brass & Gun Metal Products (Pipe, Sheet, Coil, Bars, Wire, Fittings)|Thickness and size as per customer requirement|All types of industrial raw materials and fittings in copper, brass, aluminium and gun metal|As per customer specification|Copper, brass, aluminium and gun metal|Pipe, sheet, coil, round bar, square bar, hex bar, wire and pipe fittings|vspec=wformula
@C Pipe Fittings & Bends|પાઇપ ફિટિંગ્સ અને બેન્ડ્સ
@S Stainless Steel Buttweld Fittings & Bends
SS 304 90 Degree Long Radius (LR) Elbow|1/2" to 24" NB; Sch 10S to Sch XXS|Seamless change of piping direction with minimal pressure drop|ASTM A403 WP304 / ASME B16.9||Long radius = 1.5 × NPS|elbowLR
SS 304 90 Degree Short Radius (SR) Elbow|1" to 24" NB; Sch 5S–80S|Tight spaces where standard radius elbows cannot fit|ASTM A403 WP304 / ASME B16.28||Short radius = 1 × NPS|elbowSR
SS 304 45 Degree Elbow|1/2" to 24" NB; Sch 5S–80S|Gradual directional shifts in chemical process lines|ASTM A403 WP304 / ASME B16.9|||elbow45
SS 304 Equal Tee / Straight Tee|1/2" to 24" NB; Sch 5S–80S|Branching pipeline flow at 90 degrees with equal diameter outlets|ASTM A403 WP304 / ASME B16.9|||tee
SS 304 Reducing Tee|1/2" to 24" NB; run × branch|Branching flow while stepping down line size simultaneously|ASTM A403 WP304 / ASME B16.9|||tee
SS 304 Concentric Reducer|1/2" to 24" NB|Joining pipes of different diameters along a common centre axis|ASTM A403 WP304 / ASME B16.9|||redu
SS 304 Eccentric Reducer|1/2" to 24" NB|Keeps flat top or bottom alignment on horizontal pump suction lines to prevent air pockets|ASTM A403 WP304 / ASME B16.9|||redu
SS 304 Pipe Cap (Dish Cap)|1/2" to 24" NB|Permanent sealing of dead ends in piping systems|ASTM A403 WP304 / ASME B16.9|||cap
SS 304 Long Radius Bends (180° Return Bends)|1" to 12" NB|Heat exchangers, furnace coils, hair-pin coils|ASTM A403 WP304 / ASME B16.9|||ret
SS 316 90 Degree Long Radius Elbow|1/2" to 24" NB; Sch 10S to XXS|Corrosive chemical fluid directional changes|ASTM A403 WP316 / ASME B16.9|||elbowLR
SS 316 Equal & Reducing Tees|1/2" to 24" NB|Branching in saline, acidic or pharmaceutical fluid lines|ASTM A403 WP316 / ASME B16.9|||tee
SS 316 Concentric & Eccentric Reducers|1/2" to 24" NB|Diameter transitions in corrosive chemical processing layouts|ASTM A403 WP316 / ASME B16.9|||redu
SS 316L Sanitary Buttweld Fittings (Dairy Bends, Tees, Reducers)|1/2" to 12" NB|Pharmaceutical, biotechnology, food and beverage processing|ASTM A270 / A403 WP316L; DIN 11850 / ISO 2037|Stainless steel 316L|Surface finish: inner Ra below 0.4 µm, electro-polished|tee
SS 321 High-Temperature Buttweld Elbows & Tees|1/2" to 24" NB|High-temperature steam and exhaust piping networks|ASTM A403 WP321 / ASME B16.9||Titanium stabilised|elbowLR,tee
Duplex Steel UNS S31803 / S32205 Buttweld Fittings|1/2" to 24" NB|High-strength marine and offshore oil and gas piping connections|ASTM A815 WP S31803 / S32205 / ASME B16.9||Duplex austenitic-ferritic steel|elbowLR,tee
SS Stub End
SS Pipe Bends (3D / 5D / 7D)
@S Carbon Steel & Alloy Steel Buttweld Fittings
Carbon Steel ASTM A234 / A420 WPL6 Buttweld Elbows (90° / 45°)|1/2" to 48" NB; Sch 40 / 80 / XS / XXS|High-pressure and low-temperature carbon steel piping networks|ASTM A234 WPB (ambient) / A420 WPL6 (low temperature); ASME B16.9|Carbon steel WPB / WPL6||elbowLR,elbow45
Carbon Steel Equal & Reducing Tees (ASTM A234 WPB)|1/2" to 48" NB|Industrial oil, gas and steam header branching|ASTM A234 WPB / ASME B16.9|Carbon steel WPB||tee
Carbon Steel Concentric and Eccentric Reducers (ASTM A234 WPB)|1/2" to 48" NB|Line size adjustments in industrial fluid transport|ASTM A234 WPB / ASME B16.9|Carbon steel WPB||redu
Alloy Steel ASTM A234 WP11 / WP22 / WP91 Buttweld Fittings|1/2" to 48" NB|Power plant high-temperature steam systems and petrochemical reactors|ASTM A234 WP11 / WP22 / WP91 / ASME B16.9|Alloy steel WP11 / WP22 / WP91||elbowLR,tee
High-Yield Carbon Steel Buttweld Fittings (MSS SP-75 WPHY 42 to 70)|2" to 60" NB|High-pressure cross-country natural gas pipeline pigging systems|MSS SP-75 WPHY 42 / 52 / 60 / 65 / 70|High-yield carbon steel||
@S Socket Weld & Threaded Forged Fittings
SS 304 Socket Weld 90 Degree Elbow|1/8" to 4" NB; Class 3000 / 6000 / 9000|High-pressure small-bore chemical and instrumentation piping|ASME B16.11; ASTM A182 F304|||sw
SS 304 Socket Weld Tee & Cross|1/8" to 4" NB; Class 3000 / 6000 / 9000|Small-diameter branching for high-pressure fluid headers|ASME B16.11; ASTM A182 F304|||sw
SS 304 Socket Weld Coupling (Full & Half)|1/8" to 4" NB; Class 3000 / 6000 / 9000|Joining two sections of small-bore pipe or installing branch connections|ASME B16.11; ASTM A182 F304|||sw
SS 304 Threaded NPT / BSP 90 Degree Elbow|1/8" to 4" NB; Class 2000 / 3000 / 6000|Removable mechanical connections in utility and water lines|ASME B16.11; ASTM A182 F304; NPT / BSP|||sw
SS 304 Threaded Equal Tee & Reducing Tee|1/8" to 4" NB; Class 2000 / 3000 / 6000|Threaded branch connections in compressed air and water networks|ASME B16.11; ASTM A182 F304; NPT / BSP|||sw
SS 304 Threaded Union (Cone & Seat Joint)|1/8" to 2" NB; Class 3000|Facilitating easy dismantling and maintenance of piping runs|ASME B16.11 / MSS SP-83; ASTM A182 F304|||sw
SS 304 Hex Nipple, Barrel Nipple & Reducing Nipple|1/8" to 4" NB|Connecting two female threaded fittings or valves|ASTM A312 / A182 F304; NPT / BSP|||
SS 304 Threaded Plug, Bushing & Cap|1/8" to 4" NB; Class 3000 / 6000|Closing off female pipe threads or reducing socket openings|ASME B16.11; ASTM A182 F304; NPT / BSP|||sw
SS 316 Socket Weld Elbows, Tees & Couplings|1/8" to 4" NB; Class 3000 / 6000 / 9000|Corrosive fluid high-pressure instrumentation lines|ASME B16.11; ASTM A182 F316|||sw
SS 316 Threaded Fittings (NPT, BSPT, BSPP threads)|1/8" to 4" NB; Class 2000 / 3000 / 6000|Offshore instrumentation and chemical dosing lines|ASME B16.11; ASTM A182 F316|||sw
Carbon Steel ASTM A105 Forged Socket Weld Elbows & Tees|1/8" to 4" NB; Class 3000 / 6000 / 9000|High-pressure hydraulic oil and steam condensate systems|ASME B16.11; ASTM A105|Carbon steel A105||sw
Carbon Steel ASTM A105 Forged Threaded Unions & Nipples|1/8" to 4" NB; Class 3000|Mechanical piping assemblies in heavy industrial plants|ASME B16.11 / MSS SP-83; ASTM A105|Carbon steel A105||sw
Alloy Steel ASTM A182 F11 / F22 / F91 Forged Fittings|1/8" to 4" NB; Class 3000 / 6000 / 9000|High-temperature steam drain lines and bypass networks|ASME B16.11; ASTM A182 F11 / F22 / F91|Alloy steel F11 / F22 / F91||sw,ca=F11+F22+F91
Stainless Steel Swage Nipples (Concentric & Eccentric)|1/8" to 4" NB|Transitioning between different pipe sizes in threaded or socket weld systems|BS 3799 / ASTM A182 F304 / F316|||
@S Branch Fittings & Olets
Stainless Steel Lateral Tees (45° Branch Tees)|1/2" to 24" NB|Smooth directional merging of fluid streams|ASTM A403 / ASME B16.9; MSS SP-43|||
Carbon Steel Weldolets (ASTM A105)|1/4" to 24" NB branch (run up to 48")|Branch connections providing integral reinforcement without weakening the main header pipe|MSS SP-97; ASTM A105|Carbon steel A105||olet
Sockolets & Threadolets for Small Bore Branching|1/8" to 4" NB; Class 3000 / 6000|Direct branch takeoff for pressure gauges and vent lines|MSS SP-97; ASTM A105 / A182 F304 / F316||Socket weld or threaded branch|olet
Elbolets & Nipolets|1/8" to 4" NB branch|Branching directly on elbow bends to save space|MSS SP-97; ASTM A105 / A182||Nipolet = nipple-type outlet|olet
Sweepolets for High-Stress Piping Headers|2" to 24" NB|Reducing stress concentration in critical high-pressure oil and gas headers|MSS SP-97; ASTM A105 / A182|Carbon steel / alloy steel / SS||olet
Lateral Olets and Access Tees|1/2" to 24" NB|Specialized pipeline cleaning and pigging access points|MSS SP-97; ASTM A105 / A182|||olet
@S Butt-Weld & Forged Fittings (Catalogue Range)
SS / CS / Alloy Steel Butt-Weld Fittings (ASME B16.9 / B16.28 / MSS SP-43)|1/8" NB to 48" NB (seamless and 100% X-ray welded, fabricated)|Allowing the flow of fluids such as steam, water, air and oil through the required cross-section, with diversion of flow to the desired point|ASME / ANSI B16.9, ANSI B16.28, MSS SP-43|Stainless steel, carbon steel and alloy steel|Schedules: 5S, 10S, 40S, 80S, 10, 20, 40, STD, 60, 80, XS, 100, 120, 140, 160, XXS and custom thickness. Dimension: B16.5, BS 4504, EN-1092. Long bend with radius R = 3D, 5D and 10D; pigable bend and as per your drawing. Value added service: polish (electro and commercial), annealed and pickled, sand blasting, machining|img=t_buttweld
Forged Socket-Weld & Threaded Fittings (ASME B16.11)|1/8" NB to 4" NB (socket weld); thread class 2000, 3000, 6000 and 9000 LBS|Allowing flow of fluids such as steam, water, air and oil through the desired size of flowing cross-section under critical working conditions|ASTM A182 F304 / 304L / 304H / 316 / 316L / 317 / 317L / 321 / 310 / 904L; ASTM A105 / A105N / A694 F42 to F70 / A350 LF3 / LF2; ASTM A182 F1 / F5 / F9 / F11 / F22 / F91|Stainless steel, carbon steel and alloy steel; also Monel, nickel, Inconel, Hastelloy, copper, brass, bronze, titanium, tantalum, bismuth, aluminium, high speed steel, zinc and lead|Range: elbow, tee, union, cross, coupling, cap, bushing, plug, swage nipple, welding boss, hexagon nipple, barrel nipple, welding nipple, parallel nipple, street elbow, hexagon nut, hose nipple, bend, adapter, insert, weldolet, elbowlet, sockolet, threadolet, nipolet, letrolet|img=t_forged,sw
@C Flanges|ફ્લેન્જ્સ
@S Stainless Steel Flanges (ASME B16.5, DIN, JIS, IS)
SS 304 Weld Neck Flange (RF / RTJ)|1/2" to 48" NB; Class 150, 300, 600, 900, 1500, 2500|High-pressure, high-temperature fluid service with smooth stress distribution|ASME B16.5 / B16.47; ASTM A182 F304||Tapered hub gives a strong joint|fl
SS 304 Slip-On Flange (SO)|1/2" to 24" NB; Class 150–1500|Low-cost option allowing easy alignment and sliding over the pipe end before welding|ASME B16.5; ASTM A182 F304|||fl
SS 304 Blind Flange (BL)|1/2" to 60" NB; Class 150–2500|Sealing the ends of piping systems, pressure vessels and valve openings|ASME B16.5 / B16.47; ASTM A182 F304|||fl
SS 304 Socket Weld Flange (SW)|1/2" to 2 1/2" NB; Class 150–1500|Small-diameter high-pressure piping where internal weld protrusion must be avoided|ASME B16.5; ASTM A182 F304|||fl
SS 304 Threaded / Screwed Flange|1/2" to 24" NB; Class 150–2500|Used in explosive zones or areas where welding is prohibited|ASME B16.5; ASTM A182 F304; NPT / BSP|||fl
SS 304 Lap Joint Flange (Loose Flange)|1/2" to 24" NB; Class 150–2500|Used with a stub end; economical when piping is made of expensive corrosion-resistant alloys|ASME B16.5; ASTM A182 F304|||fl
SS 304 Long Weld Neck (LWN) Flange|As per order|Providing integral nozzle connection to vessels and columns|ASME B16.5 / MSS SP-44 / custom; ASTM A182 F304|||
SS 316 Weld Neck Flange (Raised Face / Ring Type Joint)|1/2" to 48" NB; Class 150–2500|Corrosive chemical process lines operating under extreme pressure|ASME B16.5; ASTM A182 F316|||fl
SS 316 Slip-On & Blind Flanges|1/2" to 60" NB; Class 150–2500|Marine and chemical tank nozzle connections|ASME B16.5; ASTM A182 F316|||fl
SS 316L Low Carbon Flanges|1/2" to 60" NB; Class 150–2500|Chemical environments susceptible to weld decay and intergranular corrosion|ASME B16.5; ASTM A182 F316L|||fl
SS 321 & SS 310 High-Temperature Flanges|1/2" to 60" NB; Class 150–2500|Exhaust ducts, thermal oxidizers and furnace piping connections|ASME B16.5; ASTM A182 F321 / F310|SS 321 / SS 310||fl
Industrial Flanges (ANSI B16.5 / B16.47 Series A & B / MSS SP-44 / API 605)|1/2" (15 NB) to 48" (1200 NB); 150#, 300#, 400#, 600#, 900#, 1500#, 2500#; PN6, PN10, PN16, PN25, PN40, PN64|Pipeline, process, power, oil and gas and chemical plant connections|ANSI B16.5, ANSI B16.47 Series A & B, MSS SP44, ASA, API-605|Stainless steel ASTM A182 F202, F304 / 304L / 304H, F316 / 316L, F316H, F316Ti, F310, F321, F904L; alloy steel ASTM A182 F1, F5, F9, F11, F22, F91; carbon steel ASTM A105 / A105N, A350 LF1, LF2 CL1 / CL2, LF3 CL1 / CL2, A694 F42 to F70, A516 Gr 60 / 65 / 70 (spectacle blind, spacer ring / spade flange), steel RST 37.2, C22.8|Also Monel, nickel, Inconel, Hastelloy, copper, brass, tantalum, bismuth, aluminium, high speed steel, zinc, lead. Types: weld neck (WNRF), slip-on (SORF), blind (BLRF), lap joint (SOLJ), socket-weld (SWRF), screwed (threaded), long weld neck (LWNRF), spectacle blind, spacer and blind, ring type joint (RTJ), reducing, raised face (RF), orifice, large diameter, custom, drawing, forged, plate and flat face flanges|img=t_fl_150_300,img=t_fl_600_900,img=t_fl_bs10,img=t_dim_tol,fl
@S Carbon Steel & Alloy Steel Flanges
Carbon Steel ASTM A105 Weld Neck Flange|1/2" to 60" NB; Class 150 to 2500|Oil refineries, petrochemical plants and steam power headers|ASME B16.5; ASTM A105|Carbon steel A105||fl,ca=A105
Carbon Steel ASTM A105 Slip-On & Blind Flanges|1/2" to 60" NB; Class 150–2500|General industrial water, air and oil pipeline blanking and jointing|ASME B16.5; ASTM A105|Carbon steel A105||fl
Carbon Steel ASTM A105 Socket Weld Flange|1/2" to 2 1/2" NB; Class 150–1500|Small-bore high-pressure utility lines|ASME B16.5; ASTM A105|Carbon steel A105||fl
Low Temperature Carbon Steel ASTM A350 LF2 Flanges|1/2" to 60" NB; Class 150–2500|Low-temperature hydrocarbon processing and refrigeration loops|ASME B16.5; ASTM A350 LF2 Cl 1|Low-temperature carbon steel LF2|Impact tested at about -46 °C|fl,ca=LF2
High-Yield Carbon Steel MSS SP-44 / API 6A Flanges (WPHY 52, 60, 65, 70)|As per order; Class 150–2500|High-pressure oil and gas transmission pipeline valve stations|MSS SP-44 / API 6A; ASTM A694 F52 / F60 / F65 / F70|High-yield carbon steel||
Alloy Steel ASTM A182 Grade F11 / F22 Weld Neck Flanges|1/2" to 60" NB; Class 150–2500|Power plant high-temperature steam turbine connections|ASME B16.5; ASTM A182 F11 / F22|Alloy steel F11 / F22||fl,ca=F11+F22
Alloy Steel ASTM A182 Grade F91 High-Temp Flanges|1/2" to 60" NB; Class 150–2500|Advanced thermal power station boiler interconnections|ASME B16.5; ASTM A182 F91|Alloy steel F91||fl,ca=F91
@S Special Purpose & Non-Ferrous Flanges
Duplex Steel UNS S31803 / S32205 Flanges|1/2" to 48" NB; Class 150–2500|Seawater desalination, chemical tanker piping|ASME B16.5; ASTM A182 F51 / F60|||fl
Super Duplex UNS S32750 Flanges|1/2" to 48" NB; Class 150–2500|Highly corrosive offshore oil platform topside piping|ASME B16.5; ASTM A182 F53|||fl
Cupro-Nickel (90/10 and 70/30) Slip-On Flanges|1/2" to 24" NB|Seawater fire-fighting ring mains and cooling lines|ASME B16.5 / EEMUA 146; ASTM B151|Cu-Ni 90/10 / 70/30||
Monel 400 & Inconel 625 Corrosion-Resistant Flanges|1/2" to 24" NB; Class 150–2500|Chemical acid concentration units and aerospace test rigs|ASME B16.5; ASTM B564 UNS N04400 / N06625|Monel 400 / Inconel 625||fl
Titanium Grade 2 Flanges|1/2" to 24" NB|Chlorine production plants, aggressive chemical handling|ASME B16.5; ASTM B381 Gr 2|Titanium Gr 2||fl
Aluminum Alloy Flanges|1/2" to 24" NB|Cryogenic air separation plants, light-weight pneumatic installations|ASME B16.5; ASTM B247 6061-T6|Aluminium alloy||
@S Specialized Flange Designs
Spectacle Blind Flange (Figure-8 Blind - ASME B16.48)|1/2" to 24" NB; Class 150–2500|Positive isolation of pipeline sections during maintenance|ASME B16.48 / API 590||Figure-8 plate: one open disc, one blind disc|
Orifice Flange Assembly (Complete with bolts, jacking screws, and tappings)|1/2" to 24" NB; Class 300–2500|Measuring fluid or gas flow rates using differential pressure meters|ASME B16.36||Supplied as a pair with jack screws and tapping|
Spacer and Paddle Blind Flanges|2" to 48" NB|Temporary or permanent blinding in large process lines|ASME B16.48 / API 590|||
Reducing Flange|1/2" to 24" NB|Flanged connection that simultaneously reduces pipe size|ASME B16.5|||
Expander Flange|1/2" to 24" NB|Flanged joint featuring a built-in hub expansion profile|ASME B16.5|||
Nipoflange & Weldoflange Combinations|1/2" to 24" NB|Single-piece branching and flanged takeoff units|MSS SP-97 / ASME B16.5|||
Rubber-Lined / PTFE-Lined Carbon Steel Flanges|1/2" to 24" NB|Highly corrosive acid and chemical slurry transfer lines|ASME B16.5 / IS 6392; PTFE or rubber lining|Carbon steel with lining||
Square Flanges & Oval Flanges|As per drawing|Hydraulic oil reservoirs and pump manifolds|As per drawing|||
JIS Standard Flanges (5K, 10K, 16K, 20K)|10 mm to 600 mm|Japanese marine equipment and imported machinery connections|JIS B2220 / B2238|||
DIN Standard Flanges (PN6, PN10, PN16, PN25, PN40, PN64)|DN 10 to DN 600|European standard chemical plant equipment|DIN 2576 / 2501 / 2502 / 2543 / 2545; EN 1092-1|||
BS 10 Table D, E, F, H Flanges|1/2" to 24" NB|British standard agricultural and industrial water pumps|BS 10 Table D / E / F / H|||
ASME B16.47 Series A & B Large Diameter Flanges (26" to 60"+)|26" to 60" NB; Class 75–900|Large transmission pipelines and pressure vessels|ASME B16.47 Series A (MSS SP-44) / Series B (API 605)|||
RTJ Groove Flanges with Special Octagonal Gaskets|1/2" to 24" NB; Class 600 and above|High-pressure high-integrity hydrocarbon sealing (above Class 900)|ASME B16.5 / API 6A; ring gaskets ASME B16.20|||
Epoxy Coated Steel Flanges|1/2" to 48" NB|Underground water and sewage infrastructure protection|IS 6392 / AWWA C207; epoxy coated|Carbon steel with epoxy coating||
Galvanized Carbon Steel Flanges|1/2" to 48" NB|Outdoor open-air plumbing and fire hydrant systems|IS 6392 / ASME B16.5; hot-dip galvanised|Galvanised carbon steel||
Custom Drilled Non-Standard Flanges|As per drawing|Retrofitting old industrial machinery and legacy equipment|As per drawing / sample|||
@C Valves|વાલ્વ્સ
@S Stainless Steel Valves
SS 304 2-Piece Design Ball Valve (Threaded / NPT)|1/4" to 4"; 1000 WOG|General liquid and gas shut-off service|API 608 / ASME B16.34; CF8|Stainless steel CF8 (304)|Quarter-turn, tight sealing|valveP
SS 304 3-Piece Design Ball Valve (Investment Cast)|1/4" to 4"|Easy inline cleaning and maintenance without disturbing pipe runs|API 608 / ASME B16.34; CF8|Stainless steel CF8 (304)||valveP
SS 316 Fire-Safe Certified Ball Valve|1/2" to 12"; Class 150 / 300|Flammable petrochemical fluid isolation|API 607 / API 6FA fire-safe; API 608 / BS 5351; CF8M|Stainless steel CF8M (316)||valveP
SS 304 / 316 Gate Valve (Bolted Bonnet, Rising Stem)|1/2" to 24"; Class 150 / 300 / 600|Full flow on/off service with minimal pressure drop|API 600 / API 602 / BS 1414; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)||valveP
SS 304 / 316 Globe Valve (Plug Disc)|1/2" to 12"; Class 150 / 300 / 600|Throttling and regulating fluid flow rates in process lines|BS 1873 / API 623; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)||valveP
SS 304 / 316 Swing Check Valve|1/2" to 24"; Class 150 / 300 / 600|Preventing reverse flow in horizontal piping loops|BS 1868 / API 594; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)||valveP
SS 304 / 316 Lift Check Valve|1/2" to 12"; Class 150 / 300 / 600|Vertical and horizontal high-pressure check applications|BS 1868 / API 602; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)||valveP
SS Wafer Type Butterfly Valve (EPDM / PTFE Seat)|2" to 36"; Class 150 / PN10–PN16|Quick quarter-turn shut-off in water and chemical lines|API 609 / EN 593; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)|Seat: EPDM or PTFE|valveP
SS Lug Type Butterfly Valve|2" to 36"; Class 150 / PN10–PN16|End-of-line service and dead-end isolation|API 609 / EN 593; CF8 / CF8M|SS 304 (CF8) / SS 316 (CF8M)||valveP
SS Pneumatic Actuated Ball Valve (Rack & Pinion)|1/2" to 12"; Class 150 / 300; double or single acting|Automated remote control in chemical processing plants|API 608 / API 6D with ISO 5211 actuator|Stainless steel CF8M||valveP
SS Motorized Electric Control Valve|1/2" to 12"; 4–20 mA signal|Precise automated flow modulation and PID loop control|Electric actuator with positioner; ASME B16.34|Stainless steel CF8M||valveP
@S Carbon Steel & Industrial Process Valves
Carbon Steel ASTM A216 WCB Gate Valve|2" to 24"; Class 150 / 300 / 600|High-pressure oil refineries and steam power headers|API 600 / BS 1414; ASTM A216 WCB|Carbon steel WCB||valveP,ca=WCB
Carbon Steel WCB Globe Valve|2" to 16"; Class 150 / 300 / 600|Steam flow throttling and pressure reduction setups|BS 1873 / API 623; ASTM A216 WCB|Carbon steel WCB||valveP
Carbon Steel WCB Swing Check Valve|2" to 24"; Class 150 / 300 / 600|Prevention of backflow in high-capacity pumps|API 594 / BS 1868; ASTM A216 WCB|Carbon steel WCB||valveP
Carbon Steel Dual Plate Wafer Check Valve|2" to 48"; Class 150 / 300 / 600|Compact, lightweight backflow prevention in large water mains|API 594; wafer / lug|Carbon steel WCB / CF8M||valveP
Forged Steel Socket Weld / Threaded Gate & Globe Valves (ASTM A105)|1/2" to 2"; Class 800 to 2500|High-pressure power plant drain and vent lines|API 602 / BS 5352; ASTM A105|Forged carbon steel A105||valveP
Forged Steel Piston Check Valve|1/2" to 2"; Class 800 to 2500|High-pressure reciprocating compressor discharge lines|API 602 / BS 5352; ASTM A105|Forged carbon steel A105||valveP
Y-Type Strainer (SS 304 / SS 316 / Cast Steel)|1/2" to 24"; Class 150 / 300; mesh 20–100|Filtering solid debris from liquids and gases ahead of pumps and control valves|ASME B16.34 / BS 1873|SS 304 / SS 316 / cast steel||
Basket Type Pipeline Strainer|2" to 24"; Class 150 / 300|High-capacity continuous filtration in large industrial water lines|ASME B16.34|||
Cast Iron Sluice Gate Valve (Non-Rising Stem)|50 mm to 600 mm; PN10 / PN16|Municipal water distribution and sewage treatment works|IS 14846 / BS 5163|Cast iron||
Cast Iron Butterfly Valve (Gear Operated)|50 mm to 1200 mm; PN10 / PN16|HVAC chilled water circulation networks|IS 13095 / BS EN 593|Cast iron||
Diaphragm Valve (Weir Type - Lined with PTFE / EPDM)|1/2" to 12"|Slurries, corrosive chemicals and sterile pharmaceutical fluids|MSS SP-88 / BS 5156||Sealed bonnet, no stem leakage|
Pressure Safety Valve (PSV) / Relief Valve (SS / Carbon Steel)|1/2" to 8"; set pressure as per order|Overpressure protection for boilers, pressure vessels and pipelines|API 526 / API 520; ASME Sec VIII|SS / carbon steel||
Air Release Valve (Single / Double Orifice)|25 mm to 300 mm; PN10 / PN16|Venting trapped air pockets in municipal water transmission pipelines|IS 14845 / AWWA C512|||
Foot Valve with Strainer (Cast Iron / Brass / SS)|25 mm to 300 mm|Preventing loss of prime in centrifugal water pumps|IS 4038 / BS 5154|Cast iron / brass / SS||
Knife Gate Valve (Unidirectional / Bidirectional SS Blade)|2" to 48"|Wastewater treatment, paper pulp, mining slurry handling|MSS SP-81 / TAPPI TIS 405-8|||
Pinch Valve (Manual / Pneumatic Sleeve)|1" to 12"|Abrasive powder, slurry and viscous fluid control|Manufacturer standard|||
Triple Offset Metal Seated Butterfly Valve|2" to 60"; Class 150 / 300 / 600|Zero-leakage high-temperature steam and gas isolation|API 609 / ISO 15848|||valveP
Cryogenic Ball and Gate Valves|1/2" to 12"; extended bonnet|Liquid nitrogen, oxygen and LNG handling at -196 °C|BS 6364 / ISO 28921|Stainless steel CF8M||valveP
Steam Trap (Thermodynamic, Bucket, and Ball Float Types)|1/2" to 2"|Automatically draining condensate and non-condensable gases from steam systems|IS 10131 / BS 6023|||
@S Industrial Valves (Catalogue Range)
Ball Valve Single Piece Design, Screwed End / Socket Weld|1/4" to 4" (DN06 to DN100); Class 150# / 300#|General industrial, process and utility service|BS 5351 / API 6D / ASME B16.34; testing API 598 / ISO 5208|WCB / CF8 / CF3 / CF8M / CF3M / cast iron / mild steel|Leak-tight sealing and reliable operation; operation by lever, pneumatic or electrical actuator|vspec=ball
Ball Valve Three Piece Design, Screwed End / Socket Weld|1/4" to 4" (DN06 to DN100); Class 150# / 300#|General industrial, process and utility service|BS 5351 / API 6D / ASME B16.34; testing API 598 / ISO 5208|WCB / CF8 / CF3 / CF8M / CF3M / cast iron / mild steel|Leak-tight sealing and reliable operation; operation by lever, pneumatic or electrical actuator|vspec=ball
Ball Valve Two Piece Design, Flanged End Full Bore|1/4" to 4" (DN06 to DN100); Class 150# / 300#|General industrial, process and utility service|BS 5351 / API 6D / ASME B16.34; testing API 598 / ISO 5208|WCB / CF8 / CF3 / CF8M / CF3M / cast iron / mild steel|Full bore, flanged end; operation by lever, pneumatic or electrical actuator|vspec=ball
Ball Valve Three Piece Design, Flanged End Full Bore|1/4" to 4" (DN06 to DN100); Class 150# / 300#|General industrial, process and utility service|BS 5351 / API 6D / ASME B16.34; testing API 598 / ISO 5208|WCB / CF8 / CF3 / CF8M / CF3M / cast iron / mild steel|Full bore, flanged end; operation by lever, pneumatic or electrical actuator|vspec=ball
Sight Glass Double Window|1" to 6" (DN25 to DN150); 150#|Flow monitoring of corrosive fluids and process lines|Manufacturer standard|Cast steel (WCB) / CF8 / CF8M / AISI 304 / 316 / mild steel|Uninterrupted flow visibility; flanged type; TC end optional|vspec=sight
Sight Glass Full View|1" to 6" (DN25 to DN150); 150#|Flow monitoring of corrosive fluids and process lines|Manufacturer standard|Cast steel (WCB) / CF8 / CF8M / AISI 304 / 316 / mild steel|Full view of the flow; flanged type; TC end optional|vspec=sight
Diaphragm Valve Weir Type|2" to 8" (DN50 to DN200); 150#|Regulating corrosive fluids and high-purity lines|MSS SP 88 / EN 558-1 Series 1|Cast iron / cast steel (WCB) / CF8 / CF8M|Screwed or flanged end; API 598 / ISO 5208|vspec=dia
Diaphragm Valve Straight Type|2" to 8" (DN50 to DN200); 150#|Regulating corrosive fluids and high-purity lines|MSS SP 88 / EN 558-1 Series 1|Cast iron / cast steel (WCB) / CF8 / CF8M|Screwed or flanged end; API 598 / ISO 5208|vspec=dia
Forged Gate Valve OS&Y Bolted Bonnet, Screwed End / Socket Weld|1/2" to 2" (DN15 to DN50); 800# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|API 602, ISO 15761, ASME B16.34; testing API 598|A105, F304, F316, F304L, F316L|Wheel operated; high-pressure performance|vspec=forged
Forged Globe Valve OS&Y Bolted Bonnet, Flanged End|1/2" to 2" (DN15 to DN50); 800# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|API 602, ISO 15761, ASME B16.34; testing API 598|A105, F304, F316, F304L, F316L|Wheel operated; tight sealing|vspec=forged
Forged Check Valve Lift Type, Bolted Bonnet, Flanged|1/2" to 2" (DN15 to DN50); 800# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|API 602, ISO 15761, ASME B16.34; testing API 598|A105, F304, F316, F304L, F316L|Lift type non-return; bolted bonnet|vspec=forged
Forged Ball Valve Three Piece Design, Screwed End / Socket Weld|1/2" to 2" (DN15 to DN50); 800# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|API 602, ISO 15761, ASME B16.34; testing API 598|A105, F304, F316, F304L, F316L|Three piece design|vspec=forged
Pneumatic Actuator Operated Ball Valve|1/2" to 12"|Automated control in fluid and gas systems|Model MBV-S / MBV-F|CF8 / CF8M / WCB / C.S / PP|Single or double acting actuator; 3 piece design; flanged, screwed or socket weld ends|vspec=actball
Electrical / Motorised Ball Valve|1/2" to 12"|Automated control in fluid and gas systems|Model MBV-S / MBV-F|CF8 / CF8M / WCB / C.S / PP|Electric actuator; 3 piece design; flanged, screwed or socket weld ends|vspec=actball
Pneumatic Actuator Operated Butterfly Valve|1 1/2" to 20"; PN 16 (max.)|Automated control in fluid and gas systems|Model MBFV|Cast iron body; iron seals|Single or double acting actuator|vspec=actbf
Electrical / Motorised Butterfly Valve|1 1/2" to 20"; PN 16 (max.)|Automated control in fluid and gas systems|Model MBFV|Cast iron body; iron seals|Electric actuator|vspec=actbf
Butterfly Valve Wafer Type Design|2" to 24" (DN50 to DN600); PN10 / PN16|Large-diameter piping where quick shut-off and low pressure drop are required|BS 5155 / API 609 / MSS SP-67; testing BS 6755-1 / API 598 / AWWA C-504-87|Cast iron / cast steel / CF8 / CF8M|Wafer type; lever, gear, bare stem or actuator operation|vspec=bf
Butterfly Valve Lug Type Design|2" to 24" (DN50 to DN600); PN10 / PN16|Large-diameter piping where quick shut-off and low pressure drop are required|BS 5155 / API 609 / MSS SP-67; testing BS 6755-1 / API 598 / AWWA C-504-87|Cast iron / cast steel / CF8 / CF8M|Lug type; lever, gear, bare stem or actuator operation|vspec=bf
Butterfly Valve Double Flanged Type Design|2" to 24" (DN50 to DN600); PN10 / PN16|Large-diameter piping where quick shut-off and low pressure drop are required|BS 5155 / API 609 / MSS SP-67; testing BS 6755-1 / API 598 / AWWA C-504-87|Cast iron / cast steel / CF8 / CF8M|Double flanged; gear or actuator operation|vspec=bf
Butterfly Valve Offset Design|2" to 24" (DN50 to DN600); PN10 / PN16|Large-diameter piping where quick shut-off and low pressure drop are required|BS 5155 / API 609 / MSS SP-67; testing BS 6755-1 / API 598 / AWWA C-504-87|Cast iron / cast steel / CF8 / CF8M|Offset disc design; gear or actuator operation|vspec=bf
Strainer Y-Type Flanged|1" to 16" (NB25 to NB400); 150# / 300# / 600#|Removes debris to protect pumps and valves|ASME B16.34; testing API 598 / BS EN ISO 12266-1|Cast iron / cast steel (WCB) / CF8 / CF8M|Flanged end|vspec=strainer
Fabricated Basket Type Strainer Flanged|1" to 16" (NB25 to NB400); 150# / 300# / 600#|High-capacity filtration in industrial lines|ASME B16.34; testing API 598 / BS EN ISO 12266-1|Cast iron / cast steel (WCB) / CF8 / CF8M|Flanged end|vspec=strainer
Fabricated Pot Type Strainer Flanged|1" to 16" (NB25 to NB400); 150# / 300# / 600#|High-capacity filtration in industrial lines|ASME B16.34; testing API 598 / BS EN ISO 12266-1|Cast iron / cast steel (WCB) / CF8 / CF8M|Flanged end|vspec=strainer
Strainers in Mesh (Stainless Steel Wire Mesh Strainers)|1" to 16" (NB25 to NB400)|Reliable filtration for clean flow and equipment protection|ASME B16.34; testing API 598 / BS EN ISO 12266-1|Stainless steel|Industrial strainers in mesh|vspec=strainer
Industrial Swing Check Valve|1" to 16" (DN25 to DN400); 150# / 300# / 600#|Prevents reverse pressure damage in pumps, compressors and flow meters|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Unidirectional flow; end connection RF / RJT / BW optional|vspec=check
Industrial Dual Plate Check Valve|1" to 16" (DN25 to DN400); 150# / 300# / 600#|Prevents reverse pressure damage in pumps, compressors and flow meters|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Compact wafer design; unidirectional flow|vspec=check
Wafer Type Check Valve|1" to 16" (DN25 to DN400); 150# / 300# / 600#|Prevents reverse pressure damage in pumps, compressors and flow meters|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Wafer type; unidirectional flow|vspec=check
Check Valve Axial Type|1" to 16" (DN25 to DN400); 150# / 300# / 600#|Prevents reverse pressure damage in pumps, compressors and flow meters|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Axial flow type; unidirectional flow|vspec=check
Globe Valve Screwed Bonnet, Screwed End, Rising Spindle|1" to 16" (DN25 to DN400); 150# / 300# / 600#|High-pressure and high-temperature pipelines in power generation, oil and gas and chemical industries|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Precise throttling and flow control|vspec=globe
Globe Valve Bolted Bonnet, Rising Spindle|1" to 16" (DN25 to DN400); 150# / 300# / 600#|High-pressure and high-temperature pipelines in power generation, oil and gas and chemical industries|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Precise throttling and flow control|vspec=globe
Globe Valve OS&Y Type Bolted Bonnet, Rising Spindle PN40|1" to 16" (DN25 to DN400); 150# / 300# / 600#|High-pressure and high-temperature pipelines in power generation, oil and gas and chemical industries|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|OS&Y type, PN40; precise throttling and flow control|vspec=globe
Globe Valve OS&Y Type Pressure Seal, Rising Spindle|1" to 16" (DN25 to DN400); 150# / 300# / 600#|High-pressure and high-temperature pipelines in power generation, oil and gas and chemical industries|BS 1873 & ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Pressure seal bonnet|vspec=globe
Gate Valve Screwed Bonnet, Non-Rising Spindle, Screwed End|2" to 12" (DN50 to DN300); 900# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Screwed bonnet; non-rising spindle|vspec=gate
Gate Valve OS&Y Type Bolted Bonnet, Rising Spindle, Flanged End|2" to 12" (DN50 to DN300); 900# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|OS&Y bolted bonnet; flanged end|vspec=gate
Gate Valve OS&Y Type Pressure Seal, Rising Spindle|2" to 12" (DN50 to DN300); 900# / 1500# / 2500#|Oil and gas, refineries, petrochemicals and power generation|ASME B16.34; testing API 598 / ISO 5208|Cast steel (WCB) / CF8 / CF8M|Pressure seal bonnet|vspec=gate
Industrial Knife Gate Valve|As per requirement|Wastewater, slurry and process fluid isolation|As per manufacturer standard|Cast iron / cast steel / stainless steel|Knife gate design|
@C IBR Fittings|IBR ફિટિંગ્સ
@S IBR Approved Products
IBR Boiler Tubes (ASTM A192 / A210)
IBR Seamless Pipes (A106 Gr. B)
IBR Alloy Steel Pipes (P11 / P22 / P91)
IBR Forged Fittings & Flanges
IBR Welded Elbows & Bends
IBR Steam Valves
@C Sheets / Plates / Strips|શીટ / પ્લેટ / સ્ટ્રીપ
@S Stainless Steel Sheets, Plates & Coils
SS 304 Cold Rolled (CR) Annealed Sheet (2B Finish)|Thickness 0.3 mm to 3.0 mm; 1000 × 2000, 1250 × 2500, 1500 × 3000 mm|Kitchen equipment, dairy machinery, chemical tanks|ASTM A240 / A480|||sheetSS
SS 304 Hot Rolled (HR) Plate (No. 1 Finish)|Thickness 4.0 mm to 100 mm; 1250 × 2500, 1500 × 6000 mm|Industrial pressure vessels, heat exchanger tubesheets, heavy fabrication|ASTM A240 / A480|||sheetSS
SS 304 Mirror Finish Sheet (8K Super Mirror)|0.5 mm to 3 mm; 1000 × 2000, 1219 × 2438 mm|Architectural cladding, elevator interiors, decorative trim|ASTM A240; No. 8 / 8K|||sheetSS
SS 304 Hairline / Satin Finish Decorative Sheet|0.5 mm to 3 mm; 1219 × 2438 mm|Elevator doors, escalator panels, architectural wall panels|ASTM A240; HL / satin finish|||sheetSS
SS 304 Chequered / Tread Plate|About 2 mm to 8 mm; 1250 × 2500 mm|Anti-slip industrial flooring, stair treads, vehicle footboards|ASTM A240 / A793|||sheetSS
SS 316L Corrosion-Resistant Plate|About 0.5 mm to 100 mm|Chemical reactor lining and marine environment fabrication|ASTM A240 / A480 316L|||sheetSS
SS 310S High-Temperature Furnace Plate|About 3 mm to 50 mm|Furnace baffles, heat treatment fixtures, kiln linings|ASTM A240 / A167 310S|||sheetSS
SS 202 Austenitic Economical Grade Sheet|0.4 mm to 3 mm|Household appliances, interior decor, non-critical fabrication|ASTM A240 / JIS G4305 202|||sheetSS
SS Sheets, Plates & Coils (ASTM A240 / ASME SA240)|0.5 mm to 200 mm thick; 1000 mm to 2500 mm width; 2500 mm to 12500 mm length; NACE MR 01-75 available|Tanks, vessels, kitchen equipment, architecture and general fabrication|ASTM A240 / ASME SA240 Gr TP 304, 304L, 304H, 304LN, 309, 309S, 309H, 310S, 310H, 316, 316L, 316GH, 316LN, 316Ti, 317, 317L, 321, 321H, 347, 347H, 348, 348H, 409, 410, 420, 430|Stainless steel|Types: sheet, plate, coil, chequered plate, strips, shims and foils|sheetSS,vspec=wformula
SS Circles (Forging & Plate Cut)|Thickness 0.3 mm to 200 mm; size as per customer requirement|Flange blanks, discs, dished ends and machined components|ASTM A240; grades 304, 304L, 304H, 316, 316L, 316H, 316Ti, 321, 309, 310, 347, 409, 410, 420, 430, 904L|Stainless steel; nickel alloys: Monel, Inconel, Hastelloy, nickel, cupro-nickel, titanium, duplex, super duplex|Forms: forging and plate cut|vspec=wformula
@S Carbon & Alloy Steel Plates
Mild Steel Plate IS 2062 Gr. E250 / E350|Thickness 5 mm to 150 mm|Structural bridge girders, heavy machinery bases, ship building|IS 2062 E250 / E350; ASTM A36|Mild steel E250 / E350||sheetMS,ca=E250+E350
Boiler Quality (BQ) Steel Plate ASTM A516 Grade 65 / 70|About 6 mm to 100 mm|Pressure vessels, boilers and liquefied gas storage tanks|ASTM A516 Gr 65 / 70; IS 2002|Boiler quality steel||sheetMS,ca=A516
Hardened Abrasion Resistant Steel Plates (Hardox 400 / 500 equivalents)|About 5 mm to 80 mm|Cement mixer drums, mining chutes, excavator bucket liners|400 / 500 HBW abrasion resistant grades|Abrasion resistant steel||sheetMS
Galvanized Plain (GP) & Corrugated (GC) Sheets|About 0.3 mm to 2.0 mm; 1000 / 1250 mm width|Roofing, wall cladding, grain silos, air conditioning ducts|IS 277 (GP flat / GC corrugated)|Galvanised steel||
Alloy Steel Plates ASTM A387 Gr 2, 5, 9, 11, 12 & 22 (IBR Approved)|0.5 mm to 200 mm thick|Boilers, pressure vessels and refinery equipment|ASTM A387 Gr 2, 5, 9, 11, 12 & 22 Class 1 & 2; ASTM A204 Gr A & B; DIN 17175 Gr 15Mo3 & 16Mo3|Alloy steel|IBR approved material|
Carbon Steel Boiler Quality Plates (IS 2062 Gr A, B & C / SA 516 Gr 60 & 70 / SA 515 Gr 70)|0.5 mm to 200 mm thick|Boilers, pressure vessels and storage tanks|IS 2062 Gr A, B & C; ASTM SA 516 Gr 60 & 70; SA 515 Gr 70|Carbon steel, boiler quality||
Spring Steel Strips (Annealed / Hardened & Tempered)|As per requirement|Springs, clips, shims and blades|As per grade: EN42J, C-55, C-80, C-45, C-62, C-75, C-98, EN47|Spring steel|Supplied in annealed condition and in hardened and tempered condition|
@S Strips
SS 304 Strips (Slit Coil)
SS 316 Strips (Slit Coil)
MS Strips
GI Strips
@C Rods / Bars / Flats|રોડ / બાર / ફ્લેટ
@S Bars, Rods & Wires
SS 304 Bright Round Bars (Cold Drawn / Peeled / Polished)|3 mm to 300 mm dia; 3 to 6 m|Shafts, pump spindles, fasteners, machined components|ASTM A276 / A479; h9–h11|||barR=ss
SS 316 Forged Round Bars|About 100 mm to 600 mm dia|Marine propeller shafts, valve stems, high-strength bolts|ASTM A182 / A276; forged|||barR=ss
SS 304 Flat Bars|10 × 3 mm to 200 × 20 mm|Flange backing rings, decorative grills, earthing strips|ASTM A276 / A479|||barF=ss
SS 304 Square Bars & Hexagonal Bars|Square 6–100 mm; hex AF 8–75 mm|Machined nuts, bolts, valve components, ornamental grills|ASTM A276 / A479|||barS=ss,barH=ss
Mild Steel Bright Bars (EN8 / EN19 / EN24)|3 mm to 150 mm dia|Automotive axles, gear shafts, high-stress machine parts|IS 11169 / BS 970 EN8 / EN19 / EN24|Carbon / alloy engineering steel||barR=ms
Tool Steel Round Bars (D2 / H13 / P20)|10 mm to 400 mm dia|Injection molds, forging dies, cutting tools|AISI D2 / H13 / P20|Tool steel||barR=ms
Stainless Steel Welding Electrodes & Wires (ER308L / ER316L)|0.8 to 4.0 mm; spools / cut length|TIG and MIG welding filler metals for stainless fabrication|AWS A5.9 ER308L / ER309L / ER316L; A5.4 E308L / E316L|Stainless steel filler wire||
SS Industrial Binding and Spring Wires|0.3 mm to 3.0 mm; coils|Wire mesh weaving, coil springs, industrial lashing|ASTM A580 / A313; SS 304 / 316|Stainless steel||
Titanium Round Bars Grade 2 & Grade 5|3 mm to 150 mm dia|Aerospace fasteners, medical bone plates, chemical implants|ASTM B348 Gr 2 / Gr 5|Titanium Gr 2 / Gr 5||
Inconel 625 & Monel 400 Forged Bars|10 mm to 300 mm dia|High-stress valves, pump shafts and offshore fastener stock|ASTM B446 / B564 UNS N06625; B164 / B564 UNS N04400|Inconel 625 / Monel 400||
Carbon Steel Forged Rounds
Round, Square, Hex & Rectangle Bars (Catalogue Range)|As per customer requirement|Shafts, fasteners, machined parts and fabrication|Stainless: ASTM A312 TP 304, 304L, 304H, 316, 316L, 316H, 316Ti, 321, 309, 310, 347, 409, 410, 420, 430, 904L. Carbon steel: ASTM A283, A516 / ASME SA283, SA516, 517 Gr 60 / 70, IS 2062, IS 2002|Stainless steel, carbon steel, duplex, super duplex, alloy steel, nickel alloy, titanium alloy, aluminium alloy and cupro-nickel alloy|Types: round, hex, square, rectangle|barR=ss,vspec=wformula
@C Nut, Bolt & Washer|નટ, બોલ્ટ અને વોશર
@S Fasteners
SS Hex Bolts (A2 / A4)
SS Hex Nuts
SS Flat Washers
SS Spring Washers
SS Stud Bolts & Nuts
SS Allen Cap Screws
SS Threaded Rods (Fully Threaded)
MS / HT Bolts & Nuts (Gr 8.8)
Industrial Fasteners: High-Tensile Stud Bolts & Heavy Hex Nuts (ASTM A193 B7 / A194 2H)|1/2" to 4" dia; length to order|High-pressure flanged joint bolting|ASTM A193 B7 / A194 2H|Alloy steel B7 / 2H nuts||
Stainless Steel Fasteners (SS 304 / SS 316 Bolts, Nuts, Washers)|M3 to M64|Corrosion-resistant equipment assembly|ISO 3506 A2-70 / A4-80; DIN 931 / 933 / 934 / 125|Stainless steel A2 / A4||fast
Fasteners Catalogue Range (Bolts, Nuts, Washers, Anchor, Stud, Eye Bolt, Threaded Rod, Cotter Pin, Socket Screw, Foundation)|As per requirement|Industrial, structural and foundation fastening|Stainless: AISI 302 / 304 / 304L / 316 / 316L / 310 / 317 / 317L / 321 / 347 / 410 / 420 / 904L. Alloy steel grades 4.6, 5.6, 6.6, 8.8, 10.9, 12.9|Stainless steel, alloy steel, carbon steel (bare, galvanized, phosphatized, cadmium plated, hot dip galvanized, blackened, nickel chrome plated) and non-ferrous (copper, brass, aluminium, titanium, nichrome, aluminium bronze, phosphorous bronze)|Types: bolts, nuts, washers, anchor fasteners, stud bolts, eye bolt stud, threaded rod, cotter pin, socket screw, fine fasteners and spares, foundation fasteners|img=t_fasteners,fast
@C Hardware & Fabrication|હાર્ડવેર અને ફેબ્રિકેશન
@S Fabrication & Specialty Fittings
Custom Fabricated Stainless Steel Pipe Bends (Multi-Dallops)|As per drawing|Custom plant piping layouts and redirection|ASME B31.3; per drawing|||
Flanged Spool Pieces (Pre-fabricated pipe assemblies)|As per drawing / isometric|Fast modular installation on construction sites|ASME B31.3; per drawing / isometric|||
Fabricated Header Manifolds (Multi-port distribution blocks)|As per drawing|Centralized fluid and air distribution headers|ASME B31.3; per drawing|||
Single and Double-Hinged Expansion Bellows|As per drawing|Absorbing thermal expansion and vibration in long piping runs|EJMA standards; SS 304 / 316 bellows|||
Fabricated Conical Reducers & Eccentric Cones|As per drawing|Large-diameter ductwork and industrial exhaust transitions|ASME B31.3; fabricated from plate / pipe|||
PTFE Lined Carbon Steel Pipes (Fluoropolymer Lining)|1" to 12" NB|Transporting highly corrosive acids (HCl, H2SO4, HNO3)|ASTM F1545 / IS 6392 flanged; PTFE lining|Carbon steel with PTFE lining||
PTFE Lined 90 Degree Elbows & Tees|1" to 12" NB|Corrosive chemical process piping turns|ASTM F1545; PTFE lining|Carbon steel with PTFE lining||
PP (Polypropylene) Lined Pipes and Fittings|1" to 12" NB|Chemical effluent treatment and plating shop pipelines|PP lined carbon steel; flanged|Carbon steel with PP lining||
PVDF Lined Ball Valves and Check Valves|1/2" to 8"|High-purity aggressive chemical dosing setups|PVDF lined; flanged|||
Perforated Unistrut Channel / Slotted Support Channels|41 × 41 mm, 41 × 21 mm; 3 m lengths|Cable tray suspension, pipe clamping and modular support frames|MSS SP-58 / IS 2062 / SS 304 / galvanised|||
Spring Hangers and Constant Load Pipe Supports|As per load and travel|Supporting high-temperature power plant steam piping subject to thermal movement|MSS SP-58 / MSS SP-69|||
U-Bolts and Pipe Clamps (SS 304 / Galvanized Steel)|1/2" to 24" NB|Securing pipes to structural steel supports|MSS SP-58; SS 304 / galvanised|||
Rubber Expansion Joints (Single / Double Sphere with Flanges)|DN 25 to DN 600; PN10 / PN16|Reducing pump vibration and noise in HVAC piping|BS 6501 / manufacturer standard|||
Fabricated Stormwater Grating and Trench Covers|As per drawing|Industrial plant drainage and flooring protection|IS 2062 / SS 304; galvanised|||
Galvanized Welded Wire Mesh Panels|Wire 2 mm to 6 mm; mesh 25 to 100 mm|Machine guarding, safety fencing, animal enclosures|IS 280 / galvanised|||
Scaffolding Steel Pipes and Couplers (Drop-forged swivel and fixed clamps)|OD 48.3 mm; couplers 48.3 mm|Temporary construction working platforms and formwork support|IS 2062 / IS 1239; BS 1139 / EN 74 couplers|||
Chain Link Fencing Wire (PVC Coated / Galvanized)|Wire 2 mm to 4 mm; mesh 50 / 60 mm|Perimeter security and boundary fencing|IS 2721|||
Barbed Wire Fencing Spools (IOWA Type)|12 / 14 gauge; spools|High-security industrial perimeter protection|IS 278 / IOWA type|||
SS Handrail Tubes & Fittings
SS Pipe Clamps & Supports
@S Engineering Items
Fabricated Channel|As per drawing / customer requirement|Structural frames, supports and machine bases|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Industrial Header|As per drawing / customer requirement|Fluid and air distribution with multiple outlets|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Base Plate|As per drawing / customer requirement|Column, equipment and machinery base support|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Perforated Pipe|As per drawing / customer requirement|Filtration, screening and distribution|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Fabricated Pipe|As per drawing / customer requirement|Large-diameter custom piping and ducting|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Miter Bend|As per drawing / customer requirement|Direction change in large-diameter fabricated lines|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Puddle Flanges|As per drawing / customer requirement|Wall and slab pipe penetrations with water stop|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Perforated Sheet|As per drawing / customer requirement|Screening, filtration, acoustic and decorative panels|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Customized Matching Flanges|As per drawing / customer requirement|Flanges made to match existing equipment and drawings|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
V Anchor|As per drawing / customer requirement|Refractory and lining anchoring|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Welded Mesh|As per drawing / customer requirement|Machine guarding, fencing and reinforcement|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
Mill Screen|As per drawing / customer requirement|Mill and process screening|As per drawing / sample|As per requirement (stainless steel, mild steel, galvanised and others)|Engineering item made to customer drawing|
@C Angles / Channels / Beams|એંગલ / ચેનલ / બીમ
@S Structural Sections (Angles, Channels, Beams)
SS 304 Equal Angles (Hot Rolled)|20 × 20 × 3 mm up to 150 × 150 × 12 mm|Corrosive environment structural support and framing|ASTM A276 / A479; ASTM A484|||angle
SS 316 Equal & Unequal Angles|20 × 20 × 3 mm up to 150 × 150 × 12 mm|Chemical plant bracket fabrication and support structures|ASTM A276 / A479 316|||angle
Mild Steel Equal Angles (IS 2062)|20 × 20 × 3 mm up to 200 × 200 × 25 mm|General construction, truss work, machinery guards|IS 2062 / IS 808|||angle
Mild Steel Unequal Angles|30 × 20 mm up to 200 × 150 mm|Specialized structural loads and asymmetrical framework bracing|IS 2062 / IS 808|||
ISMC Mild Steel Channels (75 × 40 mm to 400 × 100 mm)|75 × 40 mm to 400 × 100 mm|Industrial building columns, truck chassis, crane runaways|IS 808 / IS 2062|||ismc
SS 304 Structural Channels|As per order|Support frameworks in chemical processing plants|ASTM A276 / A479 304|||
ISMB Mild Steel Medium Beams / I-Beams (100 × 50 mm to 600 × 210 mm)|100 × 50 mm to 600 × 210 mm|Factory roofing girders, bridge spans, floor joists|IS 808 / IS 2062|||ismb
ISLB Light Weight Beams|100 mm to 600 mm|Roof purlins and light structural support|IS 808 / IS 2062|||
Wide Flange H-Beams (HEB / HEA profiles)|100 mm to 1000 mm|Multi-story building columns and heavy load-bearing structures|IS 12778 / EN 10025 / ASTM A992|||
Structural T-Iron Bars (MS & SS)|20 × 20 mm up to 100 × 100 mm|Window frames, door stiffeners, roof truss joints|IS 1173|||

MS Angle (A36 / A572 / A588)|20x20x3 mm to 150x150x20 mm; thickness 2 to 6 mm; length 6.100 to 6.400 m|Construction, fabrication and structural frameworks|A36 / A572 / A588|Mild steel|90 degree form; high strength and durability, excellent weldability and machinability|vspec=msabc,img=t_ms_weight,angle
MS Channel (IS 2062 / ASTM A36 / EN 10025)|75x40x4.8 mm to 400x100x8.8 mm; thickness 3 to 10 mm; up to 6 m|Construction, fabrication and structural frameworks|IS 2062 / ASTM A36 / EN 10025|Mild steel|C or U-shaped form; cost-effective and readily available|vspec=msabc,img=t_ms_weight,ismc
MS Beam (A36 / A572 Gr 50 / A588 / A690)|125 x 70 mm to 500 x 180 mm; thickness 4 to 8 mm; length 3 to 14 m|Construction, fabrication and structural frameworks|A36 / A572 Grade 50 / A588 / A690|Mild steel|I-shaped form; versatile applications in construction and fabrication|vspec=msabc,img=t_ms_weight,ismb
Angles, Channels & Beams (SS / CS / Alloy / Non-Ferrous)|Size and length as per requirement|Structural sections for corrosive, high-temperature and special-alloy requirements|Stainless: ASTM A240 304 / 304L / 304H / 316 / 316L / 321 / 904L. Carbon steel: ASTM A105 / A694 F42-F70 / A350 LF3 / LF2. Alloy steel: ASTM A182 F1 / F5 / F9 / F11 / F22 / F91|Stainless steel, carbon steel, alloy steel; also Monel, nickel, Inconel, Hastelloy, copper, brass, bronze, tantalum, bismuth, aluminium, high speed steel, zinc and lead|Types: angle, C channel, I beam, H beam|img=t_ms_weight
@C Instrumentation & Sanitary (TC) Fittings|ઇન્સ્ટ્રુમેન્ટેશન અને TC ફિટિંગ્સ
@S S.S. Instrumental Ferrule Fittings
SS Ferrule Union Elbow|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Elbow|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Female Elbow|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Union Tee|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Run Tee|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Tee|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Female Run Tee|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Female Tee|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Union Cross|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule 45 Deg. Elbow|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Tube End Closure|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Bulk Head Elbow|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Elbow (90 Deg.)|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Nut Ferrule|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Union|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Reducing Union|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Bulkhead Union|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Connector|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Female Connector|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
SS Ferrule Male Adaptor|As per customer requirement|Leak-tight tube and pipe connections in instrumentation and process lines|ASTM A182 F304 / F304L / F316 / F316L / F321 / F347 / F904L etc.; carbon steel ASTM A105, A350 LF2 / LF3; alloy steel ASTM A182 F5 / F9 / F11 / F22 / F91; duplex and super duplex UNS S31803, UNS S32750, UNS S32760; 904L; Alloy 20|Stainless steel; also carbon steel, alloy steel, duplex and super duplex|Instrumental ferrule fitting|
@S S.S. TC Fittings & Valves
SS TC 3 Way Valve|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC 2 Way Valve|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Tanker Valve|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Butterfly Valve with Union|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Butterfly Valve Welded|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Diaphragm Valve|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC End Ball Valve|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Ball Valve 3 Way|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Butterfly Valve Sandwich Type|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Sight Glass|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC Side Glass with Union|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC End NRV|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC NRV Welded|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC NRV with Union (SMS)|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
SS TC In Line Filter with Union|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Tri-clamp (TC) / SMS sanitary valve|
@S S.S. TC, SMS & Dairy Fittings
SS Float Valve Imported|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Clamp|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Ferrule Blind|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Ferrule|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Clamp Full Set|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Dairy Clamp with Rubber|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Dairy Pipe Holder|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Dairy Pipe Holder Imported|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Gasket|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Bend 90°|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Tee Plain|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Tee|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Cross Tee Plain|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Y Bend Plain|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Reducer|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS 45° Bend Plain|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Y-Bend|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC 45° Bend|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC U Bend|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Reducer|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Cross|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Y-Loop|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS C-Spanner|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Welded Union|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SMS Union|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Side View Glass|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Blind Nut|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SMS Tee|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SMS Bend|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SMS Liner|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
TC Sampling|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Indian Spray Ball Fix|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Spray Ball BSP|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Pin Type Spray Ball|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
SS Flexible Hose Pipe|As per customer requirement|Sanitary and process lines in dairy, food, beverage, pharmaceutical and chemical plants|As per customer specification|Stainless steel|Sanitary tube fitting / accessory|
@C GI Pipe Fittings|GI પાઇપ ફિટિંગ્સ
@S GI / Malleable Iron Threaded Fittings
GI Lateral Y Branch 45° Tee|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Cross Female|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Side Outlet Elbow|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Union, F/T Seat|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Union, F/T Seat, M&F|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Union Elbow, M&F|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Bushing|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Cap, Hexagon|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI 90° Elbow, Equal|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI 90° M&F Elbow, Equal|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI 45° Elbow|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Return Bend|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Bend 90°, Female|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Socket|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Socket Reducing|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Cross Female, Reducing|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Bend 90°, M&F|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Hexagon Nipple|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Nipple, Reducing|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Beaded Plug|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Plain Plug|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Backnut|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Tee, Equal|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
GI Tee, Reducing|As per customer requirement|Plumbing, fire protection (hydrants and sprinklers), low-pressure oil and gas, utility and steam pipelines|As per customer specification|Malleable iron, threaded (GI)|Threaded malleable iron pipe fitting; strong, corrosion resistant|
@C Plastic Pipes & Fittings|પ્લાસ્ટિક પાઇપ્સ અને ફિટિંગ્સ
@S PP, PPRC, UPVC, CPVC, PVC & HDPE
PP (Polypropylene) Valves & Fittings|As per customer requirement|Chemical processing, water treatment, pharmaceuticals, agriculture and effluent management|National and international standards|Premium-grade polypropylene (PP)|Excellent chemical and corrosion resistance; superior mechanical strength; lightweight, non-reactive construction; long operational life with minimal maintenance|
PPRC (Polypropylene Random Copolymer) Fittings|As per customer requirement|Hot and cold water supply systems, industrial piping and HVAC applications|National and international standards|PPRC (polypropylene random copolymer)|Strength, durability and resistance to temperature and pressure|
UPVC / CPVC / PVC Pipes & Fittings|1 inch to 20 inch; diameter 15 mm to 200 mm|Drinking and cold water transport; residential and commercial plumbing; UPVC 15 kg pressure-rated pipes for cold water|As per customer specification|PVC, CPVC, UPVC; white, gray, off-white|Lightweight, easy to handle and durable; flexible, easy installation, consistent performance, non-toxic; no plasticizer added|vspec=upvc
HDPE Pipes & Fittings (PE 63 / PE 80 / PE 100)|20 mm to 110 mm|Water supply and pipeline projects; fabricated and moulded fittings with expert installation services|National and international standards|100% HDPE raw material; blue, black, white, customised|Premium raw materials and advanced technology; package OPP bags + carton, customised; free sample; ODM & OEM|vspec=hdpe
@C Expansion Bellows & Joints|એક્સપાન્શન બેલો અને જોઈન્ટ
@S Expansion Bellows & Dismantling Joints
SS Reinforced Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
Black Rubber Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Rubber|Enhances system life and reliability|
SS Expansion Joint|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
SS Hinged Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
Color Coated SS Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
Polished SS Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
SS Universal Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
Fabric Expansion Bellow|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Fabric|Enhances system life and reliability|
Industrial Fabric Expansion Joint|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Fabric|Enhances system life and reliability|
SS Dismantling Joint|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Stainless steel (SS)|Enhances system life and reliability|
Color Coated Dismantling Joint|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Mild steel (MS)|Enhances system life and reliability|
Dismantling Joint|As per drawing / customer requirement|Absorbing movement, vibration and thermal expansion in piping systems; compensating thermal expansion and contraction; reducing stress on pumps, valves and sensitive equipment; absorbing mechanical vibrations and misalignments|As per drawing / customer specification|Mild steel (MS)|Enhances system life and reliability|
@C Ladders, Cable Tray & Gratings|સીડી, કેબલ ટ્રે અને ગ્રેટિંગ્સ
@S Industrial Ladders
Scaffold Ladders|As per customer requirement|Access, maintenance and material handling in industrial and commercial sectors|As per customer specification|Aluminium / FRP / mild steel (as per order)|High-strength, reliable, user-specific ladder system for performance and safety|
Platform Ladders|As per customer requirement|Access, maintenance and material handling in industrial and commercial sectors|As per customer specification|Aluminium / FRP / mild steel (as per order)|High-strength, reliable, user-specific ladder system for performance and safety|
Step Trolleys|As per customer requirement|Access, maintenance and material handling in industrial and commercial sectors|As per customer specification|Aluminium / FRP / mild steel (as per order)|High-strength, reliable, user-specific ladder system for performance and safety|
Extension Ladders|As per customer requirement|Access, maintenance and material handling in industrial and commercial sectors|As per customer specification|Aluminium / FRP / mild steel (as per order)|High-strength, reliable, user-specific ladder system for performance and safety|
@S Cable Trays
Perforated Cable Trays|As per customer requirement|Cable management in industrial and commercial infrastructure|As per customer specification|Mild steel, stainless steel, aluminium and FR grade|Durability, fire resistance and long-lasting performance|
Wire Mesh Trays|As per customer requirement|Cable management in industrial and commercial infrastructure|As per customer specification|Mild steel, stainless steel, aluminium and FR grade|Durability, fire resistance and long-lasting performance|
Raceways|As per customer requirement|Cable management in industrial and commercial infrastructure|As per customer specification|Mild steel, stainless steel, aluminium and FR grade|Durability, fire resistance and long-lasting performance|
Ladder Trays|As per customer requirement|Cable management in industrial and commercial infrastructure|As per customer specification|Mild steel, stainless steel, aluminium and FR grade|Durability, fire resistance and long-lasting performance|
@S Industrial Gratings
MS Gratings (Mild Steel)|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
GI Gratings (Galvanized Iron)|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Electroforged Gratings|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Platform Gratings|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Circular Gratings|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Drain & Heavy-Duty Gratings|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Stair Treads & Mesh Flooring|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
Pressure Locked Gratings|As per customer requirement / drawing|Walkways, mezzanines, trench covers and industrial flooring; load-bearing, drainage and anti-slip flooring|As per customer specification|Mild steel / galvanized iron|Custom-engineered steel mesh systems for strength, durability and versatility|
@C Structure, Railings & Roofing|સ્ટ્રક્ચર, રેલિંગ અને રૂફિંગ
@S Structure Fabrication & Railings
Structural Fabrication (Industrial, Commercial & Infrastructure)|As per drawing|Infrastructure development, energy and utilities, transportation and logistics, mining and material handling, military and defence|As per drawing / customer specification|Stainless steel, mild steel and other metals|Precision engineering, material versatility, advanced cutting techniques, efficient joining methods and technology integration|
SS & MS Railings|As per drawing|Office buildings, hospitality industry, healthcare facilities, schools and universities, government buildings|As per drawing / customer specification|Stainless steel (SS) and mild steel (MS)|Custom design and consultation, wide range of materials, advanced fabrication techniques, innovative solutions, comprehensive service range|
@S Roofing Sheets, Purlins & Accessories
Color Coated Roofing Sheets (PPGI / PPGL / Bare)|As per customer requirement|Factories, warehouses, commercial complexes and agricultural buildings|BZL / PPGL: ASTM 792M, AS1397:1993, IS15961:2012; PPGI: IS 277, IS 14246; substrate IS 513|Zinc-aluminium, galvanized iron and aluminium|Durable, weather-resistant roofing with colour range and coating process data|vspec=coating,colors
Stainless Steel Roofing Sheets|As per customer requirement|Industrial and commercial roofing|As per customer specification|Stainless steel||
Aluminium Roofing Sheets|As per customer requirement|Industrial and commercial roofing|As per customer specification|Aluminium||
Cement Sheets (Asbestos-Free)|As per customer requirement|Roofing of industrial and agricultural buildings|As per customer specification|Cement (asbestos-free)||
Roofing Accessories (Ridge, Gable, Eaves, Apron, Reverse, Corner & Drip Flashing, Water Channel, Drain Pipe, Northlight Curve)|As per customer requirement|Roof sealing, drainage and finishing|As per customer specification|Colour coated / galvanized steel|Ridge flashing, gable flashing, water channel (gutter), drain pipe, drip flashing, eaves flashing, apron flashing, reverse flashing, corner flashing, NLC northlight curve|
Z & C Purlins (Z Section, C Section, Sigma, Box)|As per customer requirement|Roof and wall support in steel buildings|As per customer specification|Galvanized / mild steel|Z section, C section, sigma and box purlins|
Deck Sheets & Chequered Plate Flooring|As per customer requirement|Composite floor decks and industrial flooring|As per customer specification|Galvanized / mild steel|Deck sheet and chequered plate|
Structural Columns, Beams, Bracing / Sag Rods & Cleats|As per customer requirement|Steel building structures|As per customer specification|Mild steel|Columns, beams, bracing / sag rods, foundation bolts and cleats|
Foundation Bolts|As per customer requirement|Anchoring of columns and structures to foundations|As per customer specification|Mild steel / galvanized|Type 1, type 2, type 2A and welding type foundation bolts|
@C Safety & Hardware Tools|સેફ્ટી અને હાર્ડવેર ટૂલ્સ
@S Industrial Safety Products
Head Protection (Safety Helmet)|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Eye Protection (Safety Goggles)|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Hearing Protection (Ear Muffs)|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
High-Visibility Vest|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Chaps Pants|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Harness Lanyard|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Hand Protection (Gloves)|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
Foot Protection (Safety Shoes)|As per customer requirement|Personal protection in industrial plants, construction and maintenance|As per customer specification|As per requirement|Industrial safety product|
@S Hardware Tools
Hardware Tool Kit|As per customer requirement|Day-to-day industrial and maintenance needs|As per customer specification|As per requirement|Industrial hardware tool|
Wrenches|As per customer requirement|Day-to-day industrial and maintenance needs|As per customer specification|As per requirement|Industrial hardware tool|
Measuring Equipment|As per customer requirement|Day-to-day industrial and maintenance needs|As per customer specification|As per requirement|Industrial hardware tool|
Cutting Tools|As per customer requirement|Day-to-day industrial and maintenance needs|As per customer specification|As per requirement|Industrial hardware tool|
`;

/* ---- parse ---- */
const OV={},ND=[];
RAW.split("\n").forEach(l=>{l=l.trim();if(!l)return;
 if(l.startsWith("@C ")){const p=l.slice(3).split("|");ND.push([p[0],p[1],[]]);return}
 if(l.startsWith("@S ")){ND[ND.length-1][2].push([l.slice(3),[]]);return}
 const p=l.split("|"),c=ND[ND.length-1],s=c[2][c[2].length-1];s[1].push(p[0]);
 if(p.length>1)OV[p[0]]={size:p[1],use:p[2],std:p[3],mat:p[4],feat:p[5],tb:p[6]||""}});
function mergeD(){return ND.map(c=>[c[0],c[1],c[2].map(s=>[s[0],s[1].join("|")])])}
const TBX={"SS Hex Bolts (A2 / A4)":"fast","SS Hex Nuts":"fast","SS Flat Washers":"fast","SS Spring Washers":"fast","SS Stud Bolts & Nuts":"fast","SS Allen Cap Screws":"fast","SS Threaded Rods (Fully Threaded)":"fast","MS / HT Bolts & Nuts (Gr 8.8)":"fast","IBR Seamless Pipes (A106 Gr. B)":"pipeCS","IBR Alloy Steel Pipes (P11 / P22 / P91)":"pipeCS,ca=P11+P22+P91","IBR Boiler Tubes (ASTM A192 / A210)":"ca=A192+A210","SS Stub End":"fl","SS Pipe Bends (3D / 5D / 7D)":"ret","MS Hollow Sections (SHS/RHS)":"sqhs","SS 304 Strips (Slit Coil)":"sheetSS","SS 316 Strips (Slit Coil)":"sheetSS","MS Strips":"sheetMS","GI Strips":"sheetMS","Carbon Steel Forged Rounds":"barR=ms","SS Handrail Tubes & Fittings":"sqhs"};
const GCX={"202":["S20200","≤ 0.15","17.0–19.0","4.0–6.0","—","515","275"],"316Ti":["S31635","≤ 0.08","16.0–18.0","10.0–14.0","2.0–3.0","515","205"],"2205":["S32205","≤ 0.030","22.0–23.0","4.5–6.5","3.0–3.5","655","450"],"2507":["S32750","≤ 0.030","24.0–26.0","6.0–8.0","3.0–5.0","795","550"]};

/* ---- table helpers ---- */
const T2=(h,r)=>`<table class="t"><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const SEC=(t,h,n)=>`<div class="dsec"><h2>${t}</h2><div class="tw">${h}</div>${n?`<p class="note">${n}</p>`:""}</div>`;
const NP=["1/2","3/4","1","1 1/4","1 1/2","2","2 1/2","3","4","6","8","10","12"];
const OD2=[21.3,26.7,33.4,42.2,48.3,60.3,73.0,88.9,114.3,168.3,219.1,273.1,323.9];
const W40=[2.77,2.87,3.38,3.56,3.68,3.91,5.16,5.49,6.02,7.11,8.18,9.27,10.31];
const W80=[3.73,3.91,4.55,4.85,5.08,5.54,7.01,7.62,8.56,10.97,12.70,15.09,17.48];
const kgm=(od,t,k)=>((od-t)*t*(k||0.02466)).toFixed(2);

/* IS 1239 (Part 1) black / galvanised tubes: [NB, inch, class, ODmin, ODmax, thk, SWG, kg/m P/E, kg/m S/S] */
const IS1239=[
["15","1/2","L","21.0","21.4","2.0","14","0.947","0.956"],["15","1/2","M","21.0","21.8","2.6","12","1.21","1.22"],["15","1/2","H","21.0","21.8","3.2","10","1.44","1.45"],
["20","3/4","L","26.4","26.9","2.3","13","1.38","1.39"],["20","3/4","M","26.5","27.3","2.6","12","1.56","1.57"],["20","3/4","H","26.5","27.3","3.2","10","1.87","1.88"],
["25","1","L","33.2","33.8","2.6","12","1.98","2.00"],["25","1","M","33.3","34.2","3.2","10","2.41","2.43"],["25","1","H","33.3","34.2","4.0","8","2.93","2.95"],
["32","1 1/4","L","41.9","42.5","2.6","12","2.54","2.57"],["32","1 1/4","M","42.0","42.9","3.2","10","3.10","3.13"],["32","1 1/4","H","42.0","42.9","4.0","8","3.79","3.82"],
["40","1 1/2","L","47.8","48.4","2.9","11","3.23","3.27"],["40","1 1/2","M","47.9","48.8","3.2","10","3.56","3.60"],["40","1 1/2","H","47.9","48.8","4.0","8","4.37","4.41"],
["50","2","L","59.6","60.2","2.9","11","4.08","4.15"],["50","2","M","59.7","60.8","3.6","9","5.03","5.10"],["50","2","H","59.7","60.8","4.5","7","6.19","6.26"],
["65","2 1/2","L","75.2","76.0","3.2","10","5.71","5.83"],["65","2 1/2","M","75.3","76.6","3.6","9","6.42","6.54"],["65","2 1/2","H","75.3","76.6","4.5","7","7.93","8.05"],
["80","3","L","87.9","88.7","3.2","10","6.72","6.89"],["80","3","M","88.0","89.5","4.0","8","8.36","8.53"],["80","3","H","88.0","89.5","4.8","6","9.90","10.10"],
["100","4","L","113.0","113.9","3.6","9","9.75","10.10"],["100","4","M","113.1","115.0","4.5","7","12.20","12.50"],["100","4","H","113.1","115.0","5.4","5","14.50","14.80"],
["125","5","M","138.5","140.8","4.8","6","15.90","16.40"],["125","5","H","138.5","140.8","5.4","5","17.90","18.40"],
["150","6","M","163.9","165.5","4.8","6","18.90","19.50"],["150","6","H","163.9","165.5","5.4","5","21.30","21.90"]];
const IS1239H=["NB (mm)","Inch","Class","OD min (mm)","OD max (mm)","Thickness (mm)","SWG","Mass plain end (kg/m)","Mass screwed & socketed (kg/m)"];
const IS3589N=[150,175,200,250,300,350,400,450,500],IS3589O=[168.3,193.7,219.1,273.1,323.9,355.6,406.4,457,508],IS3589T=[4.0,4.3,4.65,4.85,5.0,5.4,5.6,6.0,6.35,7.0,8.0,9.5];
function is3589(){return T2(["NB (mm)","OD (mm)",...IS3589T.map(t=>t.toFixed(2)+" mm")],IS3589N.map((n,i)=>[n,IS3589O[i].toFixed(1),...IS3589T.map(t=>kgm(IS3589O[i],t))]))}
const TOL=[["ASTM A213 (seamless ferritic / austenitic tubes)","Under 25.4","0.10","0.10","+20% / -0","ASTM A450"],["","25.4 – 38.1","0.15","0.15","+20% / -0",""],["","38.1 – 50.8","0.20","0.20","+22% / -0",""],["","50.8 – 63.5","0.25","0.25","+22% / -0",""],["","63.5 – 76.2","0.30","0.30","+22% / -0",""],["","76.2 – 101.6","0.38","0.38","+22% / -0",""],
["ASTM A249 (welded austenitic, heat exchanger / condenser tubes)","Under 25.4","0.10","0.10","± 10%","ASTM A450"],["","25.4 – 38.1","0.15","0.15","± 10%",""],["","38.1 – 50.8","0.20","0.20","± 10%",""],["","50.8 – 63.5","0.25","0.25","± 10%",""],["","63.5 – 76.2","0.30","0.30","± 10%",""],["","76.2 – 101.6","0.38","0.38","± 10%",""],
["ASTM A269 (seamless and welded austenitic tubing)","Up to 12.7","0.13","0.13","± 15%","ASTM A450"],["","12.7 – 38.1","0.13","0.13","± 10%",""],["","38.1 – 88.9","0.25","0.25","± 10%",""],["","88.9 – 139.7","0.38","0.38","± 10%",""],["","139.7 – 203.2","0.76","0.76","± 10%",""],
["ASTM A312 (seamless and welded pipe)","13.72 – 48.26","+0.40","-0.79","-12.5%","ASTM A530"],["","60.33 – 114.3","+1.59","-0.79","-12.5%",""],["","141.3 – 219.08","+2.38","-0.79","-12.5%",""],["ASTM A358 (EFW pipe) / A409 (large-diameter welded)","219.08 – 750","± 0.5%","","A409: -0.46 mm / ± 22%","ASTM A530"]];
const TOLH=["ASTM specification","Nominal OD (mm)","OD over (mm)","OD under (mm)","Wall thickness","Testing"];
const ASTML=[["A53","Welded and seamless steel pipe, black and hot-dip galvanised"],["A106","Seamless carbon steel pipe for high-temperature service"],["A120","Black and hot-dipped zinc-coated welded and seamless steel pipe for ordinary uses"],["A135","Electric-resistance-welded steel pipe"],["A161","Seamless low-carbon and carbon-molybdenum steel still tubes for refinery service"],["A178","ERW carbon steel and carbon-manganese boiler tubes"],["A179","Seamless cold-drawn low-carbon steel heat-exchanger and condenser tubes"],["A192","Seamless carbon steel boiler tubes for high-pressure service"],["A199","Seamless cold-drawn intermediate alloy-steel heat-exchanger and condenser tubes"],["A200","Seamless intermediate alloy-steel still tubes for refinery service"],["A209","Seamless carbon-molybdenum alloy-steel boiler and superheater tubes"],["A210","Seamless medium-carbon steel boiler and superheater tubes"],["A211","Spiral-welded steel or iron pipe"],["A213","Seamless ferritic and austenitic alloy-steel boiler, superheater and heat-exchanger tubes"],["A214","ERW carbon steel heat-exchanger and condenser tubes"],["A226","ERW carbon steel boiler and superheater tubes for high-pressure service"],["A249","Welded austenitic steel boiler, superheater, heat-exchanger and condenser tubes"],["A250","ERW ferritic alloy-steel boiler and superheater tubes"],["A252","Welded and seamless steel pipe piles"],["A268","Seamless and welded ferritic and martensitic stainless steel tubing for general service"],["A269","Seamless and welded austenitic stainless steel tubing for general service"],["A270","Seamless and welded austenitic stainless steel sanitary tubing"],["A271","Seamless austenitic chromium-nickel steel still tubes for refinery service"],["A312","Seamless, welded and heavily cold-worked austenitic stainless steel pipes"],["A333","Seamless and welded steel pipe for low-temperature service"],["A334","Seamless and welded carbon and alloy-steel tubes for low-temperature service"],["A335","Seamless ferritic alloy-steel pipe for high-temperature service"],["A376","Seamless austenitic steel pipe for high-temperature central-station service"]];
const BSL=[["BS 1387","Steel tubes and tubulars suitable for screwing to BS 21 pipe threads"],["BS 3059","Steel boiler and superheater tubes"],["BS 1139","Steel tubes for scaffolding"],["BS 1775","Steel tubes for mechanical, structural and general engineering purposes"],["BS 3601","Steel pipes and tubes for pressure purposes: carbon steel, ordinary duties"],["BS 3602","Steel pipes and tubes for pressure purposes: carbon and carbon-manganese steel, high duties"],["BS 3603","Steel pipes and tubes for pressure purposes: carbon and alloy steel, low temperature duties"],["BS 3604","Steel pipes and tubes for pressure purposes: ferritic alloy steel, high temperature duties"],["BS 3605","Austenitic stainless steel pipes and tubes for pressure purposes"]];
const JISL=[["G 3452","Carbon steel pipes for ordinary piping"],["G 3454","Carbon steel pipes for pressure service"],["G 3455","Carbon steel pipes for high-pressure service"],["G 3456","Carbon steel pipes for high-temperature service"],["G 3457","Arc-welded carbon steel pipes"],["G 3458","Alloy steel pipes"],["G 3459","Stainless steel pipes"],["G 3460","Steel pipes for low-temperature service"],["G 3461","Carbon steel boiler and heat exchanger tubes"],["G 3462","Alloy steel boiler and heat exchanger tubes"],["G 3463","Stainless steel boiler and heat exchanger tubes"],["G 3464","Steel heat exchanger tubes for low-temperature service"],["G 3444","Carbon steel tubes for general structural purposes"],["G 3445","Carbon steel tubes for machine structural purposes"],["G 3441","Alloy steel tubes for machine structural purposes"],["G 3465","Steel tubes for drilling (drill rods)"],["G 3429","Seamless steel tubes for high-pressure gas cylinders"],["G 3442","Galvanised steel pipes for water service"],["G 3443","Coated steel pipes for water service"]];
const EXST=[["Carbon steel seamless pipes","ASTM A106 Gr B"],["Carbon steel seamless boiler tubes","ASTM A210 A-1; BS 3059 Part 1 / Part 2"],["Low-temperature seamless pipes and tubes","ASTM A333 Gr 6; ASTM A334 Gr 1"],["Heat exchanger tubes","ASTM A179"],["API line pipe","API 5L Gr B"],["MS ERW pipes / big-diameter ERW pipes","IS 1239 Part 1; IS 3589"],["Hot-dip galvanised pipes","IS 1239 Part 1"],["MS square and rectangular sections","IS 4923 / ASTM A500; BS 1775; IS 3074"],["Alloy steel seamless pipes and tubes","ASTM A335 P1, P5, P11, P22; ASTM A213 T-11, T-22"]];

/* ---- dimension arrays (ASME B16.9 / B16.5 etc., mm) ---- */
const A_LR=[38,29,38,48,57,76,95,114,152,229,305,381,457],A_45=[16,19,22,25,29,35,44,51,64,95,127,159,190],A_SR=[25,32,38,51,64,76,102,152,203,254,305];
const C_TEE=[25,29,38,48,57,64,76,86,105,143,178,216,254],H_RED=[38,38,51,51,64,76,89,89,102,140,152,178,203],E_CAP=[25,25,38,38,38,38,38,51,64,89,102,127,152];
const F150={od:[88.9,98.4,108,117.5,127,152.4,177.8,190.5,228.6,279.4,342.9,406.4,482.6],t:[11.2,12.7,14.3,15.9,17.5,19.1,22.3,23.9,23.9,25.4,28.6,30.2,31.8],bc:[60.3,69.9,79.4,88.9,98.4,120.7,139.7,152.4,190.5,241.3,298.5,362,431.8],n:[4,4,4,4,4,4,4,4,8,8,8,12,12]};
const F300={od:[95.3,117.5,123.8,133.4,155.6,165.1,190.5,209.6,254,317.5,381,444.5,520.7],t:[14.3,15.9,17.5,19.1,20.6,22.3,25.4,28.6,31.8,36.5,41.3,47.7,50.8],bc:[66.7,82.6,88.9,98.4,114.3,127,149.2,168.3,200.2,269.9,330.2,387.4,450.9],n:[4,4,4,4,4,8,8,8,8,12,12,16,16]};
const ISMB=[[100,50,11.5],[150,75,14.9],[200,100,25.4],[250,125,37.3],[300,140,44.2],[350,140,52.4],[400,140,61.6],[450,150,72.4],[500,180,86.9],[600,210,122.6]];
const ISMC=[[75,40,6.8],[100,50,9.2],[125,65,12.7],[150,75,16.4],[175,75,19.1],[200,75,22.1],[250,82,30.4],[300,90,36.3],[400,100,49.4]];
const CAD={"A106B":["ASTM A106 Gr B","≤ 0.30","0.29–1.06","—","—","415","240"],"A53B":["ASTM A53 Gr B","≤ 0.30","≤ 1.20","—","—","415","240"],"A333":["ASTM A333 Gr 6","≤ 0.30","0.29–1.06","—","—","415","240"],"P11":["ASTM A335 P11","0.05–0.15","0.30–0.60","1.00–1.50","0.44–0.65","415","205"],"P22":["ASTM A335 P22","0.05–0.15","0.30–0.60","1.90–2.60","0.87–1.13","415","205"],"P91":["ASTM A335 P91","0.08–0.12","0.30–0.60","8.00–9.50","0.85–1.05","585","415"],"API5LB":["API 5L Gr B","≤ 0.28","≤ 1.20","—","—","414","241"],"X42":["API 5L X42","≤ 0.28","≤ 1.30","—","—","414","290"],"X52":["API 5L X52","≤ 0.28","≤ 1.40","—","—","460","359"],"X60":["API 5L X60","≤ 0.28","≤ 1.40","—","—","517","414"],"X70":["API 5L X70","≤ 0.28","≤ 1.40","—","—","565","483"],"A192":["ASTM A192","0.06–0.18","0.27–0.63","—","—","325","180"],"A210":["ASTM A210 A-1","≤ 0.27","≤ 0.93","—","—","415","255"],"A105":["ASTM A105","≤ 0.35","0.60–1.05","—","—","485","250"],"LF2":["ASTM A350 LF2 Cl 1","≤ 0.30","0.60–1.35","—","—","485","250"],"WCB":["ASTM A216 WCB","≤ 0.30","≤ 1.00","—","—","485","250"],"F11":["ASTM A182 F11","0.05–0.15","0.30–0.60","1.00–1.50","0.44–0.65","485","275"],"F22":["ASTM A182 F22","0.05–0.15","0.30–0.60","1.90–2.60","0.87–1.13","515","310"],"F91":["ASTM A182 F91","0.08–0.12","0.30–0.60","8.00–9.50","0.85–1.05","585","415"],"E250":["IS 2062 E250","≤ 0.23","≤ 1.50","—","—","410","250"],"E350":["IS 2062 E350","≤ 0.20","≤ 1.55","—","—","490","350"],"A516":["ASTM A516 Gr 70 (Gr 65)","≤ 0.31 (≤ 0.28)","0.85–1.20","—","—","485–620 (450–585)","260 (240)"]};

/* ---- per-product table generators ---- */
const TB={
 pipeSS:()=>SEC("Pipe sizes and wall thickness (ASME B36.19M, stainless)",T2(PH2,PS),"Wall in mm. 10S / 40S / 80S are stainless schedules; other schedules and custom walls on request."),
 pipeCS:()=>SEC("Pipe sizes, wall thickness and weight (ASME B36.10M, carbon / alloy steel)",T2(["NPS (in)","OD (mm)","Sch 40 wall (mm)","Sch 40 kg/m","Sch 80 wall (mm)","Sch 80 kg/m"],NP.map((n,i)=>[n,OD2[i],W40[i],kgm(OD2[i],W40[i]),W80[i],kgm(OD2[i],W80[i])])),"Weight (kg/m) = (OD − wall) × wall × 0.02466. Sch 160, XS and XXS on request."),
 is1239:()=>SEC("IS 1239 (Part 1) tubes: Light / Medium / Heavy",T2(IS1239H,IS1239),"L = Light, M = Medium, H = Heavy. Black tube mass; galvanised tube is about 5–6% heavier. Hydro test pressure 5 MPa. Thickness tolerance: Light -8%, Medium and Heavy -10%. Mass: Light ± 5%, Medium / Heavy + 7.5%. Values from the supplier catalogue; check against the latest IS 1239 for contract use."),
 is3589:()=>SEC("ERW pipes for water and sewage, IS 3589 (150 NB to 500 NB): weight in kg/m",is3589(),"Conventional mass per metre = (OD − wall) × wall × 0.02466. Wall thickness in mm. Other walls on request."),
 tol:()=>SEC("ASTM tolerance for tubing and piping",T2(TOLH,TOL),"OD tolerances in mm. Values from the supplier catalogue; the governing ASTM standard applies for contract use."),
 elbowLR:()=>SEC("90° Long Radius elbow: centre to end (ASME B16.9)",T2(["NPS (in)","OD (mm)","Centre to end A (mm)"],NP.map((n,i)=>[n,OD2[i],A_LR[i]])),"Wall thickness as per pipe schedule. Larger sizes and 3D / 5D bends on request."),
 elbowSR:()=>SEC("90° Short Radius elbow: centre to end (ASME B16.28)",T2(["NPS (in)","OD (mm)","Centre to end A (mm)"],NP.slice(2).map((n,i)=>[n,OD2[i+2],A_SR[i]])),"Short radius = 1 × NPS."),
 elbow45:()=>SEC("45° elbow: centre to end (ASME B16.9)",T2(["NPS (in)","OD (mm)","Centre to end A (mm)"],NP.map((n,i)=>[n,OD2[i],A_45[i]])),""),
 tee:()=>SEC("Straight tee: centre to end (ASME B16.9)",T2(["NPS (in)","OD (mm)","Run C (mm)","Branch M (mm)"],NP.map((n,i)=>[n,OD2[i],C_TEE[i],C_TEE[i]])),"For reducing tees, run C and branch M follow the run size in ASME B16.9."),
 redu:()=>SEC("Concentric / eccentric reducer: end to end (ASME B16.9)",T2(["Larger end NPS (in)","OD (mm)","Length H (mm)"],NP.map((n,i)=>[n,OD2[i],H_RED[i]])),"Length H is taken on the larger end size."),
 cap:()=>SEC("Pipe cap: overall length (ASME B16.9)",T2(["NPS (in)","OD (mm)","Length E (mm)"],NP.map((n,i)=>[n,OD2[i],E_CAP[i]])),""),
 ret:()=>SEC("180° Long Radius return bend: centre to centre (ASME B16.9)",T2(["NPS (in)","OD (mm)","Centre to centre O (mm)"],NP.slice(2).map((n,i)=>[n,OD2[i+2],Math.round(3*parseFloat(n.replace(" 1/2",".5").replace(" 1/4",".25"))*25.4)])),"O = 3 × NPS for long radius."),
 sw:()=>SEC("Forged fitting classes (ASME B16.11)",T2(["Type","Class","Typical use"],[["Socket weld","3000","Medium-pressure small-bore lines (matches Sch 80)"],["Socket weld","6000","High pressure (matches Sch 160)"],["Socket weld","9000","Very high pressure (matches XXS)"],["Threaded (NPT / BSP)","2000","Low-pressure utility lines (Sch 40)"],["Threaded (NPT / BSP)","3000","Medium pressure (Sch 80)"],["Threaded (NPT / BSP)","6000","High pressure (XXS)"]]),"Size range 1/8\" to 4\" NB."),
 olet:()=>SEC("Olet types and codes (MSS SP-97)",T2(["Olet","Connection to branch","Class / rating","Typical use"],[["Weldolet","Butt weld","Same schedule as pipe","Reinforced branch on header"],["Sockolet","Socket weld","3000 / 6000 / 9000","Small bore branch"],["Threadolet","Threaded NPT / BSP","3000 / 6000","Instrument and vent branch"],["Elbolet","Butt weld on elbow","Same schedule as pipe","Branch on elbow"],["Nipolet","Nipple end","Sch 40 / 80 / 160","Drain and vent branch"],["Sweepolet","Butt weld, contoured","Same schedule as pipe","High-stress headers"],["Latrolet","Butt weld, 45° lateral","Same schedule as pipe","Lateral branch"]])),
 fl:()=>SEC("Flange dimensions, ASME B16.5 (mm): Class 150 and Class 300",T2(["NPS (in)","150 OD","150 thickness","150 bolt circle","150 bolts","300 OD","300 thickness","300 bolt circle","300 bolts"],NP.map((n,i)=>[n,F150.od[i],F150.t[i],F150.bc[i],F150.n[i],F300.od[i],F300.t[i],F300.bc[i],F300.n[i]])),"Thickness is the minimum flange thickness. Add 1.6 mm raised face on Class 150 / 300 where applicable. Higher classes and larger sizes on request."),
 valveP:()=>SEC("Pressure rating at 38 °C (ASME B16.34, bar)",T2(["Class","Carbon steel WCB / A105","Stainless steel CF8 / CF8M"],[["150","19.6","19.0"],["300","51.1","49.6"],["600","102.1","99.3"],["900","153.2","148.9"],["1500","255.3","248.2"],["2500","425.5","413.7"]]),"Ratings fall as temperature rises; ask for the pressure-temperature chart for your service."),
 cu:()=>SEC("Copper tube wall thickness, ASTM B88 (mm)",T2(["Nominal (in)","OD (mm)","Type K","Type L","Type M"],[["1/2","15.88","1.24","1.02","0.71"],["3/4","22.23","1.65","1.14","0.81"],["1","28.58","1.65","1.27","1.07"],["1 1/4","34.93","1.65","1.40","1.07"],["1 1/2","41.28","1.83","1.52","1.24"],["2","53.98","2.11","1.78","1.47"]]),"Type K is the heaviest wall, Type M the lightest. Straight lengths and coils."),
 sqhs:()=>SEC("Hollow section weight (kg/m)",T2(["Size (mm)","Thickness (mm)","SS 304 (kg/m)","MS (kg/m)"],[[25,1.5],[40,2],[50,2],[50,3],[60,3],[80,3],[100,4],[100,5],[150,5],[200,6]].map(([a,t])=>[a+" × "+a,t,((4*a-4*t)*t*0.00793).toFixed(2),((4*a-4*t)*t*0.00785).toFixed(2)])),"Square section, approximate: (4 × side − 4 × wall) × wall × density. Rectangular sizes on request."),
 sheetSS:()=>sheetT(7.93,"SS"),sheetMS:()=>sheetT(7.85,"MS / carbon steel"),
 barR:a=>{const d=a=="ss"?7.93:7.85;return SEC("Round bar weight",T2(["Dia (mm)","Weight (kg/m)","Weight per 6 m bar (kg)"],[6,8,10,12,16,20,25,32,40,50,63,80,100].map(x=>[x,(x*x*Math.PI/4*d/1000).toFixed(2),(x*x*Math.PI/4*d/1000*6).toFixed(1)])),"Density "+d+" g/cm³.")},
 barF:a=>{const d=a=="ss"?7.93:7.85;return SEC("Flat bar weight",T2(["Size (mm)","Weight (kg/m)"],[[20,3],[25,3],[25,5],[40,5],[50,6],[50,10],[75,10],[100,10],[100,12],[150,12],[200,20]].map(([w,t])=>[w+" × "+t,(w*t*d/1000).toFixed(2)])),"Density "+d+" g/cm³.")},
 barS:a=>{const d=a=="ss"?7.93:7.85;return SEC("Square bar weight",T2(["Side (mm)","Weight (kg/m)"],[6,8,10,12,16,20,25,32,40,50].map(x=>[x,(x*x*d/1000).toFixed(2)])),"Density "+d+" g/cm³.")},
 barH:a=>{const d=a=="ss"?7.93:7.85;return SEC("Hexagonal bar weight",T2(["Across flats AF (mm)","Weight (kg/m)"],[8,10,13,17,19,24,30,36,41,46,55].map(x=>[x,(0.866*x*x*d/1000).toFixed(2)])),"Density "+d+" g/cm³.")},
 ismb:()=>SEC("ISMB beam: nominal weight (IS 808)",T2(["Section (mm)","Flange width (mm)","Weight (kg/m)"],ISMB.map(r=>["ISMB "+r[0],r[1],r[2]])),"Nominal values; actual weight per IS 808."),
 ismc:()=>SEC("ISMC channel: nominal weight (IS 808)",T2(["Section (mm)","Flange width (mm)","Weight (kg/m)"],ISMC.map(r=>["ISMC "+r[0],r[1],r[2]])),"Nominal values; actual weight per IS 808."),
 angle:()=>SEC("Equal angle weight (kg/m)",T2(["Size (mm)","SS 304","MS"],[[20,3],[25,3],[25,5],[30,3],[40,5],[50,5],[65,6],[75,6],[75,8],[100,6],[100,10],[130,10],[150,10],[150,12]].map(([a,t])=>[a+" × "+a+" × "+t,(t*(2*a-t)*7.93/1000).toFixed(2),(t*(2*a-t)*7.85/1000).toFixed(2)])),"Approximate (ignores root and toe radii)."),
 fast:()=>SEC("Bolt, nut and washer dimensions (mm)",T2(["Size","Pitch (coarse)","Bolt head AF","Bolt head height","Nut thickness","Washer ID","Washer OD","Washer thickness"],[["M6",1,10,4,5.2,6.4,12,1.6],["M8",1.25,13,5.3,6.8,8.4,16,1.6],["M10",1.5,17,6.4,8.4,10.5,20,2],["M12",1.75,19,7.5,10.8,13,24,2.5],["M16",2,24,10,14.8,17,30,3],["M20",2.5,30,12.5,18,21,37,3],["M24",3,36,15,21.5,25,44,4]]),"Hex bolt per ISO 4017 / DIN 933, nut per ISO 4032 / DIN 934, washer per DIN 125. M3 to M64 available; AF may vary slightly between ISO and DIN."),
 ca:a=>{const ks=(a||"").split("+").filter(k=>CAD[k]);return ks.length?SEC("Typical chemistry and strength (carbon / alloy steel)",T2(["Grade","C %","Mn %","Cr %","Mo %","Tensile min (MPa)","Yield min (MPa)"],ks.map(k=>CAD[k])),"Typical limits as per the standard."):""}
};
function sheetT(d,lab){return SEC("Weight by thickness, "+lab,T2(["Thickness (mm)","kg per m²","kg per sheet 1250 × 2500","kg per sheet 1500 × 3000"],[0.5,0.8,1,1.2,1.5,2,2.5,3,4,5,6,8,10,12,16,20,25].map(t=>[t,(t*d).toFixed(2),(t*d*3.125).toFixed(1),(t*d*4.5).toFixed(1)])),"Weight = thickness × density ("+d+" g/cm³) × area. Cut-to-size on request.")}
function ordering(n){const d=det(n);return SEC("Ordering specification",T2(["Parameter","Details"],[["Product",n],["Material / grade",d.mat],["Standard",d.std],["Size range",d.size],["Quality","Premium, reliable material, checked for grade and size before dispatch"],["Supply","Cut lengths, custom sizes and special finish on request"],["To get a quote, send","Grade, size, schedule / class / thickness, quantity and standard"]]),"")}
const TI={"t_chem": ["Chemical composition of stainless steel grades", "images/t_chem.jpg", ""], "t_sched1": ["Pipe & tubes schedule dimensions, ANSI B36.10 / B36.19 (1 of 2)", "images/t_sched1.jpg", "Nominal thickness and weights by schedule number."], "t_sched2": ["Pipe & tubes schedule dimensions, ANSI B36.10 / B36.19 (2 of 2)", "images/t_sched2.jpg", ""], "t_astm_std": ["ASTM standards for seamless and welded pipes & tubes", "images/t_astm_std.jpg", "Allowable outside diameter variation, wall thickness, length and testing, with equivalent specifications."], "t_is1239": ["Black & galvanized steel tubes, IS 1239 (Part 1), with ERW pipes IS 3589 and test pressure tables", "images/t_is1239.jpg", ""], "t_weight_chart": ["Weight & thickness chart of pipes, stainless steel pipe series (ANSI B36.10, B36.19) and SWG / BWG dimension & weight per metre", "images/t_weight_chart.jpg", ""], "t_tolerance": ["Tolerance chart for pipes and tubes (ASTM / DIN)", "images/t_tolerance.jpg", "DIN 1626 / 17457 / 2463 / 17458 and ASTM tolerances for OD and wall thickness."], "t_buttweld": ["Butt-weld pipe fitting dimensional standard, ASME B16.9 / B16.28", "images/t_buttweld.jpg", ""], "t_forged": ["Dimension in mm of forged screwed and socket weld fittings, ASME B16.11", "images/t_forged.jpg", ""], "t_fl_150_300": ["Dimensions of Class 150 and Class 300 flanges", "images/t_fl_150_300.jpg", ""], "t_fl_600_900": ["Dimensions of Class 600 and Class 900 flanges", "images/t_fl_600_900.jpg", ""], "t_fl_bs10": ["Dimensions of flanges as per BS 10: Table D, E, F and H", "images/t_fl_bs10.jpg", "Table D / E for working steam pressure up to 50 / 100 lbs per sq. inch; Table F / H for higher pressures."], "t_dim_tol": ["Dimension tolerances for flanges", "images/t_dim_tol.jpg", "Threaded, socket-welding, slip-on, lap joint and blind flanges, and welding neck flanges."], "t_ms_weight": ["Weight chart: MS angles, MS beams, MS channels, chequered plates and galvanized sheets", "images/t_ms_weight.jpg", ""], "t_fasteners": ["Stainless steel fasteners: standards cross-reference (BIS, ISO, DIN, ASTM, ANSI, JIS)", "images/t_fasteners.jpg", ""]};if(window.__A)Object.keys(TI).forEach(function(k){TI[k][1]=__A.img(TI[k][1])});const VS={"ball": ["Industrial ball valves: design and specification", ["Design & mfg standard", "Testing standard", "Class", "Size", "End connection", "Material of composition", "Optional", "Operation"], [["BS 5351 / API 6D / ASME B16.34", "API 598 / ISO 5208", "150# / 300#", "1/4\" to 4\" (DN06 to DN100)", "Screwed end / BSP, NPT, flanged end", "WCB / CF8 / CF3 / CF8M / CF3M / cast iron / mild steel", "Reduced port, anti-static, ISO mounted pad, lockable handle", "Lever, pneumatic actuator, electrical actuator"]], ""], "sight": ["Sight view glass: design and specification", ["Design & mfg standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional"], [["Manufacturer standard", "150#", "1\" to 6\" (DN25 to DN150)", "Flanged type", "Cast steel (WCB) / CF8 / CF8M / AISI 304 / 316 / mild steel", "TC end"]], ""], "dia": ["Diaphragm valves: design and specification", ["Design & mfg standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional"], [["MSS SP 88 / EN 558-1 Series 1", "150#", "2\" to 8\" (DN50 to DN200)", "Screwed end / flanged end", "Cast iron / cast steel (WCB) / CF8 / CF8M", "API 598 / ISO 5208"]], ""], "forged": ["Industrial forged valves: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional", "Operation"], [["API 602, ISO 15761, ASME B16.34", "API 598", "800# / 1500# / 2500#", "1/2\" to 2\" (DN15 to DN50)", "API 602, ISO 15761, ASME B16.34", "A105, F304, F316, F304L, F316L", "-", "Wheel"]], ""], "actball": ["Actuated ball valves (pneumatic / electrical)", ["Model", "Actuator", "Size range", "Ball valve", "MOC", "Ends"], [["MBV-S / MBV-F", "Single / double acting", "1/2\" to 12\"", "3 piece design", "CF8 / CF8M / WCB / C.S / PP", "Flanged / screwed / socket weld"]], ""], "actbf": ["Actuated butterfly valves (pneumatic / electrical)", ["Model", "Actuator", "Size range", "Valve body", "Seals", "Pressure rating"], [["MBFV", "Single / double acting", "1 1/2\" to 20\"", "Cast iron", "Iron seals", "PN 16 (max.)"]], ""], "bf": ["Industrial butterfly valves: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional", "Operation"], [["BS 5155 / API 609 / MSS SP-67", "BS 6755-1 / API 598 / AWWA C-504-87", "PN10 / PN16", "2\" to 24\" (DN50 to DN600)", "Wafer type", "Cast iron / cast steel / CF8 / CF8M", "Disc: cast iron / cast steel / CF8 / CF8M", "Lever, gear, bare stem, pneumatic / electric actuator"]], ""], "strainer": ["Industrial strainers: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition"], [["ASME B16.34 / ND40", "API 598 / BS EN ISO 12266-1 (BS 6755-1)", "150# / 300# / 600#", "1\" to 16\" (NB25 to NB400)", "Flanged end", "Cast iron / cast steel (WCB) / CF8 / CF8M"]], ""], "check": ["Industrial check valves: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional"], [["BS 1873 & ASME B16.34", "API 598 / ISO 5208", "150# / 300# / 600#", "1\" to 16\" (DN25 to DN400)", "ASME B16.5 150# / 300# / 600#", "Cast steel (WCB) / CF8 / CF8M", "End connection RF / RJT / BW"]], ""], "globe": ["Industrial globe valves: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional"], [["BS 1873 & ASME B16.34", "API 598 / ISO 5208", "150# / 300# / 600#", "1\" to 16\" (DN25 to DN400)", "ASME B16.5 150# / 300# / 600#", "Cast steel (WCB) / CF8 / CF8M", "End connection RF / RJT / BW"]], ""], "gate": ["Industrial gate valves: design and specification", ["Design & mfg standard", "Testing standard", "Pressure class", "Size", "End connection", "Material of composition", "Optional"], [["ASME B16.34", "API 598 / ISO 5208", "900# / 1500# / 2500#", "2\" to 12\" (DN50 to DN300)", "ASME B16.5 150# / 300# / 600#", "Cast steel (WCB) / CF8 / CF8M", "End connection RF / RJT / BW"]], ""], "upvc": ["UPVC / CPVC / PVC pipes: specification", ["Parameter", "Details"], [["Size", "1 inch to 20 inch"], ["Colour", "White, gray, off-white"], ["Material", "PVC, CPVC, UPVC"], ["Diameter", "15 mm to 200 mm"], ["Features", "Flexible, easy installation, consistent performance, non-toxic"]], ""], "hdpe": ["HDPE pipes and fittings: specification", ["Parameter", "Details"], [["Size", "20 mm to 110 mm"], ["Colour", "Blue, black, white, customised"], ["Material", "100% HDPE raw material (PE 63, PE 80, PE 100)"], ["Package", "OPP bags + carton, customised"], ["Sample", "Free sample"], ["Customised", "ODM & OEM"]], ""], "msabc": ["MS angle, channel and beam: specification", ["Parameter", "MS angle", "MS channel", "MS beam"], [["Material", "Mild steel", "Mild steel", "Mild steel"], ["Grade", "A36 / A572 / A588", "IS 2062 / ASTM A36 / EN 10025", "A36, A572 Grade 50, A588, A690"], ["Standard (size)", "20x20x3 mm to 150x150x20 mm", "100 x 50 x 5 mm", "250 x 125 x 6.9 mm"], ["Form", "90 degrees", "C or U-shaped", "I-shaped"], ["Length", "6.100 to 6.400 m", "Up to 6 m long", "3 to 14 m"], ["Thickness", "2 to 6 mm", "3 mm to 10 mm", "4 to 8 mm"], ["Size", "20x20x3 mm to 150x150x20 mm", "75x40x4.8 mm to 400x100x8.8 mm", "125 x 70 mm to 500 x 180 mm"]], "Core features: high strength and durability; excellent weldability and machinability; cost-effective and readily available; versatile applications in construction and fabrication."], "wformula": ["Weight calculation formulas", ["Item", "Formula", "Result"], [["S.S. sheets & plates", "Length (m) x Width (m) x Thick (mm) x 8", "Wt. per piece"], ["S.S. circle", "Dia (mm) x Dia (mm) x Thick (mm) x 0.0000063", "Kg per piece"], ["S.S. pipe", "(O.D. (mm) - W. thick (mm)) x W. thick (mm) x 0.0248", "Wt. per metre"], ["S.S. round bar", "Dia (mm) x Dia (mm) x 0.00623", "Wt. per metre"], ["S.S. square bar", "Dia (mm) x Dia (mm) x 0.00788", "Wt. per metre"], ["S.S. hexagonal bar", "Dia (mm) x Dia (mm) x 0.00680", "Wt. per metre"], ["S.S. flat bar", "Width (mm) x Thick (mm) x 0.00798", "Wt. per metre"], ["Brass pipe / copper pipe", "(O.D. (mm) - Thick (mm)) x Thick (mm) x 0.0260", "Wt. per metre"], ["Lead pipe", "(O.D. (mm) - Wt (mm)) x Wt (mm) x 0.0345", "Wt. per metre"], ["Aluminium pipe", "(O.D. (mm) - Thick (mm)) x Thick (mm) x 0.0083", "Wt. per metre"], ["Aluminium sheet", "Length (m) x Width (m) x Thick (mm) x 2.69", "Wt. per piece"], ["Metre to feet", "Wt of 1 m / 3.2808", "Wt. per foot"]], ""], "coating": ["Colour coated roofing sheets: coating process", ["Detail", "Bare zinc aluminium (BZL)", "Colour coated zinc aluminium (PPGL)", "Pre-painted galvanized iron (PPGI)", "Bare / painted aluminium sheet"], [["Coating detail", "55% Al, 43.5% Zn, 1.5% Si as per ASTM 792M, AS1397:1993, IS15961:2012", "55% Al, 43.5% Zn, 1.5% Si as per ASTM 792M, AS1397:1993, IS15961:2012", "99.5% Zn as per IS 277; colour as per IS 14246", "AA 3015"], ["Tensile strength", "550 MPa or other on request", "550 MPa or other on request", "550 MPa / 240 MPa", "150 MPa"], ["Coating mass", "AZ 150 GSM or other on request", "AZ 150 GSM; colour (27-30 u)", "Z-120 GSM; colour (27-30 u)", "-"], ["Steel substrate", "0.47 TCT & 0.50 TCT IS 513", "0.50 / 0.55 / 0.60 TCT as per IS 513", "0.30 TCT to 0.85 TCT as per IS 513", "0.50 / 0.60 / 0.71 / 0.91"], ["Paint", "-", "Regular modified polyester system; silicon modified polyester system; other coatings on request", "Regular modified polyester system; silicon modified polyester system; other coatings on request", "PMP, SMP or as per requirement"]], "Layers: base metal (cold rolled steel sheet), zinc coat / Zn-Al, pre-treatment, primer coat, top coat, guard film (optional); back coat with functional paint (epoxy, polyester)."]};const COLS=[["Off White", "#f2f2ec"], ["Light Blue", "#a9d3e6"], ["Caulfield Green", "#3f6355"], ["Mist Green", "#7ba655"], ["Turkish Blue", "#4a98aa"], ["Slate Grey", "#4b4f56"], ["Brick Red", "#8c2823"], ["Torres Blue", "#124e8c"], ["Terracotta", "#e2705a"], ["Bare Galvalume", "#aab0b8"], ["Dusty Grey", "#6c6e72"], ["Desert Beige", "#e6d3b0"]];
const qa=x=>String(x).replace(/&/g,"&amp;").replace(/"/g,"&quot;");
TB.img=k=>{const t=TI[k];return t?SEC(t[0],`<img class="tbi" src="${t[1]}" alt="${qa(t[0])}" data-t="${qa(t[0])}" loading="lazy">`+(window.TSUM?TSUM.html(k,{table:true}):""),(t[2]?t[2]+" ":"")+"Tap the image to zoom."):""};
TB.vspec=k=>{const t=VS[k];return t?SEC(t[0],T2(t[1],t[2]),t[3]||""):""};
TB.colors=()=>SEC("Colour range",`<div class="sw">${COLS.map(c=>`<span><i style="background:${c[1]}"></i>${c[0]}</span>`).join("")}</div>`,"Shades shown are indicative; confirm the exact shade before ordering.");
function extra(n){const tk=((OV[n]&&OV[n].tb)||TBX[n]||"").split(",").filter(Boolean);let h="";
 tk.forEach(k=>{const p=k.split("="),f=TB[p[0]];if(f)h+=f(p[1])});
 return h+ordering(n)}

/* ---- catalogue tables on the Technical section ---- */
(function(){const $=id=>document.getElementById(id);
 const set=(id,h)=>{const e=$(id);if(e)e.innerHTML=h};
 set("t1239",T2(IS1239H,IS1239));set("t3589",is3589());set("ttol",T2(TOLH,TOL));
 set("tastm",T2(["ASTM","Scope"],ASTML));set("tbs",T2(["BS","Scope"],BSL));set("tjis",T2(["JIS","Scope"],JISL));
 set("texs",T2(["Product line","Standard"],EXST));
/* drawTnew() is global so seo-specs.js can redraw this block once the chart summaries exist */
 window.drawTnew=function(){const nw=[["vspec","wformula"],["img","t_chem"],["img","t_sched1"],["img","t_sched2"],["img","t_astm_std"],["img","t_is1239"],["img","t_weight_chart"],["img","t_tolerance"],["img","t_buttweld"],["img","t_forged"],["img","t_fl_150_300"],["img","t_fl_600_900"],["img","t_fl_bs10"],["img","t_dim_tol"],["img","t_ms_weight"],["img","t_fasteners"],["vspec","msabc"],["vspec","coating"],["colors"]];
 set("tnew",nw.map(a=>TB[a[0]](a[1])).join(""))};window.drawTnew()})();

/* ===== Buyer search synonyms (window.JSearch) =====
   Lets buyers type the words they really use ("SS pipe", "MS flange", "GI fitting", "TC clamp",
   "bellows", "MTC", "weight chart", "exporter") and still land on the right catalogue items.
   Rules that keep existing results intact:
     1. the old test (whole query is a substring of the item text) is always tried first, and app.js
        uses synonyms only when that old test finds no product at all;
     2. in synonym mode, the query is split into words / known phrases, and every one must be found
        in the item text, either as typed or through one of its synonyms below;
     3. business words (exporter, manufacturer, MTC, weight chart, a brand, a city ...) never filter
        products on their own; they are skipped, and header search shows quick links for them instead.
   Edit the lists below to add synonyms. keys = what buyers type, alts = words found in item names. */
(function(){
 /* [keys, alts]  alts are matched as substrings (words of 3 letters or fewer must be whole words) */
 const SYN=[
  [["ss","s.s.","stainless","stainless steel","inox","sus"],["ss","s.s.","stainless"]],
  [["ms","m.s.","mild steel","black steel","black pipe"],["ms","m.s.","mild steel","carbon steel"]],
  [["cs","c.s.","carbon steel","carbon"],["cs","c.s.","carbon steel","mild steel"]],
  [["gi","g.i.","galvanised","galvanized","galvanizing","zinc coated"],["gi","g.i.","galvaniz","galvanis","malleable"]],
  [["tc","t.c.","tri clamp","tri-clamp","triclamp","tri clover","tri-clover","triclover","clamp","sanitary","sanitory","hygienic"],["tc","tri-clamp","tri clamp","clamp","sanitary"]],
  [["dairy","milk","food grade","food-grade"],["dairy","sms","sanitary","tc","food"]],
  [["sms","din 11851","din union","smss"],["sms","dairy","din"]],
  [["bellow","bellows","expansion joint","expansion joints","expansion bellow","compensator","metal bellows"],["bellow","expansion","dismantling"]],
  [["dismantling","dismantling joint","dj joint"],["dismantling"]],
  [["pipe","pipes","tube","tubes","tubing","piping"],["pipe","tube"]],
  [["seamless","smls","sml"],["seamless"]],
  [["erw","efw","welded pipe","welded"],["erw","efw","welded"]],
  [["fitting","fittings","fitments"],["fitting"]],
  [["elbow","elbows","ell","bend","bends","90 deg","45 deg"],["elbow","bend"]],
  [["tee","tees","equal tee","t joint"],["tee"]],
  [["reducer","reducers","reduction","concentric","eccentric"],["reducer","reducing"]],
  [["flange","flanges","flg"],["flange"]],
  [["wn","wnrf","weldneck","weld neck","weld-neck"],["weld neck","weldneck","weld-neck"]],
  [["so","sorf","slipon","slip on","slip-on"],["slip-on","slip on","slipon"]],
  [["bl","blrf","blind","blind flange"],["blind"]],
  [["lj","lap joint","lapjoint"],["lap joint","lap-joint"]],
  [["valve","valves"],["valve"]],
  [["nrv","check valve","non return","non-return","nonreturn"],["non return","non-return","check","nrv"]],
  [["bfv","butterfly"],["butterfly"]],
  [["ball valve","bv"],["ball valve","ball"]],
  [["gate valve","gv"],["gate"]],
  [["globe valve"],["globe"]],
  [["strainer","y strainer","y-strainer","filter"],["strainer","filter"]],
  [["sheet","sheets","plate","plates","coil","coils"],["sheet","plate","coil"]],
  [["chequered","checkered","chequer","checker plate","tread plate"],["chequ","checker"]],
  [["bar","bars","rod","rods","round bar","hex bar"],["bar","rod"]],
  [["fastener","fasteners","nut","nuts","bolt","bolts","nut bolt","nut-bolt","stud","studs","washer","washers"],["nut","bolt","washer","stud","fastener"]],
  [["angle","angles","channel","channels","beam","beams","joist","isa","ismc","ismb","i beam","h beam"],["angle","channel","beam"]],
  [["ferrule","ferrules","instrumentation","instrument","compression fitting"],["ferrule","instrument"]],
  [["ppr","pprc","ppr-c"],["pprc","ppr"]],
  [["pvc","upvc","cpvc","hdpe","plastic","pp pipe"],["pvc","cpvc","upvc","hdpe","plastic","pp"]],
  [["railing","railings","handrail","handrails"],["railing"]],
  [["grating","gratings","cable tray","cable trays","ladder","ladders"],["grating","cable tray","ladder"]],
  [["ibr","boiler"],["ibr","boiler"]],
  [["duplex","2205","super duplex","2507","uns s31803"],["duplex","2205","2507"]],
  [["monel","inconel","hastelloy","incoloy","nickel alloy","alloy 20"],["monel","inconel","hastelloy","incoloy","alloy"]],
  [["copper","brass","cupro"],["copper","brass","cupro"]],
  [["fabrication","fabricator","fabricators","fabricated","custom fabrication","job work","jobwork"],["fabricat","custom"]]
 ];
 /* business words: never filter products. util = quick link shown in header search */
 const GEN=[
  [["mtc","mill test certificate","mill test certificates","mill certificate","test certificate","en 10204","en10204","3.1","3.2","3.1 mtc","inspection certificate","tpi"],"mtc"],
  [["weight chart","weight charts","weight calculator","weight calc","weight formula","weight per meter","weight per metre","kg per meter","kg/m","technical chart","technical charts","tech chart","schedule chart","pipe schedule","dimension chart","chart","charts","calculator","catalogue","catalog","specs","specification","datasheet"],"tech"],
  [["exporter","exporters","export","exports","manufacturer","manufacturers","manufacturing","supplier","suppliers","dealer","dealers","stockist","stockists","stockiest","stockholder","stock holder","stock","distributor","distributors","wholesale","wholesaler","retail","bulk","trader","traders","importer","importers","ready stock","ready","price","prices","rate","rates","quote","quotation","buy","near me","online","best","top","cheap","india","indian","worldwide","global"],"quote"],
  [["astm","asme","is","din","en","bs","jis","standard","standards","ansi","api","iso"],"std"]
 ];
 const STOP={"in":1,"for":1,"of":1,"and":1,"the":1,"to":1,"from":1,"at":1,"with":1,"a":1,"an":1,"&":1,"near":1,"me":1,"by":1,"on":1};
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\\/-]/g,"\\$&");
 const rxc={};
 function has(h,t){
  if(t.length>3)return h.indexOf(t)>=0;
  const r=rxc[t]||(rxc[t]=new RegExp("(^|[^a-z0-9])"+esc(t)+"($|[^a-z0-9])"));
  return r.test(h)}
 const norm=s=>String(s==null?"":s).toLowerCase().replace(/[“”"'`]/g,"").replace(/\s+/g," ").trim();
 /* flat phrase table, longest first so "weight chart" wins over "chart" */
 const T=[];
 SYN.forEach((s,gi)=>s[0].forEach(k=>T.push({k:k,len:k.length,syn:gi})));
 GEN.forEach((g,gi)=>g[0].forEach(k=>T.push({k:k,len:k.length,gen:g[1]})));
 T.sort((a,b)=>b.len-a.len);
 /* place and brand words come from business-config.js (BIZ), read when first needed */
 let placeSet=null,brandSet=null;
 function loadSets(){
  if(placeSet)return;placeSet={};brandSet={};
  const add=(set,s)=>{const w=norm(s).replace(/[^a-z0-9 &]/g," ").replace(/\s+/g," ").trim();if(w.length>1)set[w]=1};
  try{
   const B=typeof BIZ!=="undefined"?BIZ:null,R=B&&B.reach;
   if(R){R.export.forEach(e=>{add(placeSet,e[0]);e[1].split(/,| and /).forEach(c=>add(placeSet,c))});
    R.india.forEach(r=>r[1].forEach(s=>{add(placeSet,s[0]);s[1].split(/,| and /).forEach(c=>add(placeSet,c))}))}
   if(B&&B.brands)B.brands.forEach(g=>g.items.forEach(n=>{add(brandSet,n);n.split(/[ \/&()]+/).forEach(w=>{if(w.length>3&&!/^(steel|limited|stainless|pipes|tubes|metals|valves|corp|brothers)$/i.test(w))add(brandSet,w)})}));
   if(B&&B.brandKeys)B.brandKeys.forEach(k=>add(brandSet,k));
  }catch(e){}}
 const memo={};
 function parse(q){
  q=norm(q);if(memo.q===q)return memo.r;
  loadSets();
  let s=" "+q.replace(/\b(ss|sus|inox|aisi)[\s-]?(\d{3}[a-z]?)\b/g,"ss $2").replace(/[,;:()]+/g," ").replace(/\s+/g," ")+" ";
  const groups=[],utils={};let nonGen=0;
  /* known phrases and words, longest first */
  T.forEach(t=>{
   const r=new RegExp("(^|[ ])"+esc(t.k)+"(?=$|[ ])");
   if(!r.test(s))return;
   s=s.replace(r,"$1 ");
   if(t.gen){utils[t.gen]=1}else{const a=SYN[t.syn];groups.push({alts:a[1].concat(a[0].filter(x=>x.length>2)),key:t.k});nonGen++}
  });
  /* place and brand words (phrases first) */
  [placeSet,brandSet].forEach((set,si)=>Object.keys(set).sort((a,b)=>b.length-a.length).forEach(w=>{
   const r=new RegExp("(^|[ ])"+esc(w)+"(?=$|[ ])");
   if(r.test(s)){s=s.replace(r,"$1 ");utils[si?"brand":"reach"]=1}}));
  /* remaining plain words */
  s.split(" ").forEach(w=>{
   if(!w||STOP[w])return;
   const alts=[w];if(w.length>4&&/s$/.test(w))alts.push(w.slice(0,-1));
   groups.push({alts:alts,key:w});nonGen++});
  const r={groups:groups,utils:utils,q:q};memo.q=q;memo.r=r;return r}
 /* hay must already be lower case */
 function match(hay,q){
  q=norm(q);if(!q)return true;
  if(hay.indexOf(q)>=0)return true;
  const p=parse(q);
  if(!p.groups.length)return false;
  return p.groups.every(g=>g.alts.some(a=>has(hay,a)))}
 /* quick links for business words: [label, href, action] */
 function hints(q){
  const u=parse(q).utils,o=[];
  if(u.tech)o.push(["Technical Charts & Weight Calculator »","#technical"]);
  if(u.mtc)o.push(["Request a sample MTC (EN 10204 3.1) »","","mtc"]);
  if(u.brand)o.push(["Metal Brands We Deal In »","#brands"]);
  if(u.reach)o.push(["Pan-India Supply & Worldwide Export »","#reach"]);
  if(u.quote||u.std)o.push(["Get Instant Factory Quote »","","quote"]);
  return o}
 /* words to try in the Technical Catalogue search when the typed text itself is not found there */
 function techTerms(q){
  q=norm(q);const p=parse(q),o=[q];
  if(p.utils.tech){["weight","schedule","wall thickness","tolerance"].forEach(x=>o.push(x))}
  if(p.utils.std)o.push("astm");
  if(p.utils.mtc){o.push("chemical composition");o.push("tolerance")}
  p.groups.slice(0,2).forEach(g=>g.alts.forEach(a=>{if(a.length>2&&o.indexOf(a)<0)o.push(a)}));
  return o}
 window.JSearch={match:match,hints:hints,techTerms:techTerms,parse:parse};
})();
