(function(){
"use strict";
var LS="jsp_admin_v1",SS="jsp_admin_on",DEFHASH="bfdc9336a561b45f9d0e724bf0c58082e544dab9b9ea156359ee745c0b98e9dc";
var AD={ops:[],ov:{},pw:""};
try{var j=localStorage.getItem(LS);if(j)AD=JSON.parse(j);else{var e0=document.getElementById("ad-default");if(e0&&e0.textContent.trim())AD=JSON.parse(e0.textContent)}}catch(e){}
AD.ops=AD.ops||[];AD.ov=AD.ov||{};window.__AD=AD;
function sha256(str){
 var K=[],H=[],p=2,n=0;
 while(n<64){var q=1;for(var d=2;d*d<=p;d++)if(p%d===0){q=0;break}if(q){if(n<8)H[n]=(Math.pow(p,1/2)%1)*4294967296|0;K[n]=(Math.pow(p,1/3)%1)*4294967296|0;n++}p++}
 var u=unescape(encodeURIComponent(str)),l=u.length,w=[],i;
 for(i=0;i<l;i++)w[i>>2]|=u.charCodeAt(i)<<(24-(i%4)*8);
 w[l>>2]|=0x80<<(24-(l%4)*8);
 var nb=(((l+8)>>6)+1)*16;for(i=0;i<nb;i++)w[i]=w[i]|0;w[nb-1]=l*8;
 function rr(x,k){return(x>>>k)|(x<<(32-k))}
 for(var j2=0;j2<nb;j2+=16){
  var x=w.slice(j2,j2+16),a=H[0],b=H[1],c=H[2],dd=H[3],e=H[4],f=H[5],g=H[6],h=H[7],W=[];
  for(i=0;i<64;i++){
   if(i<16)W[i]=x[i];else{var s0=rr(W[i-15],7)^rr(W[i-15],18)^(W[i-15]>>>3),s1=rr(W[i-2],17)^rr(W[i-2],19)^(W[i-2]>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)|0}
   var S1=rr(e,6)^rr(e,11)^rr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+W[i])|0,S0=rr(a,2)^rr(a,13)^rr(a,22),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)|0;
   h=g;g=f;f=e;e=(dd+t1)|0;dd=c;c=b;b=a;a=(t1+t2)|0}
  H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+dd)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0}
 return H.map(function(v){return("00000000"+(v>>>0).toString(16)).slice(-8)}).join("")}
function hp(user,pw){return sha256("jsp|"+user.toLowerCase()+"|"+pw)}
function save(){try{localStorage.setItem(LS,JSON.stringify(AD));return true}catch(e){alert("Could not save: browser storage is full. Use a smaller image or Export your data first.");return false}}
/* ---- data operations on D ---- */
function items(c,s){var v=D[c][2][s][1];return v?v.split("|").filter(Boolean):[]}
function setItems(c,s,a){D[c][2][s][1]=a.join("|")}
function find(n){for(var c=0;c<D.length;c++)for(var s=0;s<D[c][2].length;s++){var i=items(c,s).indexOf(n);if(i>=0)return{c:c,s:s,i:i}}return null}
function apply(o){var f,a,b;
 if(o.t=="add"){if(!find(o.n)&&D[o.c]&&D[o.c][2][o.s]){a=items(o.c,o.s);a.push(o.n);setItems(o.c,o.s,a)}}
 else if(o.t=="del"){f=find(o.n);if(f){a=items(f.c,f.s);a.splice(f.i,1);setItems(f.c,f.s,a)}}
 else if(o.t=="ren"){f=find(o.o);if(f){a=items(f.c,f.s);a[f.i]=o.n;setItems(f.c,f.s,a)}}
 else if(o.t=="mv"){f=find(o.n);if(f&&D[o.c]&&D[o.c][2][o.s]){a=items(f.c,f.s);a.splice(f.i,1);setItems(f.c,f.s,a);b=items(o.c,o.s);b.push(o.n);setItems(o.c,o.s,b)}}}
