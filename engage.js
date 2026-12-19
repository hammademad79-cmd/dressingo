/* Dressingo — engage.js (19 Dec 2026): إرجاع الزوار
   (1) نافذة مغادرة (exit-intent) بزر واتساب برسالة جاهزة فيها السلة/الموديلات اللي شافها
   (2) حفظ السلة والمفضلة بالمتصفح + شريط «رجّع سلتك آخر زيارة»
   (3) دعوة «ثبّت الموقع على شاشة التلفون» (PWA) بعد 3 صفحات
   (4) Meta Pixel hook — يشتغل أول ما ينحط الـID بـ data/pixel.json
   (5) نموذج «ابعثلي الكتالوج/الأسعار عالواتساب» بالصفحة الرئيسية
   بينحمّل من track.js بكل الصفحات — بلا تعديل صفحات HTML.
   معاينة سريعة لأي فكرة: زيد بالرابط ?dg_preview=exit أو restore أو pwa أو all */
(function(){
"use strict";
if(window.__dgEng)return;window.__dgEng=1;
var ME=document.currentScript;
var BASE=(ME&&ME.src)?ME.src.replace(/[^\/]*$/,''):'/dressingo/';
var WA="905334491040";
var LS=window.localStorage,SS=window.sessionStorage;
var PREVIEW="";try{PREVIEW=(new URLSearchParams(location.search).get("dg_preview")||"").toLowerCase()}catch(e){}
function pv(n){return PREVIEW==="all"||PREVIEW.indexOf(n)>=0}
function now(){return Date.now()}
function gt(k,d){try{var v=LS.getItem(k);return v==null?d:v}catch(e){return d}}
function st(k,v){try{LS.setItem(k,v)}catch(e){}}
function gs(k,d){try{var v=SS.getItem(k);return v==null?d:v}catch(e){return d}}
function ss(k,v){try{SS.setItem(k,v)}catch(e){}}
function jp(s,d){try{var v=JSON.parse(s);return v==null?d:v}catch(e){return d}}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function cart(){var a=jp(gt("dt_cart_v1","[]"),[]);if(!Array.isArray(a))a=[];return a.filter(function(x){return x&&x.id})}
function cartSet(a){st("dt_cart_v1",JSON.stringify(a))}
function favs(){var a=jp(gt("dt_fav_v1","[]"),[]);if(!Array.isArray(a))a=[];return a.filter(function(x){return x&&x.id})}
function favSet(a){st("dt_fav_v1",JSON.stringify(a.slice(0,100)))}
function viewed(){var a=jp(gt("dt_viewed_v1","[]"),[]);if(!Array.isArray(a))a=[];return a.filter(function(x){return x&&x.c})}
function viewedSet(a){st("dt_viewed_v1",JSON.stringify(a.slice(0,12)))}
function buyer(){var b=jp(gt("dt_buyer_v1","{}"),{});return (b&&typeof b==="object")?b:{}}
function buyerSet(patch){var b=buyer();for(var k in patch){if(Object.prototype.hasOwnProperty.call(patch,k))b[k]=patch[k]}st("dt_buyer_v1",JSON.stringify(b))}
function codeOf(x){var c=x.c||x.code;if(c)return String(c);return String(x.id||"").replace(/^(w|m|l|s|x|u|cm)-/i,"")}
function isCartPage(){return /\/cart\.html$/i.test(location.pathname)}
function isShopPage(){return !!(document.getElementById("grid")||document.getElementById("model-page")||document.getElementById("mp-body")||document.getElementById("new-rail")||(document.getElementById("cats")&&document.querySelector(".hero")))}
function ser(n){n=Math.max(1,parseInt(n,10)||1);return n===1?"سيري واحد":n===2?"سيريين":n+" سيري"}
function waLink(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
function toast(msg){
 try{
  var old=document.getElementById("dgToast");if(old)old.parentNode.removeChild(old);
  var d=document.createElement("div");d.id="dgToast";d.className="dg-toast";d.setAttribute("role","status");d.textContent=msg;
  (document.body||document.documentElement).appendChild(d);
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},4200);
 }catch(e){}
}

/* ---------- CSS (محقون، زي أسلوب الموقع) ---------- */
function injectCss(){
 if(document.getElementById("dg-eng-css"))return;
 var css=[
 ".dg-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:99990;background:rgba(11,11,11,.55);display:flex;align-items:flex-end;justify-content:center;padding:0}",
 "@media(min-width:640px){.dg-ov{align-items:center;padding:20px}}",
 ".dg-ov[hidden]{display:none!important}",
 ".dg-pop{position:relative;background:#fff;color:#1b1915;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:22px 18px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -8px 40px rgba(0,0,0,.35);max-height:88vh;overflow:auto;font-family:Tajawal,'Segoe UI',Tahoma,Arial,sans-serif;text-align:start}",
 "@media(min-width:640px){.dg-pop{border-radius:20px;padding:24px}}",
 ".dg-pop h2{margin:0 0 6px;font-size:21px;line-height:1.4;padding-inline-end:44px;color:#1b1915;letter-spacing:0}",
 ".dg-pop p{margin:0 0 12px;color:#3d382f;font-size:15px;line-height:1.7}",
 ".dg-close{position:absolute;top:10px;inset-inline-end:10px;width:40px;height:40px;border-radius:50%;border:0;background:#f3ece0;color:#1b1915;font-size:24px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 0 3px}",
 ".dg-plist{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:6px}",
 ".dg-plist li{display:flex;gap:8px;align-items:center;justify-content:space-between;background:#faf6ee;border:1px solid #e7dfd0;border-radius:10px;padding:8px 12px;font-size:15px;line-height:1.4}",
 ".dg-plist b{font-size:16px;color:#1b1915}",
 ".dg-plist small{color:#6b6458;font-size:13px}",
 ".dg-pop-act{display:flex;flex-direction:column;gap:8px;margin-top:6px}",
 ".dg-pop-act .btn-wa,.dg-pop-act .btn-ghost{width:100%}",
 ".dg-pop-more{font-size:13px;color:#6b6458;text-align:center;margin:2px 0 0}",
 ".dg-rest{background:#fff8e8;border-bottom:1px solid #e6cf92;color:#1b1915}",
 ".dg-rest-in{max-width:1200px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-family:Tajawal,'Segoe UI',Tahoma,Arial,sans-serif;font-size:15px;line-height:1.5}",
 ".dg-rest p{margin:0;flex:1 1 200px;font-weight:700}",
 ".dg-rest small{display:block;color:#6b6458;font-size:13px;font-weight:500}",
 ".dg-rest .btn-dark{min-height:40px;padding:8px 16px;font-size:14px;flex:none}",
 ".dg-rest .dg-x{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:#3d382f}",
 ".fav-btn{flex:none;margin-inline-start:auto;width:32px;height:32px;min-width:32px;min-height:32px;border-radius:50%;border:1.5px solid #e7dfd0;background:#fff;color:#6b6458;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;line-height:1}",
 ".fav-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}",
 ".fav-btn[aria-pressed='true']{color:#b3261e;border-color:#e8b4ae;background:#fdecea}",
 ".fav-btn[aria-pressed='true'] svg{fill:currentColor}",
 ".mp-act .fav-btn{width:50px;height:50px;min-width:50px;min-height:50px;margin-inline-start:0}",
 ".top-fav{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:44px;min-height:44px;padding:0 10px;border:1.5px solid #d4af6a;border-radius:999px;color:#e6c98c;text-decoration:none;font-weight:800;font-size:15px;box-sizing:border-box}",
 ".top-fav .hf{width:18px;height:18px;fill:currentColor}",
 ".top-fav b{position:absolute;top:-5px;inset-inline-end:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:999px;background:#d4af6a;color:#111;font-size:11px;font-weight:800;line-height:18px;text-align:center}",
 ".top-fav[hidden]{display:none!important}",
 "@media(max-width:759px){.top-fav{padding:0;width:40px;min-width:40px;min-height:40px;height:40px}}",
 ".dg-favlist{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px;max-height:48vh;overflow:auto}",
 ".dg-favlist li{display:flex;gap:8px;align-items:center;border:1px solid #e7dfd0;border-radius:12px;padding:8px 10px;background:#fff}",
 ".dg-favlist .dg-fi{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1.35}",
 ".dg-favlist .dg-fi a{color:#1b1915;text-decoration:none;font-weight:700;font-size:16px}",
 ".dg-favlist .dg-fi small{color:#6b6458;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
 ".dg-favlist .dg-fa{flex:none;min-height:38px;padding:6px 10px;border-radius:10px;border:1.5px solid #1b1915;background:#1b1915;color:#fff;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}",
 ".dg-favlist .dg-fr{flex:none;width:38px;height:38px;border-radius:50%;border:1.5px solid #e7dfd0;background:#fff;color:#1b1915;font-size:20px;cursor:pointer;line-height:1;padding:0}",
 ".dg-fav-empty{color:#6b6458;font-size:15px;padding:8px 0}",
 ".dg-favact{display:flex;flex-direction:column;gap:8px}",
 ".dg-pwa{position:fixed;inset-inline-start:12px;bottom:16px;z-index:99960;display:none;align-items:center;gap:8px;background:#151515;color:#e6c98c;border:1px solid #c9a86a;border-radius:999px;padding:8px 10px 8px 14px;font:700 13px/1.3 Tajawal,'Segoe UI',Tahoma,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer;max-width:calc(100vw - 24px)}",
 ".dg-pwa.on{display:inline-flex}",
 ".dg-pwa svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
 ".dg-pwa .dg-pwa-x{flex:none;width:26px;height:26px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#cfc6b5;font-size:16px;line-height:1;cursor:pointer;padding:0}",
 ".dg-pwa.up{bottom:84px}",
 ".dg-cats{max-width:1200px;margin:0 auto;padding:40px 16px 8px;font-family:Tajawal,'Segoe UI',Tahoma,Arial,sans-serif}",
 ".dg-cats .dg-cbox{background:#fff;border:1px solid #e7dfd0;border-radius:16px;padding:20px;box-shadow:0 1px 2px rgba(27,25,21,.05),0 2px 8px rgba(27,25,21,.05)}",
 ".dg-cats h2{font-size:clamp(22px,5vw,28px);margin:0 0 6px;display:flex;align-items:center;gap:10px;line-height:1.35;color:#1b1915;font-weight:800;letter-spacing:0}",
 ".dg-cats h2::before{content:'';width:6px;height:.95em;border-radius:3px;background:#d4af6a;flex:none}",
 ".dg-cats p{margin:0 0 14px;color:#6b6458;font-size:15px;line-height:1.7}",
 ".dg-cform{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}",
 ".dg-cform label{flex:1 1 170px;min-width:0;display:flex;flex-direction:column;gap:4px;font-size:13px;color:#6b6458;font-weight:700}",
 ".dg-cform label>span{display:block;font-size:13px;color:#6b6458;font-weight:700}",
 ".dg-cform input,.dg-cform select{font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid #d8cdb6;border-radius:10px;min-height:46px;background:#fff;color:#1b1915;width:100%;box-sizing:border-box}",
 ".dg-cform .btn-wa{flex:1 1 240px;min-height:48px}",
 ".dg-cform .dg-cnote{flex:1 0 100%;margin:0;font-size:13px;color:#6b6458}",
 ".dg-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#111;color:#d4af37;padding:10px 16px;border-radius:10px;z-index:99999;font:14px/1.4 Tajawal,system-ui,sans-serif;max-width:90vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}"
 ].join("\n");
 var s=document.createElement("style");s.id="dg-eng-css";s.textContent=css;
 (document.head||document.documentElement).appendChild(s);
}

/* ---------- رقم واتساب من site.json (لو تغيّر) ---------- */
function initSiteData(){
 try{
  fetch(BASE+"data/site.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).then(function(j){
   if(j&&/^\d{8,15}$/.test(String(j.wa||""))){WA=String(j.wa);var b=document.getElementById("dgCatWa");if(b)updCatLink()}
  }).catch(function(){});
 }catch(e){}
}

