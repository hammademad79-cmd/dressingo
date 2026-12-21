(function(){try{var u=navigator.userAgent||"";if(/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|MessengerLite|; wv\)/.test(u))document.documentElement.classList.add("iab")}catch(e){}})();
(function(){
var NEW24={"900":1,"901":1,"902":1,"918":1,"929":1,"940":1,"942":1,"723":1,"340":1,"205":1,"960":1,"354":1,"061":1,"091":1,"2078":1,"532":1,"529":1,"574":1,"346":1,"355":1,"8945-7":1,"021":1,"4101":1,"335":1};
var WA="905334491040",WAD="+90 533 449 10 40",KEY="dt_list_v1",BKEY="dt_buyer_v1";
var COUNTRIES=["السعودية", "الإمارات", "الكويت", "قطر", "البحرين", "عُمان", "العراق", "الأردن", "فلسطين", "لبنان", "سوريا", "اليمن", "مصر", "ليبيا", "تونس", "الجزائر", "المغرب", "السودان", "موريتانيا", "الصومال", "جيبوتي", "جزر القمر"];
function load(){try{var l=JSON.parse(localStorage.getItem(KEY))||[];return l.filter(function(it){return it&&it.c}).map(function(it){it.q=Math.max(1,Math.min(99,parseInt(it.q,10)||1));return it})}catch(e){return[]}}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
function loadB(){try{return JSON.parse(localStorage.getItem(BKEY))||{}}catch(e){return{}}}
function saveB(){try{localStorage.setItem(BKEY,JSON.stringify(buyer))}catch(e){}}
var list=load(),buyer=loadB();
function tot(){return list.reduce(function(s,it){return s+(it.q||1)},0)}
function ser(n){return n===1?"سيري واحد":n===2?"سيريين":n+" سيري"}
function country(){return buyer.co==="__o"?(buyer.co2||"").trim():(buyer.co||"")}
function msg(){
 var sh=(buyer.shop||"").trim(),co=country(),ci=(buyer.city||"").trim(),t;
 if(!list.length){t="مرحباً Dressingo، أنا صاحب محل وبدي الكتالوج والأسعار بالجملة.";}
 else{
  t="مرحباً Dressingo 👋\nبدي أسعار هالموديلات بالجملة:\n\n";
  list.forEach(function(it,i){t+=(i+1)+") كود "+it.c+" × "+ser(it.q||1)+(it.k?" ("+it.k+")":"")+(it.n?" 🆕 موديل جديد، بدي عرض سعر":"")+"\n"});
  t+="\nالمجموع: "+ser(tot())+" من "+list.length+" موديل";
 }
 var info="";
 if(sh)info+="\nاسم المحل: "+sh;
 if(co)info+="\nالبلد: "+co;
 if(ci)info+="\nالمدينة: "+ci;
 if(info)t+="\n"+info;
 return t;
}
function url(){return "https://wa.me/"+WA+"?text="+encodeURIComponent(msg())}
function has(c){return list.some(function(it){return it.c===c})}
function setQ(c,d){list.forEach(function(it){if(it.c===c)it.q=Math.max(1,Math.min(99,(it.q||1)+d))});save(list);render()}
function buyerForm(){
 var ul=document.getElementById("sheet-list");if(!ul||document.getElementById("buyer"))return;
 var p=document.querySelector("#sheet .sheet-in > p.muted");if(p)p.textContent="حدّد كم سيري بدك من كل كود، وضيف اسم محلك وبلدك (اختياري). بتنبعت كلها برسالة واتساب جاهزة. وتقدر تطلب سيري واحد من كل موديل وتنوّع بين الموديلات لحد ما تكمّل كرتونة (الحد الأدنى كرتونة).";
 var f=document.createElement("div");f.id="buyer";f.className="buyer";
 f.innerHTML='<p class="buyer-h">معلوماتك <small>(اختياري)</small></p>'+
  '<label><span>اسم المحل</span><input id="b-shop" type="text" autocomplete="organization" maxlength="60" placeholder="مثلاً: بوتيك الياسمين"></label>'+
  '<label><span>البلد</span><select id="b-co"><option value="">اختار البلد…</option>'+COUNTRIES.map(function(c){return '<option>'+c+'</option>'}).join("")+'<option value="__o">بلد تاني</option></select></label>'+
  '<label id="b-co2-l" hidden><span>اكتب البلد</span><input id="b-co2" type="text" maxlength="40"></label>'+
  '<label><span>المدينة</span><input id="b-city" type="text" autocomplete="address-level2" maxlength="40" placeholder="مثلاً: عمّان"></label>';
 ul.parentNode.insertBefore(f,ul.nextSibling);
 var sh=document.getElementById("b-shop"),co=document.getElementById("b-co"),co2=document.getElementById("b-co2"),ci=document.getElementById("b-city"),l2=document.getElementById("b-co2-l");
 sh.value=buyer.shop||"";co.value=buyer.co||"";co2.value=buyer.co2||"";ci.value=buyer.city||"";l2.hidden=co.value!=="__o";
 function up(){buyer={shop:sh.value,co:co.value,co2:co2.value,city:ci.value};l2.hidden=co.value!=="__o";saveB();links()}
 [sh,co2,ci].forEach(function(x){x.addEventListener("input",up)});co.addEventListener("change",up);
}
function links(){["lb-send","sheet-send"].forEach(function(id){var a=document.getElementById(id);if(a)a.href=url()})}
function render(){
 var bar=document.getElementById("listbar"),n=document.getElementById("lb-n");
 if(bar){bar.hidden=!list.length;n.textContent=list.length;var lt=document.getElementById("lb-t");if(lt)lt.textContent=" موديل · "+ser(tot())}
 document.body.classList.toggle("has-list",!!(bar&&list.length));
 links();
 document.querySelectorAll(".add").forEach(function(b){var on=has(b.dataset.code);b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"✓ بالقائمة":"+ أضف للسلة"});
 var ul=document.getElementById("sheet-list");
 if(ul){ul.innerHTML="";
  if(!list.length){var e=document.createElement("li");e.className="sl-empty";e.textContent="القائمة فاضية. اضغط «أضف للسلة» على أي موديل.";ul.appendChild(e)}
  list.forEach(function(it){var li=document.createElement("li");var s=document.createElement("span");s.className="sl-t";var b=document.createElement("b");b.dir="ltr";b.textContent=it.c;s.appendChild(b);if(it.k){var k=document.createElement("small");k.textContent=it.k;s.appendChild(k)}
  var q=document.createElement("span");q.className="qty";
  var mi=document.createElement("button");mi.type="button";mi.textContent="−";mi.setAttribute("aria-label","سيري أقل للكود "+it.c);mi.disabled=(it.q||1)<=1;mi.addEventListener("click",function(){setQ(it.c,-1)});
  var v=document.createElement("output");v.textContent=it.q||1;v.setAttribute("aria-label","عدد السيريات");
  var pl=document.createElement("button");pl.type="button";pl.textContent="+";pl.setAttribute("aria-label","سيري زيادة للكود "+it.c);pl.addEventListener("click",function(){setQ(it.c,1)});
  var u=document.createElement("small");u.textContent="سيري";
  q.appendChild(mi);q.appendChild(v);q.appendChild(pl);q.appendChild(u);
  var x=document.createElement("button");x.type="button";x.className="rm";x.textContent="شيل";x.setAttribute("aria-label","شيل الكود "+it.c);x.addEventListener("click",function(){list=list.filter(function(o){return o.c!==it.c});save(list);render()});
  li.appendChild(s);li.appendChild(q);li.appendChild(x);ul.appendChild(li)})}
}
/* ---- catalog data (data/catalog.json, data/site.json) ---- */
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
/* v7 (Nov 8): display-only group labels, so only real maternity models read «ملابس حوامل».
   Checked against the factories' own printed descriptions (HAMİLE / LOHUSA = maternity). catalog.json is untouched;
   a fix applies only while the model still has its old group, so anything the owner changes in the editor wins. */
var GFIX={"w-3479":["أطقم روب وحوامل","ملابس حوامل"],"w-3480":["أطقم روب وحوامل","ملابس حوامل"],"w-3481":["أطقم روب وحوامل","ملابس حوامل"],"w-3482":["أطقم روب وحوامل","ملابس حوامل"],"w-3483":["أطقم روب وحوامل","ملابس حوامل"],"w-3484":["أطقم روب وحوامل","ملابس حوامل"],"w-3485":["أطقم روب وحوامل","ملابس حوامل"],"w-3486":["أطقم روب وحوامل","ملابس حوامل"],"w-3487":["أطقم روب وحوامل","ملابس حوامل"],"w-3488":["أطقم روب وحوامل","ملابس حوامل"],"w-3489":["أطقم روب وحوامل","ملابس حوامل"],"w-3490":["أطقم روب وحوامل","ملابس حوامل"],"w-3442":["أطقم روب وحوامل","ملابس حوامل"],"w-2335":["أطقم روب وحوامل","ملابس حوامل"],"w-2336":["أطقم روب وحوامل","ملابس حوامل"],"w-2337":["أطقم روب وحوامل","ملابس حوامل"],"w-2338":["أطقم روب وحوامل","ملابس حوامل"],"w-2339":["أطقم روب وحوامل","ملابس حوامل"],"w-2340":["أطقم روب وحوامل","ملابس حوامل"],"w-2341":["أطقم روب وحوامل","ملابس حوامل"],"w-2342":["أطقم روب وحوامل","ملابس حوامل"],"w-2343":["أطقم روب وحوامل","ملابس حوامل"],"w-2344":["أطقم روب وحوامل","ملابس حوامل"],"w-2345":["أطقم روب وحوامل","ملابس حوامل"],"w-2346":["أطقم روب وحوامل","ملابس حوامل"],"w-2347":["أطقم روب وحوامل","ملابس حوامل"],"w-2305":["أطقم روب وحوامل","ملابس حوامل"],"w-1178":["أطقم روب وحوامل","ملابس حوامل"],"w-1179":["أطقم روب وحوامل","ملابس حوامل"],"w-1180":["أطقم روب وحوامل","ملابس حوامل"],"w-1181":["أطقم روب وحوامل","ملابس حوامل"],"w-0736":["أطقم روب وحوامل","ملابس حوامل"],"w-1041":["أطقم روب وحوامل","قمصان نوم (لبس بيت)"],"w-1042":["أطقم روب وحوامل","قمصان نوم (لبس بيت)"],"w-1006":["أطقم روب وحوامل","قمصان نوم (لبس بيت)"],"w-0811":["أطقم روب وحوامل","روب صباحية (لبس بيت)"],"w-0812":["أطقم روب وحوامل","روب صباحية (لبس بيت)"],"w-c840-850":["مجموعة الحوامل","ملابس حوامل"],"w-c840-851":["مجموعة الحوامل","ملابس حوامل"],"w-c840-860":["مجموعة الحوامل","ملابس حوامل"],"u-c801-509":["شورت نسائي","تايت (ليغنز) نسائي"],"u-c801-510":["شورت نسائي","تايت (ليغنز) نسائي"]};
var GREN={"أطقم روب وحوامل": ["ملابس حوامل", "قمصان نوم (لبس بيت)", "روب صباحية (لبس بيت)"], "مجموعة الحوامل": ["ملابس حوامل"]};
function fixGroups(d){try{var used={};(d.models||[]).forEach(function(m){var f=GFIX[m.id];if(f&&m.g===f[0])m.g=f[1];if(m.g)used[m.g]=1});
 (d.cats||[]).forEach(function(c){if(!c.groups)return;var out=[];c.groups.forEach(function(g){var r=GREN[g];if(r&&!used[g]){r.forEach(function(x){if(out.indexOf(x)<0)out.push(x)})}else if(out.indexOf(g)<0)out.push(g)});c.groups=out})}catch(e){}}
/* v7: centre every product photo the same way. Many supplier photos carry wide white margins on one side,
   so the model sat to the right or left. Each photo is measured once (tiny canvas), its white margins are
   trimmed, and it is fitted and centred in the 3:4 frame. If anything fails the photo stays as it was. */
/* v12: photo centring is precomputed offline (same rule as the v7 canvas trim), so phones do no canvas work. */
var FITP={"img/p/l-825-0.webp":[-21.91,-1.62,98.62,98.62],"img/p/l-826-0.webp":[21.7,-0.03,97.03,97.03],"img/p/m-12085-a-1.webp":[12.08,3.0,88.79,94.0],"img/p/m-12086-a-0.webp":[13.03,3.0,88.74,94.0],"img/p/m-12087-a-0.webp":[12.91,3.0,89.03,94.0],"img/p/m-12088-a-0.webp":[11.98,3.0,89.03,94.0],"img/p/m-12089-a-0.webp":[12.91,3.0,89.03,94.0],"img/p/m-c940-028-2.webp":[-3.57,3.0,88.66,94.0],"img/p/m-c940-028-3.webp":[-5.38,3.0,88.6,94.0],"img/p/m-c940-102-0.webp":[12.16,3.0,88.6,94.0],"img/p/m-c940-106-0.webp":[-4.37,3.0,88.47,94.0],"img/p/m-c940-107-0.webp":[-6.3,3.0,88.6,94.0],"img/p/m-c940-107-2.webp":[-2.56,3.0,88.53,94.0],"img/p/m-c940-137-1.webp":[-2.61,3.0,88.6,94.0],"img/p/m-c940-154-0.webp":[21.35,3.0,88.73,94.0],"img/p/m-c940-155-3.webp":[-2.61,3.0,88.6,94.0],"img/p/m-c940-160-1.webp":[16.28,1.6,89.92,95.4],"img/p/m-c940-163-3.webp":[12.64,1.6,89.66,95.4],"img/p/m-c940-164-1.webp":[11.35,3.0,88.34,94.0],"img/p/s-502-0.webp":[25.57,-0.19,101.97,101.97],"img/p/s-509-0.webp":[-25.63,-1.86,103.72,103.72],"img/p/s-c832-013-0.webp":[-5.18,-13.95,98.1,115.57],"img/p/u-20001-a-0.webp":[-3.51,3.0,88.57,94.0],"img/p/u-21005-h-0.webp":[3.0,3.0,83.56,94.0],"img/p/u-2741-h-0.webp":[0.01,3.0,88.86,94.0],"img/p/u-c801-004-0.webp":[-1.58,3.0,88.42,94.0],"img/p/u-c801-005-0.webp":[-8.01,-1.34,92.81,98.34],"img/p/u-c801-012-0.webp":[-4.83,-8.75,94.0,105.75],"img/p/u-c801-025-0.webp":[-6.4,3.0,100.27,94.0],"img/p/u-c801-035-0.webp":[0.96,-1.09,87.19,98.09],"img/p/u-c801-038-0.webp":[-8.75,3.0,94.0,94.0],"img/p/u-c801-039-0.webp":[-5.81,3.0,94.0,94.0],"img/p/u-c801-043-0.webp":[13.14,-2.53,88.47,99.53],"img/p/u-c801-508-0.webp":[11.29,3.0,88.47,99.53],"img/p/u-c801-510-0.webp":[13.67,3.0,87.19,98.09],"img/p/u-c802-500-0.webp":[12.22,-2.53,88.47,99.53],"img/p/u-c804-003-0.webp":[19.33,3.0,52.59,94.0],"img/p/u-c804-008-2.webp":[0.11,3.0,88.7,94.0],"img/p/u-c804-009-1.webp":[0.16,3.0,88.6,94.0],"img/p/u-c804-010-1.webp":[-2.7,3.0,88.76,94.0],"img/p/u-c804-502-1.webp":[0.28,3.0,88.39,94.0],"img/p/u-c804-503-2.webp":[0.22,3.0,88.5,94.0],"img/p/u-c804-504-0.webp":[21.09,3.0,49.57,94.0],"img/p/u-c804-504-2.webp":[-0.83,3.0,88.73,94.0],"img/p/u-c804-506-0.webp":[23.3,3.0,47.47,94.0],"img/p/u-c804-507-1.webp":[0.24,3.0,88.47,94.0],"img/p/u-c804-507-2.webp":[-1.72,3.0,88.66,94.0],"img/p/u-c804-512-0.webp":[25.01,3.0,44.43,94.0],"img/p/u-c804-522-0.webp":[-1.87,3.0,88.91,94.0],"img/p/w-c841-001-1.webp":[16.77,3.0,88.6,94.0],"img/p/w-c841-005-0.webp":[13.5,3.0,83.44,94.0],"img/p/w-c841-014-0.webp":[-4.58,3.0,97.03,97.03],"img/p/x-336-0.webp":[25.34,-1.62,98.62,98.62],"img/p/x-361-0.webp":[-16.71,-0.03,97.03,97.03],"img/p/x-518-0.webp":[18.15,-1.62,98.62,98.62],"img/p/x-948-0.webp":[-16.71,-0.03,97.03,97.03]};
function fitAttr(s){var f=FITP[s];return f?' class="fit" style="left:'+f[0]+'%;top:'+f[1]+'%;width:'+f[2]+'%;height:'+f[3]+'%"':''}
function applyFit(img,s){img.removeAttribute("style");img.classList.remove("fit");var f=FITP[s];if(f){img.classList.add("fit");img.style.left=f[0]+"%";img.style.top=f[1]+"%";img.style.width=f[2]+"%";img.style.height=f[3]+"%"}}
function fitImg(){}
function fitAll(){}

/* ---------- v11 cart: a normal page (cart.html), no bars, drawers or overlays ---------- */
var CKEY="dt_cart_v1",CMEM=null;
function cRead(){var a=null;try{a=JSON.parse(localStorage.getItem(CKEY)||"null")}catch(e){a=null}if(!Array.isArray(a))a=CMEM||[];
 return a.filter(function(x){return x&&x.id}).slice(0,60)}
function cWrite(a){CMEM=a;try{localStorage.setItem(CKEY,JSON.stringify(a))}catch(e){}cUI()}
function cHas(id){return cRead().some(function(x){return x.id===id})}
function cUrl(a){var ids=(a||cRead()).map(function(x){return x.id});return "cart.html"+(ids.length?"?c="+encodeURIComponent(ids.join(",")).replace(/%2C/g,","):"")}
function cUI(){var a=cRead();
 document.querySelectorAll("a.top-cart").forEach(function(l){
  if(!l.querySelector("svg.cic")){l.innerHTML='<svg class="cic ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/></svg><b class="cart-n" hidden></b>';l.setAttribute("aria-label","سلة الطلب")}
 });
 document.querySelectorAll(".cart-n").forEach(function(n){n.textContent=a.length?String(a.length):"";n.hidden=!a.length});
 document.querySelectorAll("a.top-cart").forEach(function(l){var pre=/\/blog\//.test(location.pathname)?"../":"";l.setAttribute("href",pre+cUrl(a))});
 document.querySelectorAll(".cart-add").forEach(function(b){var on=a.some(function(x){return x.id===b.dataset.id});b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"✓ بالسلة":"+ أضف للسلة"})}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".cart-add");if(!b)return;e.preventDefault();
 var a=cRead(),id=b.dataset.id;if(a.some(function(x){return x.id===id}))a=a.filter(function(x){return x.id!==id});else a.push({id:id,c:b.dataset.code||"",k:b.dataset.cat||"",q:1});cWrite(a)});
function cartPage(cat){
 var box=document.getElementById("cart-list");if(!box)return;
 /* v18: cart.html?c=ids share link seeds the cart once, then is stripped from the URL (cRead no longer merges ?c=) */
 try{var u0=new URL(location.href);var qc=u0.searchParams.get("c");if(qc){var sd=cRead();qc.split(",").forEach(function(id){id=id.trim();if(id&&!sd.some(function(x){return x.id===id}))sd.push({id:id,q:1})});cWrite(sd);u0.searchParams.delete("c");history.replaceState(null,"",u0.pathname+u0.search+u0.hash)}}catch(e){}
 var byId={},cats={};try{(cat&&cat.cats||[]).forEach(function(c){cats[c.key]=c});(cat&&cat.models||[]).forEach(function(m){byId[m.id]=m})}catch(e){}
 var f=document.getElementById("cart-form"),err=document.getElementById("cart-err"),wa=document.getElementById("o-wa"),sent=document.getElementById("sent");
 function val(id){var x=document.getElementById(id);return x?String(x.value||"").trim():""}
 function items(){var known=Object.keys(byId).length>0;return cRead().filter(function(x){return !known||byId[x.id]}).map(function(x){var m=byId[x.id]||{};return {id:x.id,c:m.c||x.c||x.id,k:(cats[m.cat]||{}).title||x.k||"",q:x.q||1,n:x.n||""}})}
 function waText(){var it=items(),t="مرحباً Dressingo 👋\nبدي أطلب هالموديلات بالجملة:\n\n";
  it.forEach(function(x,i){t+=(i+1)+") كود "+x.c+(x.k?" ("+x.k+")":"")+" × "+x.q+" سيري"+(x.n?" — "+x.n:"")+"\n"});
  if(!it.length)t+="(لسا ما اخترت موديلات)\n";
  var nm=val("o-name"),ph=val("o-phone"),em=val("o-email"),co=val("o-country"),ci=val("o-city"),no=val("o-note");
  t+="\n"+(nm?"الاسم: "+nm+"\n":"")+(ph?"الرقم: "+ph+"\n":"")+(em?"الإيميل: "+em+"\n":"")+((co||ci)?"البلد: "+[co,ci].filter(Boolean).join(" – ")+"\n":"")+(no?"ملاحظة: "+no+"\n":"");
  return t}
 function orderBody(ch){var it=items(),cs=document.getElementById("o-consent");return {channel:ch,consent:!!(cs&&cs.checked),page:String(location.href).slice(0,160),name:val("o-name"),phone:val("o-phone"),email:val("o-email"),country:val("o-country"),city:val("o-city"),note:val("o-note"),items:it.map(function(x){return {c:x.c,k:x.k,q:x.q,n:x.n}}),hp:(f&&f.querySelector('[name=hp]')||{}).value||""}}
 if(wa)wa.addEventListener("click",function(){try{var b=orderBody("wa");if(!b.items.length&&!b.note)return;fetch(f.getAttribute("action"),{method:"POST",headers:{"content-type":"text/plain;charset=UTF-8"},body:JSON.stringify(b),keepalive:true,mode:"cors"}).catch(function(){})}catch(e){}});
 function sync(){if(wa)wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent(waText());var h=document.getElementById("o-ids");if(h)h.value=items().map(function(x){return x.c}).join(",")}
 function draw(){var it=items(),cn=document.getElementById("cart-count");if(cn)cn.textContent=it.length?"("+it.length+")":"";
  if(!it.length){box.innerHTML='<li class="cart-empty">السلة فاضية. افتح أي قسم واضغط «أضف للسلة» تحت الموديلات اللي بدك ياها.</li>';sync();return}
  box.innerHTML=it.map(function(x){var m=byId[x.id]||{},im=(m.img||[])[0]||"";
   return '<li class="cart-row" data-id="'+esc(x.id)+'">'+(im?'<img src="'+esc(im)+'" alt="" width="64" height="85" loading="lazy">':'<span class="cart-noimg"></span>')+
   '<div class="cart-info"><b dir="ltr">'+esc(x.c)+'</b><small>'+esc(x.k)+'</small>'+
   '<label class="cart-q"><span>سيري</span><input type="number" inputmode="numeric" min="1" max="99" value="'+(x.q||1)+'" data-f="q" aria-label="كم سيري للكود '+esc(x.c)+'"></label>'+
   '</div>'+
   '<button type="button" class="cart-rm" aria-label="شيل الكود '+esc(x.c)+'">×</button>'+
   '<input class="cart-n2" type="text" maxlength="80" placeholder="ملاحظة (اختياري)" aria-label="ملاحظة للكود '+esc(x.c)+' (اختياري)" value="'+esc(x.n||"")+'" data-f="n"></li>'}).join("");sync()}
 box.addEventListener("click",function(e){var b=e.target.closest(".cart-rm");if(!b)return;var id=b.closest(".cart-row").dataset.id;cWrite(cRead().filter(function(x){return x.id!==id}));try{var u=new URL(location.href);u.searchParams.delete("c");history.replaceState(null,"",u.pathname+u.search+u.hash)}catch(e2){}draw()});
 box.addEventListener("input",function(e){var t=e.target,r=t.closest(".cart-row");if(!r)return;var a=cRead();a.forEach(function(x){if(x.id===r.dataset.id){if(t.dataset.f==="q")x.q=Math.max(1,Math.min(99,parseInt(t.value,10)||1));if(t.dataset.f==="n")x.n=String(t.value).slice(0,80)}});cWrite(a);sync()});
 if(f){f.noValidate=true;f.addEventListener("input",function(){sync();if(err)err.hidden=true});
  f.addEventListener("submit",function(e){e.preventDefault();err.hidden=true;
   var nm=val("o-name"),ph=val("o-phone");
   if(!nm||ph.replace(/[^\d]/g,"").length<6){err.textContent="اكتب اسمك ورقم هاتف صحيح لنقدر نتواصل معك.";err.hidden=false;return}
   var it=items();if(!it.length&&!val("o-note")){err.textContent="السلة فاضية. ضيف موديلات أو اكتب الأكواد بالملاحظة.";err.hidden=false;return}
   var btn=document.getElementById("o-send");btn.disabled=true;btn.textContent="عم نبعت…";
   var body=orderBody("form");
   var done=function(ok){btn.disabled=false;btn.textContent="أرسل الطلب";
    if(ok){cWrite([]);f.hidden=true;document.querySelector(".cart-box").hidden=true;if(sent){sent.classList.add("on");try{sent.scrollIntoView()}catch(e3){}}}
    else{err.textContent="ما قدرنا نبعت الطلب هلق. جرّب مرة تانية، أو اضغط «أرسل عالواتساب».";err.hidden=false}};
   try{fetch(f.getAttribute("action"),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body),mode:"cors"}).then(function(r){return r.json()}).then(function(j){done(!!(j&&j.ok))}).catch(function(){done(false)})}catch(e4){done(false)}
  })}
 try{if(/[?&]sent=1/.test(location.search)&&sent){sent.classList.add("on");cWrite([])}}catch(e){}
 draw()}
