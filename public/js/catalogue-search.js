(function(){
var P=document.getElementById("pop-technical"),T=P&&P.querySelector(".tech"),Q=document.getElementById("tsQ");
if(!T||!Q)return;
var no=document.createElement("div");no.id="tsNo";no.textContent="No match found in the technical catalogue.";T.parentNode.insertBefore(no,T.nextSibling);
function blocks(){var b=[];[].forEach.call(T.children,function(c){if(c.id==="tnew"){[].forEach.call(c.children,function(x){b.push(x)})}else b.push(c)});return b}
function clr(){[].forEach.call(T.querySelectorAll("mark.ts"),function(m){var p=m.parentNode;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize()});[].forEach.call(T.querySelectorAll(".ts-hide"),function(e){e.classList.remove("ts-hide")})}
function hl(root,q){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),a=[],n;while(n=w.nextNode())a.push(n);
 a.forEach(function(t){var x=t.nodeValue,l=x.toLowerCase(),i=l.indexOf(q);if(i<0)return;var f=document.createDocumentFragment(),p=0;
  while(i>=0){f.appendChild(document.createTextNode(x.slice(p,i)));var m=document.createElement("mark");m.className="ts";m.textContent=x.slice(i,i+q.length);f.appendChild(m);p=i+q.length;i=l.indexOf(q,p)}
  f.appendChild(document.createTextNode(x.slice(p)));t.parentNode.replaceChild(f,t)})}
function run(){try{go()}catch(e){try{clr()}catch(x){}no.classList.remove("on")}finally{Q.classList.remove("ts-busy")}}
function pass(q){var any=false;
 blocks().forEach(function(b){var h=b.querySelector("h2,h3"),ht=h?h.textContent.toLowerCase():"";
  if(b.textContent.toLowerCase().indexOf(q)<0){b.classList.add("ts-hide");return}
  any=true;
  var rows=b.querySelectorAll("tbody tr,table tr");
  if(rows.length&&ht.indexOf(q)<0){[].forEach.call(rows,function(r){if(r.parentNode.tagName==="THEAD"||r.querySelector("th"))return;if(r.textContent.toLowerCase().indexOf(q)<0)r.classList.add("ts-hide")})}
  hl(b,q)});
 return any}
/* The typed text is tried first. Only if it is not found anywhere, buyer words are tried
   (weight chart, MTC, SS pipe, exporter ...) via window.JSearch.techTerms in product-data.js. */
function go(){clr();var q=Q.value.trim().toLowerCase(),any=false;
 if(!q){no.classList.remove("on");return}
 any=pass(q);
 if(!any&&window.JSearch){var t=JSearch.techTerms(q);for(var i=1;i<t.length&&!any;i++){clr();any=pass(t[i])}}
 no.classList.toggle("on",!any);
 var f=T.querySelector("mark.ts");if(f&&f.scrollIntoView)f.scrollIntoView({block:"center",behavior:"smooth"})}
var tm,raf=window.requestAnimationFrame||function(f){setTimeout(f,16)};Q.addEventListener("input",function(){clearTimeout(tm);Q.classList.add("ts-busy");tm=setTimeout(function(){raf(run)},180)});
Q.addEventListener("search",run);
})();
