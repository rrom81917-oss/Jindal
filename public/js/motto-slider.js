/* v22: Motto / Vision / Mission sliding showcase */
(function(){
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-vsl]").forEach(function(root){
 var tk=root.querySelector(".vtk"),sl=[].slice.call(root.querySelectorAll(".vsc")),tb=[].slice.call(root.querySelectorAll(".vst button")),pb=root.querySelector(".vsp i"),n=sl.length,cur=0;
 function show(i,user){
  cur=(i+n)%n;tk.style.transform="translateX(-"+cur*100+"%)";
  sl.forEach(function(s,k){s.classList.toggle("on",k===cur);s.setAttribute("aria-hidden",k===cur?"false":"true")});
  tb.forEach(function(b,k){b.classList.toggle("on",k===cur);b.setAttribute("aria-selected",k===cur?"true":"false")});
  if(!rm){root.classList.remove("run");void root.offsetWidth;root.classList.add("run")}
 }
 tb.forEach(function(b,k){b.addEventListener("click",function(){show(k,1)})});
 root.querySelector(".vsa.l").addEventListener("click",function(){show(cur-1,1)});
 root.querySelector(".vsa.r").addEventListener("click",function(){show(cur+1,1)});
 if(pb)pb.addEventListener("animationend",function(){show(cur+1)});
 var hold=function(){root.classList.add("hold")},rel=function(){root.classList.remove("hold")};
 root.addEventListener("mouseenter",hold);root.addEventListener("mouseleave",rel);
 root.addEventListener("focusin",hold);root.addEventListener("focusout",rel);
 var x0=null;
 root.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;hold()},{passive:true});
 root.addEventListener("touchend",function(e){if(x0!==null){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1),1)}x0=null;rel()});
 root.addEventListener("keydown",function(e){if(e.key==="ArrowRight")show(cur+1,1);else if(e.key==="ArrowLeft")show(cur-1,1)});
 show(0);
});
})();