var WAI='<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

/* ---------- v12: model page (model.html?c=<id>), plain flow, no slider or lightbox ---------- */
function modelPage(cat){
 var box=document.getElementById("mp-body");if(!box)return;
 var id="";try{id=new URLSearchParams(location.search).get("c")||""}catch(e){}
 var ms=(cat&&cat.models)||[],cats={};(cat&&cat.cats||[]).forEach(function(c){cats[c.key]=c});
 var m=ms.filter(function(x){return x.id===id&&!x.off})[0]||ms.filter(function(x){return String(x.c).toUpperCase()===String(id).toUpperCase()&&!x.off})[0];
 if(m&&/(^|\/)model\.html$/.test(location.pathname)){try{location.replace("model/"+encodeURIComponent(String(m.c).toLowerCase())+".html");return}catch(e){}}
 if(!m){box.innerHTML='<h1 class="mp-h">ما لقينا هالموديل</h1><p>يمكن انشال من الكتالوج. ابعتلنا الكود على واتساب أو <a href="index.html">ارجع للكتالوج</a>.</p><p><a class="btn-wa" href="https://wa.me/'+WA+'" target="_blank" rel="noopener">'+WAI+' اسألنا على واتساب</a></p>';return}
 var c=cats[m.cat]||{title:"",key:m.cat},t=c.title||"",im=m.img||[],w=m.w||480,h=m.h||600;
 document.title="كود "+m.c+" — "+t+" جملة | Dressingo Toptan";
 try{var ln=document.querySelector('link[rel="canonical"]');if(!ln){ln=document.createElement("link");ln.rel="canonical";document.head.appendChild(ln)}ln.href=location.origin+location.pathname.replace(/model\.html$/,"")+"model/"+encodeURIComponent(String(m.c).toLowerCase())+".html"}catch(e){}
 var cr=document.getElementById("mp-crumb");if(cr)cr.innerHTML='<a href="index.html">الرئيسية</a> ‹ <a href="'+esc(c.key)+'.html">'+esc(t)+'</a> ‹ كود <span dir="ltr">'+esc(m.c)+'</span>';
 var dl="";function row(k,v,ltr){if(v)dl+='<div><dt>'+k+'</dt><dd'+(ltr?' dir="ltr"':'')+'>'+esc(v)+'</dd></div>'}
 row("المقاسات",m.sizes,1);
 var st=serTxt(m);if(st)row("السيري",m.cat==="socks"?st:st+"، قطعة من كل مقاس");
 row("القماش",m.fabric);row("الألوان",m.colors);
 if(!m.sizes&&m.cat!=="socks")row("المقاسات","اسأل على واتساب");
 var link="";try{link=location.origin+location.pathname.replace(/model\.html$/,"")+"model/"+encodeURIComponent(String(m.c).toLowerCase())+".html"}catch(e){}
 var wtx="مرحباً Dressingo 👋\nبدي سعر الجملة لهالموديل: كود "+m.c+(t?" ("+t+")":"")+(m.new?" 🆕 موديل جديد":"")+(link?"\n"+link:"");
 var on=cHas(m.id);
 var rel=ms.filter(function(x){return x.id!==m.id&&!x.off&&x.cat===m.cat&&x.g===m.g}).slice(0,6);
 if(rel.length<6)rel=rel.concat(ms.filter(function(x){return x.id!==m.id&&!x.off&&x.cat===m.cat&&x.g!==m.g&&rel.indexOf(x)<0}).slice(0,6-rel.length));
 box.innerHTML='<h1 class="mp-h">كود <span dir="ltr">'+esc(m.c)+'</span>'+(m.newD?' <span class="nbadge in">جديد</span>':'')+'</h1>'+
  '<p class="mp-g">'+esc(m.g||t)+' · '+esc(t)+'</p>'+
  '<div class="mp-imgs">'+(im.length?im.map(function(s,i){return '<img src="'+esc(s)+'" alt="موديل '+esc(m.c)+' — صورة '+(i+1)+'" width="'+w+'" height="'+h+'" loading="'+(i?'lazy':'eager')+'" decoding="async">'}).join(""):'<span class="mp-noimg ph-noimg" role="img" aria-label="موديل '+esc(m.c)+' — الصورة قريباً"><span class="pni-mark">DRESSINGO</span><span class="pni-code" dir="ltr">'+esc(m.c)+'</span><span class="pni-note">الصورة قريباً</span></span>')+'</div>'+
  (dl?'<dl class="mp-dl">'+dl+'</dl>':'')+
  '<div class="mp-act"><button type="button" class="cart-add" data-id="'+esc(m.id)+'" data-code="'+esc(m.c)+'" data-cat="'+esc(t)+'" aria-pressed="'+(on?"true":"false")+'">'+(on?"✓ بالسلة":"+ أضف للسلة")+'</button>'+
  '<a class="btn-wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent(wtx)+'" target="_blank" rel="noopener" data-code="'+esc(m.c)+'">'+WAI+' اسأل عن هالموديل</a></div>'+
  '<p class="mp-terms">الحد الأدنى: كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو. الأسعار بالدولار للقطعة أو للطقم كما هو مكتوب · قابلة للتغيير · الكميات الكبيرة لها سعر أفضل. فيك تخلط موديلات من أقسام مختلفة — وكل مجموعة إلها كرتونة لحال.</p>'+
  (rel.length?'<section class="mp-rel" aria-labelledby="rel-h"><h2 id="rel-h" class="sec">موديلات من نفس التشكيلة</h2><div class="grid">'+rel.map(function(x){return card(x,t,x.g)}).join("")+'</div></section>':'');
 try{cUI()}catch(e){}
}

