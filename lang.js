/* Dressingo — لغة الزائر (عربي/إنجليزي فقط): تبديل يدوي + افتراضي حسب بلد الزائر.
   ما في ترجمة آلية: النسخة الإنجليزية صفحات ثابتة تحت /en/ — الزائر العربي بيضل على النسخة الأصلية. */
(function () {
  'use strict';
  if (window.__dgLangBooted) return;
  window.__dgLangBooted = 1;
  var AR = ['SA','AE','EG','IQ','LY','DZ','MA','TN','JO','PS','KW','QA','BH','OM','SY','SD','YE','LB','MR','SO','DJ','KM','TD'];
  function saved() { try { return localStorage.getItem('dressingo_lang') || ''; } catch (e) { return ''; } }
  function save(l) { try { localStorage.setItem('dressingo_lang', l); } catch (e) {} }
  function isBot() { return /bot|crawl|spider|slurp|bingpreview|mediapartners|lighthouse/i.test(navigator.userAgent || ''); }
  function enUrl() {
    var p = location.pathname;
    if (/\/model\/[^\/]+\.html$/i.test(p)) {
      var code = p.split('/').pop().replace(/\.html$/i, '');
      return 'en/model.html?c=' + encodeURIComponent(code);
    }
    var m = p.match(/\/(index\.html|all\.html|new\.html|women\.html|men\.html|modest\.html|sets\.html|shorts\.html|lingerie\.html|women_underwear\.html|men_underwear\.html|socks\.html|broken_series\.html|cart\.html|shipping\.html|about\.html|privacy\.html|terms\.html|returns\.html)$/i);
    if (m) return 'en/' + m[1].toLowerCase();
    if (/\/blog\//.test(p)) return 'en/';
    return 'en/';
  }
  function mountSwitch() {
    var host = document.querySelector('header.top'); if (!host || document.getElementById('dgLang')) return;
    var a = document.createElement('a');
    a.id = 'dgLang'; a.className = 'dg-lang-btn'; a.href = enUrl(); a.hreflang = 'en';
    a.textContent = 'English'; a.setAttribute('aria-label', 'English version');
    a.addEventListener('click', function () { save('en'); });
    var cart = host.querySelector('.top-cart');
    if (cart && cart.parentNode === host) host.insertBefore(a, cart); else host.appendChild(a);
  }
  function registerSw() {
    try { if (!('serviceWorker' in navigator)) return; if (location.protocol !== 'https:' && location.hostname !== 'localhost') return; navigator.serviceWorker.register((location.pathname.indexOf('/blog/') >= 0 ? '../' : '') + 'sw.js').catch(function () {}); } catch (e) {}
  }
  function injectManifest() {
    try { if (document.querySelector('link[rel="manifest"]')) return; var l = document.createElement('link'); l.rel = 'manifest'; l.href = (location.pathname.indexOf('/blog/') >= 0 ? '../' : '') + 'manifest.webmanifest'; document.head.appendChild(l); } catch (e) {}
  }
  function goEn() { try { location.replace(enUrl()); } catch (e) {} }
  function boot() {
    injectManifest(); registerSw(); mountSwitch();
    var qp = ''; try { qp = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
    if (qp === 'en') { save('en'); goEn(); return; }
    if (qp === 'ar') { save('ar'); return; }
    var s = saved();
    if (s === 'en') { goEn(); return; }
    if (s === 'ar' || isBot()) return;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (/^ar\b/i.test(nav)) return;
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; } }, 1500);
    try {
      fetch('https://country.is/', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (done) return; done = true; clearTimeout(t);
        var c = (j && j.country_code) || '';
        if (c && AR.indexOf(c) < 0) goEn();
      }).catch(function () { done = true; clearTimeout(t); });
    } catch (e) { done = true; clearTimeout(t); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* Dressingo — أيقونة واتساب داخل القائمة ☰ بنفس مقاس ومحاذاة باقي الأيقونات (20px) */
(function(){try{if(document.getElementById('dgWaicCss'))return;var st=document.createElement('style');st.id='dgWaicCss';st.textContent='.dg-ditem[data-wa] > svg{background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%23e6c98c%27%20stroke-width%3D%272%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cg%20transform%3D%27translate(12%2012)%20scale(.86)%20translate(-12%20-12)%27%20stroke-width%3D%272.33%27%3E%3Cpath%20d%3D%27M3%2021l1.65%20-3.8a9%209%200%201%201%203.4%202.9l-5.05%20.9%27%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%27M9.2%208.9c-.3%202.9%202.2%205.4%205.1%205.1l.5-1.6%201.9.7-.7%201.7c-.2.4-.6.6-1%20.6a7.9%207.9%200%200%201-6.5-6.5c0-.4.2-.8.6-1l1.7-.7.7%201.9Z%27%2F%3E%3C%2Fsvg%3E") center/100% 100% no-repeat}.dg-ditem[data-wa] > svg path{display:none}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