function rebuildP(){if(window.SEO)SEO.invalidate();P.length=0;Object.keys(PI).forEach(function(k){delete PI[k]});
 D.forEach(function(c,ci){c[2].forEach(function(s,si){items(ci,si).forEach(function(n){PI[n]=P.length;P.push({n:n,c:ci,s:si})})})})}
AD.ops.forEach(apply);if(AD.ops.length)rebuildP();
/* ---- hooks ---- */
var ON=false;try{ON=sessionStorage.getItem(SS)=="1"}catch(e){}
var det0=det;det=function(p){var b=det0(p),o=AD.ov[p];if(!o)return b;return{mat:o.mat||b.mat,std:o.std||b.std,size:o.size||b.size,feat:o.feat||b.feat,use:o.use||b.use}};
var TH0=TH;TH=function(k,n){var o=n&&AD.ov[n];if(o&&o.img)return '<img loading="lazy" decoding="async" class="ph" src="'+o.img+'" alt="'+esc(n)+'">';return TH0(k,n)};
var render0=render;render=function(){render0();if(ON)decor()};
var sd0=showDetail;showDetail=function(i){sd0(i);if(ON)decorDetail(i)};
function decor(){document.querySelectorAll("#out .pa").forEach(function(a){var l=a.querySelector("h3 a"),ti=a.querySelector("[data-i]");if(!l||!ti)return;var k=+ti.getAttribute("data-i"),r=a.querySelector(".row");if(!r||r.querySelector(".adm-b"))return;
 r.insertAdjacentHTML("beforeend",'<button type="button" class="btn sm out adm-b" data-adm="edit" data-i="'+k+'">Edit</button><button type="button" class="btn sm out adm-b" data-adm="del" data-i="'+k+'">Delete</button>')})}
function decorDetail(i){var dv=document.getElementById("dv");if(!dv||dv.querySelector(".adm-b"))return;
 dv.insertAdjacentHTML("afterbegin",'<div class="adm-strip"><button type="button" class="btn sm out adm-b" data-adm="edit" data-i="'+i+'">Edit this product</button> <button type="button" class="btn sm out adm-b" data-adm="del" data-i="'+i+'">Delete</button></div>')}
function refresh(goto){rebuildP();if(window.SEO)SEO.invalidate();var dt=document.getElementById("detail");
 if(goto!=null){location.hash="#item-"+goto;route()}else if(dt&&!dt.hidden){location.hash="#products";route()}else render()}
/* ---- UI ---- */
var css=document.createElement("style");css.textContent=
"#adm-bar{position:fixed;left:10px;bottom:10px;z-index:9998;display:flex;gap:4px;flex-wrap:wrap;align-items:center;max-width:calc(100vw - 20px);background:#0b1220;color:#fff;padding:5px 8px;border-radius:8px;font:12px/1.2 sans-serif;opacity:.95}"+
"#adm-bar button{font:inherit;background:#26344d;color:#fff;border:0;border-radius:5px;padding:4px 8px;cursor:pointer}#adm-bar button:hover{background:#3a4d70}"+
".adm-strip{margin:0 0 10px;display:flex;gap:6px}.adm-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;padding:14px;overflow:auto}"+
".adm-box{background:var(--card,#fff);color:var(--tx,#111);border-radius:10px;padding:16px;width:100%;max-width:560px;margin:auto}.adm-box h3{margin:0 0 10px}.adm-box label{display:block;font-size:12px;font-weight:700;margin:9px 0 3px}"+
".adm-box input,.adm-box select,.adm-box textarea{width:100%;box-sizing:border-box;padding:8px;border:1px solid var(--bd,#bbb);border-radius:6px;background:var(--card,#fff);color:var(--tx,#111);font:inherit}"+
".adm-box textarea{min-height:56px;resize:vertical}.adm-row{display:flex;gap:8px;margin-top:14px;justify-content:flex-end;flex-wrap:wrap}.adm-err{color:#c0392b;font-size:12px;min-height:16px;margin-top:6px}.adm-img{display:flex;gap:10px;align-items:center}.adm-img img{width:70px;height:70px;object-fit:cover;border-radius:6px;border:1px solid var(--bd,#ccc)}";
document.head.appendChild(css);css.textContent+=".adm-list{max-height:260px;overflow:auto;border:1px solid var(--bd,#ccc);border-radius:8px;padding:4px 8px}.adm-it{display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--bd,#ddd)}.adm-it:last-child{border:0}.adm-it img{width:64px;height:44px;object-fit:cover;border-radius:5px;flex:none}.adm-it span{flex:1;font-size:13px;min-width:0}";
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild}
function modal(h){var o=el('<div class="adm-ov"><div class="adm-box">'+h+'</div></div>');document.body.appendChild(o);return o}
function bar(){var b=document.getElementById("adm-bar");if(b)b.remove();if(!ON)return;
 document.body.appendChild(el('<div id="adm-bar"><b>Admin</b><button data-adm="add">+ Add product</button><button data-adm="hero">Hero images</button><button data-adm="proj">Projects</button><button data-adm="tech">Technical images</button><button data-adm="notice">Popup notice</button><button data-adm="export">Export</button><button data-adm="import">Import</button><button data-adm="pw">Password</button><button data-adm="reset">Reset</button><button data-adm="out">Logout</button></div>'))}
