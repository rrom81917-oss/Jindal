(function(){
var L=[50,75,100,125,150,200,250],i=2,t=document.querySelector("#pop-technical .tech"),v=document.getElementById("tzV"),o=document.getElementById("tzOut"),n=document.getElementById("tzIn");
if(!t||!v)return;
function ap(){t.style.zoom=L[i]/100;v.textContent=L[i]+"%";o.disabled=i===0;n.disabled=i===L.length-1}
o.addEventListener("click",function(){if(i>0){i--;ap()}});
n.addEventListener("click",function(){if(i<L.length-1){i++;ap()}});
document.getElementById("tzRst").addEventListener("click",function(){i=2;ap()});
ap();
})();