/* ---------- v12: home search by code (normal flow, results inline under the hero) ---------- */
function homeSearch(cat){var f=document.getElementById("hsearch"),sec=document.getElementById("srch-res");if(!f||!sec)return;
 var inp=document.getElementById("hq"),cats={};(cat&&cat.cats||[]).forEach(function(c){cats[c.key]=c});
 var ms=((cat&&cat.models)||[]).filter(function(m){return !m.off&&cats[m.cat]});
 function norm(s){return String(s||"").toUpperCase().replace(/[\s\-_.]+/g,"")}
 function run(v,push){var n=norm(v);if(!n){sec.hidden=true;return}
  var nq=nrm(v);
  var hit=ms.filter(function(m){return norm(m.c).indexOf(n)>-1||norm(m.id).indexOf(n)>-1||(nq&&nameHit(m,nq,(cats[m.cat]||{}).title))});
  hit.sort(function(a,b){return (norm(a.c)===n?0:1)-(norm(b.c)===n?0:1)});
  document.getElementById("srch-h").textContent=hit.length?("نتائج «"+v+"»: "+hit.length+" موديل"+(hit.length>24?" (أول 24)":"")):("ما في نتائج لـ «"+v+"»");
  document.getElementById("srch-grid").innerHTML=hit.slice(0,24).map(function(m){return card(m,(cats[m.cat]||{}).title||"",m.g)}).join("");
  sec.hidden=false;try{cUI()}catch(e){}
  if(push){try{history.replaceState(null,"","?q="+encodeURIComponent(v)+"#srch-res")}catch(e){}}
  try{sec.scrollIntoView()}catch(e){}}
 try{inp.setAttribute("placeholder","ابحث بالكود أو باسم القسم، مثلاً 4210-2");inp.setAttribute("dir","auto")}catch(e){}
 f.addEventListener("submit",function(e){e.preventDefault();run(inp.value.trim(),true)});
 try{var q0=new URLSearchParams(location.search).get("q");if(q0){inp.value=q0;run(q0,false)}}catch(e){}
}
function waCard(m,t){var tx="مرحباً Dressingo 👋\nبدي سعر الجملة لهالموديل: كود "+m.c+(t?" ("+t+")":"")+(m.new?" 🆕 موديل جديد":"");return "https://wa.me/"+WA+"?text="+encodeURIComponent(tx)}
/* v12: every card says what one series is (Emad's rule: socks are sold by the dozen). */
function serN(m){return m.sizes?String(m.sizes).split(/[\-–\/,\s]+/).filter(Boolean).length:0}
function serTxt(m){if(m.cat==="socks")return "دزينة (12 زوج)";var n=serN(m);if(!n)return "";return n===1?"قطعة واحدة":n===2?"قطعتين":n+" قطع"}
function serLine(m){var t=serTxt(m);return t?'<li><span>السيري</span> <b>'+t+'</b></li>':""}
/* v16: one line-art icon set (no emoji in the UI) */
function ic(n){var p={cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/>',check:'<path d="M4 12.5l5 5L20 6.5"/>',tag:'<path d="M20 13.2 13.2 20a2 2 0 0 1-2.8 0L4 13.8V4h9.8l6.2 6.2a2 2 0 0 1 0 2.8Z"/><circle cx="8.6" cy="8.6" r="1.3"/>',box:'<path d="M3 8.5 12 4l9 4.5v7L12 20l-9-4.5Z"/><path d="M3 8.5 12 13l9-4.5M12 13v7"/>'};return '<svg class="ic ic-s" viewBox="0 0 24 24" aria-hidden="true">'+(p[n]||"")+'</svg>'}
/* v16: the factory group shows to buyers as «مصنع 1 · مصنع 2 …»; the letter stays the internal key */
var GLETTER={"أ":1,"ب":2,"ج":3,"د":4,"ه":5,"و":6,"ز":7,"ح":8};
function gNum(m){return (m&&m.gn)||0}
function gChip(m){var n=gNum(m);if(!n)return "";return '<span class="gchip">مصنع '+n+'</span>'}
function fmtP(v){return (Math.round((+v||0)*100)/100).toFixed(2)+"$"}
function unitNote(m){var u=m.u||"للقطعة";if(u==="للطقم"){var mm=String(m.g||"").match(/(\d+)\s*قطع/);if(mm)return "للطقم · "+mm[1]+" قطع";if(/قطعتين/.test(String(m.g||"")))return "للطقم · قطعتين";return "للطقم"}if(u==="للدزينة")return "للدزينة · 12 زوج";if(u.indexOf("لباكج")===0)return u;return "للقطعة"}
function priceBit(m){
 if(m.p==null)return '<div class="cp"><span class="cpask">استفسار حسب المواصفات</span></div>';
 var n=serN(m),s='<div class="cp"><b>'+fmtP(m.p)+'</b><i>'+esc(unitNote(m))+'</i>';
 if(m.u!=="للدزينة"&&n>1)s+='<em>السيري '+fmtP(m.p*n)+'</em>';
 return s+'</div>';
}
function mUrl(m){return (/\/blog\//.test(location.pathname)?"../":"")+"model/"+encodeURIComponent(String(m.c||"").toLowerCase())+".html"}
function card(m,t,sub){
 var c=esc(m.c),tt=esc(t),lb=esc(sub||t),w=m.w||480,h=m.h||600,im=m.img||[],sw="",me="";
 if(im.length>1){var th=Math.floor(40*h/w);sw='<div class="sw" role="group" aria-label="صور أخرى">'+im.map(function(s,i){return '<button type="button" class="sw-b'+(i?'':' on')+'" data-src="'+esc(s)+'" aria-label="صورة '+(i+1)+'"><img src="'+esc(s)+'" alt="" loading="lazy" decoding="async" width="40" height="'+th+'"></button>'}).join("")+'</div>'}
 me+=serLine(m);
 if(m.sizes)me+='<li><span>المقاسات</span> <b dir="ltr">'+esc(m.sizes)+'</b></li>';else if(m.cat!=="socks")me+='<li><span>المقاسات</span> <b>اسأل على واتساب</b></li>';
 var cf="";
 if(m.fabric)cf+='<span>'+esc(fab(m)||m.fabric)+'</span>';
 if(m.colors)cf+='<span>'+esc(m.colors)+'</span>';
 return '<article class="card" data-code="'+c+'" data-cat="'+tt+'" data-line="'+esc(m.g||"")+'" data-fab="'+esc(fabF(m))+'"'+(big(m)?' data-big="1"':'')+(m.newD?' data-new="1"':'')+'>\n <a class="ph" href="'+mUrl(m)+'" aria-label="صور وتفاصيل الكود '+c+'">'+(m.new?'<span class="nbadge">جديد</span>':'')+(im.length?'<img src="'+esc(im[0])+'"'+fitAttr(im[0])+' alt="موديل '+c+' — '+tt+'" loading="lazy" decoding="async" width="'+w+'" height="'+h+'">':'<span class="ph-noimg" role="img" aria-label="موديل '+c+' — الصورة قريباً"><span class="pni-mark">DRESSINGO</span><span class="pni-code" dir="ltr">'+c+'</span><span class="pni-note">الصورة قريباً</span></span>')+'</a>\n <div class="cb">\n  <p class="code"><a href="'+mUrl(m)+'">كود <b dir="ltr">'+c+'</b></a>'+gChip(m)+'</p>\n  '+(lb?'<p class="cat-l">'+lb+'</p>':'')+'\n  '+(cf?'<div class="cf">'+cf+'</div>':'')+'\n  '+sw+'\n  '+priceBit(m)+'\n  <ul class="meta">'+me+'</ul>\n  <button type="button" class="cart-add" data-id="'+esc(m.id||"")+'" data-code="'+c+'" data-cat="'+tt+'" aria-pressed="'+(cHas(m.id)?"true":"false")+'">'+(cHas(m.id)?"✓ بالسلة":"+ أضف للسلة")+'</button>\n </div>\n</article>';
}
function fab(m){var f=String(m.fabric||"").split("·")[0].replace(/\d+\s*%/g,"").replace(/\s+/g," ").trim();return /^(إيلاستين|طقم)/.test(f)?"":f}
/* APPROXIMATE fabric defaults, by category, for models whose fabric field is empty.
   The owner confirmed these are the usual fabrics (Nov 7 2026), not checked per model.
   Used ONLY as filter options (labelled «غالباً»), never shown on the product card. */
var FAB_DEF={lingerie:"ساتان",women:"قطن/بوليستر",men:"قطن/بوليستر"};
function fabF(m){return fab(m)||FAB_DEF[m.cat]||""}
function isDef(f){for(var k in FAB_DEF)if(FAB_DEF[k]===f)return true;return false}
function big(m){return /(^|[^A-Z])(3XL|4XL|5XL)/i.test(m.sizes||"")}
function fabOpts(ms){var n={};ms.forEach(function(m){var f=fabF(m);if(f)n[f]=(n[f]||0)+1});return Object.keys(n).filter(function(f){return n[f]>=2}).sort(function(a,b){return n[b]-n[a]}).map(function(f){return [f,n[f]]})}
/* v12: display-only wording fixes over data/site.json (the editor's own later changes still win). */
function fixSite(s){try{(s.steps||[]).forEach(function(x){if(x.d)x.d=x.d.replace("اضغط «أضف للسلة» على كل موديل بيعجبك","اضغط «أضف للسلة» تحت كل موديل بيعجبك");
  if(x.d){x.d=x.d.replace(/كرطون/g,"كرتونة").replace(/كرتون(?!ة)/g,"كرتونة").replace("ومنرد عليك بالأسعار والألوان المتوفرة.","والسعر مكتوب على بطاقة كل موديل — ومنرد عليك بالألوان والمقاسات المتوفرة.")}
  if(x.t){x.t=x.t.replace(/كرطون/g,"كرتونة").replace(/كرتون(?!ة)/g,"كرتونة")}
  if(x.t==="ابعت الأكواد على واتساب"){x.t="افتح «السلة» وابعت الطلب";x.d="بزر «أرسل الطلب» أو «أرسل عالواتساب» برسالة وحدة، ومنرد عليك بالألوان والمقاسات المتوفرة."}});
 (s.terms||[]).forEach(function(x){if(x.t==="السعر")x.d="للقطعة أو للطقم حسب الموديل (مكتوب على صفحة كل موديل)، والجوارب بالدزينة (12 زوج).";
  if(x.t==="الحد الأدنى للطلب")x.d="كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق."});
 if(s.feat_title)s.feat_title=String(s.feat_title).replace("الشتا","الشتاء");
 if(s.lead)s.lead=String(s.lead).replace("جرابات","جوارب");
}catch(e){}return s}
function get(p){return fetch(p,{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function applySite(s){
 if(!s)return;
 fixSite(s);
 try{document.querySelectorAll(".foot-brand span").forEach(function(el){if(el.textContent.indexOf("جرابات")>-1)el.textContent=el.textContent.replace("جرابات","جوارب")})}catch(e){}
 try{var gp=document.getElementById("grid"),pb=document.querySelector(".pdf-dl-btn");if(gp&&pb&&s.catalog_pdfs&&gp.dataset.cat){var pu=(s.catalog_pdfs[gp.dataset.cat]||"").trim();if(pu){pb.href=pu;pb.style.display="inline-flex"}else{pb.style.display="none"}}}catch(e){}

 if(s.wa&&/^\d{8,15}$/.test(s.wa)){
  var old=WA,oldD=WAD;WA=s.wa;WAD=s.wa_display||("+"+s.wa);
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href=a.getAttribute("href").replace(/wa\.me\/\d+/,"wa.me/"+WA);if(a.textContent.trim()===oldD)a.textContent=WAD});
 }
 var h1=document.querySelector(".hero h1");if(h1&&s.hero)h1.innerHTML=esc(s.hero).replace(/\n/g," <br>");
 var ld=document.querySelector(".hero .lead");if(ld&&s.lead)ld.textContent=s.lead;
 var fh=document.getElementById("feat-h");if(fh&&s.feat_title){fh.textContent=s.feat_title;var fp=fh.nextElementSibling;if(fp&&fp.classList.contains("muted"))fp.textContent=s.feat_sub||""}
 var st=document.querySelector(".how .steps");if(st&&s.steps&&s.steps.length)st.innerHTML="\n  "+s.steps.map(function(x){return '<li><b>'+esc(x.t)+'</b><span>'+esc(x.d)+'</span></li>'}).join("\n  ")+"\n ";
 if(s.terms)document.querySelectorAll("[data-term]").forEach(function(el){var x=s.terms.filter(function(t){return t.t===el.dataset.term})[0];if(x&&x.d)el.textContent=x.d});
 var te=document.querySelector(".how .terms");if(te&&s.terms&&s.terms.length)te.innerHTML="\n  "+s.terms.map(function(x){return '<li><b>'+esc(x.t)+':</b> '+esc(x.d)+'</li>'}).join("\n  ")+"\n ";
 var mx=s.mixed,hw=document.querySelector(".how");
 if(hw&&mx&&mx.steps&&mx.steps.length){var mb=document.getElementById("mixed");if(!mb){mb=document.createElement("div");mb.id="mixed";mb.className="mixed";var tr=hw.querySelector(".trial")||hw.querySelector(".btn-wa");if(tr)hw.insertBefore(mb,tr);else hw.appendChild(mb)}
  mb.innerHTML='<p class="mixed-h">'+esc(mx.t||"")+'</p><ol>'+mx.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>'+(mx.notes||[]).map(function(x){return '<p class="mixed-n">'+esc(x)+'</p>'}).join("")}
}
function applyCatalog(d){
 if(!d)return;
 fixGroups(d);
 var cats={};(d.cats||[]).forEach(function(c){cats[c.key]=c});
 var vis=(d.models||[]).filter(function(m){return !m.off&&cats[m.cat]});vis.forEach(function(m){if(m.new&&!NEW24[m.c])m.new=0;if(m.new)m.newD=1});
 var grid=document.getElementById("grid");
 if(grid&&grid.dataset.cat){
  var k=grid.dataset.cat,c=k==="new"?{title:"",groups:[],sub:"من أحدث إنتاج"}:(cats[k]||{title:"",groups:[]}),ms=k==="new"?vis.filter(function(m){return m.new&&m.cat!=="kids"}):vis.filter(function(m){return m.cat===k});if(k==="new")ms.forEach(function(m){m._ct=(cats[m.cat]||{}).title||""});
  GRID={ms:ms,t:c.title,n:PAGE,na:k==="new"};drawGrid();
  var hp=document.querySelector(".cat-hero p:not(.crumb)");if(hp)hp.textContent=ms.length+" موديل"+(c.sub?" · "+c.sub:"");
  var md=document.querySelector('meta[name="description"]');if(md)md.content=md.content.replace(/^\d+/,ms.length);
  var ch=document.querySelector(".chips");
  if(ch){var gs=(c.groups||[]).slice();ms.forEach(function(m){if(m.g&&gs.indexOf(m.g)<0)gs.push(m.g)});gs=gs.filter(function(g){return ms.some(function(m){return m.g===g})});
   ch.innerHTML='<button type="button" class="chip on" data-line="">الكل</button>'+gs.map(function(g){return '<button type="button" class="chip" data-line="'+esc(g)+'">'+esc(g)+'</button>'}).join("");ch.hidden=!gs.length}
  buildFilters(ms);
 }
 /* v21: category tiles are scene cards (img/cats/*.webp) — only refresh the live model count under each */
 var tiles=document.querySelectorAll(".tiles .tile[data-tile]");
 tiles.forEach(function(t){var k=t.getAttribute("data-tile");if(!k)return;var ms=vis.filter(function(m){return m.cat===k});var sm=t.querySelector("small");if(sm)sm.textContent=ms.length+" موديل"});
 var fb=document.querySelector(".hero .facts li b");if(fb)fb.textContent=vis.length;
 var nr=document.getElementById("new-rail");
 if(nr){var nm=vis.filter(function(m){return m.newD&&m.cat!=="kids"}).slice(0,6);
  nr.innerHTML=nm.map(function(m){var c=cats[m.cat]||{title:"",key:m.cat},im=(m.img||[])[0];
   return '<a class="nwc" href="'+esc(mUrl(m))+'"><span class="nwc-ph">'+(im?'<img src="'+esc(im)+'" alt="'+esc(String(m.c))+' — '+esc(c.title)+'" loading="lazy" decoding="async" width="'+(m.w||480)+'" height="'+(m.h||600)+'">':'<span class="ph-noimg"><span class="pni-code" dir="ltr">'+esc(String(m.c))+'</span></span>')+'<span class="nwc-b">جديد</span></span><span class="nwc-t"><b class="nwc-c" dir="ltr">'+esc(String(m.c))+'</b><span class="nwc-k">'+esc(c.title)+'</span></span></a>'}).join("");
  var ns=nr.closest(".newin");if(ns)ns.hidden=!nm.length}
 var fg=document.querySelector(".feat .grid");
 if(fg){var fs=vis.filter(function(m){return m.f&&m.cat!=="kids"});if(fs.length)fg.innerHTML=fs.map(function(m){return card(m,(cats[m.cat]||{}).title||"")}).join("");fg.closest(".feat").hidden=!fs.length}
}
function buildFilters(ms){
 var tl=document.querySelector(".tools");if(!tl)return;
 var fo=fabOpts(ms),nb=ms.filter(big).length,box=document.getElementById("fx"),pre=!!box;if(!box){box=document.createElement("div");box.id="fx";box.className="fx"}var h="";
 if(fo.length>=2)h+='<label class="fx-sel"><span class="vh">القماش</span><select id="f-fab"><option value="">كل الأقمشة</option>'+fo.map(function(f){return '<option value="'+esc(f[0])+'">'+esc(f[0])+(isDef(f[0])?' · غالباً':'')+' ('+f[1]+')</option>'}).join("")+'</select></label>';
 var so=sizeOpts(ms);
 if(so.length>=2)h+='<span class="szf" role="group" aria-label="تصفية حسب المقاس" style="display:contents"><select id="f-sz" class="fx-sz" aria-label="تصفية حسب المقاس"><option value="">كل المقاسات</option>'+so.map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+'</option>'}).join("")+'</select><button type="button" class="fchip szb" data-sz="" aria-pressed="true">كل المقاسات</button>'+so.map(function(x){return '<button type="button" class="fchip szb" data-sz="'+esc(x)+'" aria-pressed="false">'+esc(x)+'</button>'}).join("")+'</span>';
 if(nb>=2&&nb<ms.length)h+='<button type="button" class="fchip" id="f-big" aria-pressed="false" aria-label="مقاسات كبيرة 3XL+ ('+nb+')"><span class="fbig-l">مقاسات كبيرة </span>3XL+ ('+nb+')</button>';
 var nn=ms.filter(function(m){return m.newD}).length;if(nn>=1&&nn<ms.length)h+='<button type="button" class="fchip" id="f-new" aria-pressed="false">جديد ('+nn+')</button>';
 h+='<label class="fx-sel fx-sort"><span class="vh">ترتيب النتائج</span><select id="f-sort" aria-label="ترتيب النتائج"><option value="">الترتيب: الافتراضي</option><option value="new">الأحدث أولاً</option><option value="plow">السعر: الأقل أولاً</option><option value="phigh">السعر: الأعلى أولاً</option></select></label><span class="fx-n" id="f-n" aria-live="polite"></span>';
 if(!pre||box.innerHTML.replace(/\s+/g,"")!==h.replace(/\s+/g,""))box.innerHTML=h;if(!pre)tl.appendChild(box);
 var sel=document.getElementById("f-fab");if(sel)sel.addEventListener("change",filt);
 var ssz=document.getElementById("f-sz");if(ssz)ssz.addEventListener("change",function(){box.querySelectorAll(".szb").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.sz===ssz.value?"true":"false")});filt()});
 var sor=document.getElementById("f-sort");if(sor)sor.addEventListener("change",filt);
 var bb=document.getElementById("f-big");if(bb)bb.addEventListener("click",function(){bb.setAttribute("aria-pressed",bb.getAttribute("aria-pressed")==="true"?"false":"true");filt()});
 var bn=document.getElementById("f-new");if(bn)bn.addEventListener("click",function(){bn.setAttribute("aria-pressed",bn.getAttribute("aria-pressed")==="true"?"false":"true");filt()});
 box.querySelectorAll(".szb").forEach(function(b){b.addEventListener("click",function(){box.querySelectorAll(".szb").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});var zz=document.getElementById("f-sz");if(zz)zz.value=b.dataset.sz||"";filt()})});
}
document.addEventListener("click",function(e){
 var b=e.target.closest(".add");
 if(b){var c=b.dataset.code,card=b.closest(".card"),k=card?card.dataset.cat:"";
  if(has(c))list=list.filter(function(o){return o.c!==c});else{var it0={c:c,k:k,q:1};if(card&&card.dataset.new==="1")it0.n=1;list.push(it0)}
  save(list);render();return}
 var s=e.target.closest(".sw-b");
 if(s){var cd=s.closest(".card");var pi=cd.querySelector(".ph img");pi.src=s.dataset.src;applyFit(pi,s.dataset.src);cd.querySelectorAll(".sw-b").forEach(function(x){x.classList.toggle("on",x===s)});return}
 var ch=e.target.closest(".chip");
 if(ch){document.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===ch)});filt();return}
});
var dlg=document.getElementById("sheet");
/* v7: the order sheet is closed by default, has a visible × at the top, closes on a tap outside,
   on Esc, after "send", and whenever the page is shown again (back from WhatsApp); it never locks the page. */
