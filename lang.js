/* Dressingo — لغة الزائر (Google Translate + اختيار تلقائي حسب البلد/المتصفح) + تثبيت الموقع على التليفون (PWA).
   بلا نسخ صفحات وبلا تغيير روابط. الزائر العربي بيشوف النسخة الأصلية بلا أي تحميل زايد.
   الملف بينحمّل من track.js الموجود بكل الصفحات — ما في حاجة لتعديل صفحات HTML. */
(function () {
  'use strict';
  if (window.__dgLangBooted) return;
  window.__dgLangBooted = 1;

  var ME = document.currentScript;
  var ROOT = (ME && ME.src) ? ME.src.replace(/[^\/]*$/, '') : (location.pathname.indexOf('/blog/') >= 0 ? '../' : '');

  var SUPPORTED = ['ar', 'en', 'fr', 'ru', 'tr', 'es', 'zh-CN', 'zh-TW'];
  var MENU = [
    ['ar', 'العربية'], ['en', 'English'], ['fr', 'Français'],
    ['ru', 'Русский'], ['tr', 'Türkçe'], ['es', 'Español'], ['zh-CN', '中文']
  ];
  var AR = ['SA','AE','EG','IQ','LY','DZ','MA','TN','JO','PS','KW','QA','BH','OM','SY','SD','YE','LB','MR','SO','DJ','KM','TD'];
  var FR = ['FR','BE','LU','MC','SN','CI','ML','BF','NE','TG','BJ','CM','GA','CG','CD','MG','HT'];
  var RU = ['RU','BY','KZ','KG','UZ','TJ','AM','AZ','MD'];
  var ES = ['ES','MX','AR','CO','PE','CL','VE','EC','GT','BO','DO','HN','PY','SV','NI','CR','PA','UY','CU','PR'];
  var ZH = ['CN','TW','HK','MO'];
  var EN = ['US','GB','AU','CA','NZ','IE','ZA','NG','KE','GH','IN','PK','PH','SG','MY','MT'];

  // نصوص زر التثبيت والرسائل القصيرة حسب اللغة
  var TXT = {
    'ar': { install: 'أضف للشاشة', ios: 'اضغط زر المشاركة ↗ ثم «إضافة إلى الشاشة الرئيسية»', menu: 'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»', done: 'تمت إضافة Dressingo لشاشتك ✓', later: 'بعدين' },
    'en': { install: 'Add to Home screen', ios: 'Tap Share ↗ then "Add to Home Screen"', menu: 'Open the browser menu and choose "Add to Home screen"', done: 'Dressingo added to your home screen ✓', later: 'Later' },
    'fr': { install: 'Ajouter à l\'écran d\'accueil', ios: 'Touchez Partager ↗ puis « Sur l\'écran d\'accueil »', menu: 'Menu du navigateur → « Ajouter à l\'écran d\'accueil »', done: 'Dressingo ajouté à votre écran d\'accueil ✓', later: 'Plus tard' },
    'ru': { install: 'На главный экран', ios: 'Нажмите «Поделиться» ↗, затем «На экран «Домой»»', menu: 'Меню браузера → «Добавить на главный экран»', done: 'Dressingo добавлен на главный экран ✓', later: 'Позже' },
    'tr': { install: 'Ana ekrana ekle', ios: 'Paylaş ↗ düğmesine basıp "Ana Ekrana Ekle"yi seçin', menu: 'Tarayıcı menüsünden "Ana ekrana ekle"yi seçin', done: 'Dressingo ana ekranınıza eklendi ✓', later: 'Sonra' },
    'es': { install: 'Añadir a inicio', ios: 'Toca Compartir ↗ y luego "Añadir a pantalla de inicio"', menu: 'Menú del navegador → "Añadir a pantalla de inicio"', done: 'Dressingo añadido a tu pantalla de inicio ✓', later: 'Después' },
    'zh-CN': { install: '添加到主屏幕', ios: '点分享 ↗ 然后选「添加到主屏幕」', menu: '在浏览器菜单里选「添加到主屏幕」', done: 'Dressingo 已添加到主屏幕 ✓', later: '稍后' },
    'zh-TW': { install: '加到主畫面', ios: '點分享 ↗ 再選「加入主畫面」', menu: '在瀏覽器選單選「加入主畫面」', done: 'Dressingo 已加到主畫面 ✓', later: '稍後' }
  };
  function txt(l) { return TXT[l] || TXT.en; }
  function uiLang(l) { return (l === 'zh-TW') ? 'zh-TW' : (TXT[l] ? l : 'en'); }

  function mapCountry(c) {
    c = (c || '').toUpperCase();
    if (AR.indexOf(c) >= 0) return 'ar';
    if (FR.indexOf(c) >= 0) return 'fr';
    if (RU.indexOf(c) >= 0) return 'ru';
    if (ES.indexOf(c) >= 0) return 'es';
    if (ZH.indexOf(c) >= 0) return (c === 'TW' || c === 'HK' || c === 'MO') ? 'zh-TW' : 'zh-CN';
    if (c === 'TR') return 'tr';
    if (EN.indexOf(c) >= 0) return 'en';
    return '';
  }
  function mapNav(l) {
    l = (l || '').toLowerCase();
    if (l.indexOf('ar') === 0) return 'ar';
    if (l.indexOf('en') === 0) return 'en';
    if (l.indexOf('fr') === 0) return 'fr';
    if (l.indexOf('ru') === 0) return 'ru';
    if (l.indexOf('tr') === 0) return 'tr';
    if (l.indexOf('es') === 0) return 'es';
    if (l.indexOf('zh') === 0) return 'zh-CN';
    return '';
  }
  function saved() { try { return localStorage.getItem('dressingo_lang') || ''; } catch (e) { return ''; } }
  function save(l) { try { localStorage.setItem('dressingo_lang', l); } catch (e) {} }
  function cookieLang() {
    var m = document.cookie.match(/googtrans=\/ar\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function isBot() { return /bot|crawl|spider|slurp|bingpreview|mediapartners/i.test(navigator.userAgent || ''); }

  /* ---------- قاموس مصطلحات Dressingo الثابتة للإنجليزية (بدل ترجمة جوجل الحرفية) ---------- */
  // كل عنصر: [نمط عربي (regex)، البديل الإنجليزي] — الأخص أولاً
  var GLOSSARY = [
    ['(?:ال)?سيري\\s*دزينة\\s*\\(\\s*12 زوج\\s*\\)', 'series: dozen (12 pairs)'],
    ['جوارب بامبو نسائية ورجالية', "women's & men's bamboo socks"],
    ['سيريات مكسورة', 'broken series'],
    ['قطعة من كل مقاس', 'one piece of each size'],
    ['جوارب نسائية', "women's socks"],
    ['جوارب رجالية', "men's socks"],
    ['شارك الموديل', 'share model'],
    ['أضف للسلة', 'add to cart'],
    ['(?:ال)?مصنع\\s*([1-8])', 'factory $1'],
    ['(?:ال|لل|بال|وال|فال|كال)?سيري(?:ات)?', 'series'],
    ['(?:ال|لل|بال|وال|فال|كال)?كرتون(?:ة|ات)|(?:ال)?كراتين', 'carton'],
    ['للطقم|بالطقم|والطقم|فالطقم', 'per set'],
    ['للقطعة|بالقطعة|والقطعة|فالقطعة', 'per piece'],
    ['للدزينة|بالدزينة|والدزينة', 'per dozen'],
    ['(?:ال)?دزينة', 'dozen'],
    ['الكل', 'all'],
    ['بحث', 'search'],
    ['(?:ال)?جوارب', 'socks'],
    ['سلة الطلب|(?:ال)?سلة', 'cart'],
    ['(?:ال)?مقاسات', 'sizes']
  ];
  // حقول البحث (placeholder) — جوجل ما بيترجمها
  var PH = {
    'ابحث بالكود، مثلاً 4210-2': 'Search by code, e.g. 4210-2',
    'ابحث بالكود أو باسم القسم، مثلاً 4210-2': 'Search by code or section name, e.g. 4210-2',
    'ابحث بالكود أو باسم القسم…': 'Search by code or section name…',
    'ابحث بالكود…': 'Search by code…',
    'ابحث بالكود': 'Search by code'
  };
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  function isArLetter(ch) { return !!ch && /[\u0600-\u06FF]/.test(ch); }
  function capFirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function atSentenceStart(s, i) {
    if (i <= 0) return true;
    var j = i - 1;
    while (j >= 0 && /\s/.test(s.charAt(j))) j--;
    if (j < 0) return true;
    return /[.!?؟:•·\n—–«»+-]/.test(s.charAt(j));
  }
  function glossSegments(text) {
    if (!text || !/[\u0600-\u06FF]/.test(text)) return null;
    var parts = [[false, text, '']], changed = false;
    for (var gi = 0; gi < GLOSSARY.length; gi++) {
      var src = GLOSSARY[gi][0], en = GLOSSARY[gi][1];
      var re = new RegExp(src, 'g');
      var next = [];
      for (var pi = 0; pi < parts.length; pi++) {
        var p = parts[pi];
        if (p[0]) { next.push(p); continue; }
        var s = p[1], last = 0, m;
        re.lastIndex = 0;
        while ((m = re.exec(s))) {
          if (!m[0].length) { re.lastIndex++; continue; }
          var a = m.index, b = a + m[0].length;
          if (isArLetter(s.charAt(a - 1)) || isArLetter(s.charAt(b))) continue;
          var word = en.replace(/\$(\d)/g, function (_, d) { return m[+d] || ''; });
          if (src === 'الكل') word = (s.replace(/\s+/g, '').length <= 4) ? 'all' : 'everything';
          if (atSentenceStart(s, a)) word = capFirst(word);
          if (a > last) next.push([false, s.slice(last, a), '']);
          next.push([true, word, m[0]]);
          last = b;
          changed = true;
        }
        if (last < s.length) next.push([false, s.slice(last), '']);
      }
      parts = next;
    }
    return changed ? parts : null;
  }
  function glossTextNode(tn) {
    if (!tn || tn.nodeType !== 3) return false;
    var parts = glossSegments(tn.nodeValue);
    if (!parts) return false;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i][1]) continue;
      if (parts[i][0]) {
        var sp = document.createElement('span');
        sp.className = 'dg-g notranslate';
        sp.setAttribute('translate', 'no');
        sp.setAttribute('data-ar', parts[i][2] || '');
        sp.textContent = parts[i][1];
        frag.appendChild(sp);
      } else {
        frag.appendChild(document.createTextNode(parts[i][1]));
      }
    }
    if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
    return true;
  }
  function isSkipped(el) {
    var p = el;
    while (p && p.nodeType === 1) {
      if (p.getAttribute && p.getAttribute('translate') === 'no') return true;
      if (SKIP_TAGS[p.nodeName]) return true;
      if (p.id === 'dgLang' || p.id === 'google_translate_element' || p.id === 'dgInst' || p.id === 'dgToast') return true;
      var cn = (typeof p.className === 'string') ? p.className : '';
      if (/(^|\s)(dg-g|dg-lang|goog-te|goog-te-combo|dg-toast|dg-inst|notranslate)(\s|$)/.test(cn)) return true;
      if (p === document.body) break;
      p = p.parentNode;
    }
    return false;
  }
  function glossify(root) {
    try {
      if (!root) return;
      if (root.nodeType === 3) { if (!isSkipped(root.parentNode)) glossTextNode(root); return; }
      if (root.nodeType !== 1 || isSkipped(root)) return;
      var doc = root.ownerDocument || document;
      var w = doc.createTreeWalker(root, 4, null, false);
      var list = [], n;
      while ((n = w.nextNode())) {
        if (!n.nodeValue || !/[\u0600-\u06FF]/.test(n.nodeValue)) continue;
        if (isSkipped(n.parentNode)) continue;
        list.push(n);
      }
      for (var i = 0; i < list.length; i++) glossTextNode(list[i]);
    } catch (e) {}
  }
  function unwrapGloss() {
    try {
      var sp = document.querySelectorAll('span.dg-g');
      for (var i = 0; i < sp.length; i++) {
        var el = sp[i];
        var ar = el.getAttribute('data-ar') || '';
        var tn = document.createTextNode(ar || el.textContent || '');
        if (el.parentNode) el.parentNode.replaceChild(tn, el);
      }
    } catch (e) {}
  }
  function fixPlaceholder(el, lang) {
    if (!el || !el.getAttribute) return;
    if (lang === 'ar') {
      var orig = el.getAttribute('data-dg-ph');
      if (orig) el.setAttribute('placeholder', orig);
      return;
    }
    var cur = el.getAttribute('placeholder') || '';
    if (PH[cur]) {
      el.setAttribute('data-dg-ph', cur);
      el.setAttribute('placeholder', PH[cur]);
    }
  }
  function applyPlaceholders(lang) {
    try {
      var els = document.querySelectorAll('input[placeholder],textarea[placeholder]');
      for (var i = 0; i < els.length; i++) fixPlaceholder(els[i], lang);
    } catch (e) {}
  }

  function geoCountry(timeoutMs) {
    return new Promise(function (resolve) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; resolve(''); } }, timeoutMs);
      function finish(c) { if (!done) { done = true; clearTimeout(t); resolve(c || ''); } }
      try {
        fetch('https://country.is/', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
          .then(function (j) { finish(j && j.country_code || ''); })
          .catch(function () { finish(''); });
      } catch (e) { finish(''); }
    });
  }

  function pickLang() {
    var qp = new URLSearchParams(location.search).get('lang');
    if (qp && SUPPORTED.indexOf(qp) >= 0) return Promise.resolve(qp);
    var s = saved();
    if (s && SUPPORTED.indexOf(s) >= 0) return Promise.resolve(s);
    var nav = mapNav((navigator.languages && navigator.languages[0]) || navigator.language);
    if (isBot()) return Promise.resolve('ar');
    if (nav === 'ar') return Promise.resolve('ar'); // العربي يفضّل العربي حتى لو مسافر
    return geoCountry(1500).then(function (c) {
      var g = mapCountry(c);
      if (g) return g;
      return nav || 'ar';
    });
  }

  var desired = 'ar', widgetLoaded = false, applying = false;

  /* ---------- CSS (بدل تعديل styles.css) ---------- */
  function injectCss() {
    if (document.getElementById('dg-lang-css')) return;
    var st = document.createElement('style');
    st.id = 'dg-lang-css';
    st.textContent =
      '.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,#google_translate_element,.goog-te-gadget{display:none!important}' +
      'body{top:0!important}html{scroll-padding-top:0!important}font{background:transparent!important;box-shadow:none!important}' +
      '.dg-lang{display:inline-flex;align-items:center;margin-inline-start:6px}' +
      '.catnav .dg-lang{margin:0;flex:none}' +
      '.catnav .dg-lang select{height:34px;box-sizing:border-box;border-radius:999px;padding:2px 8px 2px 22px;font-size:12px;max-width:78px;-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23e6c98c\' stroke-width=\'1.8\'><circle cx=\'12\' cy=\'12\' r=\'9\'/><path d=\'M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18\'/></svg>");background-repeat:no-repeat;background-position:center left 5px;background-size:14px}' +
      '.dg-lang select{background:#151515;color:#e6c98c;border:1px solid #3a3324;border-radius:8px;padding:4px 6px;font:inherit;font-size:12px;line-height:1.2;max-width:92px}' +
      '.dg-lang select:focus{outline:2px solid #d4af6a;outline-offset:1px}' +
      'html.translated-ltr body{direction:ltr;text-align:left}html.translated-ltr .catnav,html.translated-ltr .top{direction:ltr}' +
      /* زر «أضف للشاشة» */
      '.dg-inst{position:fixed;inset-inline-start:12px;bottom:14px;z-index:99998;display:none;align-items:center;gap:6px;' +
      'background:#151515;color:#e6c98c;border:1px solid #c9a86a;border-radius:999px;padding:8px 14px;font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;' +
      'box-shadow:0 6px 18px rgba(0,0,0,.45);cursor:pointer;max-width:calc(100vw - 24px)}' +
      '.dg-inst.on{display:inline-flex}' +
      '.dg-inst-x{background:none;border:0;color:#8a8377;font-size:16px;line-height:1;padding:0 2px;cursor:pointer}' +
      '.skip{left:50%;right:auto;top:-80px;transform:translateX(-50%)}.skip:focus{top:0;right:auto}'+
      '.dg-toast{position:fixed;bottom:64px;left:50%;transform:translateX(-50%);background:#111;color:#d4af37;padding:10px 16px;border-radius:10px;z-index:99999;font:14px/1.4 system-ui,-apple-system,sans-serif;max-width:90vw;text-align:center}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- رابط الـ manifest ---------- */
  function injectManifest() {
    try {
      if (document.querySelector('link[rel="manifest"]')) return;
      var l = document.createElement('link');
      l.rel = 'manifest';
      l.href = ROOT + 'manifest.webmanifest';
      document.head.appendChild(l);
    } catch (e) {}
  }

  /* ---------- service worker (يخزن هيكل الموقع للاستعمال بلا نت) ---------- */
  function registerSw() {
    try {
      if (!('serviceWorker' in navigator)) return;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
      navigator.serviceWorker.register(ROOT + 'sw.js', { scope: ROOT }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- مبدّل اللغة ---------- */
  function syncUi(lang) {
    var sel = document.getElementById('dgLang');
    if (sel) sel.value = (MENU.some(function (m) { return m[0] === lang; })) ? lang : 'en';
    if (!lang) lang = 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var inst = document.getElementById('dgInst');
    if (inst) { var tx = txt(uiLang(lang)); if (inst.firstChild && inst.firstChild.nodeType === 3) inst.firstChild.textContent = tx.install; inst.setAttribute('aria-label', tx.install); }
  }

  function loadWidget() {
    if (widgetLoaded) return;
    widgetLoaded = true;
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'ar',
        includedLanguages: SUPPORTED.join(','),
        autoDisplay: false
      }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }

  function apply(lang) {
    desired = lang;
    syncUi(lang);
    if (lang === 'ar') {
      if (cookieLang() && cookieLang() !== 'ar') {
        try {
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + location.hostname;
        } catch (e) {}
        location.reload();
      }
      unwrapGloss();
      applyPlaceholders('ar');
      return;
    }
    if (lang === 'en') {
      applyPlaceholders('en');
      glossify(document.body);
    } else {
      unwrapGloss();
    }
    loadWidget();
    if (applying) return;
    applying = true;
    var tries = 0;
    var iv = setInterval(function () {
      var sel = document.querySelector('.goog-te-combo');
      if (!sel) { if (++tries > 80) { clearInterval(iv); applying = false; } return; }
      clearInterval(iv);
      applying = false;
      if (sel.value !== lang) {
        sel.value = lang;
        sel.dispatchEvent(new Event('change'));
      }
    }, 120);
  }

  function mountSwitch() {
    var host = document.querySelector('header.top');
    if (!host) return;
    if (document.getElementById('dgLang')) return;
    var box = document.createElement('span');
    box.className = 'dg-lang';
    var sel = document.createElement('select');
    sel.id = 'dgLang';
    sel.setAttribute('aria-label', 'Language / اللغة');
    MENU.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m[0]; o.textContent = m[1];
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      var l = sel.value, prev = desired;
      save(l);
      if (prev === 'en' && l !== 'en' && l !== 'ar') {
        try {
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' ;
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + location.hostname;
        } catch (e) {}
        location.reload();
        return;
      }
      apply(l);
    });
    box.appendChild(sel);
    var cart = host.querySelector('.top-cart');
    var nav = host.querySelector('.catnav');
    function place() {
      if (nav && window.matchMedia && window.matchMedia('(max-width:639px)').matches) {
        if (box.parentNode !== nav) nav.insertBefore(box, nav.firstChild);
      } else if (cart && cart.parentNode === host) {
        if (box.parentNode !== host) host.insertBefore(box, cart);
      } else if (box.parentNode !== host) host.appendChild(box);
    }
    place();
    try { window.addEventListener('resize', place); } catch (e) {}
    var g = document.createElement('div');
    g.id = 'google_translate_element';
    g.setAttribute('aria-hidden', 'true');
    document.body.appendChild(g);
  }

  /* ---------- زر «أضف للشاشة» (تثبيت PWA) ---------- */
  var deferredPrompt = null, installBtn = null, toastTimer = 0;

  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    } catch (e) { return false; }
  }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent || ''); }
  function isAndroid() { return /android/i.test(navigator.userAgent || ''); }
  function dismissed() {
    try { var t = +localStorage.getItem('dg_inst_hide') || 0; return t && (Date.now() - t) < 14 * 864e5; } catch (e) { return false; }
  }
  function toast(msg) {
    try {
      var old = document.getElementById('dgToast'); if (old) old.remove();
      var d = document.createElement('div');
      d.id = 'dgToast'; d.className = 'dg-toast'; d.textContent = msg;
      document.body.appendChild(d);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { d.remove(); }, 5000);
    } catch (e) {}
  }
  function showInstall() {
    if (!installBtn || isStandalone() || dismissed()) return;
    installBtn.classList.add('on');
  }
  function hideInstall() { if (installBtn) installBtn.classList.remove('on'); }

  function mountInstall() {
    if (isStandalone() || document.getElementById('dgInst')) return;
    var b = document.createElement('div');
    b.id = 'dgInst';
    b.className = 'dg-inst';
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.appendChild(document.createTextNode(txt(uiLang(desired)).install));
    var x = document.createElement('span');
    x.className = 'dg-inst-x';
    x.setAttribute('role', 'button');
    x.setAttribute('aria-label', '×');
    x.textContent = '×';
    x.addEventListener('click', function (ev) {
      ev.stopPropagation();
      try { localStorage.setItem('dg_inst_hide', String(Date.now())); } catch (e) {}
      hideInstall();
    });
    b.appendChild(x);
    b.addEventListener('click', function () {
      var tx = txt(uiLang(desired));
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice && deferredPrompt.userChoice.then(function () { deferredPrompt = null; hideInstall(); });
      } else if (isIOS()) {
        toast(tx.ios);
      } else {
        toast(tx.menu);
      }
    });
    document.body.appendChild(b);
    installBtn = b;
    document.body.classList.add('dressingo-inst-ready');

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
    });
    window.addEventListener('appinstalled', function () {
      hideInstall();
      toast(txt(uiLang(desired)).done);
    });
  }

  // قاموس المصطلحات: معالجة الكروت الجديدة (بحث/فلترة/سلة) وإعادة الترجمة
  var lastRetranslate = 0, glossTimer = 0;
  function scheduleRetranslate(delay) {
    clearTimeout(glossTimer);
    var wait = delay || 900;
    var since = Date.now() - lastRetranslate;
    if (since < 3000) wait = Math.max(wait, 3000 - since + 50);
    glossTimer = setTimeout(function () {
      if (desired === 'ar') return;
      lastRetranslate = Date.now();
      var sel = document.querySelector('.goog-te-combo');
      if (sel) {
        if (sel.value === desired) sel.value = '';
        sel.value = desired;
        sel.dispatchEvent(new Event('change'));
      }
    }, wait);
  }
  function watchDynamic() {
    if (!window.MutationObserver) return;
    if (window.__dgGlossMo) return;
    var gmo = new MutationObserver(function (muts) {
      if (desired === 'ar') return;
      var arabic = false, en = desired === 'en';
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'attributes') {
          if (en) fixPlaceholder(m.target, 'en');
          continue;
        }
        if (m.type === 'characterData') {
          var tn = m.target;
          if (tn && tn.nodeValue && /[\u0600-\u06FF]/.test(tn.nodeValue)) {
            if (en && tn.parentNode && !isSkipped(tn.parentNode)) glossTextNode(tn);
            arabic = true;
          }
          continue;
        }
        var added = m.addedNodes;
        if (!added || !added.length) continue;
        for (var j = 0; j < added.length; j++) {
          var nd = added[j];
          if (nd.nodeType === 3) {
            if (/[\u0600-\u06FF]/.test(nd.nodeValue || '')) {
              if (en && nd.parentNode && !isSkipped(nd.parentNode)) glossTextNode(nd);
              arabic = true;
            }
          } else if (nd.nodeType === 1) {
            if (/[\u0600-\u06FF]/.test(nd.textContent || '')) {
              if (en && !isSkipped(nd)) glossify(nd);
              arabic = true;
            }
          }
        }
      }
      if (arabic) scheduleRetranslate(900);
    });
    gmo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
    window.__dgGlossMo = gmo;
  }

  function boot() {
    injectCss();
    injectManifest();
    registerSw();
    mountSwitch();
    var ck = cookieLang();
    pickLang().then(function (lang) {
      // لو الصفحة مترجمة أصلاً بكوكي Google، خلّي المبدّل متوافق
      if (ck && ck !== 'ar') lang = ck;
      apply(lang);
      watchDynamic();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
