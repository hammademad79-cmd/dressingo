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
  if(!u && (/(^|\.)tinyurl\.com$/.test(r) || /whatsapp|wa\.me/.test(r)))return "whatsapp";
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
var s=document.createElement('script');s.src=base+'lang.js?v=6';s.async=true;
(document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* Dressingo — نافذة الخدمات الجاهزة «شو بدك؟» بصفحة الرئيسية (بتنحمّل svc.js بدون تعُيل الـHTML). */
(function(){try{
if(!document.getElementById('cats')||!document.querySelector('.hero'))return;
var cs=document.currentScript, base=(cs&&cs.src)?cs.src.replace(/[^\/]*$/,''):'/dressingo/';
if(window.__dgSvcLoaded||document.getElementById('svc'))return;
window.__dgSvcLoaded=1;
var s=document.createElement('script');s.src=base+'svc.js?v=6';s.async=true;
(document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* Dressingo — الأسعار على صفحة الموديل، تقسيم الطلب حسب المصنع، حاسبة السلة، وإكمال الكرتونة.
   كل شي بينحقن من هون: شريحة المصنع، بلوك السعر، الكرتونة التقديرية، السلة، والمقترحات. */
(function(){
"use strict";
var CKEY="dt_cart_v1";
var SCRIPT=(document.currentScript&&document.currentScript.src)||"/dressingo/track.js";
var BASE=SCRIPT.replace(/track\.js(\?.*)?$/,"");
var DATA=null,MAP={},BYID={},BYCODE={},CATS={},MODELS=[],busy=false,lastShown="";
var RANGE={min:50,max:80,note:"تقريبي — ممكن يوصل 20 لفساتين الأعراس"};
var MW=["723","529"];
var TERMS="الحد الأدنى: كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو. الأسعار بالدولار للقطعة أو للطقم كما هو مكتوب · قابلة للتغيير · الكميات الكبيرة لها سعر أفضل. فيك تخلط موديلات من أقسام مختلفة — وكل مجموعة إلها كرتونة لحال.";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function getJSON(u){return fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function fmt(v){v=Number(v)||0;var s=Math.abs(v).toFixed(2).split(".");return (v<0?"-":"")+s[0].replace(/\B(?=(\d{3})+(?!\d))/g,",")+"."+s[1]+"$"}
function fixName(s){return String(s||"").replace(/نسائي(?!ة)/g,"نسائية").replace(/رجالي(?!ة)/g,"رجالية")}
function buildMap(d){
 MAP={};
 if(d&&d.codes){for(var k in d.codes){if(!Object.prototype.hasOwnProperty.call(d.codes,k))continue;var a=d.codes[k]||[];for(var i=0;i<a.length;i++)MAP[String(a[i]).toUpperCase()]=k}}
 DATA=d||{};
 if(d&&d.carton){var c=d.carton;if(typeof c==="number"){RANGE={min:c,max:c,note:""}}else if(typeof c==="object"){RANGE={min:+c.min||50,max:+c.max||80,note:c.note||RANGE.note}}}
}
function gKey(code,id){var k=String(code||"").trim().toUpperCase();if(MAP[k])return MAP[k];var j=String(id||"").trim().toUpperCase();if(MAP[j])return MAP[j];return "x:"+k}
var L2N={"أ":1,"ب":2,"ج":3,"د":4,"ه":5,"و":6,"ز":7,"ح":8};
function letter(k){return (DATA&&DATA.groups&&DATA.groups[k])||"—"}
/* v16: buyers read «مصنع 1 · مصنع 2 …»; the letter stays the key inside the files */
function gnum(k){return L2N[letter(k)]||0}
function label(k){var n=gnum(k);if(n)return "مصنع "+n;var c=String(k||"");return c.indexOf("x:")===0?("كود "+c.slice(2)):"مجموعة"}
function labelHTML(k){var n=gnum(k);if(n)return "مصنع "+n;var c=String(k||"");return c.indexOf("x:")===0?('كود <bdi dir="ltr">'+esc(c.slice(2))+'</bdi>'):"مجموعة"}
function sizeN(m){return m&&m.sizes?String(m.sizes).split(/[\-–\/,\s]+/).filter(Boolean).length:0}
function units(m){if(!m)return 0;if(m.n!=null&&+m.n>0)return +m.n;if(m.cat==="socks")return 1;return sizeN(m)}
function pk(m){return (m&&+m.pk)||1}
function seriPcs(m){return Math.max(1,units(m)||1)*pk(m)}
function pcsTxt(n){return n===1?"1 قطعة":(n===2?"قطعتان":(n>=3&&n<=10?(n+" قطع"):(n+" قطعة")))}
function pieces(m,q){q=Math.max(1,Math.min(99,parseInt(q,10)||1));return q*seriPcs(m)}
function lineTotal(m,q){var u=units(m);if(!m||m.p==null||!u)return null;return q*u*m.p}
function stat(pcs){
 var lo=RANGE.min,hi=RANGE.max,mid=(lo+hi)/2;
 if(pcs>=hi)return {done:true,mid:false,pct:100,text:"✓ كرتونة كاملة ("+pcsTxt(pcs)+")"};
 var pct=Math.min(100,Math.max(0,Math.round(pcs/Math.max(1,mid)*100)));
 if(pcs>=lo)return {done:false,mid:true,pct:pct,text:pcsTxt(pcs)+" · وصلت للحد الأدنى التقديري"};
 return {done:false,mid:false,pct:pct,text:pcsTxt(pcs)+" من "+lo+"–"+hi+" · متبقي ~"+(lo-pcs)+"–"+(hi-pcs)+" للكرتونة"};
}
function unitInfo(m){
 var u=(m&&m.u)||"للقطعة";
 if(u==="للطقم"){var note="للطقم";var g=String((m&&m.g)||"");var mm=g.match(/(\d+)\s*قطع/);if(mm)note+=" · "+mm[1]+" قطع";else if(/قطعتين/.test(g))note+=" · قطعتين";return {lab:"سعر الطقم",note:note}}
 if(u==="للدزينة")return {lab:"سعر الدزينة",note:"12 زوج"};
 if(u.indexOf("لباكج")===0){return {lab:"سعر الباكج",note:u.replace("لباكج","").trim()}}
 return {lab:"سعر القطعة",note:"للقطعة"};
}
function priceHTML(m){
 if(!m)return "";
 if(m.p==null)return '<div class="mp-price"><div class="mp-pcol"><span class="mp-plab">السعر</span><b class="mp-pval mp-pask">استفسار حسب المواصفات</b><span class="mp-pnote">عيّنة بالكتالوج — للتصنيع حسب الطلب، السعر عالواتساب</span></div></div>';
 var ui=unitInfo(m),n=units(m),pkc=pk(m),p=+m.p;
 var right='<span class="mp-plab">'+esc(ui.lab)+'</span><b class="mp-pval">'+fmt(p)+'</b><span class="mp-pnote">'+esc(ui.note)+'</span>';
 var left="";
 if(ui.lab!=="سعر الدزينة"&&n>1){
  var note,isMN=/^MN/i.test(String(m.c||""));
  if(pkc>1)note=n+"×"+pkc+" = "+Math.round(n*pkc)+" قطعة";
  else if(isMN)note="6 قطع · لون واحد";
  else note=n+" قطع · من كل مقاس";
  left='<span class="mp-plab">سعر السيري</span><b class="mp-pval">'+fmt(p*n)+'</b><span class="mp-pnote">'+esc(note)+'</span>';
 }
 if(left)return '<div class="mp-price"><div class="mp-pcol">'+right+'</div><span class="mp-pdiv" aria-hidden="true"></span><div class="mp-pcol">'+left+'</div></div>';
 return '<div class="mp-price"><div class="mp-pcol">'+right+'</div></div>';
}
function seriLine(m){if(!m)return "";if(m.cat==="socks")return "دزينة (12 زوج)";var n=units(m);if(!n)return "";if(n===1)return "قطعة واحدة";if(n===2)return "قطعتين";var s=n+" قطع";if(!/^MN/i.test(String(m.c||"")))s+="، قطعة من كل مقاس";return s}
function noimgHTML(m){return '<span class="mp-noimg ph-noimg" role="img" aria-label="موديل '+esc(m.c)+' — الصورة قريباً"><span class="pni-mark">DRESSINGO</span><span class="pni-code" dir="ltr">'+esc(m.c)+'</span><span class="pni-note">الصورة قريباً</span></span>'}
function mUrl(m){return (/\/blog\//.test(location.pathname)?"../":"")+"model/"+encodeURIComponent(String((m&&m.c)||"").toLowerCase())+".html"}

function injectCSS(){
 if(document.getElementById("dg-gcss"))return;
 var ln=document.createElement("link");ln.id="dg-gcss";ln.rel="stylesheet";ln.href=BASE+"data/dg.css?v=14";
 (document.head||document.documentElement).appendChild(ln);
}
function dedupeDl(dl){
 try{
  if(!dl)return;
  var seen={},rows=Array.prototype.slice.call(dl.querySelectorAll("div"));
  for(var i=0;i<rows.length;i++){
   var dt=rows[i].querySelector("dt");if(!dt)continue;
   var k=(dt.textContent||"").replace(/\s+/g," ").trim();
   if(!k)continue;
   if(seen[k]){if(rows[i].parentNode)rows[i].parentNode.removeChild(rows[i])}else{seen[k]=1}
  }
 }catch(e){}
}
function tagModel(){
 var page=document.getElementById("model-page")||document.getElementById("mp-body");
 var h=page?page.querySelector("h1.mp-h"):null;if(!h)return;
 var badges=page.querySelector(".mp-badges");
 if(!badges){badges=document.createElement("div");badges.className="mp-badges";if(h.parentNode)h.parentNode.insertBefore(badges,h)}
 var sp=h.querySelector('span[dir="ltr"]');if(!sp)return;
 var k=gKey((sp.textContent||"").trim(),"");
 if(gnum(k)&&!badges.querySelector(".gtag")&&!h.querySelector(".gtag")){
  var el=document.createElement("span");el.className="gtag";el.setAttribute("data-g",k);el.textContent=label(k);
  badges.appendChild(el);
 }
 badges.hidden=!badges.children.length;
}
function modelCartonHTML(m){
 var k=gKey(m.c,m.id),L=letter(k);if(L==="—")return "";
 var pcs=0;cartItems().forEach(function(x){if(gKey(x.c,x.id)===k)pcs+=pieces(x.m,x.q)});
 var s=stat(pcs),lo=RANGE.min,hi=RANGE.max;
 return '<div class="mp-carton"><div class="mp-ch"><b>كرتونة '+esc(label(k))+' — '+pcs+' قطعة</b><span class="mp-chip">تقديري</span></div>'+
  '<p class="mp-cp">تقريباً من '+lo+' إلى '+hi+' قطعة للكرتونة — يزيد أو ينقص حسب القطعة'+(RANGE.note?' · '+esc(RANGE.note):'')+'</p>'+
  '<div class="cg-bar mp-cbar" role="progressbar" aria-valuemin="0" aria-valuemax="'+hi+'" aria-valuenow="'+Math.min(pcs,hi)+'"><i style="width:'+s.pct+'%"></i></div>'+
  '<p class="mp-cs">'+esc(s.text)+'</p></div>';
}
var NEWKEEP=null;
function newKeep(){
 if(NEWKEEP)return NEWKEEP;
 var per={};(MODELS||[]).forEach(function(m){if(m&&m.new){per[m.cat]=per[m.cat]||[];per[m.cat].push(m)}});
 NEWKEEP={};Object.keys(per).forEach(function(k){per[k].slice(-3).forEach(function(m){NEWKEEP[m.id]=1})});
 return NEWKEEP;
}
function fixBadge(m){
 var page=document.getElementById("model-page")||document.getElementById("mp-body");
 if(!page)return;
 var b=page.querySelector(".nbadge.in");if(!b)return;
 var badges=page.querySelector(".mp-badges");
 if(m&&newKeep()[m.id]){b.textContent="جديد";if(badges&&b.parentNode!==badges)badges.insertBefore(b,badges.firstChild)}
 else{b.parentNode&&b.parentNode.removeChild(b)}
 if(badges)badges.hidden=!badges.children.length;
}
function openMpLightbox(src,alt){
 var lb=document.getElementById("mpLb");
 if(!lb){
  lb=document.createElement("div");lb.id="mpLb";lb.className="mp-lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.hidden=true;
  lb.innerHTML='<button type="button" class="mp-lb-x" aria-label="إغلاق">×</button><img alt="">';
  document.body.appendChild(lb);
  lb.addEventListener("click",function(e){if(e.target===lb||(e.target.closest&&e.target.closest(".mp-lb-x")))lb.hidden=true});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&lb&&!lb.hidden)lb.hidden=true});
 }
 var im=lb.querySelector("img");if(im){im.src=src;im.alt=alt||""}
 lb.hidden=false;
}
function enhanceModel(){
 var page=document.getElementById("model-page")||document.getElementById("mp-body");if(!page)return;
 var el=page.querySelector(".cart-add[data-code]")||page.querySelector("h1 span[dir='ltr']");
 var code=el?String(el.getAttribute("data-code")||el.textContent||"").trim():"";if(!code)return;
 var m=BYCODE[code.toUpperCase()];if(!m)return;

 // 1) Build 2-column .mp-grid once, MOVING nodes to preserve inline event listeners (e.g. #mp-share)
 if(!page.querySelector(".mp-grid")){
  var grid=document.createElement("div");grid.className="mp-grid";
  var media=document.createElement("div");media.className="mp-media";
  var info=document.createElement("div");info.className="mp-info";
  grid.appendChild(media);grid.appendChild(info);
  var crumb=page.querySelector(".crumb");
  if(crumb&&crumb.parentNode===page)crumb.insertAdjacentElement("afterend",grid);
  else page.insertBefore(grid,page.firstChild);
  var mvImgs=page.querySelector(".mp-imgs");
  if(mvImgs)media.appendChild(mvImgs);
  var badges0=document.createElement("div");badges0.className="mp-badges";badges0.hidden=true;
  info.appendChild(badges0);
  [".mp-h",".mp-g",".mp-act",".mp-dl",".mp-terms"].forEach(function(sel){
   var node=page.querySelector(sel);
   if(node&&node.parentNode!==info)info.appendChild(node);
  });
 }

 var infoBox=page.querySelector(".mp-info")||page;
 tagModel();fixBadge(m);

 var gEl=infoBox.querySelector(".mp-g");if(gEl&&m.g&&!gEl.__dgSet){gEl.__dgSet=1;var ct=(CATS[m.cat]||{}).title||"";gEl.textContent=m.g+(ct&&ct!==m.g?" · "+ct:"")}

 // 2) Spec table normalization + size pills
 var dl=infoBox.querySelector(".mp-dl");
 if(dl&&!dl.getAttribute("data-dg")){
  dl.setAttribute("data-dg","1");
  var hasSizes=false,hasSeri=false;
  Array.prototype.forEach.call(dl.querySelectorAll("div"),function(d){var dt=d.querySelector("dt"),dd=d.querySelector("dd");if(!dt||!dd)return;var k=dt.textContent.trim();
   if(k==="المقاسات"){hasSizes=true;if(m.sizes&&/اسأل على واتساب/.test(dd.textContent)){dd.textContent=m.sizes;dd.setAttribute("dir","ltr");dd.setAttribute("translate","no");dd.classList.add("notranslate")}}
   if(k==="السيري"){hasSeri=true;var sl=seriLine(m);if(sl)dd.textContent=sl}
  });
  if(!hasSizes&&m.sizes){var d1=document.createElement("div");d1.innerHTML='<dt>المقاسات</dt><dd dir="ltr" translate="no" class="notranslate"></dd>';d1.querySelector("dd").textContent=m.sizes;dl.insertBefore(d1,dl.firstChild)}
  if(!hasSeri&&units(m)>1){var d2=document.createElement("div");d2.innerHTML='<dt>السيري</dt><dd></dd>';d2.querySelector("dd").textContent=seriLine(m);dl.appendChild(d2)}
 }
 dedupeDl(dl);
 if(dl){
  Array.prototype.forEach.call(dl.querySelectorAll("div"),function(d){
   var dt=d.querySelector("dt"),dd=d.querySelector("dd");
   if(!dt||!dd||dt.textContent.trim()!=="المقاسات"||dd.dataset.dgSz)return;
   var raw=(dd.textContent||"").trim();
   if(!raw||/اسأل|مقاسات كبيرة|ون سايز|سنة/.test(raw)){dd.dataset.dgSz="1";return}
   var toks=raw.split(/[\-\u2013\u00b7,]+/).map(function(x){return x.trim()}).filter(Boolean);
   if(toks.length>=2){
    dd.dataset.dgSz="1";
    dd.innerHTML='<div class="mp-szlist" dir="ltr">'+toks.map(function(x){return '<span class="mp-sz">'+esc(x)+'</span>'}).join("")+'</div>';
   }
  });
 }

 var t=infoBox.querySelector(".mp-terms");if(t&&!t.__dgTerms){t.__dgTerms=1;if(t.textContent.replace(/\s+/g," ").trim()!==TERMS)t.textContent=TERMS}

 // 3) Price-first placement: right after .mp-g and BEFORE .mp-act
 if(!infoBox.querySelector(".mp-price")){
  var pr=document.createElement("div");pr.innerHTML=priceHTML(m);
  var actEl=infoBox.querySelector(".mp-act");
  if(actEl&&actEl.parentNode===infoBox)infoBox.insertBefore(pr.firstElementChild,actEl);
  else if(gEl&&gEl.parentNode===infoBox)gEl.insertAdjacentElement("afterend",pr.firstElementChild);
  else infoBox.appendChild(pr.firstElementChild);
 }

 // 4) Carton progress & factory note after .mp-dl and before .mp-terms
 if(!infoBox.querySelector(".mp-carton")){
  var ch=modelCartonHTML(m);
  if(ch){
   var cw=document.createElement("div");cw.innerHTML=ch;
   if(t&&t.parentNode===infoBox)infoBox.insertBefore(cw.firstElementChild,t);
   else infoBox.appendChild(cw.firstElementChild);
  }
 }
 if(!infoBox.querySelector(".mp-gnote")){
  var L=letter(gKey(m.c,m.id));
  if(L!=="—"){
   var gn=document.createElement("p");gn.className="mp-gnote";gn.textContent="موديلات المصنع "+gnum(gKey(m.c,m.id))+" بتتجمّع بكرتونة واحدة · ما تنخلط مع مصنع تاني";
   if(t&&t.parentNode===infoBox)infoBox.insertBefore(gn,t);
   else infoBox.appendChild(gn);
  }
 }

 // 5) Interactive cropped photo stage + thumbnails + dark full-view lightbox
 var imgs=page.querySelector(".mp-imgs");
 if(imgs){
  if((!m.img||!m.img.length)&&!imgs.querySelector(".mp-noimg")){imgs.innerHTML=noimgHTML(m)}
  else if(!imgs.dataset.dgStage){
   var domImgs=Array.prototype.slice.call(imgs.querySelectorAll("img"));
   var srcs=[];
   if(m.img&&m.img.length){srcs=m.img.slice()}
   else{domImgs.forEach(function(im){var s=im.getAttribute("src");if(s)srcs.push(s)})}
   if(srcs.length){
    imgs.dataset.dgStage="1";
    var active=srcs[0],alt0=(domImgs[0]&&domImgs[0].getAttribute("alt"))||("موديل "+m.c);
    var stage=document.createElement("div");stage.className="mp-stage";
    var mainIm=document.createElement("img");mainIm.className="mp-main-img";mainIm.src=active;mainIm.alt=alt0;mainIm.loading="eager";mainIm.decoding="async";
    var zBtn=document.createElement("button");zBtn.type="button";zBtn.className="mp-zoom";zBtn.setAttribute("aria-label","عرض الصورة كاملة");
    zBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg><span>تكبير</span>';
    stage.appendChild(mainIm);stage.appendChild(zBtn);
    stage.addEventListener("click",function(){openMpLightbox(active,alt0)});
    imgs.innerHTML="";
    imgs.appendChild(stage);
    if(srcs.length>1){
     var ths=document.createElement("div");ths.className="mp-thumbs";
     srcs.forEach(function(s,idx){
      var tb=document.createElement("button");tb.type="button";tb.className="mp-thumb"+(idx===0?" on":"");tb.setAttribute("aria-label","صورة "+(idx+1));
      var ti=document.createElement("img");ti.src=s;ti.alt="";ti.loading="lazy";ti.decoding="async";
      tb.appendChild(ti);
      tb.addEventListener("click",function(){
       active=s;mainIm.src=s;
       Array.prototype.forEach.call(ths.querySelectorAll(".mp-thumb"),function(x){x.classList.toggle("on",x===tb)});
      });
      ths.appendChild(tb);
     });
     imgs.appendChild(ths);
    }
   }
  }
 }

 // 6) Hydrate related models (.mp-rel) with live wholesale prices
 var relCards=page.querySelectorAll(".mp-rel .card");
 Array.prototype.forEach.call(relCards,function(rc){
  if(rc.dataset.dgRel)return;
  rc.dataset.dgRel="1";
  var cb=rc.querySelector(".cb");if(!cb||cb.querySelector(".cp"))return;
  var codeEl=rc.querySelector(".code b");
  var rcode=codeEl?String(codeEl.textContent||"").trim().toUpperCase():"";
  var rm=rcode?BYCODE[rcode]:null;
  if(rm&&rm.p!=null){
   var ui=unitInfo(rm);
   var cp=document.createElement("div");cp.className="cp";
   cp.innerHTML='<div class="cp-main"><b dir="ltr">'+esc(fmt(rm.p))+'</b><i>'+esc(ui.note)+'</i></div>';
   cb.appendChild(cp);
  }
 });
}
function showWarn(gs){
 try{if(document.getElementById("g-ov"))return;
  var ov=document.createElement("div");ov.id="g-ov";ov.className="g-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
  var chips=gs.map(function(g){var s=g.st;return '<div class="g-chip'+(s.done?' done':'')+'"><b>'+esc(label(g.key))+'</b><span>'+esc(s.text)+'</span><div class="cg-bar"><i style="width:'+s.pct+'%"></i></div></div>'}).join("");
  var closeW=function(){ov.remove();document.removeEventListener("keydown",onEsc)};
  var onEsc=function(ev){if(ev.key==="Escape")closeW()};
  ov.innerHTML='<div class="g-sheet"><button type="button" class="g-x" aria-label="إغلاق">×</button><div class="g-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5v4.2M12 16.6v.1"/></svg></div><p class="g-k">تنبيه ذكي للطلب</p><h2 class="g-h">كل مصنع كرتونة لحالها</h2><p class="g-p">اخترت موديلات من أكثر من مصنع — في السلة بتشوف تقدّم كل مصنع لحاله وتقدر تكمل الناقص بضغطة.</p><div class="g-chips">'+chips+'</div><div class="g-acts"><a class="g-go" href="'+BASE+'cart.html">اعرض السلة</a><button type="button" class="g-ok" id="g-ok">كمّل تصفّح</button></div><p class="g-note">بتقدر تكمّل الناقص من نفس المصنع أو تبعت طلبك متل ما هو.</p></div>';
  document.body.appendChild(ov);
  document.addEventListener("keydown",onEsc);
  ov.addEventListener("click",function(e){if(e.target===ov||e.target.id==="g-ok"||(e.target.closest&&e.target.closest(".g-x")))closeW()});
 }catch(e){}
}
function cartItems(){
 var a=[];try{a=JSON.parse(localStorage.getItem(CKEY)||"[]")||[]}catch(e){a=[]}
 if(!Array.isArray(a))a=[];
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
var catP=null;
function loadCat(){
 if(catP)return catP;
 catP=Promise.all([
  getJSON(BASE+"data/catalog.json"),
  getJSON(BASE+"data/prices.json").catch(function(){return null}),
  getJSON(BASE+"data/mn.json").catch(function(){return null})
 ]).then(function(r){
  var cat=r[0],pr=r[1],mn=r[2];
  if(cat&&pr){
   var U=pr.units||[],P=pr.p||{},SZ=pr.sizes||{};
   (cat.models||[]).forEach(function(m){
    var a=P[String(m.c||"").toUpperCase()];
    if(a){if(a[0])m.p=a[0];if(a[1])m.u=U[a[1]-1]||"للقطعة";if(a[2])m.n=a[2];if(a[3])m.pk=a[3]}
    if(SZ[m.c])m.sizes=SZ[m.c];
    if(m.g)m.g=fixName(m.g);
   });
   (cat.cats||[]).forEach(function(c){if(c.groups)c.groups=c.groups.map(fixName);if(c.sub)c.sub=String(c.sub).replace("جرابات","جوارب")});
  }
  if(cat&&mn&&mn.models){mn.models.forEach(function(m){m.g=fixName(m.g);if(!cat.models.some(function(x){return x.id===m.id}))cat.models.push(m)})}
  if(cat&&cat.models){BYID={};BYCODE={};MODELS=[];cat.models.forEach(function(m){if(m.off)return;BYID[m.id]=m;BYCODE[String(m.c).toUpperCase()]=m;MODELS.push(m)})}
  if(cat&&cat.cats){CATS={};cat.cats.forEach(function(c){CATS[c.key]=c})}
  return cat;
 }).catch(function(){return null});
 return catP;
}
function calcHTML(gs,it){
 if(!gs.length)return "";
 var totPcs=0,totAmt=0,unknown=false,allReady=true,rows=[];
 gs.forEach(function(g){
  if(!g.st.done&&!g.st.mid)allReady=false;
  var amt=0,has=true;
  g.items.forEach(function(x){var lt=lineTotal(x.m,x.q);if(lt==null){unknown=true;has=false}else amt+=lt});
  totPcs+=g.pcs;totAmt+=amt;
  rows.push('<div class="cc-row"><span class="cc-row-l"><span class="cc-dot'+(g.st.done?' ok':(g.st.mid?' mid':''))+'"></span><span class="cc-rl">'+esc(label(g.key))+' · '+g.pcs+' قطعة</span></span><b class="cc-row-r" dir="ltr">'+(has?fmt(amt):'عالواتساب')+'</b></div>');
 });
 return '<div class="cc-card">'+
  '<div class="cc-h"><b>ملخص الطلب</b><span class="cc-badge'+(allReady?' ok':'')+'">'+(allReady?'✓ جاهز للطلب':'قيد التجميع')+'</span></div>'+
  '<div class="cc-kpis">'+
   '<div class="cc-kpi"><b>'+it.length+'</b><span>موديل</span></div>'+
   '<div class="cc-kpi"><b>'+totPcs+'</b><span>قطعة</span></div>'+
   '<div class="cc-kpi"><b>'+gs.length+'</b><span>'+(gs.length===1?'مصنع':'مصانع')+'</span></div>'+
  '</div>'+
  '<div class="cc-rows">'+rows.join("")+'</div>'+
  '<div class="cc-total"><span>الإجمالي التقديري'+(unknown?" (للمسعّر)":"")+'</span><b dir="ltr">'+fmt(totAmt)+'</b></div>'+
  '<p class="cc-note">بلا شحن · الأسعار بالدولار وقابلة للتغيير</p>'+
  '<p class="cc-note cc-est">الكرتونة تقديرية: تقريباً من '+RANGE.min+' إلى '+RANGE.max+' قطعة — يزيد أو ينقص حسب القطعة.</p>'+
  (unknown?'<p class="cc-note">في موديلات سعرها عالواتساب — منحدده معك بالرد.</p>':"")+'</div>';
}
function suggestHTML(gs,it){
 var inCart={};it.forEach(function(x){inCart[x.id]=1});
 var out="";
 gs.forEach(function(g){
  if(g.st.done)return;
  var needMin=Math.max(1,RANGE.min-g.pcs);
  var cands=MODELS.filter(function(m){return m.p!=null&&m.img&&m.img.length&&!inCart[m.id]&&gKey(m.c,m.id)===g.key});
  cands.sort(function(a,b){var ia=MW.indexOf(a.c),ib=MW.indexOf(b.c);if(ia<0)ia=99;if(ib<0)ib=99;if(ia!==ib)return ia-ib;return String(a.c).localeCompare(String(b.c),"en",{numeric:true})});
  cands=cands.slice(0,3);if(!cands.length)return;
  out+='<section class="cs-sec"><div class="cs-head"><div><span class="cs-kicker">اقتراحات ذكية</span><h3>أكمل الكرتونة — '+esc(label(g.key))+'</h3></div></div><p class="cs-sub">ناقص من '+(RANGE.min-g.pcs)+' إلى '+(RANGE.max-g.pcs)+' قطعة تقريباً — اقتراحات من نفس المصنع (العدد تقديري)</p>';
  cands.forEach(function(m,idx){
   var pps=seriPcs(m),n=units(m),q=Math.max(1,Math.ceil(needMin/pps)),ui=unitInfo(m);
   var pl=fmt(m.p)+" "+ui.note+(n>1?" · السيري ("+Math.round(n*pk(m))+" قطعة) "+fmt(m.p*n):"");
   out+='<div class="cs-row"><a class="cs-th" href="'+mUrl(m)+'"><img src="'+esc((m.img||[])[0]||"")+'" alt="" width="70" height="88" loading="lazy"></a><div class="cs-info"><a class="cs-name" href="'+mUrl(m)+'">كود '+esc(m.c)+' · '+esc(m.g||"")+'</a><span class="cs-price">'+esc(pl)+'</span><span class="cs-g">'+esc(label(g.key))+'</span><div class="cs-btns">'+(idx===0?'<button type="button" class="cs-add cs-pri" data-id="'+esc(m.id)+'" data-q="'+q+'">كمّل الناقص (+'+q+' سيري)</button>':"")+'<button type="button" class="cs-add" data-id="'+esc(m.id)+'" data-q="1">+ سيري ('+pps+' قطعة)</button></div></div></div>';
  });
  out+="</section>";
 });
 return out;
}
function mwHTML(gs,it){
 gs=gs||[];it=it||[];
 var inCart={};it.forEach(function(x){inCart[x.id]=1});
 var cartKeys={};gs.forEach(function(g){cartKeys[g.key]=1});
 var picks=[],seen={},heading="الأكثر طلباً في الكتالوج";
 if(gs.length===1)heading="الأكثر طلباً من نفس المصنع ("+label(gs[0].key)+")";
 else if(gs.length>1)heading="الأكثر طلباً من نفس مصانع سلتك";
 if(gs.length){
  var same=MODELS.filter(function(m){return !inCart[m.id]&&m.img&&m.img.length&&cartKeys[gKey(m.c,m.id)]});
  same.sort(function(a,b){
   var ia=MW.indexOf(a.c),ib=MW.indexOf(b.c);
   if(ia<0)ia=99;if(ib<0)ib=99;
   if(ia!==ib)return ia-ib;
   var pa=a.p!=null?0:1,pb=b.p!=null?0:1;
   if(pa!==pb)return pa-pb;
   return String(a.c).localeCompare(String(b.c),"en",{numeric:true});
  });
  same.slice(0,4).forEach(function(m){seen[m.id]=1;picks.push(m)});
 }
 if(picks.length<4){
  MW.forEach(function(code){
   if(picks.length>=4)return;
   var m=BYCODE[code.toUpperCase()];
   if(m&&!inCart[m.id]&&!seen[m.id]&&m.img&&m.img.length){seen[m.id]=1;picks.push(m)}
  });
 }
 if(!picks.length)return "";
 var cards=picks.map(function(m){
  var ui=unitInfo(m),pr=m.p!=null?(fmt(m.p)+" "+ui.note):"السعر عالواتساب";
  return '<article class="cs-mwc">'+
   '<a class="cs-mwc-ph" href="'+mUrl(m)+'" aria-label="كود '+esc(m.c)+'"><img src="'+esc((m.img||[])[0]||"")+'" alt="" width="120" height="160" loading="lazy"></a>'+
   '<a class="cs-mwc-c" href="'+mUrl(m)+'" dir="ltr">'+esc(m.c)+'</a>'+
   '<b class="cs-mwc-p">'+esc(pr)+'</b>'+
   '<button type="button" class="cs-add cs-mw-add" data-id="'+esc(m.id)+'" data-q="1">+ أضف للسلة</button>'+
  '</article>';
 }).join("");
 return '<section class="cs-mw"><div class="cs-mw-head"><h3>'+esc(heading)+'</h3><span class="cs-mw-sub">إضافة سريعة بنقرة</span></div><div class="cs-mwg">'+cards+'</div></section>';
}
function initCart(){
 var box=document.getElementById("cart-list");if(!box)return;
 var calcHost=document.getElementById("cart-calc"),sugHost=document.getElementById("cart-suggest");
 var wrap=box.closest?box.closest(".cart-box"):null;if(!wrap)wrap=box.parentNode;
 var extra=null;
 if(!calcHost&&!sugHost){
  extra=document.getElementById("cart-extra");
  if(!extra){extra=document.createElement("div");extra.id="cart-extra";if(wrap&&wrap.insertAdjacentElement)wrap.insertAdjacentElement("afterend",extra);else box.parentNode.appendChild(extra)}
 }
 function fireCart(){try{window.dispatchEvent(new Event("dg:cart"))}catch(e){}}
 function headerCount(n){
  document.querySelectorAll(".cart-n").forEach(function(e){e.textContent=n?String(n):"";e.hidden=!n});
  var cc=document.getElementById("cart-count");if(cc)cc.textContent=n?String(n):"";
  var tools=document.getElementById("cart-tools");if(tools)tools.hidden=!n;
 }
 function setExtras(gs,it){
  if(calcHost)calcHost.innerHTML=gs.length?calcHTML(gs,it):"";
  if(sugHost)sugHost.innerHTML=(gs.length?suggestHTML(gs,it):"")+mwHTML(gs,it);
  if(extra)extra.innerHTML=(gs.length?calcHTML(gs,it)+suggestHTML(gs,it):"")+mwHTML(gs,it);
 }
 function emptyHTML(){
  return '<li class="cart-empty-box"><span class="ce-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/></svg></span><b>السلة فاضية حالياً</b><p>تصفّح الموديلات واضغط «أضف للسلة» لتجمع طلبيتك وتحسب الكرتونة والمبلغ الإجمالي تلقائياً.</p><a class="btn-gold" href="all.html">تصفّح كل المنتجات</a><div class="ce-links"><a href="women.html">بيجامات نسائية</a><a href="shorts.html">أطقم ستان</a><a href="lingerie.html">لانجري</a></div></li>';
 }
 function rowHTML(x){
  var m=x.m||{},im=(m.img||[])[0]||"",lt=lineTotal(m,x.q),href=mUrl(m);
  return '<li class="cart-row" data-id="'+esc(x.id)+'">'+
   '<a class="cart-th" href="'+esc(href)+'" aria-label="كود '+esc(x.c)+'">'+(im?'<img src="'+esc(im)+'" alt="" width="68" height="86" loading="lazy">':'<span class="cart-noimg"></span>')+'</a>'+
   '<div class="cart-info">'+
    '<div class="cart-top"><a class="cart-code" href="'+esc(href)+'" dir="ltr">'+esc(x.c)+'</a><span class="cart-cat">'+esc(x.k)+'</span></div>'+
    '<div class="cart-pcs"><span class="cp-chip">'+pcsTxt(pieces(m,x.q))+'</span>'+(lt!=null?'<b class="cp-tot" dir="ltr">'+esc(fmt(lt))+'</b>':'<span class="cp-ask">السعر عالواتساب</span>')+'</div>'+
    '<div class="cart-qrow"><div class="cart-stepper"><button type="button" class="cq-btn" data-step="-1" aria-label="نقص سيري">−</button><input type="number" inputmode="numeric" min="1" max="99" value="'+x.q+'" data-f="q" aria-label="كم سيري للكود '+esc(x.c)+'"><button type="button" class="cq-btn" data-step="1" aria-label="زيادة سيري">+</button></div><span class="cq-u">سيري</span></div>'+
   '</div>'+
   '<button type="button" class="cart-rm" aria-label="شيل الكود '+esc(x.c)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button>'+
   '<input class="cart-n2" type="text" maxlength="80" placeholder="ملاحظة لهذا الموديل (لون، مقاس…)" aria-label="ملاحظة للكود '+esc(x.c)+' (اختياري)" value="'+esc(x.n||"")+'" data-f="n"></li>';
 }
 function updateProgress(){
  var it=cartItems(),gs=groupsOf(it),gm={};gs.forEach(function(g){gm[g.key]=g});
  Array.prototype.forEach.call(box.querySelectorAll(".cart-group"),function(el){
   var g=gm[el.getAttribute("data-g")];if(!g)return;var s=g.st;
   el.classList.toggle("done",s.done);el.classList.toggle("mid",!!s.mid);
   var tg=el.querySelector(".cg-tag");if(tg)tg.innerHTML=labelHTML(g.key);
   var ss=el.querySelector(".cg-stat");if(ss)ss.textContent=s.text;
   var bar=el.querySelector(".cg-bar");if(bar){bar.setAttribute("aria-valuenow",String(Math.min(g.pcs,RANGE.max)));bar.setAttribute("aria-label",label(g.key)+" — "+s.text);var i=bar.querySelector("i");if(i)i.style.width=s.pct+"%"}
  });
  Array.prototype.forEach.call(box.querySelectorAll(".cart-row"),function(r){
   var m=BYID[r.getAttribute("data-id")]||{},qin=r.querySelector('input[data-f="q"]'),q=qin?Math.max(1,Math.min(99,parseInt(qin.value,10)||1)):1;
   var pe=r.querySelector(".cart-pcs"),lt=lineTotal(m,q);if(pe)pe.innerHTML='<span class="cp-chip">'+pcsTxt(pieces(m,q))+'</span>'+(lt!=null?'<b class="cp-tot" dir="ltr">'+esc(fmt(lt))+'</b>':'<span class="cp-ask">السعر عالواتساب</span>');
  });
  setExtras(gs,it);
  headerCount(it.length);
 }
 var lastSig="";
 function rebuild(force){
  if(!Object.keys(BYID).length)return;
  var it=cartItems();
  var sig=it.map(function(x){return x.id+":"+x.q+":"+x.n}).join("|");
  if(!force&&sig===lastSig&&box.querySelector(".cart-group,.cart-empty-box"))return;
  lastSig=sig;
  if(!it.length){
   box.innerHTML=emptyHTML();
   setExtras([],[]);
   headerCount(0);
   return;
  }
  var gs=groupsOf(it),h="";
  if(gs.length>1)h+='<li class="cart-gwarn"><svg class="ic ic-s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5v4.2M12 16.6v.1"/></svg><span>كل مصنع كرتونة لحالها · بلا خلط بين المصانع</span></li>';
  gs.forEach(function(g){var s=g.st;
   h+='<li class="cart-group'+(s.done?' done':'')+(s.mid?' mid':'')+'" data-g="'+esc(g.key)+'">'+
    '<div class="cg-head"><span class="cg-tag">'+labelHTML(g.key)+'</span><span class="cg-stat">'+esc(s.text)+'</span></div>'+
    '<div class="cg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+RANGE.max+'" aria-valuenow="'+Math.min(g.pcs,RANGE.max)+'" aria-label="'+esc(label(g.key)+" — "+s.text)+'"><i style="width:'+s.pct+'%"></i></div>'+
    '<ul class="cg-rows">'+g.items.map(rowHTML).join("")+'</ul></li>';
  });
  box.innerHTML=h;
  setExtras(gs,it);
  headerCount(it.length);
 }
 var bindAdd=function(container){
  if(!container)return;
  container.addEventListener("click",function(e){
   var b=e.target&&e.target.closest&&e.target.closest(".cs-add");if(!b)return;e.preventDefault();
   var id=b.getAttribute("data-id"),q=Math.max(1,parseInt(b.getAttribute("data-q"),10)||1);
   var a=[];try{a=JSON.parse(localStorage.getItem(CKEY)||"[]")||[]}catch(e2){a=[]}
   if(!Array.isArray(a))a=[];
   var hit=null;a.forEach(function(x){if(x&&x.id===id)hit=x});
   if(hit)hit.q=Math.min(99,(hit.q||1)+q);else a.push({id:id,q:q});
   try{localStorage.setItem(CKEY,JSON.stringify(a))}catch(e3){}
   rebuild(true);fireCart();
  });
 };
 var qB=document.getElementById("cart-quote");
 if(qB&&!qB.dataset.dgWired){qB.dataset.dgWired="1";qB.addEventListener("click",function(){
  try{
   var b={};try{b=JSON.parse(localStorage.getItem("dt_buyer_v2")||"{}")||{}}catch(e){}
   var gv=function(id){var x=document.getElementById(id);return x?String(x.value||"").trim():""};
   if(gv("o-name"))b.name=gv("o-name");if(gv("o-phone"))b.phone=gv("o-phone");if(gv("o-email"))b.email=gv("o-email");
   if(gv("o-country"))b.country=gv("o-country");if(gv("o-city"))b.city=gv("o-city");if(gv("o-note"))b.note=gv("o-note");
   try{localStorage.setItem("dt_buyer_v2",JSON.stringify(b))}catch(e){}
  }catch(e){}
  location.href=BASE+"quote.html?auto=1";
 })}
 var prB=document.getElementById("cart-print");
 if(prB&&!prB.dataset.dgWired){prB.dataset.dgWired="1";prB.addEventListener("click",function(){try{window.print()}catch(e){}})}
 bindAdd(sugHost);bindAdd(extra);
 box.addEventListener("click",function(e){
  var sb=e.target&&e.target.closest&&e.target.closest(".cq-btn");
  if(sb){
   var r=sb.closest(".cart-row"),inp=r&&r.querySelector('input[data-f="q"]');if(!r||!inp)return;
   var step=parseInt(sb.getAttribute("data-step"),10)||0;
   var nq=Math.max(1,Math.min(99,(parseInt(inp.value,10)||1)+step));
   inp.value=String(nq);
   var a=[];try{a=JSON.parse(localStorage.getItem(CKEY)||"[]")||[]}catch(e2){a=[]}
   if(Array.isArray(a)){a.forEach(function(x){if(x&&x.id===r.getAttribute("data-id"))x.q=nq});try{localStorage.setItem(CKEY,JSON.stringify(a))}catch(e3){}}
   lastSig=cartItems().map(function(x){return x.id+":"+x.q+":"+x.n}).join("|");
   updateProgress();fireCart();
   return;
  }
  var b=e.target&&e.target.closest&&e.target.closest(".cart-rm");
  if(b){
   var r2=b.closest(".cart-row");
   if(r2){
    var id2=r2.getAttribute("data-id");
    var a2=[];try{a2=JSON.parse(localStorage.getItem(CKEY)||"[]")||[]}catch(e4){a2=[]}
    if(Array.isArray(a2)){a2=a2.filter(function(x){return x&&x.id!==id2});try{localStorage.setItem(CKEY,JSON.stringify(a2))}catch(e5){}}
   }
   setTimeout(function(){rebuild(true);fireCart()},0);
  }
 });
 box.addEventListener("input",function(e){
  var t=e.target;if(t&&t.getAttribute("data-f")==="q"){
   setTimeout(function(){updateProgress();fireCart()},0);
  }
 });
 window.addEventListener("dg:cart",function(){if(Object.keys(BYID).length)rebuild(false)});
 rebuild(true);setTimeout(function(){rebuild(false)},400);
 try{new MutationObserver(function(){if(!box.querySelector(".cart-group,.cart-empty-box")&&cartItems().length)setTimeout(function(){rebuild(true)},30)}).observe(box,{childList:true})}catch(e){}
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
  (cart||model)?loadCat():Promise.resolve(null),
  getJSON(BASE+"data/groups.json").catch(function(){return null})
 ]).then(function(r){
  buildMap(r[1]||{carton:{min:50,max:80,note:RANGE.note}});
  if(model){enhanceModel();var n=0;var iv=setInterval(function(){enhanceModel();if(++n>=8)clearInterval(iv)},350);}
  if(cart)initCart();
  initWarn();
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* Dressingo — engage.js: إرجاع الزوار (نافذة المغادرة، حفظ السلة/المفضلة واسترجاعها، تثبيت التطبيق، Meta Pixel، نموذج الكتالوج). */
(function(){try{
if(window.__dgEngLoaded)return;window.__dgEngLoaded=1;
var cs=document.currentScript, base=(cs&&cs.src)?cs.src.replace(/[^\/]*$/,''):'/dressingo/';
var s=document.createElement('script');s.src=base+'engage.js?v=20';s.async=true;
(document.head||document.documentElement).appendChild(s);
}catch(e){}})();