/* ---------- رسائل واتساب الجاهزة ---------- */
function cartMsg(){
 var a=cart(),t="مرحباً Dressingo 👋\nبدي أبعتلك سلتي من الموقع:\n\n",n=0;
 a.forEach(function(x,i){var q=Math.max(1,parseInt(x.q,10)||1);n+=q;
  t+=(i+1)+") كود "+codeOf(x)+" × "+ser(q)+(x.k?" ("+x.k+")":"")+"\n"});
 t+="\nالمجموع: "+ser(n)+" من "+a.length+" موديل";
 var b=buyer(),info="";
 if(b.shop)info+="\nاسم المحل: "+b.shop;
 var co=b.co==="__o"?(b.co2||""):(b.co||"");
 if(co)info+="\nالبلد: "+co;
 if(info)t+="\n"+info;
 return t;
}
function viewedMsg(){
 var v=viewed(),t="مرحباً Dressingo 👋\nشفت هالموديلات عالموقع وحابب أسعارها بالجملة:\n\n";
 v.slice(0,8).forEach(function(x,i){t+=(i+1)+") كود "+x.c+(x.k?" ("+x.k+")":"")+"\n"});
 return t;
}

/* ---------- (4) Meta Pixel — يشتغل بس لما يكون في ID بـ data/pixel.json ---------- */
var PX=false,PXQ=[];
function px(ev,params){try{if(PX&&window.fbq){window.fbq("track",ev,params||{})}else if(!PX&&PXQ.length<40){PXQ.push([ev,params||{}])}}catch(e){}}
function initPixel(){
 try{
  fetch(BASE+"data/pixel.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).then(function(j){
   var id=j&&String(j.id||"").trim();
   if(!id||!/^\d{10,20}$/.test(id))return;
   if(window.fbq&&window.fbq.loaded){PX=true;return}
   (function(f,b,e,v){if(f.fbq)return;var n=f.fbq=function(){if(n.callMethod)n.callMethod.apply(n,arguments);else n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];var t=b.createElement(e);t.async=!0;t.src=v;var s=b.getElementsByTagName(e)[0];if(s&&s.parentNode)s.parentNode.insertBefore(t,s);else (b.head||b.documentElement).appendChild(t)})(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
   window.fbq("init",id);window.fbq("track","PageView");PX=true;
   var q=PXQ;PXQ=[];for(var i=0;i<q.length;i++){try{window.fbq("track",q[i][0],q[i][1])}catch(e){}}
  }).catch(function(){});
 }catch(e){}
}
function initPixelEvents(){
 document.addEventListener("click",function(e){
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest('a[href*="wa.me"]'))px("Contact");
  var c=t.closest(".cart-add");
  if(c)setTimeout(function(){if(c.getAttribute("aria-pressed")==="true")px("AddToCart",{content_ids:[c.getAttribute("data-code")||""],content_type:"product"})},80);
 },true);
}