var tries=0,lock=0;
function login(){if(ON)return;var o=modal('<h3>Admin login</h3><label>Username</label><input id="adm-u" autocomplete="username"><label>Password</label><input id="adm-p" type="password" autocomplete="current-password"><div class="adm-err" id="adm-e"></div><div class="adm-row"><button class="btn out sm" type="button" id="adm-x">Cancel</button><button class="btn sm" type="button" id="adm-go">Login</button></div>');
 var u=o.querySelector("#adm-u"),p=o.querySelector("#adm-p"),er=o.querySelector("#adm-e");u.focus();
 function go(){if(Date.now()<lock){er.textContent="Too many attempts. Wait a few seconds.";return}
  var h=hp(u.value.trim(),p.value),want=AD.pw||DEFHASH;
  if(u.value.trim().toLowerCase()=="admin"&&h===want){ON=true;try{sessionStorage.setItem(SS,"1")}catch(e){}o.remove();bar();render();var dt=document.getElementById("detail");if(dt&&!dt.hidden)route()}
  else{tries++;er.textContent="Wrong username or password.";if(tries>=5){lock=Date.now()+30000;tries=0}}}
 o.querySelector("#adm-go").onclick=go;o.querySelector("#adm-x").onclick=function(){o.remove()};
 o.addEventListener("keydown",function(e){if(e.key=="Enter")go();if(e.key=="Escape")o.remove()})}
