(function(){
var $=function(i){return document.getElementById(i)};
/* image viewer zoom */
var zm=$("zm"),zi=$("zmI"),zv=$("izV"),Z=[100,150,200,300,400,600],zx=0;
if(zm&&zi){
 var ap=function(){zi.style.width=Z[zx]+"%";zv.textContent=Z[zx]+"%";$("izOut").disabled=zx===0;$("izIn").disabled=zx===Z.length-1};
 $("izOut").addEventListener("click",function(){if(zx>0){zx--;ap()}});
 $("izIn").addEventListener("click",function(){if(zx<Z.length-1){zx++;ap()}});
 $("izRst").addEventListener("click",function(){zx=0;ap();var w=zm.querySelector(".zmw");if(w){w.scrollTop=0;w.scrollLeft=0}});
 zi.addEventListener("dblclick",function(){zx=zx>=2?0:Math.min(zx+2,Z.length-1);ap()});
 document.addEventListener("click",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("tbi")){zx=0;ap();var w=zm.querySelector(".zmw");if(w){w.scrollTop=0;w.scrollLeft=0}}},true);
 ap();
}
/* print Technical with watermark */
var P=$("pop-technical"),W=$("wmI"),lg=document.querySelector(".brand img.lg");
if(W&&lg)W.src=lg.src;else if(W)W.style.display="none";
function on(){document.body.classList.add("print-tech")}
function off(){document.body.classList.remove("print-tech")}
if($("tPrint"))$("tPrint").addEventListener("click",function(){on();setTimeout(function(){window.print()},60)});
window.addEventListener("beforeprint",function(){if(P&&P.classList.contains("on"))on()});
window.addEventListener("afterprint",off);
})();