/* ---------- (2) المفضلة — قلوب على الكروت + لوحة المفضلة ---------- */
var HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.4-4.3-7.4-9.8a4.2 4.2 0 0 1 7.4-2.7 4.2 4.2 0 0 1 7.4 2.7c0 5.5-7.4 9.8-7.4 9.8Z"/></svg>';
function favHas(id){return favs().some(function(f){return f.id===id})}
function syncFavUI(){
 var f=favs(),ids={};f.forEach(function(x){ids[x.id]=1});
 Array.prototype.forEach.call(document.querySelectorAll(".fav-btn"),function(b){
  var on=!!ids[b.getAttribute("data-fid")];
  b.setAttribute("aria-pressed",on?"true":"false");
  b.setAttribute("aria-label",on?"شيل من المفضلة":"أضف للمفضلة");
 });
 Array.prototype.forEach.call(document.querySelectorAll(".dg-topfav"),function(a){
  a.hidden=!f.length;var n=a.querySelector(".fav-n");if(n){n.textContent=String(f.length);n.hidden=!f.length}
 });
 var fs=document.getElementById("dgFavSheet");
 if(fs&&!fs.hidden)renderFavSheet();
}
function injectFavBtns(){
 var cards=document.querySelectorAll(".card[data-code],.card");
 Array.prototype.forEach.call(cards,function(card){
  if(card.querySelector(".fav-btn"))return;
  var add=card.querySelector(".cart-add[data-id]");
  var host=card.querySelector(".cb .code")||card.querySelector(".cb")||card.querySelector(".ph");
  if(!add||!host)return;
  var code=add.getAttribute("data-code")||card.getAttribute("data-code")||"";
  if(!code||!add.getAttribute("data-id"))return;
  var b=document.createElement("button");
  b.type="button";b.className="fav-btn";b.innerHTML=HEART;
  b.setAttribute("data-fid",add.getAttribute("data-id"));
  b.setAttribute("data-fc",code);
  b.setAttribute("data-fk",add.getAttribute("data-cat")||"");
  b.setAttribute("aria-pressed",favHas(add.getAttribute("data-id"))?"true":"false");
  b.setAttribute("aria-label","أضف للمفضلة");
  host.appendChild(b);
 });
 /* صفحة الموديل: زر جنب «شارك الموديل» */
 var mp=document.querySelector("#model-page .mp-act,#mp-body .mp-act");
 if(mp&&!mp.querySelector(".fav-btn")){
  var add2=mp.querySelector(".cart-add[data-id]");
  if(add2&&add2.getAttribute("data-code")){
   var b2=document.createElement("button");
   b2.type="button";b2.className="fav-btn";b2.innerHTML=HEART;
   b2.setAttribute("data-fid",add2.getAttribute("data-id"));
   b2.setAttribute("data-fc",add2.getAttribute("data-code"));
   b2.setAttribute("data-fk",add2.getAttribute("data-cat")||"");
   b2.setAttribute("aria-pressed",favHas(add2.getAttribute("data-id"))?"true":"false");
   b2.setAttribute("aria-label","أضف للمفضلة");
   mp.appendChild(b2);
  }
 }
}
function topFav(){
 var host=document.querySelector("header.top");if(!host)return;
 var el=host.querySelector(".dg-topfav");
 if(!el){
  el=document.createElement("a");el.className="top-fav dg-topfav";el.href="#";el.setAttribute("role","button");el.setAttribute("aria-label","المفضلة");
  el.innerHTML='<svg class="hf" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.4-4.3-7.4-9.8a4.2 4.2 0 0 1 7.4-2.7 4.2 4.2 0 0 1 7.4 2.7c0 5.5-7.4 9.8-7.4 9.8Z"/></svg><b class="fav-n" hidden></b>';
  var cartA=host.querySelector(".top-cart");
  if(cartA&&cartA.parentNode===host)host.insertBefore(el,cartA);else host.appendChild(el);
 }
 var f=favs();el.hidden=!f.length;var n=el.querySelector(".fav-n");if(n){n.textContent=String(f.length);n.hidden=!f.length}
}
function favToggle(btn){
 var id=btn.getAttribute("data-fid"),c=btn.getAttribute("data-fc")||"",k=btn.getAttribute("data-fk")||"";
 var f=favs();
 if(f.some(function(x){return x.id===id})){f=f.filter(function(x){return x.id!==id});toast("انشال من المفضلة")}
 else{f.unshift({id:id,c:c,k:k});toast("انضاف للمفضلة ♥")}
 favSet(f);syncFavUI();
}
function syncCartUI(){
 var a=cart(),ids=a.map(function(x){return x.id});
 Array.prototype.forEach.call(document.querySelectorAll(".cart-n"),function(n){n.textContent=a.length?String(a.length):"";n.hidden=!a.length});
 var pre=/\/blog\//.test(location.pathname)?"../":"";
 Array.prototype.forEach.call(document.querySelectorAll("a.top-cart"),function(l){
  l.setAttribute("href",pre+"cart.html"+(ids.length?"?c="+encodeURIComponent(ids.join(",")).replace(/%2C/g,","):""));
 });
 Array.prototype.forEach.call(document.querySelectorAll(".cart-add"),function(b){
  var on=ids.indexOf(b.getAttribute("data-id"))>-1;
  b.setAttribute("aria-pressed",on?"true":"false");
  b.textContent=on?"✓ بالسلة":"+ أضف للسلة";
 });
}
function addToCart(it){
 var a=cart();
 if(a.some(function(x){return x.id===it.id})){toast("موجود بالسلة ✓");return false}
 a.push({id:it.id,q:1,c:it.c||"",k:it.k||"",n:""});cartSet(a);syncCartUI();return true;
}
function favSheet(){
 var ov=document.getElementById("dgFavSheet");
 if(!ov){
  ov=document.createElement("div");ov.id="dgFavSheet";ov.className="dg-ov";ov.hidden=true;
  ov.innerHTML='<div class="dg-pop" role="dialog" aria-modal="true" aria-labelledby="dgFavH">'+
   '<button type="button" class="dg-close" aria-label="إغلاق">×</button>'+
   '<h2 id="dgFavH">المفضلة</h2>'+
   '<ul class="dg-favlist"></ul>'+
   '<div class="dg-favact">'+
   '<button type="button" class="btn-dark dg-fav-all">أضف الكل للسلة</button>'+
   '<a class="btn-wa dg-fav-wa" href="#" target="_blank" rel="noopener">ابعث المفضلة عالواتساب</a>'+
   '</div></div>';
  document.body.appendChild(ov);
  ov.addEventListener("click",function(e){
   if(e.target===ov||(e.target.closest&&e.target.closest(".dg-close"))){ov.hidden=true;return}
   var t=e.target;if(!t||!t.closest)return;
   var add=t.closest(".dg-fa");
   if(add){
    var ok=addToCart({id:add.getAttribute("data-fid"),c:add.getAttribute("data-fc"),k:add.getAttribute("data-fk")});
    if(ok)toast("انضاف للسلة ✓");
    return;
   }
   var rm=t.closest(".dg-fr");
   if(rm){favSet(favs().filter(function(x){return x.id!==rm.getAttribute("data-fid")}));syncFavUI();return}
   if(t.closest(".dg-fav-all")){
    var f=favs(),n=0;f.forEach(function(x){if(addToCart(x))n++});
    toast(n?("انضاف "+n+" للسلة ✓"):"كل المفضلة موجودة بالسلة ✓");
    return;
   }
   if(t.closest(".dg-fav-wa")){
    setTimeout(function(){ov.hidden=true},250);px("Contact");
   }
  });
 }
 return ov;
}
function renderFavSheet(){
 var ov=document.getElementById("dgFavSheet");if(!ov)return;
 var f=favs(),ul=ov.querySelector(".dg-favlist");
 ov.querySelector("#dgFavH").textContent="المفضلة"+(f.length?" ("+f.length+")":"");
 if(!f.length){
  ul.innerHTML='<li class="dg-fav-empty" style="border:0;padding:4px 0">المفضلة فاضية. اضغط القلب ♥ على أي موديل بيعجبك وبتحصله هون.</li>';
 }else{
  ul.innerHTML=f.map(function(x){
   var href=BASE+"model/"+encodeURIComponent(String(x.c||"").toLowerCase())+".html";
   return '<li><span class="dg-fi"><a href="'+esc(href)+'" dir="ltr">كود '+esc(x.c||x.id)+'</a><small>'+esc(x.k||"")+'</small></span>'+
    '<button type="button" class="dg-fa" data-fid="'+esc(x.id)+'" data-fc="'+esc(x.c||"")+'" data-fk="'+esc(x.k||"")+'">+ للسلة</button>'+
    '<button type="button" class="dg-fr" aria-label="شيل من المفضلة" data-fid="'+esc(x.id)+'">×</button></li>';
  }).join("");
 }
 var wa=ov.querySelector(".dg-fav-wa");
 if(wa){
  var txt="مرحباً Dressingo 👋\nهاي المفضلة عندي من الموقع:\n\n"+f.map(function(x,i){return (i+1)+") كود "+(x.c||x.id)}).join("\n")+"\n\nبدي أسعارها بالجملة.";
  wa.href=waLink(f.length?txt:"مرحباً Dressingo 👋\nبدي الكتالوج والأسعار بالجملة.");
  wa.style.display=f.length?"":"none";
 }
 ov.querySelector(".dg-fav-all").style.display=f.length?"":"none";
}
function openFavSheet(){
 var ov=favSheet();renderFavSheet();ov.hidden=false;
 var x=ov.querySelector(".dg-close");if(x)try{x.focus()}catch(e){}
}
function initFav(){
 topFav();
 injectFavBtns();
 var t=0;
 try{
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){injectFavBtns();topFav()},250)}).observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 document.addEventListener("click",function(e){
  var t2=e.target;if(!t2||!t2.closest)return;
  var fb=t2.closest(".fav-btn");
  if(fb){e.preventDefault();favToggle(fb);return}
  if(t2.closest(".dg-topfav")){e.preventDefault();openFavSheet();return}
 },true);
 document.addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;
  var o1=document.getElementById("dgFavSheet"),o2=document.getElementById("dgExit");
  if(o1&&!o1.hidden)o1.hidden=true;
  if(o2&&!o2.hidden){try{o2._close&&o2._close()}catch(e2){}}
 });
}