function sheetOpen(){return !!(dlg&&(dlg.open||dlg.hasAttribute("open")))}
function closeSheet(){if(!dlg)return;try{if(dlg.close&&dlg.open)dlg.close()}catch(e){}dlg.removeAttribute("open");document.documentElement.classList.remove("sheet-on")}
function openSheet(){if(!dlg)return;try{if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")}catch(e){dlg.setAttribute("open","")}document.documentElement.classList.add("sheet-on")}
if(dlg){
 closeSheet();
 if(!document.getElementById("sheet-x")){var sx=document.createElement("button");sx.type="button";sx.id="sheet-x";sx.className="sheet-x";sx.setAttribute("aria-label","إغلاق القائمة");sx.innerHTML="&times;";dlg.insertBefore(sx,dlg.firstChild)}
 dlg.addEventListener("click",function(e){if(e.target===dlg||e.target.closest("#sheet-x"))closeSheet()});
 dlg.addEventListener("close",function(){document.documentElement.classList.remove("sheet-on")});
 document.addEventListener("click",function(e){if(sheetOpen()&&!e.target.closest("#sheet")&&!e.target.closest("#lb-open"))closeSheet()},true);
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&sheetOpen())closeSheet()});
 window.addEventListener("pageshow",closeSheet);window.addEventListener("pagehide",closeSheet);
 var ss=document.getElementById("sheet-send");if(ss)ss.addEventListener("click",function(){setTimeout(closeSheet,300)});
}
var op=document.getElementById("lb-open");if(op&&dlg)op.addEventListener("click",openSheet);
var cl=document.getElementById("sheet-close");if(cl)cl.addEventListener("click",closeSheet);
var cr=document.getElementById("sheet-clear");if(cr)cr.addEventListener("click",function(){list=[];save(list);render();closeSheet()});
var q=document.getElementById("q");
/* v21: the kids section is one of the 12 home scene cards — no longer removed from the home page. */
/* v12: the grid shows 24 models, «عرض المزيد» adds 24 more; search and chips filter the full list. */
var PAGE=24,GRID=null,CARDV="16";
/* v15: the search box matches the model code or the section/model name (accents, alef and ta-marbuta folded). */
function nrm(s){return String(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[\u0623\u0625\u0622]/g,"\u0627").replace(/\u0629/g,"\u0647").replace(/\u0649/g,"\u064a").replace(/\s+/g," ").trim()}
/* v15: a name search forgives the Arabic plural/ending (بيجامه ↔ بيجامات) and matches word by word. */
function stemW(w){return w.replace(/(ات|ون|ين|ها|ه)$/,"")}
function nameHit(m,vn,t){var hay=nrm([(m.g||""),m.c,t||""].join(" "));
 if(hay.indexOf(vn)>-1)return true;
 var qw=vn.split(" ").filter(Boolean),hw=hay.split(" ").map(stemW),i,j;
 for(i=0;i<qw.length;i++){var q=stemW(qw[i]),ok=false;for(j=0;j<hw.length;j++){if(hw[j].indexOf(q)===0||(hw[j]&&q.indexOf(hw[j])===0)){ok=true;break}}if(!ok)return false}
 return qw.length>0}
