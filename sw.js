/* Dressingo — service worker (PWA): يخزّن هيكل الموقع وقت التثبيت — الصفحات، CSS، JS، الكتالوج، الخط —
   عشان الكتالوج يفتح بلا نت. الصور ما بتنخزن إلا لما الزائر يفتح صفحتها (on demand) وبحد أقصى 450 صورة. */
var V = 'dg-v58';
var CORE = [
  './', './index.html', './all.html', './new.html', './catalog-prices.html',
  './women.html', './men.html', './modest.html', './sets.html', './shorts.html',
  './lingerie.html', './women_underwear.html', './men_underwear.html', './socks.html',
  './broken_series.html', './model.html', './quote.html', './cart.html', './shipping.html', './about.html', './privacy.html', './terms.html', './returns.html',
  './blog/', './blog/index.html', './blog/blog.css?v=3', './blog/blog.js?v=1',
  './blog/dressingo-complete-guide.html', './blog/avoid-wholesale-scams-turkey.html',
  './blog/profit-margin-pricing-turkish-clothes.html', './blog/start-clothing-shop-small-budget.html',
  './blog/choose-pyjamas-homewear-by-season.html', './blog/customs-paperwork-basics.html',
  './blog/import-clothes-from-turkey.html', './blog/order-from-dressingo-whatsapp.html',
  './blog/shipping-istanbul-to-arab-countries.html', './blog/what-is-seri-turkish-wholesale.html',
  './data/catalog.json', './data/groups.json', './data/prices.json', './data/mn.json', './data/dg.css?v=14',
  './styles.css?v=54', './script.js?v=35', './track.js?v=27', './engage.js?v=20',
  './data/pixel.json', './data/site.json',
  './manifest.webmanifest',
  './img/pwa-192.png', './img/pwa-512.png', './img/logo-mark.svg',
  './img/cats/women.svg?v=5', './img/cats/men.svg?v=5', './img/cats/modest.svg?v=5',
  './img/cats/sets.svg?v=5', './img/cats/shorts.svg?v=5', './img/cats/lingerie.svg?v=5',
  './img/cats/socks.svg?v=5', './img/cats/women_underwear.svg?v=5', './img/cats/men_underwear.svg?v=5',
  './img/cats/broken_series.svg?v=5'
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