function logout(){ON=false;try{sessionStorage.removeItem(SS)}catch(e){}bar();render();var dt=document.getElementById("detail");if(dt&&!dt.hidden)route()}
function opt(a,sel){return a.map(function(x,i){return'<option value="'+i+'"'+(i==sel?" selected":"")+'>'+esc(x)+'</option>'}).join("")}
function form(idx){
 var isNew=idx==null,p=isNew?{n:"",c:Math.max(cat,0),s:Math.max(sub,0)}:P[idx],ov=isNew?{}:(AD.ov[p.n]||{}),d=isNew?{mat:"",std:"",size:"",feat:"",use:""}:det0(p.n),img=ov.img||"";
 var dd=isNew?d:det(p.n);
 var o=modal('<h3>'+(isNew?"Add new product":"Edit product")+'</h3><label>Product name *</label><input id="f-n" value="'+esc(p.n)+'"><label>Category</label><select id="f-c">'+opt(D.map(function(c){return c[0]}),p.c)+'</select><label>Sub-category</label><select id="f-s"></select>'+
 '<label>Material / Grade</label><input id="f-mat" value="'+esc(dd.mat==="As per specification"&&isNew?"":dd.mat)+'"><label>Standard</label><input id="f-std" value="'+esc(isNew?"":dd.std)+'"><label>Size range</label><input id="f-size" value="'+esc(isNew?"":dd.size)+'"><label>Features</label><textarea id="f-feat">'+esc(isNew?"":dd.feat)+'</textarea><label>Applications</label><textarea id="f-use">'+esc(isNew?"":dd.use)+'</textarea><label>Price (leave empty for "On request")</label><input id="f-price" value="'+esc(ov.price||"")+'">'+
 '<label>Product image (optional)</label><div class="adm-img"><img id="f-prev" alt="" '+(img?'src="'+img+'"':'style="display:none"')+'><input id="f-img" type="file" accept="image/*"><button type="button" class="btn out sm" id="f-rm">Remove</button></div><div class="adm-err" id="f-e"></div><div class="adm-row"><button class="btn out sm" type="button" id="f-x">Cancel</button><button class="btn sm" type="button" id="f-ok">Save</button></div>');
 var cs=o.querySelector("#f-c"),ss=o.querySelector("#f-s");
 function subs(sel){ss.innerHTML=opt(D[+cs.value][2].map(function(s){return s[0]}),sel)}subs(p.s);cs.onchange=function(){subs(0)};
 o.querySelector("#f-x").onclick=function(){o.remove()};
 o.querySelector("#f-rm").onclick=function(){img="";var pv=o.querySelector("#f-prev");pv.style.display="none";pv.removeAttribute("src")};
 o.querySelector("#f-img").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=700,k=Math.min(1,m/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);img=cv.toDataURL("image/jpeg",.82);var pv=o.querySelector("#f-prev");pv.src=img;pv.style.display=""};im.src=r.result};r.readAsDataURL(f)};
 o.querySelector("#f-ok").onclick=function(){
  var er=o.querySelector("#f-e"),nn=o.querySelector("#f-n").value.replace(/[|]/g," ").trim(),c=+cs.value,s=+ss.value;
  if(!nn){er.textContent="Please enter the product name.";return}
  var old=isNew?null:p.n;if(nn!==old&&find(nn)){er.textContent="A product with this name already exists.";return}
  var v={mat:o.querySelector("#f-mat").value.trim(),std:o.querySelector("#f-std").value.trim(),size:o.querySelector("#f-size").value.trim(),feat:o.querySelector("#f-feat").value.trim(),use:o.querySelector("#f-use").value.trim(),price:o.querySelector("#f-price").value.trim(),img:img};
  Object.keys(v).forEach(function(k){if(!v[k])delete v[k]});
  var snap=JSON.stringify(AD);
  if(isNew){var op={t:"add",n:nn,c:c,s:s};AD.ops.push(op);apply(op)}
  else{
   if(nn!==old){var r={t:"ren",o:old,n:nn};AD.ops.push(r);apply(r);if(AD.ov[old]){delete AD.ov[old]}var ei=enq.indexOf(old);if(ei>=0)enq[ei]=nn}
   var f=find(nn);if(f&&(f.c!=c||f.s!=s)){var m={t:"mv",n:nn,c:c,s:s};AD.ops.push(m);apply(m)}}
  if(Object.keys(v).length)AD.ov[nn]=v;else delete AD.ov[nn];
  if(!save()){AD=JSON.parse(snap);window.__AD=AD;return}
  o.remove();rebuildP();
  if(isNew){cat=c;sub=s;refresh(null);if(document.getElementById("detail").hidden===false){}}
  else{var dt=document.getElementById("detail");refresh(dt&&!dt.hidden?PI[nn]:null)}};
 o.addEventListener("keydown",function(e){if(e.key=="Escape")o.remove()})}