/* v15: the sizes a model really has, as clean tokens: S, M, L, XL, XXL, 2XL–8XL, and numeric 34–56. */
var SIZE_ORD={XS:0,S:1,M:2,L:3,XL:4,XXL:5,"2XL":6,"3XL":7,"4XL":8,"5XL":9,"6XL":10,"7XL":11,"8XL":12};
function sizeToks(m){if(!m.sizes)return[];return String(m.sizes).toUpperCase().split(/[\-\u2013\/,\s\u00b7]+/).map(function(x){return x.replace(/[^A-Z0-9]/g,"")}).filter(function(x){return x&&(SIZE_ORD.hasOwnProperty(x)||(/^\d{2}$/.test(x)&&+x>=34&&+x<=56))})}
function sizeOpts(ms){var o={};ms.forEach(function(m){sizeToks(m).forEach(function(x){o[x]=1})});
 return Object.keys(o).sort(function(a,b){var A=SIZE_ORD.hasOwnProperty(a)?SIZE_ORD[a]:100+parseInt(a,10),B=SIZE_ORD.hasOwnProperty(b)?SIZE_ORD[b]:100+parseInt(b,10);return A-B})}
function fState(){var raw=q?q.value:"",v=raw.trim().toUpperCase().replace(/[\s\-]+/g,""),vn=nrm(raw),on=document.querySelector(".chip.on");
 var fs=document.getElementById("f-fab"),bg=document.getElementById("f-big"),nw=document.getElementById("f-new"),sz=document.querySelector(".szb[aria-pressed='true']");
 var ss=document.getElementById("f-sz"),so=document.getElementById("f-sort"),szv=(ss&&ss.offsetParent!==null)?ss.value:(sz?sz.dataset.sz:"");
 return {v:v,vn:vn,ln:on?on.dataset.line:"",fv:fs?fs.value:"",sz:szv,bv:!!(bg&&bg.getAttribute("aria-pressed")==="true"),nv:!!(nw&&nw.getAttribute("aria-pressed")==="true"),sr:so?so.value:""}}
