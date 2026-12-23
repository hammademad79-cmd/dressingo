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
function isEn(){return /^en/i.test(document.documentElement.lang||"")}
function T(a,e){return isEn()?e:a}
var XSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
var XBTN='<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#f3ece0"/><path d="M14.5 14.5 29.5 29.5M29.5 14.5 14.5 29.5" fill="none" stroke="#1b1915" stroke-width="2.6" stroke-linecap="round"/></svg>';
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
function isHome(){return !!document.querySelector(".hero")&&!document.querySelector(".cat-hero")}
function ser(n){n=Math.max(1,parseInt(n,10)||1);return n+" سيري"}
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
 ".dg-ov{position:fixed;inset:0;z-index:99990;background:rgba(11,11,11,.55);display:flex;align-items:flex-end;justify-content:center;padding:0;font-family:'Alexandria',Tajawal,'Segoe UI',Tahoma,Arial,sans-serif}",
 "@media(min-width:640px){.dg-ov{align-items:center;padding:20px}}",
 ".dg-ov[hidden]{display:none!important}",
 ".dg-pop{position:relative;box-sizing:border-box;background:#fff;color:#1b1915;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:20px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 40px rgba(0,0,0,.35);max-height:88vh;overflow:auto;text-align:start}",
 "@media(min-width:640px){.dg-pop{border-radius:20px;padding:24px 22px 22px}}",
 ".dg-pop *{box-sizing:border-box}",
 ".dg-pop h2{margin:0 0 6px;font-size:19px;line-height:1.45;font-weight:800;padding-inline-end:52px;color:#1b1915;letter-spacing:0}",
 ".dg-pop p{margin:0 0 16px;color:#4a443a;font-size:14px;line-height:1.65;font-weight:500}",
 ".dg-close{position:absolute;top:10px;inset-inline-end:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#1b1915;cursor:pointer;display:block;padding:0;line-height:0;overflow:visible;-webkit-tap-highlight-color:transparent}",
 ".dg-close svg{width:44px;height:44px;display:block;border-radius:50%}",
 ".dg-close:focus-visible{outline:2px solid #d4af6a;outline-offset:2px}",
 ".dg-plist{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px}",
 ".dg-plist li{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;background:#faf6ee;border:1px solid #e7dfd0;border-radius:12px;padding:10px 12px;min-height:60px}",
 ".dg-plist .dg-pi{display:flex;flex-direction:column;justify-content:center;gap:2px;min-width:0;text-align:start}",
 ".dg-plist .dg-pcode{display:flex;align-items:baseline;gap:6px;line-height:1.35}",
 ".dg-plist .dg-plab{font-size:12px;font-weight:500;color:#6b6458}",
 ".dg-plist .dg-pcode b{font-size:15px;font-weight:800;color:#1b1915;letter-spacing:.3px}",
 ".dg-plist .dg-pi small{font-size:12.5px;font-weight:500;line-height:1.5;color:#6b6458;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}",
 ".dg-plist .dg-pq{align-self:center;background:#f6eedc;border:1px solid #ead9b2;color:#7a5d1d;border-radius:999px;padding:5px 12px;font-size:12.5px;font-weight:800;line-height:1.3;white-space:nowrap;text-align:center}",
 ".dg-plist li.dg-pmore{display:block;min-height:40px;padding:8px 12px;font-size:12.5px;color:#6b6458;font-weight:500}",
 ".dg-pop-act{display:grid;gap:8px;margin-top:4px}",
 ".dg-pop-act .btn-wa{width:100%;min-height:48px;font-size:14.5px;font-weight:800;border-radius:12px}",
 ".dg-pop-act .btn-ghost{width:100%;min-height:48px;font-size:14.5px;font-weight:800;border-radius:12px;background:#fff;color:#1b1915;border:1.5px solid #d4af6a}",
 ".dg-pop-more{font-size:12px!important;line-height:1.5!important;color:#6b6458!important;text-align:center;margin:4px 0 0!important}",
 ".dg-rest{background:#fff8e8;border-bottom:1px solid #e6cf92;color:#1b1915;font-family:'Alexandria',Tajawal,'Segoe UI',Tahoma,Arial,sans-serif}",
 ".dg-rest *{box-sizing:border-box}",
 ".dg-rest-in{max-width:1200px;margin:0 auto;padding:8px 12px 8px 8px;display:flex;align-items:center;gap:10px;min-height:60px}",
 "html[dir='ltr'] .dg-rest-in{padding:8px 8px 8px 12px}",
 ".dg-rest-info{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:start}",
 ".dg-rest-rt{font-size:13px;font-weight:700;line-height:1.4;color:#1b1915;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
 ".dg-rest-c{display:flex;flex-wrap:nowrap;gap:5px;overflow:hidden}",
 ".dg-cchip{flex:none;direction:ltr;display:inline-flex;align-items:center;justify-content:center;min-width:42px;height:22px;padding:0 8px;background:#fff;border:1px solid #e0d3b3;border-radius:6px;font-size:12px;font-weight:800;line-height:1;color:#1b1915;letter-spacing:.3px}",
 ".dg-rest .btn-dark{flex:none;min-height:40px;padding:0 14px;font-size:13px;font-weight:800;border-radius:10px;white-space:nowrap}",
 ".dg-rest .dg-x{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#f3ece0;color:#1b1915;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
 ".dg-rest .dg-x svg{width:18px;height:18px;display:block;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}",
 ".fav-btn{flex:none;margin-inline-start:auto;width:32px;height:32px;min-width:32px;min-height:32px;border-radius:50%;border:1.5px solid #e7dfd0;background:#fff;color:#6b6458;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;line-height:1}",
 ".fav-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}",
 ".fav-btn[aria-pressed='true']{color:#b3261e;border-color:#e8b4ae;background:#fdecea}",
 ".fav-btn[aria-pressed='true'] svg{fill:currentColor}",
 ".card .fav-btn.card-fav{position:absolute;top:8px;inset-inline-end:8px;z-index:4;margin:0;width:32px;height:32px;min-width:32px;min-height:32px;background:rgba(255,253,248,.96);border:1px solid rgba(212,175,106,.45);box-shadow:0 2px 8px rgba(24,20,14,.14);color:#4f473b;transition:transform .15s,background .15s,color .15s,border-color .15s}",
 ".card .fav-btn.card-fav:active{transform:scale(.92)}",
 ".card .fav-btn.card-fav[aria-pressed='true']{color:#b3261e;border-color:#e8b4ae;background:#fff5f4}",
 ".mp-act .fav-btn{width:46px;height:46px;min-width:46px;min-height:46px;border-radius:12px;border:1.5px solid #dfd3bc;background:#fff;margin-inline-start:0}",
 ".top-fav{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:42px;min-height:42px;width:42px;height:42px;padding:0;border:1.5px solid rgba(212,175,106,.42);border-radius:50%;background:rgba(255,255,255,.07);color:#ebd091;text-decoration:none;font-weight:700;font-size:15px;box-sizing:border-box;box-shadow:none;transition:border-color .15s,background .15s}",
 ".top-fav:hover{border-color:#e6c98c;background:rgba(212,175,106,.16)}",
 ".top-fav .hf{width:18px;height:18px;fill:currentColor}",
 ".top-fav b{position:absolute;top:-5px;inset-inline-end:-5px;min-width:19px;height:19px;padding:0 4px;border-radius:999px;background:#e5c686;color:#14110c;border:2px solid #1b1813;font-size:10.5px;font-weight:700;line-height:15px;text-align:center}",
 ".top-fav[hidden]{display:none!important}",
 "@media(max-width:759px){.top-fav{padding:0;width:40px;min-width:40px;min-height:40px;height:40px}}",
 ".dg-favlist{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px;max-height:48vh;overflow:auto}",
 ".dg-favlist li{display:flex;gap:8px;align-items:center;border:1px solid #e7dfd0;border-radius:12px;padding:8px 10px;background:#fff;min-height:56px}",
 ".dg-favlist .dg-fi{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1.35}",
 ".dg-favlist .dg-fi a{color:#1b1915;text-decoration:none;font-weight:700;font-size:15px}",
 ".dg-favlist .dg-fi small{color:#6b6458;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
 ".dg-favlist .dg-fa{flex:none;min-height:40px;padding:0 12px;border-radius:10px;border:1.5px solid #1b1915;background:#1b1915;color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}",
 ".dg-favlist .dg-fr{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid #e7dfd0;background:#fff;color:#1b1915;font-size:20px;cursor:pointer;line-height:1;padding:0}",
 ".dg-fav-empty{color:#6b6458;font-size:14px;padding:8px 0}",
 ".dg-favact{display:grid;gap:8px}",
 ".dg-hbtn{flex:none;width:40px;height:40px;min-width:40px;min-height:40px;border-radius:50%;border:1.5px solid rgba(244,239,228,.28);background:rgba(255,255,255,.07);color:#f4efe4;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;box-sizing:border-box;box-shadow:none;transition:border-color .15s,background .15s,color .15s,transform .15s}",
 ".dg-hbtn:hover,.dg-hbtn:focus-visible{border-color:#e6c98c;background:rgba(212,175,106,.16);color:#f3dca2}",
 ".dg-hbtn:focus-visible{outline:2px solid #e6c98c;outline-offset:2px}",
 ".dg-hbtn svg{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}",
 "@media(min-width:640px){.dg-hbtn{width:42px;height:42px;min-width:42px;min-height:42px}}",
 "@media(min-width:900px){.dg-hbtn{display:none!important}}",
 "@media(max-width:899px){.top #dgLang{display:none!important}}",
 ".dg-drov{position:fixed;inset:0;z-index:99995;background:rgba(10,8,6,.68);opacity:0;pointer-events:none;touch-action:none;will-change:opacity;transition:opacity .15s ease-out}",
 ".dg-drov.on{opacity:1;pointer-events:auto}",
 "html.dg-dr-open{overflow:hidden}",
 ".dg-drawer{position:fixed;top:0;bottom:0;inset-inline-start:0;inset-inline-end:auto;width:min(336px,88vw);z-index:99996;background:linear-gradient(180deg,#18140f 0%,#0c0a08 100%);color:#f4efe4;border-inline-end:1px solid rgba(212,175,106,.28);box-shadow:none;display:flex;flex-direction:column;transform:translate3d(-100%,0,0);will-change:transform;contain:layout style paint;backface-visibility:hidden;transition:transform .17s cubic-bezier(.16,1,.3,1),visibility 0s linear .17s;font-family:'Alexandria',Tajawal,'Segoe UI',Tahoma,Arial,sans-serif;box-sizing:border-box;visibility:hidden;pointer-events:none}",
 "html[dir='rtl'] .dg-drawer{transform:translate3d(100%,0,0)}",
 ".dg-drawer.on{transform:translate3d(0,0,0)!important;visibility:visible;pointer-events:auto;box-shadow:0 0 28px rgba(0,0,0,.45);transition:transform .17s cubic-bezier(.16,1,.3,1),visibility 0s}",
 ".dg-drawer *{box-sizing:border-box}",
 ".dg-dhead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 14px 12px;border-bottom:1px solid rgba(212,175,106,.18);background:rgba(0,0,0,.22);flex:none}",
 ".dg-dbrand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#f4efe4;min-width:0}",
 ".dg-dbrand img{width:34px;height:34px;flex:none;display:block}",
 ".dg-dbrand span{display:flex;flex-direction:column;line-height:1.2;min-width:0}",
 ".dg-dbrand b{font-family:'Playfair Display',Georgia,serif;font-size:20px;font-weight:800;letter-spacing:.4px;background:linear-gradient(90deg,#f5dfa8 0%,#d4af6a 50%,#fff1c9 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
 ".dg-dbrand small{font-size:11px;font-weight:500;color:#b8ad99;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
 ".dg-dclose{flex:none;width:40px;height:40px;border:0;background:transparent;padding:0;cursor:pointer;display:block;line-height:0;border-radius:50%;-webkit-tap-highlight-color:transparent;transition:transform .2s ease}",
 ".dg-dclose:hover{transform:rotate(90deg)}",
 ".dg-dclose svg{width:40px;height:40px;display:block;border-radius:50%}",
 ".dg-dclose circle{fill:rgba(255,255,255,.06);stroke:rgba(212,175,106,.34);stroke-width:1.2}",
 ".dg-dclose path{stroke:#f0d79e}",
 ".dg-dsearch{display:flex;align-items:center;gap:6px;margin:10px 12px 4px;padding:0 6px;padding-inline-start:12px;height:42px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(212,175,106,.24);flex:none;transition:border-color .18s,background .18s}",
 ".dg-dsearch:focus-within{border-color:#e6c98c;background:rgba(255,255,255,.09)}",
 ".dg-dsearch input{flex:1 1 auto;min-width:0;border:0;background:transparent;color:#fff;font:500 13.5px/1.2 'Alexandria',Tajawal,sans-serif;outline:none;padding:0;text-align:start}",
 ".dg-dsearch input::placeholder{color:#a89d8a;font-weight:400}",
 ".dg-dsearch button{flex:none;width:30px;height:30px;border-radius:8px;border:0;background:rgba(212,175,106,.18);color:#f3dca2;display:grid;place-items:center;cursor:pointer;padding:0}",
 ".dg-dsearch button:hover{background:rgba(212,175,106,.3);color:#fff}",
 ".dg-dsearch button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",
 ".dg-dbody{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding:8px 12px 14px;display:flex;flex-direction:column;gap:7px;scrollbar-width:thin;scrollbar-color:rgba(212,175,106,.25) transparent}",
 ".dg-dlab{font-size:11px;font-weight:700;color:#b8ad99;letter-spacing:.35px;margin:8px 4px 1px;display:flex;align-items:center;justify-content:space-between}",
 ".dg-ditem{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;padding:8px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);color:#efe8db;text-decoration:none;font:600 13.5px/1.3 'Alexandria',Tajawal,sans-serif;text-align:start;cursor:pointer;transition:transform .2s ease,border-color .16s ease,background .16s ease,color .16s ease}",
 ".dg-ditem:hover,.dg-ditem:active{border-color:rgba(212,175,106,.5);background:rgba(212,175,106,.1);color:#fff}",
 ".dg-ditem.on{border-color:#d4af6a;background:rgba(212,175,106,.16);color:#fff}",
 ".dg-ditem.dg-ditem-all{min-height:50px;border-color:rgba(212,175,106,.56);background:linear-gradient(135deg,rgba(212,175,106,.22),rgba(212,175,106,.07));color:#fff}",
 ".dg-ditem.dg-ditem-new{min-height:48px;border-color:rgba(212,175,106,.34);background:linear-gradient(135deg,rgba(212,175,106,.11),rgba(255,255,255,.02));color:#f5dfa8}",
 ".dg-ditem svg{width:19px;height:19px;flex:none;fill:none;stroke:#e6c98c;stroke-width:1.95;stroke-linecap:round;stroke-linejoin:round}",
 ".dg-ditem span{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
 ".dg-ditem .dg-dpill{flex:none;font-style:normal;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:#e5c686;color:#14110c;line-height:1.1}",
 ".dg-ditem .dg-darw{width:15px;height:15px;stroke:#b5ad9e}",
 "html[dir='rtl'] .dg-ditem .dg-darw{transform:scaleX(-1)}",
 ".dg-dquick{display:grid;grid-template-columns:1fr 1fr;gap:7px}",
 ".dg-dq{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid rgba(212,175,106,.22);background:rgba(255,255,255,.04);color:#f0e8d8;text-decoration:none;font:600 13px/1.2 'Alexandria',Tajawal,sans-serif;cursor:pointer;transition:border-color .16s,background .16s,color .16s}",
 ".dg-dq:hover,.dg-dq:active{border-color:#d4af6a;background:rgba(212,175,106,.14);color:#fff}",
 ".dg-dq svg{width:17px;height:17px;flex:none;fill:none;stroke:#e6c98c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
 ".dg-dbadge{font-style:normal;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:#e5c686;color:#14110c;font-size:10.5px;font-weight:700;line-height:19px;text-align:center}",
 ".dg-dbadge[hidden]{display:none!important}",
 ".dg-dcats{display:grid;grid-template-columns:1fr 1fr;gap:6px}",
 ".dg-dcat{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:7px 8px;border-radius:11px;border:1px solid rgba(212,175,106,.18);background:rgba(255,255,255,.03);color:#ebe3d5;text-decoration:none;font-size:12px;font-weight:600;line-height:1.3;gap:2px;transition:border-color .15s,background .15s,color .15s}",
 ".dg-dcat small{font-size:10px;font-weight:500;color:#b8ad99;line-height:1.1}",
 ".dg-dcat:hover,.dg-dcat:active{border-color:#d4af6a;background:rgba(212,175,106,.13);color:#fff}",
 ".dg-dcat.on{border-color:#e5c686;background:linear-gradient(135deg,rgba(212,175,106,.24),rgba(212,175,106,.09));color:#fff}",
 ".dg-dcat.on small{color:#f5dfa8}",
 ".dg-dfoot{flex:none;padding:10px 12px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(212,175,106,.18);background:rgba(10,8,6,.92);display:grid;gap:8px}",
 ".dg-dwa{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;border-radius:12px;background:linear-gradient(135deg,#159b52 0%,#0f7f43 100%);color:#fff;text-decoration:none;font:700 13.5px/1.2 'Alexandria',Tajawal,sans-serif;box-shadow:0 6px 16px rgba(15,127,67,.3);transition:filter .15s,transform .15s}",
 ".dg-dwa:hover{filter:brightness(1.06)}",
 ".dg-dwa .wa-ic{width:19px;height:19px;flex:none}",
 ".dg-dutil{display:flex;align-items:center;justify-content:space-between;gap:8px}",
 ".dg-dlang{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(212,175,106,.34);background:rgba(255,255,255,.04);color:#f0d79e;text-decoration:none;font-size:12px;font-weight:600;line-height:1.2}",
 ".dg-dlang:hover{border-color:#f5dfa8;background:rgba(212,175,106,.14);color:#fff}",
 ".dg-dlang svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2}",
 ".dg-dhours{font-size:11px;color:#9f9584;font-weight:500;white-space:nowrap}",
 ".dg-ditem[hidden]{display:none!important}",
 ".dg-cats{max-width:680px;margin:0 auto;padding:42px 16px 14px;font-family:'Alexandria',Tajawal,'Segoe UI',Tahoma,Arial,sans-serif}",
 ".dg-cats .dg-cbox{background:#fff;border:1px solid #e7dcc7;border-radius:20px;padding:24px 18px 20px;box-shadow:0 10px 30px rgba(27,25,21,.06)}",
 ".dg-cats h2{font-size:clamp(20px,5.2vw,26px);margin:0 0 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;line-height:1.35;color:#191611;font-weight:700;letter-spacing:0;text-wrap:balance}",
 ".dg-cats h2::before{display:none}",
 ".dg-cats h2::after{content:'';display:block;width:46px;height:2.5px;border-radius:999px;background:linear-gradient(90deg,transparent,#c89f54,transparent);margin:0 auto}",
 ".dg-cats .dg-cbox>p{margin:0 auto 18px;max-width:440px;text-align:center;color:#685f52;font-size:13.5px;font-weight:400;line-height:1.7;text-wrap:pretty}",
 ".dg-cform{display:grid;gap:12px}",
 ".dg-cform label{display:flex;flex-direction:column;gap:5px;min-width:0;text-align:start}",
 ".dg-cform label>span{display:block;font-size:12.5px;color:#4a4236;font-weight:600}",
 ".dg-cform label>span small{font-weight:400;color:#8e8372}",
 ".dg-cform input,.dg-cform select{font-family:inherit;font-size:16px;font-weight:500;height:48px;min-height:48px;padding:0 14px;border:1.5px solid #dfd3bc;border-radius:12px;background:#fcfaf5;color:#1b1915;width:100%;box-sizing:border-box;transition:border-color .15s,box-shadow .15s,background .15s}",
 ".dg-cform input::placeholder{color:#9a8f7e;font-weight:400;font-size:14px;opacity:1}",
 ".dg-cform input:focus,.dg-cform select:focus{outline:none;border-color:#c89f54;background:#fff;box-shadow:0 0 0 3px rgba(212,175,106,.18)}",
 ".dg-cform select{-webkit-appearance:none;appearance:none;padding-inline-end:38px;cursor:pointer;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238c6723' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg>\");background-repeat:no-repeat;background-size:16px;background-position:left 14px center}",
 "html[dir='ltr'] .dg-cform select{background-position:right 14px center}",
 ".dg-cform select.is-empty{color:#9a8f7e;font-weight:400;font-size:14px}",
 ".dg-cform .btn-wa{width:100%;min-height:48px;height:48px;padding:0 18px;border-radius:12px;font-size:14.5px;font-weight:600;white-space:nowrap;gap:8px;margin-top:2px;box-shadow:0 6px 18px rgba(15,127,67,.26)}",
 ".dg-cform .dg-cnote{margin:2px 0 0;font-size:12px;font-weight:400;color:#7f7463;line-height:1.55;text-align:center;text-wrap:balance}",
 "@media(min-width:640px){.dg-cats .dg-cbox{padding:28px 26px 24px}.dg-cform{grid-template-columns:1fr 1fr;gap:12px 14px}.dg-cform .btn-wa,.dg-cform .dg-cnote{grid-column:1/-1}}",
 ".dg-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#111;color:#d4af37;padding:10px 16px;border-radius:10px;z-index:99999;font:13.5px/1.4 'Alexandria',Tajawal,system-ui,sans-serif;max-width:90vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}",
 "select#dgLang{height:36px!important;box-sizing:border-box;border-radius:999px!important;padding:0 28px 0 12px!important;font:700 13px/1.2 'Alexandria',Tajawal,'Segoe UI',Tahoma,Arial,sans-serif!important;min-width:92px!important;max-width:none!important;-webkit-appearance:none!important;appearance:none!important;background-color:#151515!important;color:#e6c98c!important;border:1px solid #3a352b!important;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23e6c98c\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M6 9l6 6 6-6\'/></svg>\")!important;background-repeat:no-repeat!important;background-position:right 10px center!important;background-size:12px!important;cursor:pointer}",
 "html[dir=\"rtl\"] select#dgLang{padding:0 12px 0 28px!important;background-position:left 10px center!important}",
 "select#dgLang option{color:#1b1915;background:#fff}",
 "select#dgLang:focus{outline:2px solid #d4af6a;outline-offset:1px}",
 ".top-wa{display:none!important}",
 ".wa-fab{position:fixed;left:auto;right:auto;inset-inline-end:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:41;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#16a352 0%,#0f7f43 100%);color:#fff;display:grid!important;place-items:center;box-shadow:0 8px 22px rgba(15,127,67,.38),0 2px 6px rgba(0,0,0,.24);border:2px solid rgba(255,255,255,.22);text-decoration:none;transition:bottom .2s,transform .22s ease,opacity .22s ease,box-shadow .2s;-webkit-tap-highlight-color:transparent}",
 "html[dir='rtl'] .wa-fab{left:12px;right:auto}",
 "html[dir='ltr'] .wa-fab{right:12px;left:auto}",
 "@media(min-width:960px){.wa-fab{width:54px;height:54px}.wa-fab svg{width:28px;height:28px}html[dir='rtl'] .wa-fab{left:24px;bottom:24px}html[dir='ltr'] .wa-fab{right:24px;bottom:24px}}",
 ".wa-fab:hover,.wa-fab:active{background:linear-gradient(135deg,#18b45b 0%,#0c6b38 100%);transform:translateY(-2px) scale(1.05);box-shadow:0 14px 32px rgba(15,127,67,.52),0 4px 12px rgba(0,0,0,.32)}",
 ".wa-fab:focus-visible{outline:2px solid #e6c98c;outline-offset:3px}",
 ".wa-fab svg{width:24px;height:24px;display:block;fill:currentColor}",
 ".wa-fab.dg-fab-hide{opacity:0!important;pointer-events:none!important;transform:translateY(14px) scale(.92)!important}",
 "body.has-list .wa-fab{bottom:calc(88px + env(safe-area-inset-bottom))}"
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
  t+=(i+1)+") كود "+codeOf(x)+" — "+ser(q)+(x.k?" ("+x.k+")":"")+"\n"});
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
  if(!add)return;
  var code=add.getAttribute("data-code")||card.getAttribute("data-code")||"";
  if(!code||!add.getAttribute("data-id"))return;
  var b=document.createElement("button");
  b.type="button";b.className="fav-btn card-fav";b.innerHTML=HEART;
  b.setAttribute("data-fid",add.getAttribute("data-id"));
  b.setAttribute("data-fc",code);
  b.setAttribute("data-fk",add.getAttribute("data-cat")||"");
  b.setAttribute("aria-pressed",favHas(add.getAttribute("data-id"))?"true":"false");
  b.setAttribute("aria-label","أضف للمفضلة");
  card.appendChild(b);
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
 try{window.dispatchEvent(new Event("dg:cart"))}catch(e){}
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
   '<button type="button" class="dg-close" aria-label="'+esc(T("إغلاق","Close"))+'">'+XBTN+'</button>'+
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
 tick();
 window.addEventListener("dg:cart",tick);
 window.addEventListener("pagehide",tick);
 document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")tick()});
}
function codesChips(items){
 var out="",show=items.slice(0,4);
 show.forEach(function(x){out+='<span class="dg-cchip">'+esc(codeOf(x))+'</span>'});
 if(items.length>4)out+='<span class="dg-cchip">+'+(items.length-4)+'</span>';
 return out;
}
function restoreBar(items,opts){
 opts=opts||{};
 window.__dgRestArgs=[items,opts];
 var host=document.querySelector("header.top");
 if(!host){host=document.querySelector("main")||document.body;var bar0=document.createElement("div");bar0.className="dg-rest";bar0.id="dgRest";bar0.innerHTML='<div class="dg-rest-in"></div>';host.insertBefore(bar0,host.firstChild)}
 var bar=document.getElementById("dgRest");
 if(!bar){
  bar=document.createElement("div");bar.className="dg-rest";bar.id="dgRest";bar.setAttribute("role","region");bar.setAttribute("aria-label",T("استرجاع آخر زيارة","Restore last visit"));
  bar.innerHTML='<div class="dg-rest-in"></div>';
  if(host.className&&host.className.indexOf("top")>-1)host.parentNode.insertBefore(bar,host.nextSibling);else host.insertBefore(bar,host.firstChild);
 }
 var inn=bar.querySelector(".dg-rest-in");
 if(opts.kind==="fav"){
  var ft=T("عندك "+opts.n+" موديل بالمفضلة من آخر زيارة","You have "+opts.n+" saved item"+(opts.n===1?"":"s")+" in favorites");
  inn.innerHTML='<div class="dg-rest-info"><span class="dg-rest-rt">'+esc(ft)+'</span></div>'+
   '<button type="button" class="btn-dark dg-rest-go">'+esc(T("شوف المفضلة","Show favorites"))+'</button>'+
   '<button type="button" class="dg-x" aria-label="'+esc(T("إغلاق","Close"))+'">'+XSVG+'</button>';
  inn.querySelector(".dg-rest-go").addEventListener("click",function(){bar.parentNode&&bar.parentNode.removeChild(bar);openFavSheet()});
 }else{
  inn.innerHTML='<div class="dg-rest-info"><span class="dg-rest-rt">'+esc(T("سلتك من آخر زيارة","Your cart from last visit"))+'</span><span class="dg-rest-c">'+codesChips(items)+'</span></div>'+
   '<button type="button" class="btn-dark dg-rest-go">'+esc(T("رجّع السلة","Restore cart"))+'</button>'+
   '<button type="button" class="dg-x" aria-label="'+esc(T("إغلاق","Close"))+'">'+XSVG+'</button>';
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
function watchRestoreLang(){
 try{
  new MutationObserver(function(){
   var b=document.getElementById("dgRest");
   if(b&&window.__dgRestArgs&&window.__dgRestArgs.length===2)restoreBar(window.__dgRestArgs[0],window.__dgRestArgs[1]);
  }).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
 }catch(e){}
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
  if(!c.length&&isHome())return;                      /* الرئيسية بلا سلة: بلا نافذة */
  var wz=0;void wz;
  shown=true;if(!demo)ss("dg_exit","1");
  var useCart=c.length>0;
  var tx=useCart?cartMsg():viewedMsg();
  var rows="";
  if(useCart){
   c.slice(0,5).forEach(function(x){
    var q=Math.max(1,parseInt(x.q,10)||1);
    rows+='<li><span class="dg-pi"><span class="dg-pcode"><span class="dg-plab">'+esc(T("كود","Code"))+'</span><b dir="ltr">'+esc(codeOf(x))+'</b></span>'+(x.k?'<small>'+esc(x.k)+'</small>':'')+'</span><span class="dg-pq">'+esc(isEn()?(q+" series"):ser(q))+'</span></li>';
   });
   if(c.length>5)rows+='<li class="dg-pmore">+'+esc(String(c.length-5))+' '+esc(T("موديلات غيرها بالسلة","more items in cart"))+'</li>';
  }else{
   v.slice(0,5).forEach(function(x){rows+='<li><span class="dg-pi"><span class="dg-pcode"><span class="dg-plab">'+esc(T("كود","Code"))+'</span><b dir="ltr">'+esc(x.c)+'</b></span>'+(x.k?'<small>'+esc(x.k)+'</small>':'')+'</span></li>'});
   if(v.length>5)rows+='<li class="dg-pmore">+'+esc(String(v.length-5))+' '+esc(T("موديلات غيرها","more items"))+'</li>';
  }
  var title=useCart?T("بدك نرسلك سلتك عالواتساب؟","Send your cart on WhatsApp?"):T("بدك نرسلك الموديلات اللي شفتها عالواتساب؟","Send the items you viewed on WhatsApp?");
  var desc=useCart?T("جهّزنا رسالة فيها موديلات سلتك — بضغطة بتفتح واتساب وبتنبعت جاهزة.","We prepared a message with your cart items — one tap opens WhatsApp with it ready to send."):T("جهّزنا رسالة فيها الموديلات اللي وقّفت عندها — بضغطة بتفتح واتساب.","We prepared a message with the items you stopped at — one tap opens WhatsApp with it ready.");
  var ov=document.createElement("div");ov.id="dgExit";ov.className="dg-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","dgExitH");
  ov.innerHTML='<div class="dg-pop">'+
   '<button type="button" class="dg-close" aria-label="'+esc(T("إغلاق","Close"))+'">'+XBTN+'</button>'+
   '<h2 id="dgExitH">'+esc(title)+'</h2>'+
   '<p>'+esc(desc)+'</p>'+
   '<ul class="dg-plist">'+rows+'</ul>'+
   '<div class="dg-pop-act">'+
   '<a class="btn-wa dg-pop-wa" href="'+esc(waLink(tx))+'" target="_blank" rel="noopener">'+svgWa()+' '+esc(useCart?T("ابعت السلة عالواتساب","Send cart on WhatsApp"):T("ابعتها عالواتساب","Send on WhatsApp"))+'</a>'+
   '<button type="button" class="btn-ghost dg-pop-no">'+esc(T("كمّل تصفّح","Keep browsing"))+'</button>'+
   '<p class="dg-pop-more">'+esc(T("رسالة جاهزة — ما بتنبعت إلا لما تضغط إرسال بواتساب","Ready message — nothing is sent until you press send in WhatsApp"))+'</p>'+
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

/* ---------- (3) تثبيت الموقع (PWA) — صار من القائمة الجانبية ☰ ---------- */
function initPwa(){
 var pvCount=(+gt("dg_pv","0")||0)+1;st("dg_pv",String(pvCount));
 var standalone=false;try{standalone=!!(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true}catch(e){}
 if(standalone)return;
 var ua=navigator.userAgent||"";
 if(/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|MicroMessenger|; wv\)/i.test(ua))return;
 var deferred=null;
 function reveal(){var it=document.getElementById("dgMenuInstall");if(it)it.hidden=false}
 window.__dgShowInstall=reveal;
 window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;reveal()});
 window.addEventListener("appinstalled",function(){toast(T("تمت إضافة Dressingo لشاشتك ✓","Dressingo added to your home screen ✓"));px("Lead",{content_name:"pwa_install"})});
 window.__dgInstall=function(){
  if(deferred){try{deferred.prompt();deferred.userChoice&&deferred.userChoice.then&&deferred.userChoice.then(function(){deferred=null})}catch(e2){}}
  else if(/iphone|ipad|ipod/i.test(ua)){toast(T("اضغط زر المشاركة ↗ ثم «إضافة إلى الشاشة الرئيسية»","Tap Share ↗ then “Add to Home Screen”"))}
  else{toast(T("من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»","Open the browser menu and choose “Add to Home screen”"))}
 };
 reveal();
}

