/* Dressingo — English pages: manual switch to Arabic + IP default (Arab country → Arabic original). */
(function () {
  'use strict';
  if (window.__dgLangEnBooted) return;
  window.__dgLangEnBooted = 1;
  var AR = ['SA','AE','EG','IQ','LY','DZ','MA','TN','JO','PS','KW','QA','BH','OM','SY','SD','YE','LB','MR','SO','DJ','KM','TD'];
  function saved() { try { return localStorage.getItem('dressingo_lang') || ''; } catch (e) { return ''; } }
  function save(l) { try { localStorage.setItem('dressingo_lang', l); } catch (e) {} }
  function isBot() { return /bot|crawl|spider|slurp|bingpreview|mediapartners|lighthouse/i.test(navigator.userAgent || ''); }
  function arUrl() {
    var p = location.pathname.replace(/\/en\//, '/');
    var f = p.split('/').pop() || 'index.html';
    if (f === 'model.html') return '../index.html';
    if (/^(index|all|new|women|men|modest|sets|shorts|lingerie|women_underwear|men_underwear|socks|broken_series|cart|shipping|about|privacy|terms|returns)\.html$/i.test(f)) return '../' + f.toLowerCase();
    return '../index.html';
  }
  function mountSwitch() {
    var host = document.querySelector('header.top'); if (!host || document.getElementById('dgLang')) return;
    var a = document.createElement('a');
    a.id = 'dgLang'; a.className = 'dg-lang-btn'; a.href = arUrl(); a.hreflang = 'ar'; a.dir = 'rtl';
    a.textContent = 'العربية'; a.setAttribute('aria-label', 'النسخة العربية');
    a.addEventListener('click', function () { save('ar'); });
    var cart = host.querySelector('.top-cart');
    if (cart && cart.parentNode === host) host.insertBefore(a, cart); else host.appendChild(a);
  }
  function boot() {
    mountSwitch();
    var qp = ''; try { qp = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
    if (qp === 'ar') { save('ar'); location.replace(arUrl()); return; }
    if (qp === 'en') { save('en'); return; }
    var s = saved();
    if (s === 'ar') { location.replace(arUrl()); return; }
    if (s === 'en' || isBot()) return;
    var done = false;
    var t = setTimeout(function () { done = true; }, 1500);
    try {
      fetch('https://country.is/', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (done) return; done = true; clearTimeout(t);
        var c = (j && j.country_code) || '';
        if (c && AR.indexOf(c) >= 0) location.replace(arUrl());
      }).catch(function () { done = true; clearTimeout(t); });
    } catch (e) { done = true; clearTimeout(t); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
