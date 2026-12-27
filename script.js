(function(){try{var u=navigator.userAgent||"";if(/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|MessengerLite|; wv\)/.test(u))document.documentElement.classList.add("iab")}catch(e){}})();
(function(){
var NEW24={"1150-1":1,"1150-3":1,"1150-4":1,"1150-5":1,"1150-6":1,"1150-8":1,"1155-1":1,"1155-2":1,"1155-4":1,"1155-5":1,"1155-8":1,"1155-9":1,"2805-1":1,"2805-2":1,"2805-3":1,"2805-4":1,"2805-5":1,"2805-6":1,"4200-24":1,"4200-28":1,"4210-17":1,"4220-11":1,"4220-12":1,"4220-13":1,"4220-15":1,"4220-16":1,"4220-17":1,"4220-18":1,"4220-19":1,"5655-29":1,"5660-33":1,"7520-36":1,"7520-37":1,"7520-38":1,"7520-40":1,"7520-41":1,"7520-42":1,"7520-43":1,"7520-44":1,"7520-45":1,"7520-46":1,"7520-47":1,"7520-48":1,"7520-49":1,"7600-35":1,"7600-36":1,"7600-37":1,"7600-38":1,"7600-39":1,"7600-40":1,"7600-41":1,"7600-43":1,"7600-44":1,"7600-45":1,"7600-46":1,"7600-47":1,"7666-54":1,"7666-59":1,"7666-60":1,"7666-61":1,"7666-62":1,"7666-63":1,"7666-64":1,"7666-65":1,"7666-66":1,"8700-8":1,"8700-12":1,"8700-15":1,"8700-18":1,"8700-19":1,"8700-20":1,"8700-21":1,"8710-4":1,"8710-5":1,"8710-7":1,"8710-8":1,"8710-13":1,"8710-14":1,"8710-15":1,"8710-16":1,"8710-17":1,"8710-18":1,"8710-19":1,"8710-20":1,"8710-21":1,"8720-1":1,"8720-10":1,"8720-11":1,"8720-12":1,"8720-13":1,"8760-1":1,"8760-2":1,"8760-7":1,"8760-8":1,"8760-9":1,"8760-10":1,"8801-1":1,"8801-2":1,"8801-3":1,"8801-4":1,"8801-5":1,"8801-6":1,"8801-7":1,"8811-1":1,"8811-5":1,"8811-8":1,"8811-9":1,"8811-13":1,"8811-14":1,"8811-15":1,"8811-16":1,"8811-17":1,"8811-18":1,"8811-19":1,"8811-20":1,"8820-3":1,"8820-4":1,"8820-5":1,"8820-7":1,"8860-11":1,"8910-20":1,"8940-1":1,"8940-2":1,"8940-3":1,"8940-8":1,"8940-9":1,"8940-10":1,"8940-11":1,"8950-1":1,"8950-2":1,"8960-1":1,"8980-8":1,"8980-9":1,"8980-10":1,"8980-11":1,"8980-12":1,"8980-13":1,"8980-14":1,"8980-15":1,"8980-16":1,"8980-17":1,"6100-20":1,"6260-3":1,"6727-1":1,"6727-2":1,"6727-3":1,"6727-4":1,"6727-5":1,"6727-6":1,"6727-7":1,"6727-8":1,"6837-1":1};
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
 try{var u0=new URL(location.href);var qc=u0.searchParams.get("c");if(qc){var sd=cRead();qc.split(",").forEach(function(id){id=id.trim();if(id&&!sd.some(function(x){return x.id===id}))sd.push({id:id,q:1})});cWrite(sd);u0.searchParams.delete("c");history.replaceState(null,"",u0.pathname+u0.search+u0.hash)}}catch(e){}
 var byId={},cats={};try{(cat&&cat.cats||[]).forEach(function(c){cats[c.key]=c});(cat&&cat.models||[]).forEach(function(m){byId[m.id]=m})}catch(e){}
 var f=document.getElementById("cart-form"),err=document.getElementById("cart-err"),wa=document.getElementById("o-wa"),sent=document.getElementById("sent");
 function val(id){var x=document.getElementById(id);return x?String(x.value||"").trim():""}
 try{
  var b2=JSON.parse(localStorage.getItem("dt_buyer_v2")||"{}")||{};
  var nmEl=document.getElementById("o-name"),phEl=document.getElementById("o-phone"),emEl=document.getElementById("o-email"),coEl=document.getElementById("o-country"),ciEl=document.getElementById("o-city");
  if(nmEl&&!nmEl.value&&(b2.name||buyer.shop))nmEl.value=b2.name||buyer.shop;
  if(phEl&&!phEl.value&&b2.phone)phEl.value=b2.phone;
  if(emEl&&!emEl.value&&b2.email)emEl.value=b2.email;
  var cv0=b2.country||(buyer.co==="__o"?"بلد تاني":buyer.co);
  if(coEl&&!coEl.value&&cv0){if(Array.prototype.some.call(coEl.options,function(o){return o.value===cv0||o.text===cv0}))coEl.value=cv0}
  if(ciEl&&!ciEl.value&&(b2.city||buyer.city))ciEl.value=b2.city||buyer.city;
  if(f){var svB=function(){try{localStorage.setItem("dt_buyer_v2",JSON.stringify({name:val("o-name"),phone:val("o-phone"),email:val("o-email"),country:val("o-country"),city:val("o-city")}))}catch(e){}};f.addEventListener("input",svB);f.addEventListener("change",svB)}
 }catch(e){}
 function items(){var known=Object.keys(byId).length>0;return cRead().filter(function(x){return !known||byId[x.id]}).map(function(x){var m=byId[x.id]||{};var u=m.n&&+m.n>0?+m.n:(m.cat==="socks"?1:(serN(m)||1));var pkc=+m.pk||1;var q=Math.max(1,Math.min(99,parseInt(x.q,10)||1));var pcs=q*u*pkc;var lt=(m.p!=null&&u)?q*u*m.p:null;return {id:x.id,c:m.c||x.c||x.id,k:(cats[m.cat]||{}).title||x.k||"",q:q,n:x.n||"",pcs:pcs,lt:lt,img:(m.img||[])[0]||""}})}
 function waText(){
  var it=items(),t="مرحباً Dressingo 👋\nبدي أطلب هالموديلات بالجملة:\n\n",totPcs=0,totAmt=0,hasAll=true;
  it.forEach(function(x,i){
   totPcs+=x.pcs||0;if(x.lt!=null)totAmt+=x.lt;else hasAll=false;
   t+=(i+1)+") كود "+x.c+(x.k?" ("+x.k+")":"")+" × "+x.q+" سيري ("+x.pcs+" قطعة"+(x.lt!=null?" · "+fmtP(x.lt):"")+")"+(x.n?" — "+x.n:"")+"\n";
  });
  if(!it.length)t+="(لسا ما اخترت موديلات)\n";
  else t+="\nالإجمالي: "+it.length+" موديل · "+totPcs+" قطعة"+(totAmt>0?" · "+fmtP(totAmt)+(hasAll?"":" (للمسعّر)"):"")+"\n";
  var nm=val("o-name"),ph=val("o-phone"),em=val("o-email"),co=val("o-country"),ci=val("o-city"),no=val("o-note");
  t+="\n"+(nm?"الاسم: "+nm+"\n":"")+(ph?"الرقم: "+ph+"\n":"")+(em?"الإيميل: "+em+"\n":"")+((co||ci)?"البلد: "+[co,ci].filter(Boolean).join(" – ")+"\n":"")+(no?"ملاحظة: "+no+"\n":"");
  return t;
 }
 function orderBody(ch){var it=items(),cs=document.getElementById("o-consent");return {channel:ch,consent:!!(cs&&cs.checked),page:String(location.href).slice(0,160),name:val("o-name"),phone:val("o-phone"),email:val("o-email"),country:val("o-country"),city:val("o-city"),note:val("o-note"),items:it.map(function(x){return {c:x.c,k:x.k,q:x.q,n:x.n}}),hp:(f&&f.querySelector('[name=hp]')||{}).value||""}}
 if(wa)wa.addEventListener("click",function(){try{var b=orderBody("wa");if(!b.items.length&&!b.note)return;fetch(f.getAttribute("action"),{method:"POST",headers:{"content-type":"text/plain;charset=UTF-8"},body:JSON.stringify(b),keepalive:true,mode:"cors"}).catch(function(){})}catch(e){}});
 function sync(){
  if(wa)wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent(waText());
  var h=document.getElementById("o-ids");if(h)h.value=items().map(function(x){return x.c}).join(",");
  var cn=document.getElementById("cart-count"),itLen=items().length;
  if(cn)cn.textContent=itLen?"("+itLen+")":"";
  var tools=document.getElementById("cart-tools");if(tools)tools.hidden=!itLen;
 }
 function draw(){
  var it=items();sync();
  if(box.querySelector(".cart-group"))return;
  if(!it.length){
   box.innerHTML='<li class="cart-empty-box"><span class="ce-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/></svg></span><b>السلة فاضية حالياً</b><p>تصفّح الموديلات واضغط «أضف للسلة» لتجمع طلبيتك وتحسب الكرتونة والمبلغ الإجمالي تلقائياً.</p><a class="btn-gold" href="all.html">تصفّح كل المنتجات</a></li>';
   return;
  }
  box.innerHTML=it.map(function(x){
   var href="model/"+encodeURIComponent(String(x.c||"").toLowerCase())+".html";
   return '<li class="cart-row" data-id="'+esc(x.id)+'">'+
    '<a class="cart-th" href="'+esc(href)+'"><img src="'+esc(x.img)+'" alt="" width="68" height="86" loading="lazy"></a>'+
    '<div class="cart-info"><div class="cart-top"><a class="cart-code" href="'+esc(href)+'" dir="ltr">'+esc(x.c)+'</a><span class="cart-cat">'+esc(x.k)+'</span></div>'+
    '<div class="cart-pcs">'+x.pcs+' قطعة'+(x.lt!=null?' · <b dir="ltr">'+fmtP(x.lt)+'</b>':'')+'</div>'+
    '<div class="cart-qrow"><div class="cart-stepper"><button type="button" class="cq-btn" data-step="-1" aria-label="نقص سيري">−</button><input type="number" inputmode="numeric" min="1" max="99" value="'+x.q+'" data-f="q" aria-label="كم سيري للكود '+esc(x.c)+'"><button type="button" class="cq-btn" data-step="1" aria-label="زيادة سيري">+</button></div><span class="cq-u">سيري</span></div></div>'+
    '<button type="button" class="cart-rm" aria-label="شيل الكود '+esc(x.c)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button>'+
    '<input class="cart-n2" type="text" maxlength="80" placeholder="ملاحظة لهذا الموديل (لون، مقاس…)" aria-label="ملاحظة للكود '+esc(x.c)+' (اختياري)" value="'+esc(x.n||"")+'" data-f="n"></li>';
  }).join("");
 }
 box.addEventListener("click",function(e){
  var b=e.target.closest(".cart-rm");
  if(b){
   var id=b.closest(".cart-row").dataset.id;
   cWrite(cRead().filter(function(x){return x.id!==id}));
   try{var u=new URL(location.href);u.searchParams.delete("c");history.replaceState(null,"",u.pathname+u.search+u.hash)}catch(e2){}
   if(!box.querySelector(".cart-group"))draw();else sync();
   try{window.dispatchEvent(new Event("dg:cart"))}catch(e3){}
  }
 });
 box.addEventListener("input",function(e){
  var t=e.target,r=t.closest(".cart-row");if(!r)return;
  var a=cRead();a.forEach(function(x){if(x.id===r.dataset.id){if(t.dataset.f==="q")x.q=Math.max(1,Math.min(99,parseInt(t.value,10)||1));if(t.dataset.f==="n")x.n=String(t.value).slice(0,80)}});
  cWrite(a);sync();
 });
 var clrB=document.getElementById("cart-clear");
 if(clrB&&!clrB.dataset.dgW){
  clrB.dataset.dgW="1";
  clrB.addEventListener("click",function(){
   cWrite([]);draw();
   try{window.dispatchEvent(new Event("dg:cart"))}catch(e){}
  });
 }
 var shB=document.getElementById("cart-share");
 if(shB&&!shB.dataset.dgW){
  shB.dataset.dgW="1";
  shB.addEventListener("click",function(){
   var ids=cRead().map(function(x){return x.id});
   if(!ids.length)return;
   var link=location.origin+location.pathname+"?c="+encodeURIComponent(ids.join(",")).replace(/%2C/g,",");
   var okFn=function(){var sp=shB.querySelector("span");if(sp){var old=sp.textContent;sp.textContent="✓ تم نسخ الرابط";setTimeout(function(){sp.textContent=old},2000)}};
   if(navigator.share){navigator.share({title:"سلتي — Dressingo",url:link}).catch(function(){});return}
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(link).then(okFn).catch(function(){window.prompt("انسخ رابط السلة:",link)});
   else window.prompt("انسخ رابط السلة:",link);
  });
 }
 window.addEventListener("dg:cart",sync);
 if(f){f.noValidate=true;f.addEventListener("input",function(){
   sync();if(err)err.hidden=true;
   try{buyer.shop=val("o-name");buyer.co=val("o-country");buyer.city=val("o-city");saveB()}catch(e){}
  });
  f.addEventListener("change",function(){sync();try{buyer.co=val("o-country");saveB()}catch(e){}});
  f.addEventListener("submit",function(e){e.preventDefault();err.hidden=true;
   var nm=val("o-name"),ph=val("o-phone");
   if(!nm||ph.replace(/[^\d]/g,"").length<6){err.textContent="اكتب اسمك ورقم هاتف صحيح لنقدر نتواصل معك.";err.hidden=false;return}
   var it=items();if(!it.length&&!val("o-note")){err.textContent="السلة فاضية. ضيف موديلات أو اكتب الأكواد بالملاحظة.";err.hidden=false;return}
   var btn=document.getElementById("o-send");btn.disabled=true;btn.textContent="عم نبعت…";
   var body=orderBody("form");
   var done=function(ok){btn.disabled=false;btn.textContent="أرسل الطلب";
    if(ok){cWrite([]);try{window.dispatchEvent(new Event("dg:cart"))}catch(e5){}var cg=document.getElementById("cart-grid");if(cg)cg.hidden=true;if(sent){sent.classList.add("on");try{sent.scrollIntoView()}catch(e3){}}}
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
 try{var d=document.documentElement.getAttribute("dir")||"rtl";inp.setAttribute("placeholder","ابحث بالكود، مثلاً \u20664210-2\u2069");inp.setAttribute("dir",d)}catch(e){}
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
 var n=serN(m),s='<div class="cp"><div class="cp-main"><b dir="ltr">'+fmtP(m.p)+'</b><i>'+esc(unitNote(m))+'</i></div>';
 if(m.u!=="للدزينة"&&n>1)s+='<div class="cp-ser"><span>سعر السيري</span><b dir="ltr">'+fmtP(m.p*n)+'</b></div>';
 return s+'</div>';
}
function colSummary(c){
 if(!c)return "";
 var a=String(c).split(/[،,]/).map(function(x){return x.trim()}).filter(Boolean);
 if(!a.length)return "";
 if(a.length<=2)return a.join("، ");
 return a[0]+" +"+(a.length-1)+" ألوان";
}
function mUrl(m){return (/\/blog\//.test(location.pathname)?"../":"")+"model/"+encodeURIComponent(String(m.c||"").toLowerCase())+".html"}
function card(m,t,sub){
 var c=esc(m.c),tt=esc(t),lb=esc(sub||t),w=m.w||480,h=m.h||600,im=m.img||[],sw="",me="";
 if(im.length>1){var th=Math.floor(40*h/w);sw='<div class="sw" role="group" aria-label="صور أخرى">'+im.map(function(s,i){return '<button type="button" class="sw-b'+(i?'':' on')+'" data-src="'+esc(s)+'" aria-label="صورة '+(i+1)+'"><img src="'+esc(s)+'" alt="" loading="lazy" decoding="async" width="40" height="'+th+'"></button>'}).join("")+'</div>'}
 me+=serLine(m);
 if(m.sizes)me+='<li><span>المقاسات</span> <b dir="ltr">'+esc(m.sizes)+'</b></li>';else if(m.cat!=="socks")me+='<li><span>المقاسات</span> <b>اسأل على واتساب</b></li>';
 var cf="";
 if(m.fabric)cf+='<span>'+esc(fab(m)||m.fabric)+'</span>';
 if(m.colors)cf+='<span>'+esc(colSummary(m.colors))+'</span>';
 return '<article class="card" data-code="'+c+'" data-cat="'+tt+'" data-line="'+esc(m.g||"")+'" data-fab="'+esc(fabF(m))+'"'+(big(m)?' data-big="1"':'')+(m.newD?' data-new="1"':'')+'>\n <a class="ph" href="'+mUrl(m)+'" aria-label="صور وتفاصيل الكود '+c+'">'+(m.new?'<span class="nbadge">جديد</span>':'')+gChip(m)+(im.length?'<img src="'+esc(im[0])+'"'+fitAttr(im[0])+' alt="موديل '+c+' — '+tt+'" loading="lazy" decoding="async" width="'+w+'" height="'+h+'">':'<span class="ph-noimg" role="img" aria-label="موديل '+c+' — الصورة قريباً"><span class="pni-mark">DRESSINGO</span><span class="pni-code" dir="ltr">'+c+'</span><span class="pni-note">الصورة قريباً</span></span>')+'</a>\n <div class="cb">\n  <p class="code"><a href="'+mUrl(m)+'">كود <b dir="ltr">'+c+'</b></a></p>\n  '+(lb?'<p class="cat-l">'+lb+'</p>':'')+'\n  '+(cf?'<div class="cf">'+cf+'</div>':'')+'\n  '+sw+'\n  '+priceBit(m)+'\n  <ul class="meta">'+me+'</ul>\n  <button type="button" class="cart-add" data-id="'+esc(m.id||"")+'" data-code="'+c+'" data-cat="'+tt+'" aria-pressed="'+(cHas(m.id)?"true":"false")+'">'+(cHas(m.id)?"✓ بالسلة":"+ أضف للسلة")+'</button>\n </div>\n</article>';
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
 var ld=document.querySelector(".hero .lead");if(ld&&s.lead&&!ld.classList.contains("ht-on"))ld.textContent=s.lead;
 var fh=document.getElementById("feat-h");if(fh&&s.feat_title){fh.textContent=s.feat_title;var fp=fh.nextElementSibling;if(fp&&fp.classList.contains("muted"))fp.textContent=s.feat_sub||""}
 var st=document.querySelector(".how .steps");if(st&&s.steps&&s.steps.length)st.innerHTML="\n  "+s.steps.map(function(x){return '<li><b>'+esc(x.t)+'</b><span>'+esc(x.d)+'</span></li>'}).join("\n  ")+"\n ";
 if(s.terms)document.querySelectorAll("[data-term]").forEach(function(el){var x=s.terms.filter(function(t){return t.t===el.dataset.term})[0];if(x&&x.d)el.textContent=x.d});
}
document.addEventListener("click",function(e){
 var tb=e.target&&e.target.closest&&e.target.closest(".faq-tabs .ftab");if(!tb)return;
 var wrap=tb.closest(".faq");if(!wrap)return;
 var cat=tb.getAttribute("data-fcat")||"all";
 wrap.querySelectorAll(".faq-tabs .ftab").forEach(function(x){var on=x===tb;x.classList.toggle("on",on);x.setAttribute("aria-selected",on?"true":"false")});
 wrap.querySelectorAll("details[data-fcat]").forEach(function(d){d.hidden=(cat!=="all"&&d.getAttribute("data-fcat")!==cat)});
});
var CAT_ORDER=["women","sets","shorts","lingerie","men","women_underwear","men_underwear","socks"];
var AUD_MAP={women_all:["women","sets","shorts","lingerie","women_underwear"],men_all:["men","men_underwear"],socks:["socks"]};
var AUD_LABELS=[["","الكل"],["women_all","نسائي"],["men_all","رجالي"],["socks","جوارب"]];
var PR_LABELS={"0-5":"أقل من 5$","5-10":"5$ – 10$","10-15":"10$ – 15$","15-25":"15$ – 25$","25+":"أكثر من 25$"};
var SORT_LABELS={"new":"الأحدث أولاً","plow":"السعر: الأقل أولاً","phigh":"السعر: الأعلى أولاً"};
function colToks(m){if(!m||!m.colors)return[];return String(m.colors).split(/[،,]/).map(function(x){return x.trim()}).filter(Boolean)}
function colOpts(ms){var n={};ms.forEach(function(m){colToks(m).forEach(function(c){n[c]=(n[c]||0)+1})});return Object.keys(n).filter(function(c){return n[c]>=2}).sort(function(a,b){return n[b]-n[a]}).map(function(c){return [c,n[c]]})}
function facOpts(ms){var n={};ms.forEach(function(m){if(m.gn)n[m.gn]=(n[m.gn]||0)+1});return Object.keys(n).sort(function(a,b){return (+a)-(+b)}).map(function(k){return [k,n[k]]})}
function priceMatch(p,rng){if(!rng)return true;if(p==null)return false;if(rng==="0-5")return p<5;if(rng==="5-10")return p>=5&&p<10;if(rng==="10-15")return p>=10&&p<15;if(rng==="15-25")return p>=15&&p<25;if(rng==="25+")return p>=25;return true}
function interleaveNew(ms,limit){
 var buckets={},order=[],out=[],i,k,more=true;
 ms.forEach(function(m){if(!buckets[m.cat]){buckets[m.cat]=[];order.push(m.cat)}buckets[m.cat].push(m)});
 var idx=0;
 while(out.length<limit&&more){
  more=false;
  for(i=0;i<order.length;i++){
   k=order[i];
   if(buckets[k][idx]){out.push(buckets[k][idx]);more=true;if(out.length>=limit)break}
  }
  idx++;
 }
 return out;
}
function ensureToolsChrome(tl,isAll){
 if(!tl)return;
 var sr=tl.querySelector(".search"),fx=document.getElementById("fx");
 if(sr&&!sr.parentNode.classList.contains("tools-top")){
  var top=document.createElement("div");top.className="tools-top";
  sr.parentNode.insertBefore(top,sr);top.appendChild(sr);
  var tog=document.createElement("button");
  tog.type="button";tog.id="fx-toggle";tog.className="fx-toggle";
  tog.setAttribute("aria-expanded","false");tog.setAttribute("aria-controls","fx");
  tog.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>تصفية وترتيب</span><b class="fx-badge" id="fx-badge" hidden>0</b>';
  top.appendChild(tog);
  tog.addEventListener("click",function(){
   var f=document.getElementById("fx");if(!f)return;
   var on=f.classList.toggle("is-open");
   tog.setAttribute("aria-expanded",on?"true":"false");
  });
 }
 if(fx&&!fx.classList.contains("fx-panel"))fx.classList.add("fx-panel");
 var bar=document.getElementById("all-bar");
 if(!bar){
  bar=document.createElement("div");bar.id="all-bar";bar.className="all-bar";
  bar.innerHTML='<div class="all-bar-main"><span id="f-n" aria-live="polite"></span><button type="button" class="all-reset" id="f-reset" hidden>مسح الفلاتر</button></div><div class="active-tags" id="active-tags" hidden></div>';
  tl.appendChild(bar);
 }else if(!document.getElementById("active-tags")){
  var fn0=document.getElementById("f-n"),rs0=document.getElementById("f-reset");
  var main=document.createElement("div");main.className="all-bar-main";
  if(fn0)main.appendChild(fn0);if(rs0)main.appendChild(rs0);
  var tags=document.createElement("div");tags.id="active-tags";tags.className="active-tags";tags.hidden=true;
  bar.innerHTML="";bar.appendChild(main);bar.appendChild(tags);
 }
 var rst=document.getElementById("f-reset");
 if(rst&&!rst.dataset.dgWired){
  rst.dataset.dgWired="1";
  rst.addEventListener("click",function(){
   if(q)q.value="";
   var cbox=document.getElementById("all-cats"),abox=document.getElementById("all-aud"),ch=document.querySelector(".chips");
   if(cbox)cbox.querySelectorAll(".acat").forEach(function(x){x.classList.toggle("on",x.dataset.acat==="")});
   if(abox)abox.querySelectorAll(".aaud").forEach(function(x){x.classList.toggle("on",x.dataset.aud==="")});
   if(ch){
    if(isAll){ch.innerHTML="";ch.hidden=true}
    else ch.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",(x.dataset.line===""||x.dataset.ncat===""))});
   }
   ["f-fab","f-col","f-sz","f-pr","f-fac","f-sort"].forEach(function(id){var el=document.getElementById(id);if(el)el.value=""});
   ["f-big","f-new"].forEach(function(id){var el=document.getElementById(id);if(el)el.setAttribute("aria-pressed","false")});
   if(isAll&&window.__dgSyncAllFacets)window.__dgSyncAllFacets();
   filt();
  });
 }
 var tagsEl=document.getElementById("active-tags");
 if(tagsEl&&!tagsEl.dataset.dgWired){
  tagsEl.dataset.dgWired="1";
  tagsEl.addEventListener("click",function(e){
   var b=e.target.closest(".atag");if(!b)return;
   var k=b.getAttribute("data-clr");
   if(k==="q"&&q)q.value="";
   else if(k==="cat"){var cb=document.querySelector('.acat[data-acat=""]');if(cb)cb.click();return}
   else if(k==="aud"){var ab=document.querySelector('.aaud[data-aud=""]');if(ab)ab.click();return}
   else if(k==="ln"||k==="ncat"){document.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",(x.dataset.line===""||x.dataset.ncat===""))})}
   else if(k==="fab"||k==="col"||k==="sz"||k==="pr"||k==="fac"||k==="sort"){var el=document.getElementById("f-"+k);if(el)el.value=""}
   else if(k==="big"||k==="new"){var tb=document.getElementById("f-"+k);if(tb)tb.setAttribute("aria-pressed","false")}
   filt();
  });
 }
}
function fillFacets(ms,isAll,prev){
 var fx=document.getElementById("fx");if(!fx)return;
 prev=prev||{};
 var fo=fabOpts(ms),co=colOpts(ms),so=sizeOpts(ms),fa=facOpts(ms),nb=ms.filter(big).length,nn=ms.filter(function(m){return m.newD}).length;
 var h="";
 if(fo.length>=2)h+='<label class="fx-sel"><span class="vh">القماش</span><select id="f-fab" aria-label="تصفية حسب القماش"><option value="">كل الأقمشة</option>'+fo.map(function(f){return '<option value="'+esc(f[0])+'">'+esc(f[0])+(isDef(f[0])?' · غالباً':'')+' ('+f[1]+')</option>'}).join("")+'</select></label>';
 if(co.length>=2)h+='<label class="fx-sel"><span class="vh">اللون</span><select id="f-col" aria-label="تصفية حسب اللون"><option value="">كل الألوان</option>'+co.map(function(f){return '<option value="'+esc(f[0])+'">'+esc(f[0])+' ('+f[1]+')</option>'}).join("")+'</select></label>';
 if(so.length>=2)h+='<label class="fx-sel"><span class="vh">المقاس</span><select id="f-sz" aria-label="تصفية حسب المقاس"><option value="">كل المقاسات</option>'+so.map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+'</option>'}).join("")+'</select></label>';
 if(ms.length>=2)h+='<label class="fx-sel"><span class="vh">السعر</span><select id="f-pr" aria-label="تصفية حسب السعر"><option value="">كل الأسعار</option><option value="0-5">أقل من 5$</option><option value="5-10">5$ – 10$</option><option value="10-15">10$ – 15$</option><option value="15-25">15$ – 25$</option><option value="25+">أكثر من 25$</option></select></label>';
 if(fa.length>=2)h+='<label class="fx-sel"><span class="vh">المصنع</span><select id="f-fac" aria-label="تصفية حسب المصنع"><option value="">كل المصانع</option>'+fa.map(function(f){return '<option value="'+esc(f[0])+'">مصنع '+esc(f[0])+' ('+f[1]+')</option>'}).join("")+'</select></label>';
 h+='<label class="fx-sel fx-sort"><span class="vh">الترتيب</span><select id="f-sort" aria-label="ترتيب النتائج"><option value="">الترتيب: الافتراضي</option><option value="new">الأحدث أولاً</option><option value="plow">السعر: الأقل أولاً</option><option value="phigh">السعر: الأعلى أولاً</option></select></label>';
 var togs="";
 if(nn>=1&&nn<ms.length)togs+='<button type="button" class="fchip" id="f-new" aria-pressed="'+(prev.nv?"true":"false")+'">وصل جديد ('+nn+')</button>';
 if(nb>=2&&nb<ms.length)togs+='<button type="button" class="fchip" id="f-big" aria-pressed="'+(prev.bv?"true":"false")+'">مقاسات كبيرة 3XL+ ('+nb+')</button>';
 if(togs)h+='<div class="all-togs">'+togs+'</div>';
 fx.innerHTML=h;
 function setVal(id,val){var el=document.getElementById(id);if(!el||!val)return;if(Array.prototype.some.call(el.options,function(o){return o.value===val}))el.value=val}
 setVal("f-fab",prev.fv);setVal("f-col",prev.cv);setVal("f-sz",prev.sz);setVal("f-pr",prev.pv);setVal("f-fac",prev.fc);setVal("f-sort",prev.sr);
 ["f-fab","f-col","f-sz","f-pr","f-fac","f-sort"].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener("change",filt)});
 var bb=document.getElementById("f-big");if(bb)bb.addEventListener("click",function(){bb.setAttribute("aria-pressed",bb.getAttribute("aria-pressed")==="true"?"false":"true");filt()});
 var bn=document.getElementById("f-new");if(bn)bn.addEventListener("click",function(){bn.setAttribute("aria-pressed",bn.getAttribute("aria-pressed")==="true"?"false":"true");filt()});
}
function initNewSlider(mq,playBtn){
 if(!mq||mq.dataset.dgSlider)return;
 mq.dataset.dgSlider="1";
 var track=mq.querySelector(".rail-track");if(!track)return;
 var reduced=false;try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
 var pausedByUser=false,pausedByClick=false,holding=false,inView=true,raf=0,resumeT=0,pos=0,lastT=0;
 var dragging=false,dragMoved=false,startX=0,startScroll=0;
 function syncBtn(){
  var p=pausedByUser||pausedByClick;
  mq.classList.toggle("is-paused",p);
  if(playBtn)playBtn.setAttribute("aria-pressed",p?"true":"false");
 }
 function getHalf(){return Math.max(0,track.scrollWidth/2)}
 function wrapPos(x){
  var h=getHalf();if(h<=10)return x;
  while(x>=h)x-=h;
  while(x<0)x+=h;
  return x;
 }
 function canRun(){return inView&&!document.hidden&&!reduced&&!pausedByUser&&!pausedByClick&&!holding&&!dragging}
 function stopLoop(){if(raf){cancelAnimationFrame(raf);raf=0}lastT=0}
 function scheduleResume(){
  clearTimeout(resumeT);
  if(pausedByUser||pausedByClick||reduced)return;
  resumeT=setTimeout(function(){holding=false;pos=mq.scrollLeft;startLoop()},3000);
 }
 function step(ts){
  if(!canRun()){stopLoop();return}
  if(!lastT)lastT=ts;
  var dt=Math.min(48,Math.max(0,ts-lastT));lastT=ts;
  var h=getHalf();
  if(h>mq.clientWidth+10){
   pos=wrapPos(pos+0.036*dt);
   mq.scrollLeft=pos;
  }
  raf=requestAnimationFrame(step);
 }
 function startLoop(){if(canRun()&&!raf){pos=mq.scrollLeft;lastT=0;raf=requestAnimationFrame(step)}}
 if(playBtn&&!playBtn.dataset.dgWired){
  playBtn.dataset.dgWired="1";
  playBtn.addEventListener("click",function(){
   if(pausedByUser||pausedByClick){pausedByUser=false;pausedByClick=false;holding=false;clearTimeout(resumeT);pos=mq.scrollLeft;syncBtn();startLoop()}
   else{pausedByUser=true;clearTimeout(resumeT);syncBtn();stopLoop()}
  });
 }
 mq.addEventListener("pointerdown",function(e){
  holding=true;clearTimeout(resumeT);stopLoop();
  if(e.pointerType==="mouse"&&e.button===0){
   dragging=true;dragMoved=false;startX=e.clientX;startScroll=mq.scrollLeft;
   mq.classList.add("is-dragging");
  }
 },{passive:true});
 window.addEventListener("pointermove",function(e){
  if(!dragging)return;
  var dx=e.clientX-startX;
  if(Math.abs(dx)>8)dragMoved=true;
  if(dragMoved){
   var h=getHalf(),next=startScroll-dx;
   if(h>10)next=wrapPos(next);
   mq.scrollLeft=next;pos=next;
  }
 },{passive:true});
 function endDrag(){
  if(dragging){
   dragging=false;mq.classList.remove("is-dragging");
   if(dragMoved)setTimeout(function(){dragMoved=false},60);
  }
  if(holding)scheduleResume();
 }
 window.addEventListener("pointerup",endDrag,{passive:true});
 window.addEventListener("pointercancel",endDrag,{passive:true});
 mq.addEventListener("touchstart",function(){holding=true;clearTimeout(resumeT);stopLoop()},{passive:true});
 mq.addEventListener("touchend",function(){scheduleResume()},{passive:true});
 mq.addEventListener("wheel",function(){holding=true;clearTimeout(resumeT);stopLoop();pos=mq.scrollLeft;scheduleResume()},{passive:true});
 mq.addEventListener("scroll",function(){
  if(!raf){
   var h=getHalf();
   if(h>mq.clientWidth+10){
    if(mq.scrollLeft>=h)mq.scrollLeft-=h;
    else if(mq.scrollLeft<=0&&holding)mq.scrollLeft+=h;
   }
   pos=mq.scrollLeft;
  }
 },{passive:true});
 mq.addEventListener("click",function(e){
  if(dragMoved){e.preventDefault();e.stopPropagation();return}
  if(e.target&&e.target.closest&&e.target.closest(".nwc")){
   pausedByClick=true;clearTimeout(resumeT);syncBtn();stopLoop();
  }
 },true);
 mq.addEventListener("mouseenter",function(){holding=true;clearTimeout(resumeT);stopLoop()});
 mq.addEventListener("mouseleave",function(){if(!dragging)scheduleResume()});
 if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){
   inView=es.some(function(en){return en.isIntersecting});
   if(inView)startLoop();else stopLoop();
  },{threshold:0.05});
  io.observe(mq);
 }
 document.addEventListener("visibilitychange",function(){if(document.hidden)stopLoop();else startLoop()});
 syncBtn();
 startLoop();
}
function applyCatalog(d){
 if(!d)return;
 fixGroups(d);
 var cats={};(d.cats||[]).forEach(function(c){cats[c.key]=c});
 var vis=(d.models||[]).filter(function(m){return !m.off&&cats[m.cat]});vis.forEach(function(m){m.new=!!(m.new&&NEW24[m.c]);m.newD=m.new});
 var grid=document.getElementById("grid");
 if(grid&&grid.dataset.cat){
  var k=grid.dataset.cat;
  if(k==="all"){
   var msAll=vis.filter(function(m){return m.cat!=="kids"&&CAT_ORDER.indexOf(m.cat)>=0});
   msAll.sort(function(a,b){return CAT_ORDER.indexOf(a.cat)-CAT_ORDER.indexOf(b.cat)});
   msAll.forEach(function(m){m._ct=(cats[m.cat]||{}).title||""});
   GRID={ms:msAll,t:"كل المنتجات",n:PAGE,na:true,isAll:true,cats:cats};
   var hpA=document.querySelector(".cat-hero p:not(.crumb)");if(hpA)hpA.textContent=msAll.length+" موديل · "+CAT_ORDER.length+" أقسام · توريد مباشر من مصانع إسطنبول";
   buildAllTools(msAll,cats);
   drawGrid();
  }else{
   var c=k==="new"?{title:"",groups:[],sub:"من أحدث إنتاج — كل الأقسام بمكان واحد"}:(cats[k]||{title:"",groups:[]}),ms=k==="new"?vis.filter(function(m){return m.newD&&m.cat!=="kids"}):vis.filter(function(m){return m.cat===k});if(k==="new")ms.forEach(function(m){m._ct=(cats[m.cat]||{}).title||""});
   GRID={ms:ms,t:c.title,n:PAGE,na:k==="new",cats:cats};
   var hp=document.querySelector(".cat-hero p:not(.crumb)");if(hp)hp.textContent=ms.length+" موديل"+(c.sub?" · "+c.sub:"");
   var md=document.querySelector('meta[name="description"]');if(md)md.content=md.content.replace(/^\d+/,ms.length);
   var ch=document.querySelector(".chips");
   if(ch){
    if(k==="new"){
     var ncats={};ms.forEach(function(m){ncats[m.cat]=(ncats[m.cat]||0)+1});
     var nOrder=CAT_ORDER.filter(function(x){return ncats[x]});
     ch.innerHTML='<button type="button" class="chip on" data-ncat="">الكل ('+ms.length+')</button>'+nOrder.map(function(x){return '<button type="button" class="chip" data-ncat="'+esc(x)+'">'+esc((cats[x]||{}).title||x)+' ('+ncats[x]+')</button>'}).join("");
     ch.hidden=nOrder.length<2;
    }else{
     var gs=(c.groups||[]).slice();ms.forEach(function(m){if(m.g&&gs.indexOf(m.g)<0)gs.push(m.g)});gs=gs.filter(function(g){return ms.some(function(m){return m.g===g})});
     ch.innerHTML='<button type="button" class="chip on" data-line="">الكل</button>'+gs.map(function(g){return '<button type="button" class="chip" data-line="'+esc(g)+'">'+esc(g)+'</button>'}).join("");ch.hidden=!gs.length;
    }
   }
   buildFilters(ms);
   drawGrid();
  }
 }
 var tiles=document.querySelectorAll(".tiles .tile[data-tile]");
 tiles.forEach(function(t){var k=t.getAttribute("data-tile");if(!k)return;var ms=vis.filter(function(m){return m.cat===k});var sm=t.querySelector("small");if(sm)sm.textContent=ms.length+" موديل"});
 var fb=document.querySelector(".hero .facts li b");if(fb)fb.textContent=vis.length;
 var nr=document.getElementById("new-rail");
 if(nr){
  var rawNew=vis.filter(function(m){return m.newD&&m.cat!=="kids"});
  var nm=interleaveNew(rawNew,12);
  var cardHtml=function(m,clone){
   var c=cats[m.cat]||{title:"",key:m.cat},im=(m.img||[])[0];
   return '<a class="nwc" href="'+esc(mUrl(m))+'"'+(clone?' aria-hidden="true" tabindex="-1"':'')+'><span class="nwc-ph">'+(im?'<img src="'+esc(im)+'" alt="'+(clone?'':esc(String(m.c))+' — '+esc(c.title))+'" loading="lazy" decoding="async" width="'+(m.w||480)+'" height="'+(m.h||600)+'">':'<span class="ph-noimg"><span class="pni-code" dir="ltr">'+esc(String(m.c))+'</span></span>')+'<span class="nwc-b">جديد</span></span><span class="nwc-t"><span class="nwc-top"><b class="nwc-c" dir="ltr">'+esc(String(m.c))+'</b>'+(m.p!=null?'<em class="nwc-p">'+fmtP(m.p)+'</em>':'')+'</span><span class="nwc-k">'+esc(c.title)+'</span></span></a>';
  };
  if(nm.length){
   var set1=nm.map(function(m){return cardHtml(m,false)}).join("");
   var set2=nm.map(function(m){return cardHtml(m,true)}).join("");
   nr.innerHTML='<div class="rail-mq" id="new-mq"><div class="rail-track">'+set1+set2+'</div></div>';
   var ns=nr.closest(".newin"),nh=ns&&ns.querySelector("h2"),na=nh&&nh.querySelector(".nh-all");
   var pb=nh&&nh.querySelector(".nh-play");
   if(nh&&na&&!pb){
    var acts=document.createElement("span");acts.className="nh-acts";
    pb=document.createElement("button");pb.type="button";pb.className="nh-play";pb.setAttribute("aria-label","إيقاف أو تشغيل الحركة");pb.setAttribute("aria-pressed","false");
    pb.innerHTML='<svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>';
    na.parentNode.insertBefore(acts,na);acts.appendChild(pb);acts.appendChild(na);
   }
   initNewSlider(document.getElementById("new-mq"),pb);
  }
  var ns2=nr.closest(".newin");if(ns2)ns2.hidden=!nm.length;
 }
 var fg=document.querySelector(".feat .grid");
 if(fg){var fs=vis.filter(function(m){return m.f&&m.cat!=="kids"});if(fs.length)fg.innerHTML=fs.map(function(m){return card(m,(cats[m.cat]||{}).title||"",m.g)}).join("");fg.closest(".feat").hidden=!fs.length}
}
function buildAllTools(ms,cats){
 var tl=document.querySelector(".tools");if(!tl)return;
 ensureToolsChrome(tl,true);
 var cbox=document.getElementById("all-cats"),abox=document.getElementById("all-aud"),ch=document.querySelector(".chips");
 var cnt={};ms.forEach(function(m){cnt[m.cat]=(cnt[m.cat]||0)+1});
 var sp={};try{var up=new URLSearchParams(location.search);sp={cat:up.get("cat")||"",aud:up.get("aud")||"",q:up.get("q")||"",nw:up.get("new")||"",sort:up.get("sort")||""}}catch(e){}
 if(cbox){
  cbox.innerHTML='<button type="button" class="acat'+(sp.cat?"":" on")+'" data-acat="">الكل <small>'+ms.length+'</small></button>'+
   CAT_ORDER.filter(function(k){return cnt[k]}).map(function(k){return '<button type="button" class="acat'+(sp.cat===k?" on":"")+'" data-acat="'+esc(k)+'">'+esc((cats[k]||{}).title||k)+' <small>'+cnt[k]+'</small></button>'}).join("");
 }
 if(abox){
  abox.innerHTML=AUD_LABELS.map(function(x){return '<button type="button" class="aaud'+(sp.aud===x[0]?" on":"")+'" data-aud="'+esc(x[0])+'">'+esc(x[1])+'</button>'}).join("");
 }
 function syncSubChips(catKey){
  if(!ch)return;
  if(!catKey){ch.innerHTML="";ch.hidden=true;return}
  var subMs=ms.filter(function(m){return m.cat===catKey});
  var gs=(cats[catKey]&&cats[catKey].groups||[]).slice();
  subMs.forEach(function(m){if(m.g&&gs.indexOf(m.g)<0)gs.push(m.g)});
  gs=gs.filter(function(g){return subMs.some(function(m){return m.g===g})});
  if(!gs.length){ch.innerHTML="";ch.hidden=true;return}
  ch.innerHTML='<button type="button" class="chip on" data-line="">كل التشكيلات</button>'+gs.map(function(g){return '<button type="button" class="chip" data-line="'+esc(g)+'">'+esc(g)+'</button>'}).join("");
  ch.hidden=false;
 }
 function scopedSubset(){
  var ac=document.querySelector(".acat.on"),aa=document.querySelector(".aaud.on");
  var ck=ac?ac.dataset.acat:"",ak=aa?aa.dataset.aud:"";
  return ms.filter(function(m){
   if(ck&&m.cat!==ck)return false;
   if(ak&&AUD_MAP[ak]&&AUD_MAP[ak].indexOf(m.cat)<0)return false;
   return true;
  });
 }
 window.__dgSyncAllFacets=function(initPrev){
  var prev=initPrev||fState();
  fillFacets(scopedSubset(),true,prev);
 };
 syncSubChips(sp.cat);
 if(sp.q&&q)q.value=sp.q;
 window.__dgSyncAllFacets({nv:sp.nw==="1",sr:sp.sort||""});
 if(cbox){
  cbox.addEventListener("click",function(e){
   var b=e.target.closest(".acat");if(!b)return;
   cbox.querySelectorAll(".acat").forEach(function(x){x.classList.toggle("on",x===b)});
   var ck=b.dataset.acat||"";
   if(abox&&ck){
    var curAud=abox.querySelector(".aaud.on");
    if(curAud&&curAud.dataset.aud&&AUD_MAP[curAud.dataset.aud]&&AUD_MAP[curAud.dataset.aud].indexOf(ck)<0){
     abox.querySelectorAll(".aaud").forEach(function(x){x.classList.toggle("on",x.dataset.aud==="")});
    }
   }
   syncSubChips(ck);window.__dgSyncAllFacets();filt();
  });
 }
 if(abox){
  abox.addEventListener("click",function(e){
   var b=e.target.closest(".aaud");if(!b)return;
   abox.querySelectorAll(".aaud").forEach(function(x){x.classList.toggle("on",x===b)});
   var ak=b.dataset.aud||"";
   if(cbox&&ak&&AUD_MAP[ak]){
    var curC=cbox.querySelector(".acat.on");
    if(curC&&curC.dataset.acat&&AUD_MAP[ak].indexOf(curC.dataset.acat)<0){
     cbox.querySelectorAll(".acat").forEach(function(x){x.classList.toggle("on",x.dataset.acat==="")});
     syncSubChips("");
    }
   }
   window.__dgSyncAllFacets();filt();
  });
 }
}
function buildFilters(ms){
 var tl=document.querySelector(".tools");if(!tl)return;
 ensureToolsChrome(tl,false);
 fillFacets(ms,false,{});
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
var PAGE=24,GRID=null,CARDV="17";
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
 var ac=document.querySelector(".acat.on"),aa=document.querySelector(".aaud.on");
 var fs=document.getElementById("f-fab"),fc=document.getElementById("f-col"),fp=document.getElementById("f-pr"),ff=document.getElementById("f-fac"),bg=document.getElementById("f-big"),nw=document.getElementById("f-new");
 var ss=document.getElementById("f-sz"),so=document.getElementById("f-sort");
 return {raw:raw.trim(),v:v,vn:vn,cat:ac?ac.dataset.acat:"",aud:aa?aa.dataset.aud:"",ncat:on&&on.dataset.ncat?on.dataset.ncat:"",ln:on&&on.dataset.line?on.dataset.line:"",fv:fs?fs.value:"",cv:fc?fc.value:"",pv:fp?fp.value:"",fc:ff?ff.value:"",sz:ss?ss.value:"",bv:!!(bg&&bg.getAttribute("aria-pressed")==="true"),nv:!!(nw&&nw.getAttribute("aria-pressed")==="true"),sr:so?so.value:""}}
function fMatch(m,s){
 if(s.cat&&m.cat!==s.cat)return false;
 if(s.ncat&&m.cat!==s.ncat)return false;
 if(s.aud&&AUD_MAP[s.aud]&&AUD_MAP[s.aud].indexOf(m.cat)<0)return false;
 if(s.ln&&m.g!==s.ln)return false;
 if(s.fv&&fabF(m)!==s.fv)return false;
 if(s.cv&&colToks(m).indexOf(s.cv)<0)return false;
 if(s.pv&&!priceMatch(m.p,s.pv))return false;
 if(s.fc&&String(m.gn||"")!==s.fc)return false;
 if(s.bv&&!big(m))return false;
 if(s.nv&&!m.newD)return false;
 if(s.sz&&sizeToks(m).indexOf(s.sz)<0)return false;
 if(!s.v)return true;
 if(String(m.c).toUpperCase().replace(/[\s\-]+/g,"").indexOf(s.v)>-1)return true;
 if(String(m.id||"").toUpperCase().replace(/[\s\-]+/g,"").indexOf(s.v)>-1)return true;
 var extra=((GRID&&GRID.na)?(m._ct||""):"")+" "+(m.fabric||"")+" "+(m.colors||"");
 return !!s.vn&&nameHit(m,s.vn,extra)}
/* v15: the first photos in view load eagerly, the rest stay lazy; width/height stay on every img. */
function eagerFirst(root){if(!root)return;var im=root.querySelectorAll("img");for(var i=0;i<im.length;i++){var e=im[i];if(i<2){e.setAttribute("loading","eager");e.setAttribute("fetchpriority","high")}else{e.setAttribute("loading","lazy");e.removeAttribute("fetchpriority")}}}
function syncFilterChrome(s,list,all){
 var fn=document.getElementById("f-n");
 var hasFilt=!!(s.v||s.cat||s.ncat||s.aud||s.ln||s.fv||s.cv||s.pv||s.fc||s.sz||s.bv||s.nv||s.sr);
 if(fn)fn.textContent=(list.length<all||hasFilt)?("عرض "+list.length+" من "+all+" موديل"):("كل الموديلات ("+all+")");
 var rst=document.getElementById("f-reset");if(rst)rst.hidden=!hasFilt;
 var pCount=0;
 ["fv","cv","sz","pv","fc","sr"].forEach(function(k){if(s[k])pCount++});
 if(s.bv)pCount++;if(s.nv)pCount++;
 var badge=document.getElementById("fx-badge");
 if(badge){badge.textContent=String(pCount);badge.hidden=!pCount}
 var tagsEl=document.getElementById("active-tags");
 if(tagsEl){
  var tags=[];
  var cats=(GRID&&GRID.cats)||{};
  if(s.raw)tags.push(["q","بحث: "+s.raw]);
  if(s.cat)tags.push(["cat",(cats[s.cat]||{}).title||s.cat]);
  if(s.ncat)tags.push(["ncat",(cats[s.ncat]||{}).title||s.ncat]);
  if(s.aud){var al=AUD_LABELS.filter(function(x){return x[0]===s.aud})[0];if(al)tags.push(["aud",al[1]])}
  if(s.ln)tags.push(["ln",s.ln]);
  if(s.fv)tags.push(["fab",s.fv]);
  if(s.cv)tags.push(["col",s.cv]);
  if(s.sz)tags.push(["sz","مقاس "+s.sz]);
  if(s.pv)tags.push(["pr",PR_LABELS[s.pv]||s.pv]);
  if(s.fc)tags.push(["fac","مصنع "+s.fc]);
  if(s.nv)tags.push(["new","وصل جديد"]);
  if(s.bv)tags.push(["big","3XL+"]);
  if(s.sr)tags.push(["sort",SORT_LABELS[s.sr]||s.sr]);
  tagsEl.innerHTML=tags.map(function(t){return '<button type="button" class="atag" data-clr="'+esc(t[0])+'"><span>'+esc(t[1])+'</span><i aria-hidden="true">×</i></button>'}).join("");
  tagsEl.hidden=!tags.length;
 }
}
function drawGrid(more){var grid=document.getElementById("grid");if(!grid||!GRID)return;
 var s=fState(),list=GRID.ms.filter(function(m){return fMatch(m,s)}),all=GRID.ms.length;
 if(s.sr==="new")list=list.slice().sort(function(a,b){return (b.newD?1:0)-(a.newD?1:0)});
 else if(s.sr==="plow"||s.sr==="phigh"){var sk=s.sr==="plow"?1:-1;list=list.slice().sort(function(a,b){var pa=a.p==null?1e9:a.p,pb=b.p==null?1e9:b.p;return (pa-pb)*sk});}
 if(more){var from=grid.querySelectorAll(".card").length;grid.insertAdjacentHTML("beforeend",list.slice(from,GRID.n).map(function(m){return card(m,GRID.na?(m._ct||GRID.t):GRID.t,m.g)}).join(""))}
 else{var want=list.slice(0,GRID.n),have=grid.querySelectorAll(".card"),same=have.length===want.length&&grid.getAttribute("data-cv")===CARDV;
  if(same)for(var i=0;i<want.length;i++){if(have[i].dataset.code!==String(want[i].c)||have[i].dataset.line!==String(want[i].g||"")){same=false;break}}
  if(!same){grid.innerHTML=want.map(function(m){return card(m,GRID.na?(m._ct||GRID.t):GRID.t,m.g)}).join("");grid.setAttribute("data-cv",CARDV)}}
 try{eagerFirst(grid)}catch(e){}
 syncFilterChrome(s,list,all);
 var em=document.getElementById("empty");if(em)em.hidden=list.length>0;
 var mw=document.getElementById("more-w");
 if(!mw){mw=document.createElement("p");mw.id="more-w";mw.className="more-w";grid.parentNode.insertBefore(mw,grid.nextSibling)}
 var left=list.length-Math.min(GRID.n,list.length);
 mw.innerHTML=left>0?'<button type="button" class="btn-ghost more-btn" id="more-btn">عرض المزيد ('+Math.min(PAGE,left)+' من '+list.length+' موديل)</button>':(list.length>PAGE?'<span class="muted">هيك شفت كل الموديلات ('+list.length+')</span>':"");
 try{cUI()}catch(e){}
 try{if(window.dgLangRefresh)window.dgLangRefresh(grid)}catch(e){}}
function filt(){if(GRID){GRID.n=PAGE;drawGrid()}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#more-btn");if(!b||!GRID)return;GRID.n+=PAGE;drawGrid(true)});
if(q){var qt=0;q.addEventListener("input",function(){clearTimeout(qt);qt=setTimeout(filt,180)});var _g0=document.getElementById("grid");q.setAttribute("placeholder",(_g0&&_g0.dataset.cat==="all")?"ابحث بالكود، القسم، القماش أو اللون…":"ابحث بالكود أو باسم القسم…");q.setAttribute("dir",document.documentElement.getAttribute("dir")||"rtl")}
var em0=document.getElementById("empty");if(em0)em0.textContent="ما في موديل بهالكود أو الاسم. جرّب كلمة تانية أو اسألنا على واتساب.";
window.addEventListener("storage",function(){list=load();buyer=loadB();render()});
var lo=document.getElementById("lb-open");if(lo&&!document.getElementById("lb-t"))lo.innerHTML='<span class="lb-n" id="lb-n">0</span><span id="lb-t"> موديل بالقائمة</span>';
var cnv=document.querySelector(".catnav [aria-current]");if(cnv){var nv=cnv.parentNode;try{nv.scrollLeft=cnv.offsetLeft-(nv.clientWidth-cnv.offsetWidth)/2}catch(e){}}
try{localStorage.removeItem(KEY)}catch(e){}
list=[];
render();
try{cUI()}catch(e){}
function getCat(){var pre=/\/blog\//.test(location.pathname)?"../":"";return Promise.all([get("data/catalog.json"),get("data/prices.json").catch(function(){return null}),get("data/mn.json").catch(function(){return null}),get(pre+"data/groups.json").catch(function(){return null})]).then(function(r){
 var cat=r[0],pr=r[1],mn=r[2],gp=r[3];if(cat&&cat.models)cat.models=cat.models.filter(function(m){return m.cat!=="broken_series"});if(cat&&cat.cats)cat.cats=cat.cats.filter(function(c){return c.key!=="broken_series"});
 function fixName(x){return String(x||"").replace(/نسائي(?!ة)/g,"نسائية").replace(/رجالي(?!ة)/g,"رجالية")}
 if(cat&&pr){var U=pr.units||[],P=pr.p||{},SZ=pr.sizes||{};(cat.models||[]).forEach(function(m){var a=P[String(m.c||"").toUpperCase()];if(a){if(a[0])m.p=a[0];if(a[1])m.u=U[a[1]-1]||"للقطعة";if(a[2])m.n=a[2];if(a[3])m.pk=a[3]}if(SZ[m.c])m.sizes=SZ[m.c];if(m.g)m.g=fixName(m.g)});(cat.cats||[]).forEach(function(c){if(c.groups)c.groups=c.groups.map(fixName);if(c.sub)c.sub=String(c.sub).replace("جرابات","جوارب")})}
 if(cat&&mn&&mn.models)mn.models.forEach(function(m){m.g=fixName(m.g);if(!cat.models.some(function(x){return x.id===m.id}))cat.models.push(m)});
 /* v16: «مصنع 1 · مصنع 2 …» — the letter in groups.json stays the key, the number is what buyers read */
 if(cat&&gp&&gp.groups&&gp.codes){var L2N=GLETTER,byCode={},gk;
  for(gk in gp.codes){if(!Object.prototype.hasOwnProperty.call(gp.codes,gk))continue;(gp.codes[gk]||[]).forEach(function(x){byCode[String(x).toUpperCase()]=gk})}
  (cat.models||[]).forEach(function(m){var k=byCode[String(m.c||"").toUpperCase()];m.gn=L2N[(gp.groups||{})[k]]||0})}
 if(cat&&cat.models){(cat.models).forEach(function(m){m.new=!!(m.new&&NEW24[m.c]);m.newD=m.new});window.__dgCatMap={};cat.models.forEach(function(m){window.__dgCatMap[m.id]=m})}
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

/* v42: Luxury floating cart dock + compact undo toast (zero overlap with .wa-fab) */
function cartSummary(a){
 var mp=window.__dgCatMap||{},pcs=0,amt=0,hasP=false;
 a.forEach(function(x){
  var m=mp[x.id];if(!m)return;
  var q=Math.max(1,Math.min(99,parseInt(x.q,10)||1));
  var u=m.n&&+m.n>0?+m.n:(m.cat==="socks"?1:(serN(m)||1));
  pcs+=q*u*(+m.pk||1);
  if(m.p!=null&&u){amt+=q*u*m.p;hasP=true}
 });
 return {n:a.length,pcs:pcs,amt:amt,hasP:hasP};
}
function cToast(on,id,code){
 var t=document.getElementById("c-toast");
 if(!t){t=document.createElement("div");t.id="c-toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t)}
 var cd=code?(' <b dir="ltr">'+esc(code)+'</b>'):"";
 t.innerHTML=on?('<span class="ct-tx">✓ أُضيف'+cd+' للسلة</span><button type="button" class="ct-undo" data-uid="'+esc(id||"")+'">تراجع</button>'):('<span class="ct-tx">تم حذف'+cd+' من السلة</span>');
 var ub=t.querySelector(".ct-undo");
 if(ub)ub.addEventListener("click",function(){
  var uid=ub.getAttribute("data-uid");
  if(uid)cWrite(cRead().filter(function(x){return x.id!==uid}));
  t.classList.remove("show");cBar();
  try{window.dispatchEvent(new Event("dg:cart"))}catch(e){}
 });
 t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2800);
 cBar(true);
}
function cBar(bump){
 var a=cRead();
 if(/cart\.html/.test(location.pathname)){var old=document.getElementById("c-bar");if(old)old.remove();document.body.classList.remove("has-cart");return}
 var pre=/\/blog\//.test(location.pathname)?"../":"";
 var b=document.getElementById("c-bar");
 if(!a.length){if(b)b.remove();document.body.classList.remove("has-cart");return}
 if(!b||b.tagName!=="A"){if(b)b.remove();b=document.createElement("a");b.id="c-bar";b.className="c-fab";document.body.appendChild(b)}
 document.body.classList.add("has-cart");
 var s=cartSummary(a);
 var pTxt=s.pcs===1?"قطعة":(s.pcs===2?"قطعتان":(s.pcs>=3&&s.pcs<=10?(s.pcs+" قطع"):(s.pcs+" قطعة")));
 var meta=s.pcs?(pTxt+(s.hasP?' · <bdi dir="ltr">'+fmtP(s.amt)+'</bdi>':"")):"عرض السلة";
 b.href=pre+cUrl(a);
 b.setAttribute("aria-label","عرض السلة ("+s.n+")");
 b.innerHTML='<span class="cfab-ring" aria-hidden="true"></span><span class="cfab-ic" aria-hidden="true">'+ic('cart')+'</span><b class="cfab-n">'+s.n+'</b><span class="cfab-tip"><b>عرض السلة</b><small>'+meta+'</small></span>';
 if(bump){
  b.classList.remove("cbar-bump","cfab-peek");b.offsetWidth;
  b.classList.add("cbar-bump","cfab-peek");
  clearTimeout(b._pt);b._pt=setTimeout(function(){b.classList.remove("cfab-peek")},2200);
 }
}
document.addEventListener("click",function(e){
 var b=e.target&&e.target.closest&&e.target.closest(".cart-add");if(!b)return;
 var id=b.dataset.id,cd=b.dataset.code||"";
 setTimeout(function(){cToast(cHas(id),id,cd)},0);
});
window.addEventListener("dg:cart",function(){cUI();cBar(false)});
document.addEventListener("DOMContentLoaded",function(){cBar(false)});
if(document.readyState!=="loading")setTimeout(function(){cBar(false)},0);

})();