/* ---------- زر واتساب العائم + إزالة زر الهيدر ---------- */
var WA_LOGO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
function initHeaderWa(){try{Array.prototype.forEach.call(document.querySelectorAll("header.top .top-wa"),function(a){a.parentNode&&a.parentNode.removeChild(a)})}catch(e){}}
function initWaFab(){
 try{
  if(document.getElementById("dgWaFab"))return;
  var a=document.createElement("a");a.id="dgWaFab";a.className="wa-fab";
  a.href=waLink(T("مرحباً Dressingo 👋 بدي الكتالوج والأسعار بالجملة.","Hello Dressingo, I want the catalog and wholesale prices."));
  a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",T("اطلب على واتساب","Order on WhatsApp"));a.setAttribute("data-wa","1");
  a.innerHTML=WA_LOGO;
  (document.body||document.documentElement).appendChild(a);
  if(isHome()){
   var upd=function(){
    var y=window.pageYOffset||document.documentElement.scrollTop||0;
    a.classList.toggle("dg-fab-hide",y<340);
   };
   upd();
   window.addEventListener("scroll",upd,{passive:true});
  }
 }catch(e){}
}
function initCatnavFade(){
 try{
  var nav=document.querySelector("nav.catnav");if(!nav)return;
  var upd=function(){
   var links=Array.prototype.filter.call(nav.querySelectorAll("a"),function(el){return el.offsetParent!==null});
   if(!links.length||nav.scrollWidth<=nav.clientWidth+4){
    nav.classList.remove("cn-overflow","cn-fade-l","cn-fade-r");return;
   }
   nav.classList.add("cn-overflow");
   var nr=nav.getBoundingClientRect(),minL=Infinity,maxR=-Infinity;
   for(var i=0;i<links.length;i++){
    var r=links[i].getBoundingClientRect();
    if(r.left<minL)minL=r.left;
    if(r.right>maxR)maxR=r.right;
   }
   nav.classList.toggle("cn-fade-l",minL<nr.left-2);
   nav.classList.toggle("cn-fade-r",maxR>nr.right+2);
  };
  upd();
  nav.addEventListener("scroll",upd,{passive:true});
  window.addEventListener("resize",upd,{passive:true});
  setTimeout(upd,300);
 }catch(e){}
}

