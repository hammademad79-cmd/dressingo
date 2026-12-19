/* Dressingo — service worker (PWA): يخزّن هيكل الموقع وقت التثبيت — الصفحات، CSS، JS، الكتالوج، الخط —
   عشان الكتالوج يفتح بلا نت. الصور ما بتنخزن إلا لما الزائر يفتح صفحتها (on demand) وبحد أقصى 450 صورة. */
var V = 'dg-v14';
var CORE = [
  './', './index.html',
  './women.html', './men.html', './modest.html', './sets.html', './shorts.html',
  './lingerie.html', './women_underwear.html', './men_underwear.html', './socks.html',
  './kids.html', './broken_series.html', './model.html', './cart.html', './shipping.html', './about.html', './privacy.html', './terms.html', './returns.html',
  './blog/', './blog/index.html', './en/', './en/index.html', './en/women.html', './en/men.html', './en/modest.html', './en/sets.html', './en/shorts.html', './en/lingerie.html', './en/women_underwear.html', './en/men_underwear.html', './en/socks.html', './en/broken_series.html', './en/cart.html', './en/model.html', './en/shipping.html', './en/about.html', './en/privacy.html', './en/terms.html', './en/returns.html', './en.js?v=1', './lang-en.js?v=1',
  './blog/choose-pyjamas-homewear-by-season.html', './blog/customs-paperwork-basics.html',
  './blog/import-clothes-from-turkey.html', './blog/order-from-dressingo-whatsapp.html',
  './blog/shipping-istanbul-to-arab-countries.html', './blog/what-is-seri-turkish-wholesale.html',
  './data/catalog.json', './data/groups.json', './data/prices.json', './data/mn.json', './data/dg.css?v=2',
  './styles.css?v=13', './script.js?v=16', './lang.js?v=5', './track.js?v=4', './engage.js?v=1',
  './data/pixel.json', './data/site.json',
  './manifest.webmanifest',
  './img/pwa-192.png', './img/pwa-512.png', './img/logo-mark.svg',
  './fonts/tajawal-regular.woff2', './fonts/tajawal-medium.woff2', './fonts/tajawal-bold.woff2'
];
var MAX_IMAGES = 450;
var IMG_RE = /\.(webp|jpe?g|png|gif|avif|svg|ico)$/i;
var KEEP_IMG_RE = /pwa-|logo-mark|favicon|apple-touch|\/img\/icon\./i;

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (cache) {
      return Promise.all(CORE.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return (k !== V && k.indexOf('dg-') === 0) ? caches.delete(k) : null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

function cacheable(res) {
  return res && res.ok && (res.type === 'basic' || res.type === 'default');
}

function trimImages(cache) {
  cache.keys().then(function (keys) {
    var imgs = keys.filter(function (k) {
      var p = new URL(k.url).pathname;
      return IMG_RE.test(p) && !KEEP_IMG_RE.test(k.url);
    });
    if (imgs.length > MAX_IMAGES) {
      var kill = imgs.slice(0, imgs.length - MAX_IMAGES);
      Promise.all(kill.map(function (k) { return cache.delete(k); }));
    }
  }).catch(function () {});
}

function serve(req, isNav) {
  return caches.open(V).then(function (cache) {
    return cache.match(req).then(function (cached) {
      var net = fetch(req).then(function (res) {
        if (cacheable(res)) {
          cache.put(req, res.clone()).then(function () {
            if (IMG_RE.test(new URL(req.url).pathname)) trimImages(cache);
          }).catch(function () {});
        }
        return res;
      }).catch(function () { return null; });

      var fresh = /\/data\/.*\.json$|\.html$/.test(new URL(req.url).pathname);
  if (cached && !fresh) return cached;
  if (cached && fresh) return net.then(function (r) { return r || cached; });
      return net.then(function (res) {
        if (res) return res;
        if (isNav) {
          return cache.match('./index.html').then(function (idx) {
            return idx || new Response('', { status: 504, statusText: 'Offline' });
          });
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;                       // POST (إشعارات الزوار) بلا تدخل
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;             // واتساب، جوجل ترانسليت، خدمات الـIP: بلا تدخل
  if (url.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0) return;
  e.respondWith(serve(req, req.mode === 'navigate'));
});
