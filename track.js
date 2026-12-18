/* Dressingo visit notes: country, time, seconds, scroll %, sections, products, WhatsApp click. No cookies. ?me=1 excludes this device, ?me=0 undoes it. */
(function(){
"use strict";
var RELAY="https://dressingo-visits.sites.tab.bot/v";
try{
var Q=new URLSearchParams(location.search), LS=window.localStorage, SS=window.sessionStorage;
if(Q.get("me")==="1"){LS.setItem("dz_me","1");toast("✓ جهازك مستثنى من إشعارات الزوار");}
if(Q.get("me")==="0"){LS.removeItem("dz_me");toast("جهازك رجع ينحسب بالإشعارات");}
if(LS.getItem("dz_me")==="1")return;
var ua=navigator.userAgent||"";
if(/bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse|pingdom|headless|python|curl|wget|bingpreview|google-inspectiontool/i.test(ua))return;
}catch(e){return}
function toast(t){try{var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;bottom:16px;left:50%;transform:translateX(-50%);background:#111;color:#d4af37;padding:10px 16px;border-radius:10px;z-index:99999;font:14px sans-serif";(document.body||document.documentElement).appendChild(d);setTimeout(function(){d.remove()},4000)}catch(e){}}
var NAMES={"":"الرئيسية","index":"الرئيسية","women":"بيجامات نسائي","men":"بيجامات رجالي","sets":"أطقم","shorts":"أطقم شورت","lingerie":"لانجري","underwear":"داخلي نسائي","socks":"جوارب","shipping":"الشحن","blog/index":"المدونة","blog/":"المدونة"};
function pageName(){
  var p=location.pathname.replace(/^\/dressingo\/?/,"").replace(/\.html$/,"");
  if(NAMES[p])return NAMES[p];
  if(/^blog\//.test(p)){var t=(document.title||"").split(/[|—–-]/)[0].trim();return "مدونة: "+t.slice(0,40)}
  return (document.title||p).split("|")[0].trim().slice(0,40);
}
function source(){
  var u=(new URLSearchParams(location.search).get("utm_source")||"").toLowerCase(), r="";
  try{r=document.referrer?new URL(document.referrer).hostname.toLowerCase():""}catch(e){}
  var s=u+" "+r;
  if(/instagram|^ig\b/.test(s))return "instagram";
  if(/facebook|fb\.|^fb\b|messenger/.test(s))return "facebook";
  if(/whatsapp|wa\.me/.test(s))return "whatsapp";
  if(/t\.me|telegram/.test(s))return "telegram";
  if(/google/.test(s))return "google";
  if(/tiktok/.test(s))return "tiktok";
  if(/youtube|youtu\.be/.test(s))return "youtube";
  if(/bing/.test(s))return "bing";
  if(/yandex/.test(s))return "yandex";
  if(/snapchat/.test(s))return "snapchat";
  if(/twitter|t\.co|x\.com/.test(s))return "twitter";
  if(r && r.indexOf("github.io")<0) return r.slice(0,40);
  return u?u.slice(0,30):"direct";
}
function device(){var w=Math.min(screen.width||0,screen.height||0);if(/iPad|Tablet/i.test(ua)||(/Android/i.test(ua)&&!/Mobile/i.test(ua)))return "tablet";if(/Mobi|iPhone|Android/i.test(ua)||w&&w<500)return "mobile";return "desktop"}
function osName(){return /iPhone|iPad|iOS/.test(ua)?"iPhone":/Android/.test(ua)?"Android":/Windows/.test(ua)?"Windows":/Mac OS/.test(ua)?"Mac":/Linux/.test(ua)?"Linux":""}
function pad(n){return (n<10?"0":"")+n}
// session state (one visit = one browser tab session, across pages)
var S;try{S=JSON.parse(SS.getItem("dz_s")||"null")}catch(e){S=null}
if(!S){
  var vc=0;try{vc=(+LS.getItem("dz_vc")||0)+1;LS.setItem("dz_vc",String(vc))}catch(e){vc=1}
  var now=new Date();
  S={vc:vc,sec:0,scroll:0,pages:[],secs:[],prods:[],seen:0,wa:false,src:source(),dev:device(),os:osName(),lang:(navigator.language||"").slice(0,10),lt:pad(now.getHours())+":"+pad(now.getMinutes())};
}
var pn=pageName(); if(S.pages[S.pages.length-1]!==pn) S.pages.push(pn); S.pages=S.pages.slice(-8);
function save(){try{SS.setItem("dz_s",JSON.stringify(S))}catch(e){}}
save();
var visStart=document.visibilityState==="visible"?Date.now():0, base=S.sec;
function secs(){return base+(visStart?(Date.now()-visStart)/1000:0)}
function scrollPct(){var h=document.documentElement,b=document.body;var st=window.scrollY||h.scrollTop||0;var sh=Math.max(h.scrollHeight,b?b.scrollHeight:0)-window.innerHeight;return sh<=0?100:Math.min(100,Math.round((st/sh)*100))}
var pageMax=0;
window.addEventListener("scroll",function(){var p=scrollPct();if(p>pageMax){pageMax=p;if(p>S.scroll)S.scroll=p}},{passive:true});
function addUniq(a,v,n){if(v&&a.indexOf(v)<0){a.push(v);if(a.length>n)a.shift()}}
// sections seen (headings of sections) and products seen (cards on screen)
try{
  var seenCards={},io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;
    if(t.classList.contains("card")){var c=t.getAttribute("data-code");if(c&&!seenCards[c]){seenCards[c]=1;S.seen++}}
    else{var h=t.querySelector("h2,h1");var tx=h?h.textContent.trim().replace(/\s+/g," ").slice(0,28):"";if(tx)addUniq(S.secs,tx,10)}
    io.unobserve(t)})},{threshold:0.5});
  var watch=function(){document.querySelectorAll("section[aria-labelledby],.card[data-code]").forEach(function(el){if(!el.dataset.dzw){el.dataset.dzw="1";io.observe(el)}})};
  watch();setTimeout(watch,1500);setTimeout(watch,5000);
  if(window.MutationObserver){var mo=new MutationObserver(function(){clearTimeout(mo.t);mo.t=setTimeout(watch,400)});mo.observe(document.documentElement,{childList:true,subtree:true})}
}catch(e){}
document.addEventListener("click",function(e){
  var t=e.target;if(!t||!t.closest)return;
  var a=t.closest('a[href*="wa.me"],a[href*="whatsapp"],#lb-send,#sheet-send');
  if(a){S.wa=true;send("end",true);return}
  var b=t.closest(".add,.sw-b,.card");if(b){var card=b.closest(".card")||b;var c=card.getAttribute("data-code");if(c)addUniq(S.prods,c,10)}
},true);
var sending=false;
function payload(type){S.sec=Math.round(secs());return JSON.stringify({type:type,mid:S.mid,sig:S.sig,t0:S.t0,cc:S.cc,city:S.city,vc:S.vc,sec:S.sec,scroll:S.scroll,pages:S.pages,secs:S.secs,prods:S.prods,seen:S.seen,wa:S.wa,src:S.src,dev:S.dev,os:S.os,lang:S.lang,lt:S.lt})}
function start(){
  if(S.mid||sending||secs()<3)return; sending=true;
  fetch(RELAY,{method:"POST",body:payload("live"),headers:{"content-type":"text/plain"},keepalive:true,mode:"cors"}).then(function(r){return r.json()}).then(function(j){if(j&&j.mid){S.mid=j.mid;S.sig=j.sig;S.t0=j.t0;S.cc=j.cc;S.city=j.city;save()}}).catch(function(){}).then(function(){sending=false});
}
function send(type,force){
  save();
  if(!S.mid){ if(secs()<3||sending) return; var body=payload("end"); S.sent=1; try{navigator.sendBeacon(RELAY,new Blob([body],{type:"text/plain"}))}catch(e){} return; }
  var bd=payload(type); try{ if(!navigator.sendBeacon(RELAY,new Blob([bd],{type:"text/plain"}))) fetch(RELAY,{method:"POST",body:bd,keepalive:true,headers:{"content-type":"text/plain"}}) }catch(e){}
}
var st=setInterval(function(){ if(document.visibilityState==="visible"){ if(!S.mid) start(); else clearInterval(st) } },1000);
var lastBeat=0; setInterval(function(){ if(S.mid && document.visibilityState==="visible" && Date.now()-lastBeat>=20000){ lastBeat=Date.now(); send("beat") } },5000);
document.addEventListener("visibilitychange",function(){
  if(document.visibilityState==="hidden"){ if(visStart){base+= (Date.now()-visStart)/1000; visStart=0} S.sec=Math.round(base); send("end") }
  else { visStart=Date.now() }
});
window.addEventListener("pagehide",function(){ if(visStart){base+=(Date.now()-visStart)/1000;visStart=0} S.sec=Math.round(base); save(); if(document.visibilityState!=="hidden") send("end") });
})();
/* Dressingo — يشغّل lang.js (لغة الزائر + تثبيت الموقع PWA) بكل الصفحاة بدون تعُيل الـHTML. */
(function(){try{
var cs=document.currentScript, base=(cs&&cs.src)?cs.src.replace(/[^\/]*$/,''):'/dressingo/';
if(window.__dgLangLoaded||document.getElementById('dgLang'))return;
window.__dgLangLoaded=1;
var s=document.createElement('script');s.src=base+'lang.js?v=1';s.async=true;
(document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* Dressingo — نافذة الخدمات الجاهزة «شو بدك؟» بصفحة الرئيسية (بتنحمّل svc.js بدون تعُيل الـHTML). */
(function(){try{
if(!document.getElementById('cats')||!document.querySelector('.hero'))return;
var cs=document.currentScript, base=(cs&&cs.src)?cs.src.replace(/[^\/]*$/,''):'/dressingo/';
if(window.__dgSvcLoaded||document.getElementById('svc'))return;
window.__dgSvcLoaded=1;
var s=document.createElement('script');s.src=base+'svc.js?v=2';s.async=true;
(document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* Dressingo — تقسيم الطلب حسب المصنع: شريحة «المجموعة أ/ب/ج…» على صفحة الموديل،
   والسلة مقسومة ببلوك لكل مجموعة مع شريط تقدّم حتى 60 قطعة (الكرتونة). */
(function(){
"use strict";
var CKEY="dt_cart_v1";
var SCRIPT=(document.currentScript&&document.currentScript.src)||"/dressingo/track.js";
var BASE=SCRIPT.replace(/track\.js(\?.*)?$/,"");
var DATA=null,MAP={},BYID={},CATS={},busy=false,lastSig="",lastShown="";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function getJSON(u){return fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function buildMap(d){MAP={};if(d&&d.codes){for(var k in d.codes){if(!Object.prototype.hasOwnProperty.call(d.codes,k))continue;var a=d.codes[k]||[];for(var i=0;i<a.length;i++)MAP[String(a[i]).toUpperCase()]=k}}DATA=d}
function gKey(code,id){var k=String(code||"").trim().toUpperCase();if(MAP[k])return MAP[k];var j=String(id||"").trim().toUpperCase();if(MAP[j])return MAP[j];return "x:"+k}
function letter(k){return (DATA&&DATA.groups&&DATA.groups[k])||"—"}
function label(k){return "المجموعة "+letter(k)}
function carton(){return (DATA&&DATA.carton)||60}
function pieces(m,q){q=Math.max(1,Math.min(99,parseInt(q,10)||1));if(m&&m.cat==="socks")return q*12;var n=m&&m.sizes?String(m.sizes).split(/[\-–\/,\s·]+/).filter(Boolean).length:0;return q*(n||1)}
function stat(pcs){var T=carton(),left=Math.max(0,T-pcs);if(pcs>=T)return {done:true,text:"✓ كرتونة كاملة",pct:100};return {done:false,text:pcs+" قطعة من "+T+" · ناقص "+left,pct:Math.min(100,Math.round(pcs/T*100))}}
function cartItems(){
 var a=[];try{a=JSON.parse(localStorage.getItem(CKEY)||"[]")||[]}catch(e){a=[]}
 if(!Array.isArray(a))a=[];
 try{var u=new URLSearchParams(location.search).get("c");if(u){u.split(",").forEach(function(id){id=id.trim();if(id&&!a.some(function(x){return x.id===id}))a.push({id:id,q:1})})}}catch(e){}
 var known=Object.keys(BYID).length>0;
 return a.filter(function(x){return x&&x.id&&(!known||BYID[x.id])}).slice(0,60).map(function(x){
  var m=BYID[x.id]||{},c=CATS[m.cat]||{};
  return {id:x.id,c:m.c||x.c||x.id,k:c.title||x.k||"",q:Math.max(1,Math.min(99,parseInt(x.q,10)||1)),n:x.n||"",m:m};
 });
}
function groupsOf(it){
 var ord=[],gm={};
 it.forEach(function(x){var k=gKey(x.c,x.id);if(!gm[k]){gm[k]={key:k,items:[],pcs:0};ord.push(gm[k])}gm[k].items.push(x);gm[k].pcs+=pieces(x.m,x.q)});
 ord.forEach(function(g){g.st=stat(g.pcs)});return ord;
}
function injectCSS(){
 if(document.getElementById("dg-gcss"))return;
 var st=document.createElement("style");st.id="dg-gcss";
 st.textContent=".gtag{display:inline-block;vertical-align:middle;margin-inline-start:8px;font-size:14px;font-weight:800;color:var(--gd-ink,#7a5d1d);background:var(--gd-soft,#f6eedc);border:1px solid #e3d3ad;border-radius:999px;padding:3px 12px;line-height:1.5;white-space:nowrap}"+
 ".cart-gwarn{list-style:none;margin:0 0 12px;padding:11px 14px;border-radius:12px;background:#fff7e3;border:1px solid #e6cf92;color:#7a5d1d;font-weight:800;font-size:14.5px;line-height:1.6}"+
 ".cart-group{list-style:none;margin:0 0 14px;padding:14px;border:1px solid var(--line,#e7dfd0);border-radius:14px;background:#fff}"+
 ".cart-group:last-child{margin-bottom:0}"+
 ".cg-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}"+
 ".cg-tag{display:inline-block;font-weight:800;font-size:15px;color:var(--gd-ink,#7a5d1d);background:var(--gd-soft,#f6eedc);border:1px solid #e3d3ad;border-radius:999px;padding:4px 12px;line-height:1.4}"+
 ".cg-stat{font-size:14.5px;font-weight:700;color:var(--ink2,#3d382f)}"+
 ".cart-group.done .cg-tag{color:var(--wa,#0f7f43);background:#e9f4ec;border-color:#b7dcc1}"+
 ".cart-group.done .cg-stat{color:var(--wa,#0f7f43)}"+
 ".cg-bar{height:10px;border-radius:999px;background:#efe7d7;overflow:hidden;margin:0 0 10px}"+
 ".cg-bar i{display:block;height:100%;width:0;border-radius:999px;background:var(--gd,#d4af6a);transition:width .25s}"+
 ".cart-group.done .cg-bar i{background:var(--wa,#0f7f43)}"+
 ".cg-rows{list-style:none;margin:0;padding:0}"+
 ".cg-rows .cart-row{padding:10px 0}"+
 ".cart-pcs{color:var(--mu,#6b6458);font-size:12.5px;font-weight:700}"+
 ".g-ov{position:fixed;inset:0;background:rgba(8,8,8,.62);z-index:9999;display:flex;align-items:flex-end;justify-content:center}"+
 ".g-sheet{width:100%;max-width:520px;max-height:86vh;overflow:auto;background:#fff;border-radius:24px 24px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));text-align:center;box-shadow:0 -8px 40px rgba(0,0,0,.35)}"+
 ".g-ico{width:52px;height:52px;margin:0 auto 8px;border-radius:50%;background:var(--gd-soft,#f6eedc);color:var(--gd-ink,#7a5d1d);font-size:32px;font-weight:800;display:grid;place-items:center}"+
 ".g-k{font-size:14px;font-weight:800;color:var(--gd-ink,#7a5d1d);margin:0 0 6px}"+
 ".g-h{font-size:clamp(20px,5.5vw,26px);font-weight:800;line-height:1.4;margin:0 0 8px;color:var(--ink,#1b1915)}"+
 ".g-p{font-size:14.5px;color:var(--mu,#6b6458);margin:0 0 14px;line-height:1.6}"+
 ".g-chips{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px;text-align:start}"+
 ".g-chip{border:1px solid #e3d3ad;background:var(--gd-soft,#f6eedc);border-radius:12px;padding:10px 12px;min-width:0}"+
 ".g-chip.done{background:#e9f4ec;border-color:#b7dcc1}"+
 ".g-chip b{display:block;font-size:14px;font-weight:800;color:var(--gd-ink,#7a5d1d)}"+
 ".g-chip.done b{color:var(--wa,#0f7f43)}"+
 ".g-chip span{display:block;font-size:12.5px;color:var(--ink2,#3d382f);margin:2px 0 6px}"+
 ".g-chip .cg-bar{height:7px;margin:0}"+
 ".g-ok{width:100%;border:0;border-radius:14px;background:var(--ink,#1b1915);color:#fff;font:inherit;font-weight:800;font-size:17px;min-height:52px;cursor:pointer}"+
 ".g-note{font-size:12.5px;color:var(--mu,#6b6458);margin:10px 0 0;line-height:1.6}"+
 "@media (max-width:359px){.g-chips{grid-template-columns:1fr}}";
 (document.head||document.documentElement).appendChild(st);
}
function tagModel(){
 var h=document.querySelector("#model-page h1.mp-h,#mp-body h1.mp-h");if(!h||h.querySelector(".gtag"))return;
 var sp=h.querySelector('span[dir="ltr"]');if(!sp)return;
 var k=gKey((sp.textContent||"").trim(),"");var el=document.createElement("span");el.className="gtag";el.setAttribute("data-g",k);el.textContent=label(k);
 sp.parentNode.insertBefore(el,sp.nextSibling);
}
function showWarn(gs){
 try{if(document.getElementById("g-ov"))return;
  var ov=document.createElement("div");ov.id="g-ov";ov.className="g-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
  var chips=gs.map(function(g){var s=g.st;return '<div class="g-chip'+(s.done?' done':'')+'"><b>'+esc(label(g.key))+'</b><span>'+esc(s.text)+'</span><div class="cg-bar"><i style="width:'+s.pct+'%"></i></div></div>'}).join("");
  ov.innerHTML='<div class="g-sheet"><div class="g-ico" aria-hidden="true">!</div><p class="g-k">تنبيه الطلب</p><h2 class="g-h">كل مجموعة كرتونة لحال — ما منخلط بين المصانع</h2><p class="g-p">اخترت من أكثر من مجموعة. كل مجموعة بتنحسب كرتونة لحالها.</p><div class="g-chips">'+chips+'</div><button type="button" class="g-ok" id="g-ok">تمام</button><p class="g-note">بتقدر تكمّل الناقص من نفس المجموعة أو تبعت طلبك متل ما هو.</p></div>';
  document.body.appendChild(ov);
  ov.addEventListener("click",function(e){if(e.target===ov||e.target.id==="g-ok")ov.remove()});
 }catch(e){}
}
var catP=null;
function loadCat(){
 if(catP)return catP;
 catP=getJSON(BASE+"data/catalog.json").then(function(cat){
  if(cat&&cat.models){BYID={};cat.models.forEach(function(m){BYID[m.id]=m});}
  if(cat&&cat.cats){CATS={};cat.cats.forEach(function(c){CATS[c.key]=c});}
  return cat;
 }).catch(function(){return null});
 return catP;
}
function initCart(){
 var box=document.getElementById("cart-list");if(!box)return;
 function rowHTML(x){
  var m=x.m||{},im=(m.img||[])[0]||"";
  return '<li class="cart-row" data-id="'+esc(x.id)+'">'+(im?'<img src="'+esc(im)+'" alt="" width="64" height="85" loading="lazy">':'<span class="cart-noimg"></span>')+
   '<div class="cart-info"><b dir="ltr">'+esc(x.c)+'</b><small>'+esc(x.k)+'</small><small class="cart-pcs">'+pieces(m,x.q)+' قطعة</small>'+
   '<label class="cart-q"><span>سيري</span><input type="number" inputmode="numeric" min="1" max="99" value="'+x.q+'" data-f="q" aria-label="كم سيري للكود '+esc(x.c)+'"></label></div>'+
   '<button type="button" class="cart-rm" aria-label="شيل الكود '+esc(x.c)+'">×</button>'+
   '<input class="cart-n2" type="text" maxlength="80" placeholder="ملاحظة (اختياري)" aria-label="ملاحظة للكود '+esc(x.c)+' (اختياري)" value="'+esc(x.n||"")+'" data-f="n"></li>';
 }
 function updateProgress(){
  var it=cartItems(),gs=groupsOf(it),gm={};gs.forEach(function(g){gm[g.key]=g});
  Array.prototype.forEach.call(box.querySelectorAll(".cart-group"),function(el){
   var g=gm[el.getAttribute("data-g")];if(!g)return;var s=g.st;
   el.classList.toggle("done",s.done);
   var tg=el.querySelector(".cg-tag");if(tg)tg.textContent=label(g.key);
   var ss=el.querySelector(".cg-stat");if(ss)ss.textContent=s.text;
   var bar=el.querySelector(".cg-bar");if(bar){bar.setAttribute("aria-valuenow",String(Math.min(g.pcs,carton())));bar.setAttribute("aria-label",label(g.key)+" — "+s.text);var i=bar.querySelector("i");if(i)i.style.width=s.pct+"%"}
  });
  Array.prototype.forEach.call(box.querySelectorAll(".cart-row"),function(r){
   var qin=r.querySelector('input[data-f="q"]'),q=qin?Math.max(1,Math.min(99,parseInt(qin.value,10)||1)):1;
   var m=BYID[r.getAttribute("data-id")]||{},pe=r.querySelector(".cart-pcs");if(pe)pe.textContent=pieces(m,q)+" قطعة";
  });
 }
 function render(){
  if(busy)return;
  var first=box.firstElementChild;
  if(first&&first.classList.contains("cart-group")){updateProgress();return}
  var it=cartItems();if(!it.length)return;
  var gs=groupsOf(it);if(!gs.length)return;
  var h="";
  if(gs.length>1)h+='<li class="cart-gwarn" id="cart-gwarn">⚠️ كل مجموعة كرتونة لحال — ما منخلط بين المصانع</li>';
  gs.forEach(function(g){var s=g.st;
   h+='<li class="cart-group'+(s.done?' done':'')+'" data-g="'+esc(g.key)+'">'+
    '<div class="cg-head"><span class="cg-tag">'+esc(label(g.key))+'</span><span class="cg-stat">'+esc(s.text)+'</span></div>'+
    '<div class="cg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+carton()+'" aria-valuenow="'+Math.min(g.pcs,carton())+'" aria-label="'+esc(label(g.key)+" — "+s.text)+'"><i style="width:'+s.pct+'%"></i></div>'+
    '<ul class="cg-rows">'+g.items.map(rowHTML).join("")+'</ul></li>';
  });
  busy=true;box.innerHTML=h;setTimeout(function(){busy=false},0);
 }
 var tmr=null;
 function schedule(){clearTimeout(tmr);tmr=setTimeout(render,0)}
 try{new MutationObserver(schedule).observe(box,{childList:true})}catch(e){}
 box.addEventListener("input",function(e){if(e.target&&e.target.getAttribute&&e.target.getAttribute("data-f")==="q")setTimeout(updateProgress,0)});
 render();setTimeout(render,300);setTimeout(render,1200);
}
function initWarn(){
 document.addEventListener("click",function(e){
  var b=e.target&&e.target.closest&&e.target.closest(".cart-add");if(!b)return;
  setTimeout(function(){
   if(b.getAttribute("aria-pressed")!=="true"){lastShown="";return}
   var go=function(){
    var gs=groupsOf(cartItems());if(gs.length<2){lastShown="";return}
    var sig=gs.map(function(g){return g.key}).sort().join("|");
    if(sig!==lastShown){lastShown=sig;showWarn(gs)}
   };
   if(Object.keys(BYID).length)go();else loadCat().then(go);
  },20);
 },false);
}
function init(){
 var cart=document.getElementById("cart-list"),model=document.getElementById("model-page")||document.getElementById("mp-body");
 var browse=cart||model||document.getElementById("grid")||document.getElementById("hsearch")||document.querySelector(".cart-add")||document.querySelector(".tiles")||document.getElementById("new-rail")||document.querySelector(".feat .grid");
 if(!browse)return;
 injectCSS();
 Promise.all([
  cart?loadCat():Promise.resolve(null),
  getJSON(BASE+"data/groups.json").catch(function(){return null})
 ]).then(function(r){
  var g=r[1];if(!g)return;
  buildMap(g);
  if(model){tagModel();var n=0;var iv=setInterval(function(){tagModel();if(++n>=8)clearInterval(iv)},350);}
  if(cart)initCart();
  initWarn();
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
