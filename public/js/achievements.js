/* Achievements: edit the numbers/labels here */
(function(){
var ACH=[{n:1500,d:0,suf:"+",l:"Chain of Factories",i:"factory"},{n:1.5,d:1,suf:"K",l:"Engineering Project",i:"gear"},{n:266,d:0,suf:"K",l:"Worldwide Partner",i:"globe"}];
var ICO={factory:'<path d="M2 21V9l6 4V9l6 4V4h4v17zM2 21h20M7 17h2M12 17h2M17 17h1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>'};
var box=document.getElementById("ag");if(!box)return;
box.innerHTML=ACH.map(function(a,i){return '<div class="ach"><span class="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICO[a.i]+'</svg></span><div><b data-i="'+i+'">0</b><span>'+a.l+'</span></div></div>'}).join("");
function fmt(a,v){return (a.d?v.toFixed(a.d):Math.round(v).toLocaleString("en-IN"))+a.suf}
var els=box.querySelectorAll("b"),rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function run(){els.forEach(function(e){var a=ACH[+e.dataset.i];if(rm){e.textContent=fmt(a,a.n);return}var t0=null;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1600),v=a.n*(1-Math.pow(1-p,3));e.textContent=fmt(a,v);if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})}
els.forEach(function(e){e.textContent=fmt(ACH[+e.dataset.i],ACH[+e.dataset.i].n)});
if("IntersectionObserver"in window&&!rm){var done=false;els.forEach(function(e){e.textContent=fmt(ACH[+e.dataset.i],0)});new IntersectionObserver(function(en,o){if(!done&&en[0].isIntersecting){done=true;o.disconnect();run()}},{threshold:.4}).observe(box)}
})();