function fMatch(m,s){
 if(s.ln&&m.g!==s.ln)return false;
 if(s.fv&&fabF(m)!==s.fv)return false;
 if(s.bv&&!big(m))return false;
 if(s.nv&&!m.newD)return false;
 if(s.sz&&sizeToks(m).indexOf(s.sz)<0)return false;
 if(!s.v)return true;
 if(String(m.c).toUpperCase().replace(/[\s\-]+/g,"").indexOf(s.v)>-1)return true;
 if(String(m.id||"").toUpperCase().replace(/[\s\-]+/g,"").indexOf(s.v)>-1)return true;
 return !!s.vn&&nameHit(m,s.vn)}
/* v15: the first photos in view load eagerly, the rest stay lazy; width/height stay on every img. */
function eagerFirst(root){if(!root)return;var im=root.querySelectorAll("img");for(var i=0;i<im.length;i++){var e=im[i];if(i<2){e.setAttribute("loading","eager");e.setAttribute("fetchpriority","high")}else{e.setAttribute("loading","lazy");e.removeAttribute("fetchpriority")}}}
function drawGrid(more){var grid=document.getElementById("grid");if(!grid||!GRID)return;
 var s=fState(),list=GRID.ms.filter(function(m){return fMatch(m,s)}),all=GRID.ms.length;
 if(s.sr==="new")list=list.slice().sort(function(a,b){return (b.newD?1:0)-(a.newD?1:0)});
 else if(s.sr==="plow"||s.sr==="phigh"){var sk=s.sr==="plow"?1:-1;list=list.slice().sort(function(a,b){var pa=a.p==null?1e9:a.p,pb=b.p==null?1e9:b.p;return (pa-pb)*sk});}
 if(more){var from=grid.querySelectorAll(".card").length;grid.insertAdjacentHTML("beforeend",list.slice(from,GRID.n).map(function(m){return card(m,GRID.na?(m._ct||GRID.t):GRID.t,m.g)}).join(""))}
 else{var want=list.slice(0,GRID.n),have=grid.querySelectorAll(".card"),same=have.length===want.length&&grid.getAttribute("data-cv")===CARDV;
  if(same)for(var i=0;i<want.length;i++){if(have[i].dataset.code!==String(want[i].c)||have[i].dataset.line!==String(want[i].g||"")){same=false;break}}
  if(!same){grid.innerHTML=want.map(function(m){return card(m,GRID.na?(m._ct||GRID.t):GRID.t,m.g)}).join("");grid.setAttribute("data-cv",CARDV)}}
 try{eagerFirst(grid)}catch(e){}
 var fn=document.getElementById("f-n");if(fn)fn.textContent=list.length<all?list.length+" من "+all+" موديل":"";
 var em=document.getElementById("empty");if(em)em.hidden=list.length>0;
 var mw=document.getElementById("more-w");
 if(!mw){mw=document.createElement("p");mw.id="more-w";mw.className="more-w";grid.parentNode.insertBefore(mw,grid.nextSibling)}
 var left=list.length-Math.min(GRID.n,list.length);
 mw.innerHTML=left>0?'<button type="button" class="btn-ghost more-btn" id="more-btn">عرض المزيد ('+Math.min(PAGE,left)+' من '+list.length+' موديل)</button>':(list.length>PAGE?'<span class="muted">هيك شفت كل الموديلات ('+list.length+')</span>':"");
 try{cUI()}catch(e){}
 try{if(window.dgLangRefresh)window.dgLangRefresh(grid)}catch(e){}}
