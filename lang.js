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
    var m = p.match(/\/(index\.html|women\.html|men\.html|modest\.html|sets\.html|shorts\.html|lingerie\.html|women_underwear\.html|men_underwear\.html|socks\.html|broken_series\.html|cart\.html|shipping\.html|about\.html|privacy\.html|terms\.html|returns\.html)$/i);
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