function del(i){var p=P[i];if(!p||!confirm('Delete "'+p.n+'"?'))return;var op={t:"del",n:p.n};AD.ops.push(op);apply(op);delete AD.ov[p.n];var ei=enq.indexOf(p.n);if(ei>=0)enq.splice(ei,1);save();refresh(null)}
function rd(file,max,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL("image/jpeg",.82))};im.onerror=function(){alert("Could not read this image.")};im.src=r.result};r.readAsDataURL(file)}
function uid(){return"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function mut(fn){var snap=JSON.stringify(AD);fn();if(!save()){AD=JSON.parse(snap);window.__AD=AD;return false}return true}
function heroMgr(){
 var del=AD.heroDel||[],cu=AD.hero||[],b=(window.__HSL||[]).filter(function(x){return del.indexOf(x.k)<0});
 var h='<h3>Hero images (industrial slides)</h3><div class="adm-list">';
 b.forEach(function(x){h+='<div class="adm-it"><img loading="lazy" decoding="async" src="'+IM[x.k]+'" alt=""><span>'+esc(x.t)+'</span><button type="button" class="btn out sm" data-hd="b:'+esc(x.k)+'">Delete</button></div>'});
 cu.forEach(function(x){h+='<div class="adm-it"><img loading="lazy" decoding="async" src="'+x.img+'" alt=""><span>'+esc(x.t||"Industrial image")+' (added)</span><button type="button" class="btn out sm" data-hd="c:'+esc(x.id)+'">Delete</button></div>'});
 if(!b.length&&!cu.length)h+='<p style="margin:6px">No images left. The default artwork slides will show.</p>';
 h+='</div><label>Add new industrial image</label><input id="h-t" placeholder="Caption, e.g. Refinery piping"><input id="h-f" type="file" accept="image/*" style="margin-top:6px"><div class="adm-err" id="h-e"></div><div class="adm-row">'+(del.length?'<button class="btn out sm" type="button" id="h-rs">Restore deleted defaults</button>':'')+'<button class="btn out sm" type="button" id="h-x">Close</button><button class="btn sm" type="button" id="h-ok">Add image</button></div>';
 var o=modal(h);
 o.querySelector("#h-x").onclick=function(){o.remove()};
 var rs=o.querySelector("#h-rs");if(rs)rs.onclick=function(){if(mut(function(){AD.heroDel=[]}))location.reload()};
 o.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-hd]");if(!t)return;var v=t.getAttribute("data-hd"),k=v.slice(2);if(!confirm("Delete this image from the hero slider?"))return;
  if(mut(function(){if(v.charAt(0)=="b"){AD.heroDel=AD.heroDel||[];if(AD.heroDel.indexOf(k)<0)AD.heroDel.push(k)}else AD.hero=(AD.hero||[]).filter(function(x){return x.id!==k})}))location.reload()});
 o.querySelector("#h-ok").onclick=function(){var er=o.querySelector("#h-e"),f=o.querySelector("#h-f").files[0],t=o.querySelector("#h-t").value.trim();
  if(!f){er.textContent="Please choose an image.";return}er.textContent="Saving...";
  rd(f,1600,function(d){if(mut(function(){AD.hero=AD.hero||[];AD.hero.push({id:uid(),t:t,img:d})}))location.reload();else er.textContent="Storage full. Delete some images or use a smaller one."})};
 o.addEventListener("keydown",function(e){if(e.key=="Escape")o.remove()})}