function filt(){if(GRID){GRID.n=PAGE;drawGrid()}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#more-btn");if(!b||!GRID)return;GRID.n+=PAGE;drawGrid(true)});
if(q){var qt=0;q.addEventListener("input",function(){clearTimeout(qt);qt=setTimeout(filt,180)});q.setAttribute("placeholder","ابحث بالكود أو باسم القسم…");q.setAttribute("dir","auto")}
var em0=document.getElementById("empty");if(em0)em0.textContent="ما في موديل بهالكود أو الاسم. جرّب كلمة تانية أو اسألنا على واتساب.";
window.addEventListener("storage",function(){list=load();buyer=loadB();render()});
var lo=document.getElementById("lb-open");if(lo&&!document.getElementById("lb-t"))lo.innerHTML='<span class="lb-n" id="lb-n">0</span><span id="lb-t"> موديل بالقائمة</span>';
var cnv=document.querySelector(".catnav [aria-current]");if(cnv){var nv=cnv.parentNode;try{nv.scrollLeft=cnv.offsetLeft-(nv.clientWidth-cnv.offsetWidth)/2}catch(e){}}
try{localStorage.removeItem(KEY)}catch(e){}
list=[];
render();
try{cUI()}catch(e){}
function getCat(){var pre=/\/blog\//.test(location.pathname)?"../":"";return Promise.all([get("data/catalog.json"),get("data/prices.json").catch(function(){return null}),get("data/mn.json").catch(function(){return null}),get(pre+"data/groups.json").catch(function(){return null})]).then(function(r){
 var cat=r[0],pr=r[1],mn=r[2],gp=r[3];
 function fixName(x){return String(x||"").replace(/نسائي(?!ة)/g,"نسائية").replace(/رجالي(?!ة)/g,"رجالية")}
 if(cat&&pr){var U=pr.units||[],P=pr.p||{},SZ=pr.sizes||{};(cat.models||[]).forEach(function(m){var a=P[String(m.c||"").toUpperCase()];if(a){if(a[0])m.p=a[0];if(a[1])m.u=U[a[1]-1]||"للقطعة";if(a[2])m.n=a[2];if(a[3])m.pk=a[3]}if(SZ[m.c])m.sizes=SZ[m.c];if(m.g)m.g=fixName(m.g)});(cat.cats||[]).forEach(function(c){if(c.groups)c.groups=c.groups.map(fixName);if(c.sub)c.sub=String(c.sub).replace("جرابات","جوارب")})}
 if(cat&&mn&&mn.models)mn.models.forEach(function(m){m.g=fixName(m.g);if(!cat.models.some(function(x){return x.id===m.id}))cat.models.push(m)});
 /* v16: «مصنع 1 · مصنع 2 …» — the letter in groups.json stays the key, the number is what buyers read */
 if(cat&&gp&&gp.groups&&gp.codes){var L2N=GLETTER,byCode={},gk;
  for(gk in gp.codes){if(!Object.prototype.hasOwnProperty.call(gp.codes,gk))continue;(gp.codes[gk]||[]).forEach(function(x){byCode[String(x).toUpperCase()]=gk})}
  (cat.models||[]).forEach(function(m){var k=byCode[String(m.c||"").toUpperCase()];m.gn=L2N[(gp.groups||{})[k]]||0})}
 if(cat&&cat.models){var perCat={};(cat.models).forEach(function(m){if(m.off)return;if(m.new){perCat[m.cat]=perCat[m.cat]||[];perCat[m.cat].push(m)}});
  var keep={};Object.keys(perCat).forEach(function(k){perCat[k].slice(-3).forEach(function(m){keep[m.id]=1})});
  (cat.models).forEach(function(m){m.newD=!!keep[m.id]})}
 return cat}).catch(function(){return null})}