/* ---------- (2) نسخة احتياطية للسلة + شريط «رجّع سلتك آخر زيارة» ---------- */
function initCartBak(){
 var last=gt("dt_cart_bak","");
 function tick(){
  var c=cart();if(!c.length)return;
  var js=JSON.stringify(c);if(js!==last){last=js;st("dt_cart_bak",js)}
 }
 tick();setInterval(tick,1500);
 document.addEventListener("click",function(){setTimeout(tick,60)},false);
 document.addEventListener("change",function(){setTimeout(tick,60)},false);
}
function restoreBar(items,opts){
 opts=opts||{};
 var host=document.querySelector("header.top");
 if(!host){host=document.querySelector("main")||document.body;var bar0=document.createElement("div");bar0.className="dg-rest";bar0.id="dgRest";bar0.innerHTML='<div class="dg-rest-in"></div>';host.insertBefore(bar0,host.firstChild)}
 var bar=document.getElementById("dgRest");
 if(!bar){
  bar=document.createElement("div");bar.className="dg-rest";bar.id="dgRest";bar.setAttribute("role","region");bar.setAttribute("aria-label","استرجاع آخر زيارة");
  bar.innerHTML='<div class="dg-rest-in"></div>';
  if(host.className&&host.className.indexOf("top")>-1)host.parentNode.insertBefore(bar,host.nextSibling);else host.insertBefore(bar,host.firstChild);
 }
 var inn=bar.querySelector(".dg-rest-in");
 if(opts.kind==="fav"){
  inn.innerHTML='<p>عندك <b>'+opts.n+'</b> موديل بالمفضلة من آخر زيارة<small>اضغط لتشوفها وترجع تضيفها للسلة</small></p>'+
   '<button type="button" class="btn-dark dg-rest-go">شوف المفضلة</button>'+
   '<button type="button" class="dg-x" aria-label="إغلاق">×</button>';
  inn.querySelector(".dg-rest-go").addEventListener("click",function(){bar.parentNode&&bar.parentNode.removeChild(bar);openFavSheet()});
 }else{
  var codes=items.slice(0,4).map(function(x){return codeOf(x)}).join("، ")+(items.length>4?" +"+(items.length-4):"");
  inn.innerHTML='<p>رجّع سلتك آخر زيارة؟ عندك <b>'+items.length+'</b> موديل محفوظين<small dir="ltr">'+esc(codes)+'</small></p>'+
   '<button type="button" class="btn-dark dg-rest-go">رجّع السلة</button>'+
   '<button type="button" class="dg-x" aria-label="إغلاق">×</button>';
  inn.querySelector(".dg-rest-go").addEventListener("click",function(){
   var a=cart();
   items.forEach(function(x){if(!a.some(function(y){return y.id===x.id}))a.push({id:x.id,q:Math.max(1,parseInt(x.q,10)||1),c:x.c||"",k:x.k||"",n:x.n||""})});
   cartSet(a);try{ss("dg_restored","1")}catch(e){}
   location.href=BASE+"cart.html";
  });
 }
 var x=inn.querySelector(".dg-x");
 if(x)x.addEventListener("click",function(){bar.parentNode&&bar.parentNode.removeChild(bar)});
}
function initRestore(){
 var prev=+gt("dg_last_seen","0")||0;
 var first=!gs("dg_s","");
 st("dg_last_seen",String(now()));ss("dg_s","1");
 var demo=pv("restore");
 if(!first&&!demo)return;
 if(!demo&&prev&&now()-prev<30*60*1000)return;      /* نفس الزيارة */
 if(!demo&&!prev)return;                             /* زائر جديد */
 if(isCartPage())return;
 var bak=jp(gt("dt_cart_bak","[]"),[]);if(!Array.isArray(bak))bak=[];
 bak=bak.filter(function(x){return x&&x.id});
 if(demo&&!bak.length)bak=[{id:"s-723",q:1,c:"723",k:"أطقم نوم وروبات ستان"},{id:"s-529",q:2,c:"529",k:""}];
 var f=favs();if(demo&&!f.length)f=[{id:"s-908",c:"908",k:"بيجامة نسائية"}];
 var cur=cart(),have={};cur.forEach(function(x){have[x.id]=1});
 var missing=bak.filter(function(x){return !have[x.id]});
 if(missing.length){restoreBar(missing);return}
 if(!bak.length&&f.length){restoreBar([],{kind:"fav",n:f.length});return}
}