function projMgr(){
 var del=AD.pjDel||[],cu=AD.pj||[],b=(window.__PJB||[]).filter(function(x){return del.indexOf(x.id)<0});
 var h='<h3>Our Projects</h3><div class="adm-list">';
 b.forEach(function(x){h+='<div class="adm-it"><img loading="lazy" decoding="async" src="'+x.im+'" alt=""><span>'+esc(x.t)+'</span><button type="button" class="btn out sm" data-pd="b:'+esc(x.id)+'">Delete</button></div>'});
 cu.forEach(function(x){h+='<div class="adm-it"><img loading="lazy" decoding="async" src="'+x.img+'" alt=""><span><b>'+esc(x.t)+'</b>'+(x.d?'<br><small>'+esc(x.d)+'</small>':'')+'</span><button type="button" class="btn out sm" data-pd="c:'+esc(x.id)+'">Delete</button></div>'});
 if(!b.length&&!cu.length)h+='<p style="margin:6px">No projects.</p>';
 h+='</div><label>Add new project</label><input id="p-t" placeholder="Project name *"><textarea id="p-d" placeholder="Project details (location, material, size, year...)" style="margin-top:6px"></textarea><input id="p-f" type="file" accept="image/*" style="margin-top:6px"><div class="adm-err" id="p-e"></div><div class="adm-row">'+(del.length?'<button class="btn out sm" type="button" id="p-rs">Restore deleted defaults</button>':'')+'<button class="btn out sm" type="button" id="p-x">Close</button><button class="btn sm" type="button" id="p-ok">Add project</button></div>';
 var o=modal(h);
 o.querySelector("#p-x").onclick=function(){o.remove()};
 var rs=o.querySelector("#p-rs");if(rs)rs.onclick=function(){if(mut(function(){AD.pjDel=[]}))location.reload()};
 o.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-pd]");if(!t)return;var v=t.getAttribute("data-pd"),k=v.slice(2);if(!confirm("Delete this project?"))return;
  if(mut(function(){if(v.charAt(0)=="b"){AD.pjDel=AD.pjDel||[];if(AD.pjDel.indexOf(k)<0)AD.pjDel.push(k)}else AD.pj=(AD.pj||[]).filter(function(x){return x.id!==k})}))location.reload()});
 o.querySelector("#p-ok").onclick=function(){var er=o.querySelector("#p-e"),f=o.querySelector("#p-f").files[0],t=o.querySelector("#p-t").value.trim(),d=o.querySelector("#p-d").value.trim();
  if(!t){er.textContent="Please enter the project name.";return}if(!f){er.textContent="Please choose a project image.";return}er.textContent="Saving...";
  rd(f,1000,function(im){if(mut(function(){AD.pj=AD.pj||[];AD.pj.push({id:uid(),t:t,d:d,img:im})}))location.reload();else er.textContent="Storage full. Delete some items or use a smaller image."})};
 o.addEventListener("keydown",function(e){if(e.key=="Escape")o.remove()})}
/* ---- v23: Technical catalogue images ---- */
function tcRender(){var host=document.getElementById("tnew");if(!host)return;
 [].forEach.call(host.querySelectorAll("[data-tc]"),function(n){n.remove()});
 (AD.tc||[]).forEach(function(x){var d=document.createElement("div");d.className="dsec";d.setAttribute("data-tc",x.id);var t=esc(x.t||"Technical data");
  d.innerHTML='<h2>'+t+'</h2><div class="tw"><img class="tbi" src="'+x.img+'" alt="'+t+'" data-t="'+t+'" loading="lazy"></div><p class="note">'+(x.n?esc(x.n)+' ':'')+'Tap the image to zoom.</p>';
  host.appendChild(d)})}
function techMgr(){
 var o=modal('<h3>Technical catalogue images</h3><div class="adm-list" id="tc-l"></div><label>Add new image (table, chart, drawing)</label><input id="tc-t" placeholder="Heading *, e.g. Flange dimension chart"><input id="tc-n" placeholder="Note (optional)" style="margin-top:6px"><input id="tc-f" type="file" accept="image/*" style="margin-top:6px"><div class="adm-err" id="tc-e"></div><div class="adm-row"><button class="btn out sm" type="button" id="tc-x">Close</button><button class="btn sm" type="button" id="tc-ok">Add image</button></div>');
 var L=o.querySelector("#tc-l"),er=o.querySelector("#tc-e");
 function list(){var c=AD.tc||[];L.innerHTML=c.length?c.map(function(x,i){return '<div class="adm-it"><img loading="lazy" decoding="async" src="'+x.img+'" alt=""><span>'+esc(x.t||"")+'</span>'+(i?'<button type="button" class="btn out sm" data-tu="'+i+'" title="Move up">↑</button>':'')+'<button type="button" class="btn out sm" data-td="'+i+'">Delete</button></div>'}).join(""):'<p style="margin:6px">No images added yet. Added images appear at the end of the Technical Catalogue.</p>'}
 list();
 L.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-td")){if(!confirm("Delete this image from the Technical Catalogue?"))return;var k=+t.getAttribute("data-td");if(mut(function(){AD.tc.splice(k,1)})){tcRender();list()}}
  else if(t.hasAttribute("data-tu")){var u=+t.getAttribute("data-tu");if(mut(function(){var x=AD.tc.splice(u,1)[0];AD.tc.splice(u-1,0,x)})){tcRender();list()}}});
 o.querySelector("#tc-x").onclick=function(){o.remove()};
 o.querySelector("#tc-ok").onclick=function(){var f=o.querySelector("#tc-f").files[0],t=o.querySelector("#tc-t").value.trim(),n=o.querySelector("#tc-n").value.trim();
  er.style.color="";if(!t){er.textContent="Please enter a heading.";return}if(!f){er.textContent="Please choose an image.";return}er.textContent="Saving...";
  rd(f,2200,function(d){if(mut(function(){AD.tc=AD.tc||[];AD.tc.push({id:uid(),t:t,n:n,img:d})})){tcRender();list();o.querySelector("#tc-t").value="";o.querySelector("#tc-n").value="";o.querySelector("#tc-f").value="";er.style.color="#1e8e4e";er.textContent="Added. Open Technical Catalogue and scroll to the end to see it."}else er.textContent="Storage full. Delete some images or use a smaller one."})};
 o.addEventListener("keydown",function(e){if(e.key=="Escape")o.remove()})}
