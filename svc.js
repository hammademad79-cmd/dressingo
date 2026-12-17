/* Dressingo — «شو بدك؟» نافذة الخدمات الجاهزة بصفحة الرئيسية.
   بتحقن الـCSS والـHTML بصفحة الرئيسية بس، بدون تعديل أي ملف HTML (نفس طريقة lang.js).
   البطاقات: الكتالوج العام (PDF) · قائمة الأسعار (Excel) · الشحن لبلدك · المقاسات والسيري · اطلب على واتساب · وصل جديد. */
(function () {
'use strict';
try {
  if (window.__dgSvc) return; window.__dgSvc = 1;
  if (document.getElementById('svc')) return;
  if (!document.querySelector('.hero') || !document.getElementById('cats')) return;

  var CSS = `/* نافذة الخدمات الجاهزة «شو بدك؟» — بلا تعديل على styles.css */
.svc{max-width:var(--wrap);margin:0 auto;padding:44px var(--gut) 8px}
.svc>h2{display:flex;align-items:center;gap:12px;font-size:var(--f-h2);line-height:1.3;margin:0 0 8px;font-weight:800;letter-spacing:-.2px}
.svc>h2::before{content:"";width:6px;height:.95em;border-radius:3px;background:var(--gd);flex:none}
.svc>.muted{margin:0 0 4px;font-size:var(--f-b);max-width:660px}
.svc-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}
.svc-c{position:relative;display:flex;flex-direction:column;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 14px 14px;text-decoration:none;color:var(--ink);box-shadow:var(--sh1);transition:border-color .15s,transform .15s,box-shadow .15s;min-height:150px}
.svc-c:hover{border-color:var(--gd);box-shadow:var(--sh2);transform:translateY(-2px)}
.svc-i{width:46px;height:46px;border-radius:13px;background:var(--gd-soft);color:var(--gd-ink);display:grid;place-items:center;margin:0 0 4px;flex:none}
.svc-i svg{width:25px;height:25px;display:block}
.svc-c b{font-size:17px;font-weight:800;line-height:1.35}
.svc-d{color:var(--mu);font-size:var(--f-xs);line-height:1.55;flex:1}
.svc-a{display:inline-flex;align-items:center;gap:6px;color:var(--gd-ink);font-weight:800;font-size:var(--f-s);margin-top:6px}
.svc-a::after{content:"←";font-weight:700;line-height:1}
.svc-wa .svc-i{background:var(--wa);color:#fff}
.svc-wa .svc-a{color:var(--wa)}
details.svc-x{cursor:pointer}
details.svc-x summary{display:flex;flex-direction:column;gap:6px;list-style:none;height:100%}
details.svc-x summary::-webkit-details-marker{display:none}
details.svc-x summary::marker{content:""}
details.svc-x[open]{grid-column:1/-1;border-color:var(--gd)}
details.svc-x[open] .svc-a::after{content:"↑"}
.svc-txt{margin:10px 0 0;padding:12px 14px;background:var(--gd-soft);border:1px solid var(--line2);border-radius:var(--r-s);color:var(--ink2);font-size:var(--f-s);line-height:1.8}
.svc-txt p{margin:0 0 6px}
.svc-txt p:last-child{margin:0}
.svc-txt b{color:var(--ink)}
@media (max-width:379px){.svc-c{padding:14px 12px 12px}.svc-c b{font-size:15.5px}.svc-i{width:42px;height:42px}}
@media (min-width:760px){.svc-g{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.svc-c{padding:20px 18px 16px}}
@media (min-width:980px){.svc{padding-top:60px}}`;

  var HTML = `<section class="svc" id="svc" aria-labelledby="svc-h">
 <h2 id="svc-h">شو بدك؟</h2>
 <p class="muted">خدمات جاهزة بضغطة — الملف أو الصفحة توصلك على طول بلا ما تستنى رد.</p>
 <div class="svc-g">
  <a class="svc-c" href="https://drive.google.com/uc?export=download&amp;id=16oxm4HDiIEJ3PBWC22Dq0vjMv5Ri-hDx" target="_blank" rel="noopener">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg></span>
   <b>الكتالوج العام</b>
   <span class="svc-d">1,170 موديل بصورها وأكوادها ومقاساتها — PDF بلا أسعار (9MB)</span>
   <span class="svc-a">تحميل PDF</span>
  </a>
  <a class="svc-c" href="https://drive.google.com/uc?export=download&amp;id=1WTXizkPBtqXpX5_yVQqjWW-IIvontwSd" target="_blank" rel="noopener">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg></span>
   <b>قائمة الأسعار</b>
   <span class="svc-d">أسعار الجملة بالدولار للقطعة، والجوارب بالدزينة — Excel</span>
   <span class="svc-a">تحميل Excel</span>
  </a>
  <a class="svc-c" href="shipping.html">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg></span>
   <b>الشحن لبلدك</b>
   <span class="svc-d">كيف توصل بضاعتك وشركات الشحن لبلدك</span>
   <span class="svc-a">افتح الصفحة</span>
  </a>
  <details class="svc-c svc-x">
   <summary>
    <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></svg></span>
    <b>المقاسات والسيري</b>
    <span class="svc-d">شو يعني «سيري» ومقاسات كل موديل</span>
    <span class="svc-a">اعرض النص</span>
   </summary>
   <div class="svc-txt">
    <p><b>المقاسات:</b> مقاسات كل موديل مكتوبة بصفحته عالموقع — أغلب الموديلات من S لـXXL، وفيه مقاسات كبيرة لحد 4XL و5XL. الجوارب بمقاسات معيارية: رجالي 40–44 تقريباً، نسائي 36–41.</p>
    <p><b>السيري:</b> قطعة من كل مقاس للموديل — غالباً 5 قطع (S · M · L · XL · XXL)، وبعض الموديلات إلها عدد مقاسات مختلف ومكتوب بصفحتها. الجوارب بالدزينة — 12 زوج.</p>
    <p><b>طلبية تجربة:</b> سيري واحد من كل موديل بيعجبك، لحد ما تكمّل الكرتونة.</p>
   </div>
  </details>
  <a class="svc-c svc-wa" href="https://wa.me/905334491040?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20Dressingo%D8%8C%20%D8%A3%D9%86%D8%A7%20%D8%B5%D8%A7%D8%AD%D8%A8%20%D9%85%D8%AD%D9%84%20%D9%88%D8%A8%D8%AF%D9%8A%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D9%84%D9%88%D8%AC%20%D9%88%D8%A7%D9%84%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1%20%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9." target="_blank" rel="noopener">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg></span>
   <b>اطلب على واتساب</b>
   <span class="svc-d">ابعت الأكواد أو اسأل عن أي موديل — ومنرد عليك بالأسعار</span>
   <span class="svc-a">افتح واتساب</span>
  </a>
  <a class="svc-c" href="#newin">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></svg></span>
   <b>وصل جديد</b>
   <span class="svc-d">آخر الموديلات اللي نزلت هالأسبوع</span>
   <span class="svc-a">شوف الجديد</span>
  </a>
 </div>
</section>`;

  var st = document.createElement('style'); st.id = 'svc-css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var hero = document.querySelector('.hero');
  var box = document.createElement('div'); box.innerHTML = HTML;
  var sec = box.firstElementChild;
  if (hero && sec) hero.insertAdjacentElement('afterend', sec);

  var ni = document.querySelector('.newin'); if (ni && !ni.id) ni.id = 'newin';
} catch (e) {}
})();
