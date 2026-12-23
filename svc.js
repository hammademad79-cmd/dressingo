/* Dressingo — «شو بدك؟» نافذة الخدمات الجاهزة بصفحة الرئيسية.
   بتحقن الـCSS والـHTML بصفحة الرئيسية بس، بدون تعديل أي ملف HTML.
   البطاقتان الرئيسيتان: الكتالوج الكامل (PDF) · قائمة الأسعار الكاملة (Excel).
   الشبكة الفرعية (4 بطاقات غير مكررة): كتالوج قسم معيّن · أسعار قسم معيّن · الشحن لبلدك · المقاسات والسيري. */
(function () {
'use strict';
try {
  if (window.__dgSvc) return; window.__dgSvc = 1;
  if (document.getElementById('svc')) return;
  if (!document.querySelector('.hero') || !document.getElementById('cats')) return;

  var CSS = `/* «شو بدك؟» — v37 couture espresso & ivory */
.svc{max-width:var(--wrap);margin:0 auto;padding:44px var(--gut) 20px}
.svc>h2{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;font-size:var(--f-h2);line-height:1.3;margin:0 0 8px;font-weight:700;letter-spacing:0}
.svc>h2::before{display:none}
.svc>h2::after{content:"";display:block;width:46px;height:2.5px;border-radius:999px;background:linear-gradient(90deg,transparent,#c89f54,transparent);margin:0 auto}
.svc>.muted{text-align:center;margin:0 auto 18px;max-width:460px;font-size:13.5px;line-height:1.7;color:#5e5548;text-wrap:pretty}

.svc-big{display:grid;grid-template-columns:1fr;gap:10px;margin:0}
@media (min-width:680px){.svc-big{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
.svc-bigc{
  display:flex;flex-direction:row;align-items:center;gap:12px;
  background:linear-gradient(135deg,#241f18 0%,#15120e 100%);
  color:#fff;border:1px solid rgba(212,175,106,.34);border-radius:16px;
  padding:14px 15px;min-height:0;text-decoration:none;
  box-shadow:0 8px 22px rgba(17,14,10,.16);
  transition:border-color .18s,transform .18s,box-shadow .18s;
}
.svc-bigc:hover{border-color:#e6c98c;transform:translateY(-2px);box-shadow:0 12px 26px rgba(17,14,10,.22)}
.svc-bigi{
  width:44px;height:44px;border-radius:12px;flex:none;
  background:rgba(212,175,106,.14);border:1px solid rgba(212,175,106,.32);
  color:#ebd091;display:grid;place-items:center;
}
.svc-bigi svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.svc-bigt{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:start}
.svc-bigt b{font-size:15px;font-weight:700;line-height:1.35;color:#fff}
.svc-bigt small{font-size:12px;font-weight:400;color:#cfc6b5;line-height:1.45}
.svc-bigb{
  flex:none;display:inline-flex;align-items:center;gap:5px;
  padding:6px 11px;border-radius:999px;
  background:linear-gradient(135deg,#ebd091,#c79a43);
  color:#16120c;font-size:11.5px;font-weight:700;line-height:1;white-space:nowrap;
}
.svc-bigb svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

.svc-more{text-align:center;font-size:12px;font-weight:600;color:#8a7d6a;margin:16px 0 0;letter-spacing:.2px}

.svc-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px;grid-auto-rows:1fr}
.svc-g:has(details[open]){grid-auto-rows:auto}
@media (min-width:900px){.svc-g{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}}
.svc-c{
  position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;
  background:#fff;border:1px solid #e6dbc7;border-radius:15px;
  padding:15px 12px 13px;text-decoration:none;color:#191611;
  box-shadow:0 3px 12px rgba(27,25,21,.045);min-height:0;
  transition:border-color .15s,transform .15s,box-shadow .15s;
}
.svc-c:hover{border-color:#c89f54;box-shadow:0 10px 22px rgba(27,25,21,.08);transform:translateY(-2px)}
.svc-i{
  width:40px;height:40px;border-radius:12px;flex:none;
  background:#faf4e7;border:1px solid #eddcb9;color:#87611d;
  display:grid;place-items:center;margin:0 auto 4px;
}
.svc-i svg{width:20px;height:20px;display:block}
.svc-c b{font-size:14px;font-weight:700;line-height:1.35;color:#191611;text-align:center}
.svc-d{color:#6e6456;font-size:12px;font-weight:400;line-height:1.55;flex:1 1 auto;text-wrap:pretty;text-align:center}
.svc-a{
  display:inline-flex;align-items:center;justify-content:center;gap:5px;
  color:#8c631c;font-weight:600;font-size:12px;margin-top:auto;padding-top:6px;line-height:1.2;
}
.svc-arr{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none;transition:transform .2s ease}
html[dir='ltr'] .svc-arr-nav{transform:scaleX(-1)}

details.svc-x{cursor:pointer}
details.svc-x summary{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;list-style:none;height:100%;width:100%}
details.svc-x summary::-webkit-details-marker{display:none}
details.svc-x summary::marker{content:""}
details.svc-x[open]{grid-column:1/-1;border-color:#c89f54}
details.svc-x[open] .svc-arr{transform:rotate(180deg)}

.svc-txt{margin:10px 0 0;padding:12px 14px;width:100%;text-align:start;background:#faf5ea;border:1px solid #eadcbe;border-radius:12px;color:#3d362c;font-size:13px;line-height:1.8}
.svc-txt p{margin:0 0 6px;text-wrap:pretty}
.svc-txt p:last-child{margin:0}
.svc-txt b{color:#191611}
.svc-opts{display:flex;flex-direction:column;gap:8px;margin-top:12px;width:100%;text-align:start}
.svc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid #eadcbe;border-radius:12px;background:#fff;color:#191611;text-decoration:none;font-size:13.5px;font-weight:600;line-height:1.45;transition:border-color .15s,background .15s}
.svc-row>span:first-child{flex:1;min-width:0}
.svc-row small{display:block;color:#786e5e;font-size:11.5px;font-weight:400;margin-top:2px}
.svc-row:hover{border-color:#c89f54;background:#faf5ea}
.svc-dl{flex:none;display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;background:#faf4e7;border:1px solid #ead8b2;color:#7d5a1a;font-weight:700;font-size:11.5px;white-space:nowrap}
.svc-row:hover .svc-dl{background:#c89f54;border-color:#c89f54;color:#fff}
.svc-all{border-color:#c89f54}
@media (max-width:379px){.svc-bigc{padding:12px 13px;gap:10px}.svc-bigt b{font-size:14px}.svc-bigt small{font-size:11.5px}.svc-c{padding:13px 11px 12px}.svc-c b{font-size:13.5px}}
@media (min-width:980px){.svc{padding:58px var(--gut) 30px}}`;

  var DRIVE = 'https://drive.google.com/file/d/';
  var FULL_CAT = '16oxm4HDiIEJ3PBWC22Dq0vjMv5Ri-hDx';
  var FULL_PRICES = '1WTXizkPBtqXpX5_yVQqjWW-IIvontwSd';
  var CATS = [
    {n:'بيجامات نسائي', c:'139', pdf:'1hl5Zd4l4pb8pFtuXlEhT8dEFrS09J-we', xls:'1njxyS6qnIM0JMrpIf7nHZtnb-tY_8m7K'},
    {n:'بيجامات رجالي', c:'58', pdf:'1gG7gd_aMbE1Ma1XzJkL0C2sz0hcJkwlg', xls:'1nao3uG5MqqQdgajQeIXwcMX7RO8WBdJR'},
    {n:'أطقم وفساتين', c:'63', pdf:'1u2ZLxdnWaZNWcPzsFDkRm3KFT3ufVVsR', xls:'1Od8hmHJzB0FNTJPoTGISSt_3gOzBI_BN'},
    {n:'أطقم نوم وروبات ستان', c:'61', pdf:'1UXbk7cbWekNai4AbEWYOvOUS6fc5mfeN', xls:'1AZng6As90CWGefTwg8nhVpB8W0Vz_MTO', sp:1, sx:1},
    {n:'أطقم ستان', c:'145', pdf:'1UXbk7cbWekNai4AbEWYOvOUS6fc5mfeN', xls:'1AZng6As90CWGefTwg8nhVpB8W0Vz_MTO', sp:1, sx:1},
    {n:'لانجري', c:'54', pdf:'1UXbk7cbWekNai4AbEWYOvOUS6fc5mfeN', xls:'1AZng6As90CWGefTwg8nhVpB8W0Vz_MTO', sp:1, sx:1},
    {n:'جوارب', c:'48', pdf:'1UXbk7cbWekNai4AbEWYOvOUS6fc5mfeN', xls:'1rgcqfCy0rgU0c4gSWnnfldMCBp0t69h5', sp:1},
    {n:'داخلي نسائي', c:'220', pdf:'1Na9h0JeyymGgwWaOgLBA1MOossbEysk3', xls:'1MIJLctElNULgrAxSSFg_OeRebnXUfQhl'},
    {n:'داخلي رجالي', c:'113', pdf:'1bRNeX2mUxscWa0aM1YoBc78ujlLq2bzO', xls:'1EGK38rVx1xJFfAjiEjQFRB59Vcdm0_kb'},
    {n:'سيريات مكسورة', c:'138', pdf:'1cf4di7R_GAJxsZjJphmSx7D7eXGZxAwP', xls:'1CwsdfnZ8VqM2LG2U8dg3XFIA6XuWJayI'},
    {n:'أطفال حراري', c:'2', pdf:'1fTgAnoAAs6rCum2Qj51XoJkaoQLhlobr', xls:'1nMdl3i10kWr-DDsqjIB5-8qH--CAALQX'}
  ];
  function opts(kind) {
    var MERGED = {
      pdf: { '1UXbk7cbWekNai4AbEWYOvOUS6fc5mfeN': { n: 'اللانجري والستان والجوارب', c: '339' } },
      xls: { '1AZng6As90CWGefTwg8nhVpB8W0Vz_MTO': { n: 'اللانجري والستان', c: '308' } }
    };
    var seen = {};
    var rows = [];
    CATS.forEach(function (x) {
      var id = kind === 'pdf' ? x.pdf : x.xls;
      if (seen[id]) return;
      seen[id] = 1;
      var m = (MERGED[kind] || {})[id];
      var name = m ? m.n : x.n;
      var cnt = m ? m.c : x.c;
      var dl = kind === 'pdf' ? 'PDF' : 'Excel';
      var meta = cnt + ' موديل — ' + (kind === 'pdf'
        ? (x.sp ? 'داخل كتالوج اللانجري والستان (PDF)' : 'PDF بلا أسعار')
        : (x.sx ? 'ضمن ملف أسعار اللانجري والستان (308 موديل)' : 'Excel'));
      rows.push('<a class="svc-row" href="' + DRIVE + id + '/view" target="_blank" rel="noopener"><span>' + name + '<small>' + meta + '</small></span><span class="svc-dl">' + dl + '</span></a>');
    });
    return rows.join('');
  }

  var DL_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/></svg>';
  var CHEV_DN = '<svg class="svc-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var CHEV_NAV = '<svg class="svc-arr svc-arr-nav" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';

  var HTML = `<section class="svc" id="svc" aria-labelledby="svc-h">
 <h2 id="svc-h">شو بدك؟</h2>
 <p class="muted">خدمات جاهزة بضغطة — الملف أو الصفحة توصلك فوراً بلا انتظار.</p>
 <div class="svc-big">
  <a class="svc-bigc" href="${DRIVE}${FULL_CAT}/view" target="_blank" rel="noopener">
   <span class="svc-bigi" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg></span>
   <span class="svc-bigt"><b>الكتالوج الكامل</b><small>1,039 موديل بكل الأقسام · بلا أسعار</small></span>
   <span class="svc-bigb">PDF ${DL_IC}</span>
  </a>
  <a class="svc-bigc" href="${DRIVE}${FULL_PRICES}/view" target="_blank" rel="noopener">
   <span class="svc-bigi" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11M3 14.5h18"/></svg></span>
   <span class="svc-bigt"><b>قائمة الأسعار الكاملة</b><small>1,039 موديل · أسعار الجملة بالدولار</small></span>
   <span class="svc-bigb">Excel ${DL_IC}</span>
  </a>
 </div>
 <p class="svc-more">أو اختر خدمة محددة</p>
 <div class="svc-g">
  <details class="svc-c svc-x">
   <summary>
    <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg></span>
    <b>كتالوج قسم معيّن</b>
    <span class="svc-d">ملف PDF بلا أسعار للقسم اللي تختاره</span>
    <span class="svc-a">اختر القسم ${CHEV_DN}</span>
   </summary>
   <div class="svc-opts">
    <a class="svc-row svc-all" href="${DRIVE}${FULL_CAT}/view" target="_blank" rel="noopener"><span>الكتالوج الكامل<small>1,039 موديل بكل الأقسام — PDF بلا أسعار (9MB)</small></span><span class="svc-dl">PDF</span></a>
    ${opts('pdf')}
   </div>
  </details>
  <details class="svc-c svc-x">
   <summary>
    <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg></span>
    <b>أسعار قسم معيّن</b>
    <span class="svc-d">ملف Excel بأسعار الجملة لقسمك</span>
    <span class="svc-a">اختر القسم ${CHEV_DN}</span>
   </summary>
   <div class="svc-opts">
    <a class="svc-row svc-all" href="${DRIVE}${FULL_PRICES}/view" target="_blank" rel="noopener"><span>القائمة الكاملة<small>1,039 موديل بكل الأقسام — أسعار الجملة بالدولار (Excel)</small></span><span class="svc-dl">Excel</span></a>
    ${opts('xls')}
   </div>
  </details>
  <a class="svc-c" href="shipping.html">
   <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg></span>
   <b>الشحن لبلدك</b>
   <span class="svc-d">طرق التوصيل وشركات الشحن المتاحة</span>
   <span class="svc-a">تفاصيل الشحن ${CHEV_NAV}</span>
  </a>
  <details class="svc-c svc-x">
   <summary>
    <span class="svc-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></svg></span>
    <b>المقاسات والسيري</b>
    <span class="svc-d">شرح السيري وعدد القطع والمقاسات</span>
    <span class="svc-a">اعرف التفاصيل ${CHEV_DN}</span>
   </summary>
   <div class="svc-txt">
    <p><b>المقاسات:</b> مقاسات كل موديل مكتوبة بصفحته عالموقع — أغلب الموديلات من S لـXXL، وفيه مقاسات كبيرة لحد 4XL و5XL. الجوارب بمقاسات معيارية: رجالي 40–44 تقريباً، نسائي 36–41.</p>
    <p><b>السيري:</b> قطعة من كل مقاس للموديل — غالباً 5 قطع (S · M · L · XL · XXL)، وبعض الموديلات إلها عدد مقاسات مختلف ومكتوب بصفحتها. الجوارب بالدزينة — 12 زوج.</p>
    <p><b>طلبية تجربة:</b> سيري واحد من كل موديل بيعجبك، لحد ما تكمّل الكرتونة.</p>
   </div>
  </details>
 </div>
</section>`;

  var st = document.createElement('style'); st.id = 'svc-css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var hero = document.querySelector('.hero');
  var anchor = document.querySelector('.feat') || document.querySelector('.newin') || document.querySelector('.cats') || hero;
  var box = document.createElement('div'); box.innerHTML = HTML;
  var sec = box.firstElementChild;
  if (anchor && sec) anchor.insertAdjacentElement('afterend', sec);

  var ni = document.querySelector('.newin'); if (ni && !ni.id) ni.id = 'newin';
} catch (e) {}
})();