/* ---- v23: popup notice ---- */
function safeLink(u){u=(u||"").trim();if(!u)return"";if(/^(https?:|tel:|mailto:|#)/i.test(u))return u;if(/^[a-z][a-z0-9+.-]*:/i.test(u))return"";return"https://"+u}
function noteShow(force){var n=AD.notice;if(!n||!(n.t||n.m||n.img))return;
 if(!force){if(!n.on)return;if(n.until){var e=new Date(n.until+"T23:59:59");if(!isNaN(e)&&Date.now()>e.getTime())return}try{if(sessionStorage.getItem("jsp_note_"+n.id))return}catch(x){}}
 var old=document.getElementById("npop");if(old)old.remove();
 var lk=safeLink(n.bl),o=el('<div class="npop" id="npop" role="dialog" aria-modal="true" aria-label="Notice"><div class="nbx"><button type="button" class="nx" aria-label="Close notice">✕</button>'+(n.img?'<img loading="lazy" decoding="async" class="nim" src="'+n.img+'" alt="">':'')+'<div class="nbd"><span class="ntg">Notice</span>'+(n.t?'<h3>'+esc(n.t)+'</h3>':'')+(n.m?'<p>'+esc(n.m)+'</p>':'')+(lk&&n.bt?'<a class="btn alt" href="'+esc(lk)+'"'+(/^https?:/i.test(lk)?' target="_blank" rel="noopener"':'')+'>'+esc(n.bt)+'</a>':'')+'</div></div></div>');
 function close(){o.remove();document.removeEventListener("keydown",key);if(!force)try{sessionStorage.setItem("jsp_note_"+n.id,"1")}catch(x){}}
 function key(e){if(e.key=="Escape")close()}
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".nx")||e.target.closest("a.btn"))close()});
 document.addEventListener("keydown",key);document.body.appendChild(o);var x=o.querySelector(".nx");if(x)x.focus()}
