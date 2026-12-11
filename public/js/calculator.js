(function(){
var $=function(i){return document.getElementById(i)};
var MAT=[["Stainless Steel 304 / 304L",7.93],["Stainless Steel 316 / 316L",7.98],["Stainless Steel 310S",7.90],["Stainless Steel 321",7.92],["Stainless Steel 410 / 430",7.75],["Mild Steel / Carbon Steel",7.85],["Alloy Steel",7.85],["Aluminium",2.70],["Copper",8.96],["Brass",8.50],["Cast Iron",7.20]];
/* kind: "m" = per metre (length in m), "p" = per piece (mm) */
var SH={
 plate:{n:"Sheets, Plates & Coil",k:"p",f:[["t","Thickness (mm)",1.5],["w","Width (mm)",1250],["l","Length (mm)",2500]],a:function(v){return v.t*v.w*v.l/1000000},fig:'<rect x="15" y="40" width="90" height="12" fill="#c9d2d9" stroke="#556" /><path d="M15 40l20-14h90l-20 14z" fill="#e6ecf0" stroke="#556"/><path d="M105 40l20-14v12l-20 14z" fill="#aeb9c2" stroke="#556"/>'},
 pipe:{n:"Seamless / Round Pipe & Tube",k:"m",f:[["d","Outer diameter, D (mm)",8],["t","Thickness, t (mm)",1.5]],a:function(v){return Math.PI*(v.d-v.t)*v.t},fig:'<circle cx="60" cy="40" r="32" fill="#c9d2d9" stroke="#556"/><circle cx="60" cy="40" r="22" fill="#fff" stroke="#556"/>'},
 sq:{n:"Hollow Section: Square",k:"m",f:[["a","Side, A (mm)",25],["t","Thickness, t (mm)",2]],a:function(v){return 4*v.t*(v.a-v.t)},fig:'<rect x="30" y="10" width="60" height="60" fill="#c9d2d9" stroke="#556"/><rect x="40" y="20" width="40" height="40" fill="#fff" stroke="#556"/>'},
 rect:{n:"Hollow Section: Rectangular",k:"m",f:[["a","Side A (mm)",40],["b","Side B (mm)",20],["t","Thickness, t (mm)",2]],a:function(v){return 2*v.t*(v.a+v.b-2*v.t)},fig:'<rect x="15" y="20" width="90" height="42" fill="#c9d2d9" stroke="#556"/><rect x="25" y="29" width="70" height="24" fill="#fff" stroke="#556"/>'},
 rod:{n:"Round Bar / Rod",k:"m",f:[["d","Diameter, D (mm)",20]],a:function(v){return Math.PI*v.d*v.d/4},fig:'<circle cx="60" cy="40" r="30" fill="#c9d2d9" stroke="#556"/>'},
 sqb:{n:"Square Bar",k:"m",f:[["a","Side, A (mm)",20]],a:function(v){return v.a*v.a},fig:'<rect x="30" y="10" width="60" height="60" fill="#c9d2d9" stroke="#556"/>'},
 flat:{n:"Flat Bar / Strip",k:"m",f:[["w","Width, W (mm)",40],["t","Thickness, t (mm)",5]],a:function(v){return v.w*v.t},fig:'<rect x="10" y="26" width="100" height="26" fill="#c9d2d9" stroke="#556"/>'},
 hex:{n:"Hexagonal Bar",k:"m",f:[["s","Across flats, S (mm)",22]],a:function(v){return 0.8660254*v.s*v.s},fig:'<polygon points="60,8 90,25 90,55 60,72 30,55 30,25" fill="#c9d2d9" stroke="#556"/>'}
};
var shS=$("cShape"),maS=$("cMat"),inB=$("cIn");if(!shS)return;
Object.keys(SH).forEach(function(k){shS.add(new Option(SH[k].n,k))});
MAT.forEach(function(m,i){maS.add(new Option(m[0]+" (density "+m[1]+")",i))});
maS.value=0;
function build(){var s=SH[shS.value],h="";
 s.f.forEach(function(x){h+='<div><label for="c_'+x[0]+'">'+x[1]+'</label><input id="c_'+x[0]+'" type="number" min="0" step="any" inputmode="decimal" value="'+x[2]+'"></div>'});
 if(s.k==="m")h+='<div><label for="c_L">Length (m)</label><input id="c_L" type="number" min="0" step="any" inputmode="decimal" value="1"></div>';
 h+='<div><label for="c_q">Quantity (pcs)</label><input id="c_q" type="number" min="1" step="1" inputmode="numeric" value="1"></div>';
 inB.innerHTML=h;$("cFig").innerHTML='<svg viewBox="0 0 120 80" aria-hidden="true">'+s.fig+'</svg>';
 $("cPmWrap").style.display=s.k==="m"?"":"none";
 [].forEach.call(inB.querySelectorAll("input"),function(e){e.addEventListener("input",calc)});calc()}
var last="";
function fmt(x){return (Math.round(x*1000)/1000).toLocaleString("en-IN",{maximumFractionDigits:3})}
function calc(){try{calc0();if(window.__A)__A.pulse(["cPc","cTot","cPm"])}catch(e){["cPc","cTot","cPm"].forEach(function(i){var x=$(i);if(x)x.textContent="-"});last=""}}
function calc0(){var s=SH[shS.value],d=MAT[maS.value][1],v={};
 s.f.forEach(function(x){v[x[0]]=Math.max(0,parseFloat($("c_"+x[0]).value)||0)});
 var q=Math.max(1,parseInt($("c_q").value)||1),pm=0,pc=0,L=0;
 if(s.k==="m"){L=Math.max(0,parseFloat($("c_L").value)||0);pm=s.a(v)*d/1000;pc=pm*L;$("cPm").textContent=fmt(pm)+" kg/m"}
 else{pc=s.a(v)*d}
 var tot=pc*q;$("cPc").textContent=fmt(pc)+" kg";$("cTot").textContent=fmt(tot)+" kg";
 var l=["Metal weight enquiry","Product: "+s.n,"Material: "+MAT[maS.value][0]];
 s.f.forEach(function(x){l.push(x[1]+": "+v[x[0]])});
 if(s.k==="m")l.push("Length: "+L+" m");
 l.push("Quantity: "+q+" pcs","Calculated total weight: "+fmt(tot)+" kg","Please share your best price and availability.");
 last=l.join("\n")}
shS.addEventListener("change",build);maS.addEventListener("change",calc);
$("cWa").addEventListener("click",function(){window.open("https://wa.me/919712537663?text="+encodeURIComponent(last),"_blank","noopener")});
$("cMail").addEventListener("click",function(){location.href="mailto:jindalpipefitting@gmail.com?subject="+encodeURIComponent("Enquiry - Jindal Steel & Pipe Fitting")+"&body="+encodeURIComponent(last)});
$("calcBtn").addEventListener("click",function(){if(typeof popOpen==="function"&&window.SEO){popOpen("#calculator");return}document.querySelectorAll(".pop.on").forEach(function(x){x.classList.remove("on")});$("pop-calc").classList.add("on");document.body.classList.add("noscroll");var b=$("pop-calc").querySelector(".box");if(b)b.scrollTop=0});
build();
})();