/* ---------- (1) نافذة المغادرة (exit-intent) ---------- */
function initExit(){
 if(isCartPage()||!isShopPage())return;
 var demo=pv("exit");
 if(!demo){
  if(gs("dg_exit",""))return;
  var hd=+gt("dg_exit_hide","0")||0;if(hd&&now()-hd<7*864e5)return;
 }
 var shown=false,t0=now();
 function close(mark){
  var ov=document.getElementById("dgExit");if(ov){ov.hidden=true;if(ov.parentNode)ov.parentNode.removeChild(ov)}
  if(mark&&!demo)st("dg_exit_hide",String(now()));
 }
 function show(){
  if(shown)return;
  var c=cart(),v=viewed();
  if(!c.length&&!v.length&&!demo)return;
  if(!c.length&&!v.length&&demo){c=[{id:"s-723",q:1,c:"723",k:"أطقم نوم وروبات ستان"},{id:"s-529",q:2,c:"529",k:""}]}
  shown=true;if(!demo)ss("dg_exit","1");
  var useCart=c.length>0;
  var tx=useCart?cartMsg():viewedMsg();
  var rows="";
  if(useCart){
   c.slice(0,5).forEach(function(x){rows+='<li><span>كود <b dir="ltr">'+esc(codeOf(x))+'</b>'+(x.k?' <small>· '+esc(x.k)+'</small>':'')+'</span><small>× '+esc(ser(x.q||1))+'</small></li>'});
   if(c.length>5)rows+='<li><span>+'+(c.length-5)+' موديلات غيرها بالسلة</span></li>';
  }else{
   v.slice(0,5).forEach(function(x){rows+='<li><span>كود <b dir="ltr">'+esc(x.c)+'</b>'+(x.k?' <small>· '+esc(x.k)+'</small>':'')+'</span></li>'});
   if(v.length>5)rows+='<li><span>+'+(v.length-5)+' موديلات غيرها</span></li>';
  }
  var ov=document.createElement("div");ov.id="dgExit";ov.className="dg-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","dgExitH");
  ov.innerHTML='<div class="dg-pop">'+
   '<button type="button" class="dg-close" aria-label="إغلاق">×</button>'+
   '<h2 id="dgExitH">'+(useCart?"بدك نرسلك سلتك عالواتساب؟":"بدك نرسلك الموديلات اللي شفتها عالواتساب؟")+'</h2>'+
   '<p>'+(useCart?"جهّزنا رسالة فيها موديلات سلتك — بضغطة بتفتح واتساب وبتنبعت جاهزة.":"جهّزنا رسالة فيها الموديلات اللي وقّفت عندها — بضغطة بتفتح واتساب.")+'</p>'+
   '<ul class="dg-plist">'+rows+'</ul>'+
   '<div class="dg-pop-act">'+
   '<a class="btn-wa dg-pop-wa" href="'+esc(waLink(tx))+'" target="_blank" rel="noopener">'+svgWa()+' '+(useCart?"ابعت السلة عالواتساب":"ابعتها عالواتساب")+'</a>'+
   '<button type="button" class="btn-ghost dg-pop-no">كمّل تصفّح</button>'+
   '<p class="dg-pop-more">رسالة جاهزة — ما بتنبعت إلا لما تضغط إرسال بواتساب</p>'+
   '</div></div>';
  document.body.appendChild(ov);
  ov._close=function(){close(true)};
  ov.addEventListener("click",function(e){
   if(e.target===ov||(e.target.closest&&(e.target.closest(".dg-close")||e.target.closest(".dg-pop-no")))){close(true);return}
   if(e.target.closest&&e.target.closest(".dg-pop-wa")){px("Lead",{content_name:"exit_whatsapp"});setTimeout(function(){close(true)},200)}
  });
  try{var x=ov.querySelector(".dg-close");if(x)x.focus()}catch(e){}
 }
 /* كمبيوتر: الخروج من أعلى الصفحة */
 document.addEventListener("mouseout",function(e){
  if(shown)return;if(e.relatedTarget)return;
  if((e.clientY||0)<=0&&now()-t0>5000)show();
 },false);
 /* موبايل: طلعة سريعة لفوق بعد ما نزل بالصفحة */
 var maxY=0,lastY=0,lastT=0;
 window.addEventListener("scroll",function(){
  if(shown)return;
  var y=window.pageYOffset||document.documentElement.scrollTop||0;if(y>maxY)maxY=y;
  var el=now()-lastT;
  if(now()-t0>7000&&maxY>=450&&y<lastY-50&&y<320&&el<400)show();
  lastY=y;lastT=now();
 },{passive:true});
 if(demo)setTimeout(show,1200);
}
function svgWa(){return '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 12 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'}