/* ---------- (6) القائمة الجانبية ☰ — تثبيت الموقع + تبديل اللغة + روابط ---------- */
function enUrl2(){
 var p=location.pathname;
 if(/\/model\/[^\/]+\.html$/i.test(p)){var code=p.split('/').pop().replace(/\.html$/i,'');return 'en/model.html?c='+encodeURIComponent(code)}
 var m=p.match(/\/(index\.html|all\.html|new\.html|women\.html|men\.html|modest\.html|sets\.html|shorts\.html|lingerie\.html|women_underwear\.html|men_underwear\.html|socks\.html|broken_series\.html|cart\.html|shipping\.html|about\.html|privacy\.html|terms\.html|returns\.html)$/i);
 if(m)return 'en/'+m[1].toLowerCase();
 return 'en/';
}
function arUrl2(){
 var p=location.pathname;
 if(/\/en\/model\.html$/i.test(p)){var c='';try{c=new URLSearchParams(location.search).get('c')||''}catch(e){};return '../model/'+encodeURIComponent(c)+'.html'}
 var m=p.match(/\/en\/([a-z0-9_\-]+\.html)$/i);
 if(m)return '../'+m[1].toLowerCase();
 return '../index.html';
}
function saveLang(l){try{LS.setItem('dressingo_lang',l)}catch(e){}}
function installNow(){
 var f=window.__dgInstall;
 if(typeof f==='function'){f();return}
 var ua=navigator.userAgent||"";
 if(/iphone|ipad|ipod/i.test(ua))toast(T("اضغط زر المشاركة ↗ ثم «إضافة إلى الشاشة الرئيسية»","Tap Share ↗ then “Add to Home Screen”"));
 else toast(T("من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»","Open the browser menu and choose “Add to Home screen”"));
}
function initMenu(){
 var host=document.querySelector("header.top");
 if(!host||document.getElementById("dgMenuBtn"))return;
 var btn=document.createElement("button");
 btn.type="button";btn.id="dgMenuBtn";btn.className="dg-hbtn";
 btn.setAttribute("aria-label",T("القائمة","Menu"));btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","dgDrawer");
 btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
 var cn=host.querySelector(".catnav");
 if(cn&&cn.parentNode===host)host.insertBefore(btn,cn);else host.appendChild(btn);
 var ov=document.createElement("div");ov.className="dg-drov";ov.id="dgDrov";
 var dr=document.createElement("aside");dr.className="dg-drawer";dr.id="dgDrawer";dr.setAttribute("role","dialog");dr.setAttribute("aria-modal","true");dr.setAttribute("aria-label",T("القائمة","Menu"));
 var langHref=isEn()?arUrl2():enUrl2();
 var langTxt=isEn()?"العربية":"English";
 var pre=/\/blog\//.test(location.pathname)?"../":"";
 var blogHref=isEn()?"../blog/":(pre+"blog/");
 var curFile=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 var isCur=function(f){return curFile===f.toLowerCase()||(f==='blog/'&&/\/blog\//.test(location.pathname))};
 var dCats=[
  ["women.html","بيجامات نسائية","Women's pyjamas",217],
  ["sets.html","روبات ستان","Satin robes",68],
  ["shorts.html","أطقم ستان","Satin sets",176],
  ["lingerie.html","لانجري","Lingerie",64],
  ["men.html","بيجامات رجالي","Men's pyjamas",78],
  ["modest.html","أطقم وفساتين","Women's sets",63],
  ["women_underwear.html","داخلي نسائي","Women's underwear",220],
  ["men_underwear.html","داخلي رجالي","Men's underwear",113],
  ["socks.html","جوارب","Socks",48],
  ["broken_series.html","سيريات مكسورة","Outlet series",138]
 ];
 var dCatsHtml=dCats.map(function(c){
  var on=isCur(c[0]);
  return '<a class="dg-dcat'+(on?' on" aria-current="page':'')+'" href="'+pre+c[0]+'"><span>'+esc(isEn()?c[2]:c[1])+'</span><small>'+c[3]+'</small></a>';
 }).join("");
 var waHref=esc(waLink(T("مرحباً Dressingo 👋 بدي الكتالوج والأسعار بالجملة.","Hello Dressingo, I want the catalog and wholesale prices.")));
 dr.innerHTML=
  '<div class="dg-dhead">'+
   '<a class="dg-dbrand" href="'+pre+'index.html"><img src="'+pre+'img/logo-mark.svg" alt="" width="34" height="34"><span><b>Dressingo</b><small>'+esc(T("جملة أونلاين · إسطنبول","Wholesale · Istanbul"))+'</small></span></a>'+
   '<button type="button" class="dg-dclose" aria-label="'+esc(T("إغلاق","Close"))+'">'+XBTN+'</button>'+
  '</div>'+
  '<form class="dg-dsearch" action="'+pre+'all.html" method="get" role="search">'+
   '<input type="search" name="q" placeholder="'+esc(T("ابحث بالكود أو القسم…","Search by code or section…"))+'" autocomplete="off">'+
   '<button type="submit" aria-label="'+esc(T("بحث","Search"))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>'+
  '</form>'+
  '<div class="dg-dbody">'+
   '<a class="dg-ditem dg-ditem-all'+(isCur('all.html')?' on" aria-current="page':'')+'" href="'+pre+'all.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg><span>'+esc(T("كل المنتجات","All products"))+'</span><em class="dg-dpill">1,039</em></a>'+
   '<a class="dg-ditem dg-ditem-new'+(isCur('new.html')?' on" aria-current="page':'')+'" href="'+pre+'new.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg><span>'+esc(T("وصل جديد","New arrivals"))+'</span><em class="dg-dpill">'+esc(T("جديد","New"))+'</em></a>'+
   '<div class="dg-dquick">'+
    '<a class="dg-dq" id="dgDrCart" href="'+pre+'cart.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2l2 11h10l2-7H7"/><circle cx="10" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg><span>'+esc(T("السلة","Cart"))+'</span><em class="dg-dbadge" id="dgDrCartN" hidden></em></a>'+
    '<button type="button" class="dg-dq" id="dgDrFav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.4-4.3-7.4-9.8a4.2 4.2 0 0 1 7.4-2.7 4.2 4.2 0 0 1 7.4 2.7c0 5.5-7.4 9.8-7.4 9.8Z"/></svg><span>'+esc(T("المفضلة","Saved"))+'</span><em class="dg-dbadge" id="dgDrFavN" hidden></em></button>'+
   '</div>'+
   '<div class="dg-dlab"><span>'+esc(T("الأقسام","Sections"))+'</span><span>10</span></div>'+
   '<div class="dg-dcats">'+dCatsHtml+'</div>'+
   '<div class="dg-dlab"><span>'+esc(T("المزيد","More"))+'</span></div>'+
   '<a class="dg-ditem'+(isCur('index.html')?' on" aria-current="page':'')+'" href="'+pre+'index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7M6 10v9h12v-9"/></svg><span>'+esc(T("الرئيسية","Home"))+'</span></a>'+
   '<a class="dg-ditem'+(isCur('shipping.html')?' on" aria-current="page':'')+'" href="'+pre+'shipping.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg><span>'+esc(T("الشحن لبلدك","Shipping"))+'</span></a>'+
   '<a class="dg-ditem'+(isCur('blog/')?' on" aria-current="page':'')+'" href="'+blogHref+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/></svg><span>'+esc(T("المدونة","Blog"))+'</span></a>'+
   '<button type="button" class="dg-ditem" id="dgMenuInstall" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M5 20h14"/></svg><span>'+esc(T("ثبّت الموقع على شاشة التلفون","Add Dressingo to your home screen"))+'</span></button>'+
  '</div>'+
  '<div class="dg-dfoot">'+
   '<a class="dg-dwa" href="'+waHref+'" target="_blank" rel="noopener" data-wa="1">'+svgWa()+'<span>'+esc(T("اطلب على واتساب","Order on WhatsApp"))+'</span></a>'+
   '<div class="dg-dutil">'+
    '<a class="dg-dlang" id="dgMenuLang" href="'+esc(langHref)+'" hreflang="'+(isEn()?'ar':'en')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg><span>'+esc(langTxt)+'</span></a>'+
    '<span class="dg-dhours">'+esc(T("يومياً 10:00–21:00","Daily 10:00–21:00"))+'</span>'+
   '</div>'+
  '</div>';
 document.body.appendChild(ov);document.body.appendChild(dr);
 function syncDrBadges(){
  try{
   var cn=cart().length,ce=document.getElementById("dgDrCartN");
   if(ce){ce.textContent=cn?String(cn):"";ce.hidden=!cn}
   var fn=favs().length,fe=document.getElementById("dgDrFavN");
   if(fe){fe.textContent=fn?String(fn):"";fe.hidden=!fn}
  }catch(e){}
 }
 var lockT=0;
 function open(){
  clearTimeout(lockT);
  ov.classList.add("on");dr.classList.add("on");
  btn.setAttribute("aria-expanded","true");
  requestAnimationFrame(function(){
   syncDrBadges();
   try{var c=dr.querySelector(".dg-dclose");if(c)c.focus({preventScroll:true})}catch(e){}
  });
  lockT=setTimeout(function(){if(dr.classList.contains("on"))document.documentElement.classList.add("dg-dr-open")},180);
 }
 function close(){
  clearTimeout(lockT);
  ov.classList.remove("on");dr.classList.remove("on");
  document.documentElement.classList.remove("dg-dr-open");
  btn.setAttribute("aria-expanded","false");
  try{btn.focus({preventScroll:true})}catch(e){}
 }
 btn.addEventListener("click",function(e){e.preventDefault();open()});
 ov.addEventListener("click",close);
 dr.querySelector(".dg-dclose").addEventListener("click",close);
 var favB=document.getElementById("dgDrFav");
 if(favB)favB.addEventListener("click",function(){close();setTimeout(function(){try{openFavSheet()}catch(e){}},60)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&dr.classList.contains("on"))close()});
 var ml=document.getElementById("dgMenuLang");
 if(ml)ml.addEventListener("click",function(){saveLang(isEn()?"ar":"en")});
 var inst=document.getElementById("dgMenuInstall");
 if(inst)inst.addEventListener("click",function(){installNow()});
 if(window.__dgShowInstall)window.__dgShowInstall();
}

/* ---------- (5) نموذج «ابعثلي الكتالوج والأسعار عالواتساب» بالرئيسية ---------- */
var COUNTRIES=["السعودية","الإمارات","الكويت","قطر","البحرين","عُمان","العراق","الأردن","فلسطين","لبنان","سوريا","اليمن","مصر","ليبيا","تونس","الجزائر","المغرب","السودان","موريتانيا","الصومال","جيبوتي","جزر القمر"];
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
 sec.innerHTML='<div class="dg-cbox"><h2 id="dgCatH">اطلب تسعيرة وكتالوج لبلدك</h2>'+
  '<p>اكتب اسم محلك وبلدك — بتفتح رسالة واتساب جاهزة نردّ عليك فوراً بالأسعار وتفاصيل الشحن.</p>'+
  '<form class="dg-cform" id="dgCatForm" novalidate>'+
  '<label><span>اسم المحل <small>(اختياري)</small></span><input id="dgShop" type="text" maxlength="60" autocomplete="organization" placeholder="مثلاً: بوتيك الياسمين" value="'+esc(b.shop||"")+'"></label>'+
  '<label><span>البلد</span><select id="dgCo" class="'+(b.co?"":"is-empty")+'"><option value="">اختار البلد…</option>'+opts+'</select></label>'+
  '<a class="btn-wa" id="dgCatWa" href="#" target="_blank" rel="noopener">'+svgWa()+'<span>ابعث الطلب على واتساب</span></a>'+
  '<p class="dg-cnote">الرسالة بتوصلك جاهزة للضغط · الرد يومياً <span dir="ltr">10:00–21:00</span> بتوقيت إسطنبول</p>'+
  '</form></div>';
 if(host.parentNode)host.parentNode.insertBefore(sec,host);else host.appendChild(sec);
 var f=document.getElementById("dgCatForm");
 var coSel=document.getElementById("dgCo");
 function syncCoEmpty(){if(coSel)coSel.classList.toggle("is-empty",!coSel.value)}
 f.addEventListener("input",function(e){
  updCatLink();syncCoEmpty();
  var shop=(document.getElementById("dgShop")||{}).value||"",co=(coSel||{}).value||"";
  buyerSet({shop:shop,co:co});
 });
 f.addEventListener("change",function(){updCatLink();syncCoEmpty()});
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

function initReveal(){
 try{
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(!("IntersectionObserver" in window))return;
  var sel="section.newin,section.cats,section.feat,section.svc,section.how,section.dg-cats,section.trust,section.reels,section.faq,.ship .opt,.ship .cta-box,.mp-rel";
  var io=new IntersectionObserver(function(es){
   es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add("dg-in");io.unobserve(e.target)}
   });
  },{threshold:0.04,rootMargin:"40px 0px 80px 0px"});
  var scan=function(){
   var vh=window.innerHeight||800;
   Array.prototype.forEach.call(document.querySelectorAll(sel),function(el){
    if(el.dataset.dgRv)return;
    el.dataset.dgRv="1";
    var top=el.getBoundingClientRect().top;
    if(top>vh*0.92){
     el.classList.add("dg-rv");
     io.observe(el);
    }else{
     el.classList.add("dg-in");
    }
   });
  };
  scan();
  setTimeout(scan,700);
  setTimeout(function(){
   var vh=window.innerHeight||800;
   Array.prototype.forEach.call(document.querySelectorAll(".dg-rv:not(.dg-in)"),function(el){
    if(el.getBoundingClientRect().top<vh*1.1){el.classList.add("dg-in");io.unobserve(el)}
   });
  },1800);
 }catch(e){}
}
function initHeroType(){
 try{
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var nodes=document.querySelectorAll(".hero .hero-line, .hero .lead");
  var target=null;
  for(var i=0;i<nodes.length;i++){
   if(nodes[i].offsetParent!==null){target=nodes[i];break}
  }
  if(!target||target.dataset.dgTyped)return;
  var txt=(target.textContent||"").replace(/\s+/g," ").trim();
  if(!txt)return;
  target.dataset.dgTyped="1";
  target.classList.add("ht-on");
  target.innerHTML='<span class="ht-ghost" aria-hidden="true">'+esc(txt)+'</span><span class="ht-live" aria-live="off"></span>';
  var live=target.querySelector(".ht-live");
  if(!live)return;
  var idx=0;
  function step(){
   idx++;
   live.textContent=txt.slice(0,idx);
   if(idx<txt.length){
    var ch=txt.charAt(idx-1);
    var delay=(ch==="،"||ch==="—"||ch===",")?90:24;
    setTimeout(step,delay);
   }else{
    setTimeout(function(){live.classList.remove("ht-typing")},900);
   }
  }
  setTimeout(function(){live.classList.add("ht-typing");step()},380);
 }catch(e){}
}
function initReels(){
 var figs=document.querySelectorAll(".reels .reel-g figure");
 if(!figs.length)return;
 var PLAY_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.5 6.2c0-.9.98-1.46 1.76-.99l9.2 5.8c.72.45.72 1.53 0 1.98l-9.2 5.8c-.78.47-1.76-.09-1.76-.99V6.2Z"/></svg>';
 var VOL_ON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
 var VOL_OFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m22 9-6 6M16 9l6 6"/></svg>';
 var EXP_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
 var CLOSE_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
 var PREV_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
 var NEXT_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
 var reels=[];
 Array.prototype.forEach.call(figs,function(fig){
  var vid=fig.querySelector("video");if(!vid)return;
  var se=vid.querySelector("source");
  var src=(se&&se.getAttribute("src"))||vid.getAttribute("src")||"";
  var poster=vid.getAttribute("poster")||"";
  var cap=fig.querySelector("figcaption");
  var title=cap?(cap.textContent||"").trim():"";
  reels.push({fig:fig,vid:vid,src:src,poster:poster,title:title});
 });
 function pauseAll(exceptVid){
  reels.forEach(function(r){if(r.vid!==exceptVid&&!r.vid.paused){try{r.vid.pause()}catch(e){}}});
 }
 var lbState={lb:null,vid:null,stage:null,title:null,mute:null,idx:0};
 function syncLbMute(){
  if(!lbState.mute||!lbState.vid)return;
  lbState.mute.innerHTML=lbState.vid.muted?VOL_OFF:VOL_ON;
 }
 function closeReelModal(){
  if(!lbState.lb)return;
  try{if(lbState.vid)lbState.vid.pause()}catch(e){}
  lbState.lb.hidden=true;
 }
 function loadReelModal(idx){
  idx=(idx+reels.length)%reels.length;
  lbState.idx=idx;
  var item=reels[idx];
  if(!item||!lbState.vid)return;
  lbState.title.textContent=item.title||"فيديو";
  lbState.vid.poster=item.poster||"";
  lbState.vid.src=item.src||"";
  lbState.vid.muted=false;
  syncLbMute();
  var p=lbState.vid.play();
  if(p&&p.catch)p.catch(function(){lbState.vid.muted=true;syncLbMute();lbState.vid.play().catch(function(){})});
 }
 function openReelModal(startIdx){
  if(!lbState.lb){
   var lb=document.createElement("div");lb.id="dgReelLb";lb.className="reel-lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.hidden=true;
   lb.innerHTML='<div class="reel-lb-stage" id="dgReelStage">'+
    '<video playsinline loop preload="metadata"></video>'+
    '<div class="reel-lb-top"><span class="reel-lb-t" id="dgReelTitle"></span><div class="reel-lb-acts">'+
    '<button type="button" class="reel-btn" id="dgReelMute" aria-label="كتم أو تشغيل الصوت">'+VOL_ON+'</button>'+
    '<button type="button" class="reel-btn" id="dgReelClose" aria-label="إغلاق">'+CLOSE_SVG+'</button>'+
    '</div></div>'+
    '<button type="button" class="reel-play" aria-label="تشغيل الفيديو">'+PLAY_SVG+'</button>'+
    '<button type="button" class="reel-lb-nav reel-lb-prev" id="dgReelPrev" aria-label="السابق">'+PREV_SVG+'</button>'+
    '<button type="button" class="reel-lb-nav reel-lb-next" id="dgReelNext" aria-label="التالي">'+NEXT_SVG+'</button>'+
    '</div>';
   document.body.appendChild(lb);
   lbState.lb=lb;
   lbState.stage=lb.querySelector("#dgReelStage");
   lbState.vid=lb.querySelector("video");
   lbState.title=lb.querySelector("#dgReelTitle");
   lbState.mute=lb.querySelector("#dgReelMute");
   lbState.vid.addEventListener("play",function(){lbState.stage.classList.add("is-playing");syncLbMute()});
   lbState.vid.addEventListener("pause",function(){lbState.stage.classList.remove("is-playing")});
   lb.addEventListener("click",function(e){if(e.target===lb)closeReelModal()});
   lb.querySelector("#dgReelClose").addEventListener("click",function(e){e.stopPropagation();closeReelModal()});
   lbState.mute.addEventListener("click",function(e){e.stopPropagation();lbState.vid.muted=!lbState.vid.muted;syncLbMute()});
   lb.querySelector("#dgReelPrev").addEventListener("click",function(e){e.stopPropagation();loadReelModal(lbState.idx-1)});
   lb.querySelector("#dgReelNext").addEventListener("click",function(e){e.stopPropagation();loadReelModal(lbState.idx+1)});
   lbState.stage.addEventListener("click",function(e){
    if(e.target.closest&&e.target.closest(".reel-btn,.reel-lb-nav"))return;
    if(lbState.vid.paused){lbState.vid.play().catch(function(){})}else{lbState.vid.pause()}
   });
   document.addEventListener("keydown",function(e){
    if(!lbState.lb||lbState.lb.hidden)return;
    if(e.key==="Escape")closeReelModal();
    else if(e.key==="ArrowLeft")loadReelModal(lbState.idx+1);
    else if(e.key==="ArrowRight")loadReelModal(lbState.idx-1);
   });
  }
  lbState.lb.hidden=false;
  loadReelModal(startIdx);
 }
 reels.forEach(function(it,idx){
  var fig=it.fig,vid=it.vid;
  if(fig.classList.contains("reel-ready"))return;
  vid.controls=false;vid.removeAttribute("controls");
  vid.playsInline=true;vid.setAttribute("playsinline","");
  vid.loop=true;vid.setAttribute("loop","");
  var box=document.createElement("div");box.className="reel-box";
  vid.parentNode.insertBefore(box,vid);
  box.appendChild(vid);
  fig.classList.add("reel-ready");
  box.insertAdjacentHTML("beforeend",
   '<div class="reel-ctrls">'+
   '<button type="button" class="reel-btn reel-mute" aria-label="كتم أو تشغيل الصوت">'+VOL_ON+'</button>'+
   '<button type="button" class="reel-btn reel-exp" aria-label="عرض بشاشة كاملة">'+EXP_SVG+'</button>'+
   '</div>'+
   '<button type="button" class="reel-play" aria-label="تشغيل الفيديو">'+PLAY_SVG+'</button>'+
   (it.title?'<span class="reel-cap">'+esc(it.title)+'</span>':'')
  );
  var muteBtn=box.querySelector(".reel-mute"),expBtn=box.querySelector(".reel-exp");
  function syncMute(){if(muteBtn)muteBtn.innerHTML=vid.muted?VOL_OFF:VOL_ON}
  box.addEventListener("click",function(e){
   if(e.target.closest&&e.target.closest(".reel-mute,.reel-exp"))return;
   if(vid.paused){
    pauseAll(vid);
    vid.muted=false;syncMute();
    var p=vid.play();
    if(p&&p.catch)p.catch(function(){vid.muted=true;syncMute();vid.play().catch(function(){})});
   }else{
    vid.pause();
   }
  });
  if(muteBtn)muteBtn.addEventListener("click",function(e){e.stopPropagation();vid.muted=!vid.muted;syncMute()});
  if(expBtn)expBtn.addEventListener("click",function(e){e.stopPropagation();pauseAll(null);openReelModal(idx)});
  vid.addEventListener("play",function(){fig.classList.add("is-playing");syncMute()});
  vid.addEventListener("pause",function(){fig.classList.remove("is-playing")});
  vid.addEventListener("ended",function(){fig.classList.remove("is-playing")});
 });
}
/* ---------- init ---------- */
function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn()}
ready(function(){
 try{injectCss()}catch(e){}
 try{initSiteData()}catch(e){}
 try{document.querySelectorAll("header.top .brand-t b").forEach(function(b){if(/^DRESSINGO$/i.test((b.textContent||"").trim()))b.textContent="Dressingo"})}catch(e){}
 try{initHeaderWa()}catch(e){}
 try{initCatnavFade()}catch(e){}
 try{initWaFab()}catch(e){}
 try{initFav()}catch(e){}
 try{initCartBak()}catch(e){}
 try{initRestore();watchRestoreLang()}catch(e){}
 try{initExit()}catch(e){}
 try{initMenu()}catch(e){}
 try{initPwa()}catch(e){}
 try{initCatForm()}catch(e){}
 try{initHeroType()}catch(e){}
 try{initReels()}catch(e){}
 try{initReveal()}catch(e){}
 try{initPixel()}catch(e){}
 try{initPixelEvents()}catch(e){}
 try{trackViewed();setTimeout(trackViewed,900);setTimeout(trackViewed,2600)}catch(e){}
 try{if(isCartPage()&&cart().length)px("InitiateCheckout",{content_ids:cart().map(function(x){return codeOf(x)}),content_type:"product",num_items:cart().length})}catch(e){}
});
})();