function noteMgr(){
 var n=AD.notice||{},img=n.img||"";
 var o=modal('<h3>Popup notice</h3><p style="margin:0 0 6px;font-size:13px;opacity:.8">Shown to visitors as a popup when the website opens (once per visit).</p><label style="display:flex;gap:8px;align-items:center"><input id="n-on" type="checkbox" style="width:auto" '+(!AD.notice||n.on?'checked':'')+'> Show this notice on the website</label><label>Heading</label><input id="n-t" value="'+esc(n.t||"")+'" placeholder="e.g. Holiday notice"><label>Message</label><textarea id="n-m" style="min-height:90px" placeholder="e.g. Our office will be closed on...">'+esc(n.m||"")+'</textarea><label>Image (optional)</label><div class="adm-img"><img id="n-prev" alt="" '+(img?'src="'+img+'"':'style="display:none"')+'><input id="n-f" type="file" accept="image/*"><button type="button" class="btn out sm" id="n-rm">Remove</button></div><label>Button text (optional)</label><input id="n-bt" value="'+esc(n.bt||"")+'" placeholder="e.g. Call us"><label>Button link (optional)</label><input id="n-bl" value="'+esc(n.bl||"")+'" placeholder="https://..., tel:+91..., or #products"><label>Show until (optional)</label><input id="n-u" type="date" value="'+esc(n.until||"")+'"><div class="adm-err" id="n-e"></div><div class="adm-row">'+(AD.notice?'<button class="btn out sm" type="button" id="n-del">Delete notice</button>':'')+'<button class="btn out sm" type="button" id="n-pv">Preview</button><button class="btn out sm" type="button" id="n-x">Cancel</button><button class="btn sm" type="button" id="n-ok">Save</button></div>');
 var pv=o.querySelector("#n-prev"),er=o.querySelector("#n-e");
 function val(){return{on:o.querySelector("#n-on").checked,t:o.querySelector("#n-t").value.trim(),m:o.querySelector("#n-m").value.trim(),img:img,bt:o.querySelector("#n-bt").value.trim(),bl:o.querySelector("#n-bl").value.trim(),until:o.querySelector("#n-u").value}}
 o.querySelector("#n-f").onchange=function(){var f=this.files[0];if(!f)return;rd(f,1200,function(d){img=d;pv.src=d;pv.style.display=""})};
 o.querySelector("#n-rm").onclick=function(){img="";pv.style.display="none";o.querySelector("#n-f").value=""};
 o.querySelector("#n-x").onclick=function(){o.remove()};
 o.querySelector("#n-pv").onclick=function(){var v=val(),keep=AD.notice;if(!(v.t||v.m||v.img)){er.textContent="Add a heading, message or image first.";return}AD.notice=v;noteShow(true);AD.notice=keep;var p=document.getElementById("npop");if(p)p.style.zIndex=100001};
 var dl=o.querySelector("#n-del");if(dl)dl.onclick=function(){if(!confirm("Delete the popup notice?"))return;if(mut(function(){delete AD.notice}))o.remove()};
 o.querySelector("#n-ok").onclick=function(){var v=val();if(!(v.t||v.m||v.img)){er.textContent="Please add a heading, message or image.";return}
  if(v.bt&&!safeLink(v.bl)){er.textContent="Please enter a valid button link, or clear the button text.";return}
  v.id=uid();er.textContent="Saving...";if(mut(function(){AD.notice=v})){o.remove();alert(v.on?"Popup notice saved. It will show to visitors when the website opens.":"Popup notice saved but switched off.")}else er.textContent="Storage full. Use a smaller image."};
 o.addEventListener("keydown",function(e){if(e.key=="Escape")o.remove()})}
function exp(){var b=new Blob([JSON.stringify(AD)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="jindal-admin-data.json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function imp(){var f=document.createElement("input");f.type="file";f.accept=".json,application/json";f.onchange=function(){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||!Array.isArray(o.ops)||typeof o.ov!="object")throw 0;AD=o;if(save())location.reload()}catch(e){alert("Invalid file.")}};r.readAsText(f.files[0])};f.click()}
function pw(){var a=prompt("New admin password (minimum 6 characters):");if(a==null)return;if(a.length<6){alert("Password is too short.");return}AD.pw=hp("admin",a);if(save())alert("Password changed for this browser. Use Export to keep it with your data file.")}
function reset(){if(!confirm("Remove all admin changes made in this browser?"))return;try{localStorage.removeItem(LS)}catch(e){}location.reload()}
document.addEventListener("click",function(e){
 var t=e.target;if((t.id=="adm-t"&&e.detail>=3)||(t.closest&&t.closest("#adm-login"))){login();return}
 var b=t.closest&&t.closest("[data-adm]");if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.adm;
 if(a=="edit")form(+b.dataset.i);else if(a=="del")del(+b.dataset.i);else if(a=="add")form(null);else if(a=="hero")heroMgr();else if(a=="proj")projMgr();else if(a=="tech")techMgr();else if(a=="notice")noteMgr();else if(a=="export")exp();else if(a=="import")imp();else if(a=="pw")pw();else if(a=="reset")reset();else if(a=="out")logout()},true);
document.addEventListener("keydown",function(e){if(e.ctrlKey&&e.altKey&&e.shiftKey&&(e.key=="A"||e.key=="a"))login()});
bar();render();route();tcRender();setTimeout(function(){noteShow(false)},900);
})();