/* ---------- (3) تثبيت الموقع على الشاشة بعد 3 صفحات ---------- */
function initPwa(){
 var pvCount=(+gt("dg_pv","0")||0)+1;st("dg_pv",String(pvCount));
 var standalone=false;try{standalone=!!(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true}catch(e){}
 if(standalone)return;
 var ua=navigator.userAgent||"";
 if(/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|MicroMessenger|; wv\)/i.test(ua))return;
 var deferred=null,shown=false,el=null;
 window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;maybe()});
 window.addEventListener("appinstalled",function(){hide();toast("تمت إضافة Dressingo لشاشتك ✓");px("Lead",{content_name:"pwa_install"})});
 function dismissed(){var t=+gt("dg_inst_hide","0")||0;return t&&now()-t<14*864e5}
 function place(){
  if(!el)return;
  el.classList.toggle("up",!!document.getElementById("c-bar"));
 }
 function hide(){if(el)el.classList.remove("on")}
 function show(){
  if(shown)return;if(isCartPage())return;shown=true;
  if(!el){
   el=document.createElement("div");el.id="dgPwa";el.className="dg-pwa";el.setAttribute("role","button");el.setAttribute("tabindex","0");el.setAttribute("aria-label","ثبّت الموقع على شاشة التلفون");
   el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M5 20h14"/></svg><span>ثبّت الموقع على شاشة التلفون</span><button type="button" class="dg-pwa-x" aria-label="إغلاق">×</button>';
   document.body.appendChild(el);
   el.addEventListener("click",function(e){
    if(e.target&&e.target.closest&&e.target.closest(".dg-pwa-x")){
     st("dg_inst_hide",String(now()));hide();return;
    }
    if(deferred){try{deferred.prompt();deferred.userChoice&&deferred.userChoice.then&&deferred.userChoice.then(function(){deferred=null;hide()})}catch(e2){hide()}}
    else if(/iphone|ipad|ipod/i.test(ua)){toast("اضغط زر المشاركة ↗ ثم «إضافة إلى الشاشة الرئيسية»")}
    else{toast("من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»")}
   });
   try{new MutationObserver(place).observe(document.body,{childList:true})}catch(e){}
  }
  el.classList.add("on");place();
 }
 function maybe(){
  if(shown||dismissed())return;
  if(pvCount<3&&!pv("pwa"))return;
  show();
 }
 maybe();
}