var needCat=document.getElementById("hsearch")||document.getElementById("mp-body")||document.getElementById("cart-list")||document.getElementById("grid")||document.getElementById("new-rail")||document.querySelector(".tiles")||document.querySelector(".feat .grid");
Promise.all([get("data/site.json").catch(function(){return null}),needCat?getCat():Promise.resolve(null)]).then(function(r){
 try{applySite(r[0])}catch(e){}
 if(needCat){if(r[1]){try{applyCatalog(r[1])}catch(e){}}else{var g=document.getElementById("grid");if(g&&g.dataset.cat&&!g.children.length)g.innerHTML='<p class="empty">ما قدرنا نحمّل الموديلات. حدّث الصفحة أو اسألنا على واتساب.</p>'}}
 render();if(q&&q.value)filt();fitAll();
 try{cUI()}catch(e){}
 try{cartPage(r[1])}catch(e){}
 try{modelPage(r[1])}catch(e){}
 try{homeSearch(r[1])}catch(e){}
});

/* v14: after "add to cart" show a toast + a floating bar to the cart (Emad 12/11) */
function cToast(on){var a=cRead();var pre=/\/blog\//.test(location.pathname)?"../":"";
 var t=document.getElementById("c-toast");if(!t){t=document.createElement("div");t.id="c-toast";t.setAttribute("role","status");document.body.appendChild(t)}
 t.innerHTML=(on?"✓ انضاف للسلة":"انشال من السلة")+' · <a href="'+pre+cUrl(a)+'">شوف السلة وكمّل الطلب ('+a.length+')</a>';
 t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},4500);cBar()}
function cBar(){var a=cRead();if(/cart\.html/.test(location.pathname)){document.body.classList.remove("has-cart");return}var pre=/\/blog\//.test(location.pathname)?"../":"";
 var b=document.getElementById("c-bar");if(!a.length){if(b)b.remove();document.body.classList.remove("has-cart");return}
 if(!b){b=document.createElement("a");b.id="c-bar";document.body.appendChild(b)}document.body.classList.add("has-cart");
 b.setAttribute("href",pre+cUrl(a));b.innerHTML=ic('cart')+' بالسلة '+a.length+' موديل <b>كمّل الطلب ←</b>'}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".cart-add");if(!b)return;setTimeout(function(){cToast(cHas(b.dataset.id))},0)});
document.addEventListener("DOMContentLoaded",cBar);if(document.readyState!=="loading")setTimeout(cBar,0);

})();