/* ---------- (5) نموذج «ابعثلي الكتالوج والأسعار عالواتساب» بالرئيسية ---------- */
var COUNTRIES=["السعودية","الإمارات","الكويت","قطر","البحرين","عُمان","العراق","الأردن","فلسطين","لبنان","سوريا","اليمن","مصر","ليبيا","تونس","الجزائر","المغرب","السودان","موريتانيا","البحرين","الصومال","جيبوتي","جزر القمر"];
function updCatLink(){
 var f=document.getElementById("dgCatForm");if(!f)return;
 var shop=(f.querySelector("#dgShop")||{}).value||"";
 var co=(f.querySelector("#dgCo")||{}).value||"";
 var t="مرحباً Dressingo 👋\nأنا صاحب محل وبدي الكتالوج وقائمة الأسعار بالجملة.";
 if(shop.trim())t+="\nاسم المحل: "+shop.trim();
 if(co)t+="\nالبلد: "+co;
 var a=document.getElementById("dgCatWa");if(a)a.setAttribute("href",waLink(t));
}
function initCatForm(){
 if(!(document.getElementById("cats")&&document.querySelector(".hero")))return;
 if(document.getElementById("dgCatForm"))return;
 var host=document.querySelector("section.trust")||document.querySelector("section.how")||document.querySelector("main");
 if(!host)return;
 var b=buyer();
 var sec=document.createElement("section");
 sec.className="dg-cats";sec.id="dgCatReq";sec.setAttribute("aria-labelledby","dgCatH");
 var opts=COUNTRIES.map(function(c){return '<option value="'+esc(c)+'"'+(b.co===c?" selected":"")+'>'+esc(c)+'</option>'}).join("");
 sec.innerHTML='<div class="dg-cbox"><h2 id="dgCatH">بدك الكتالوج والأسعار عالواتساب؟</h2>'+
  '<p>اكتب اسم محلك وبلدك، واضغط الزر — بتفتح رسالة واتساب جاهزة، ونبعثلك الكتالوج وقائمة الأسعار بالجملة.</p>'+
  '<form class="dg-cform" id="dgCatForm" novalidate>'+
  '<label><span>اسم المحل <small>(اختياري)</small></span><input id="dgShop" type="text" maxlength="60" autocomplete="organization" placeholder="مثلاً: بوتيك الياسمين" value="'+esc(b.shop||"")+'"></label>'+
  '<label><span>البلد</span><select id="dgCo"><option value="">اختار البلد…</option>'+opts+'</select></label>'+
  '<a class="btn-wa" id="dgCatWa" href="#" target="_blank" rel="noopener">'+svgWa()+' ابعثلي الكتالوج والأسعار عالواتساب</a>'+
  '<p class="dg-cnote">الرسالة بتوصلك جاهزة — إنت بس بتضغط إرسال بواتساب. أوقات الرد: كل يوم 10:00–21:00 بتوقيت إسطنبول.</p>'+
  '</form></div>';
 if(host.parentNode)host.parentNode.insertBefore(sec,host);else host.appendChild(sec);
 var f=document.getElementById("dgCatForm");
 f.addEventListener("input",function(e){
  updCatLink();
  var shop=(document.getElementById("dgShop")||{}).value||"",co=(document.getElementById("dgCo")||{}).value||"";
  buyerSet({shop:shop,co:co});
 });
 f.addEventListener("change",updCatLink);
 f.addEventListener("submit",function(e){e.preventDefault()});
 var wa=document.getElementById("dgCatWa");
 if(wa)wa.addEventListener("click",function(){px("Lead",{content_name:"catalog_whatsapp"})});
 updCatLink();
}

/* ---------- متابعة الموديلات اللي شافها الزائر ---------- */
var vTracked=false;
function trackViewed(){
 var code="",k="";
 var b=document.querySelector("#model-page .cart-add[data-code],#mp-body .cart-add[data-code]");
 if(b)code=b.getAttribute("data-code")||"";
 if(!code){var m=location.pathname.match(/\/model\/([^\/]+)\.html$/);if(m)code=decodeURIComponent(m[1])}
 if(!code)return;
 var g=document.querySelector("#model-page .mp-g,#mp-body .mp-g");
 k=(g&&g.textContent?g.textContent:document.title||"").split("·")[0].trim().slice(0,60);
 var v=viewed().filter(function(x){return String(x.c).toUpperCase()!==String(code).toUpperCase()});
 v.unshift({c:code,k:k,t:now()});viewedSet(v);
 if(!vTracked){vTracked=true;px("ViewContent",{content_ids:[code],content_type:"product"})}
}

/* ---------- init ---------- */
function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn()}
ready(function(){
 try{injectCss()}catch(e){}
 try{initSiteData()}catch(e){}
 try{initFav()}catch(e){}
 try{initCartBak()}catch(e){}
 try{initRestore()}catch(e){}
 try{initExit()}catch(e){}
 try{initPwa()}catch(e){}
 try{initCatForm()}catch(e){}
 try{initPixel()}catch(e){}
 try{initPixelEvents()}catch(e){}
 try{trackViewed();setTimeout(trackViewed,900);setTimeout(trackViewed,2600)}catch(e){}
 try{if(isCartPage()&&cart().length)px("InitiateCheckout",{content_ids:cart().map(function(x){return codeOf(x)}),content_type:"product",num_items:cart().length})}catch(e){}
});
})();
