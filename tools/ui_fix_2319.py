# run trigger 23:25
# -*- coding: utf-8 -*-
"""Dressingo UI fixes — 19 Dec 2026 23:20 (owner approved):
1) model pages: price block moves below specs (.mp-dl) and above action buttons (.mp-act)
2) header WhatsApp link removed on every page; fixed floating WhatsApp button added
   (official WhatsApp logo, dark+gold site style, inset-inline-end: left in Arabic / right in English)
3) drawer row «اطلب على واتساب» uses the outline WhatsApp logo in the same line style as the other icons
4) hero search box: compact pill, proportionate; search button: navy + gold (clear)
5) fix broken aria-label quotes in engage.js (syntax error on main)
Idempotent: run twice -> second run says nothing to do.
"""
import io, os, sys

ROOT = os.getcwd()
def read(p):
    with io.open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()
def write(p, s):
    with io.open(os.path.join(ROOT, p), 'w', encoding='utf-8', newline='') as f:
        f.write(s)

WA_FILL = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"

WA_OUTLINE_D = 'M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9'
WA_OUTLINE_D2 = 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1'

changes = []
def rep(s, old, new, label, count=None):
    n = s.count(old)
    if n == 0:
        if new in s:
            return s  # already applied
        raise SystemExit("PATTERN NOT FOUND: " + label)
    if count is not None and n != count:
        raise SystemExit("UNEXPECTED COUNT %d (want %d): %s" % (n, count, label))
    changes.append("%s x%d" % (label, n))
    return s.replace(old, new)

# ---------- 1) track.js ----------
s = read('track.js')
old_price = ''' if(!page.querySelector(".mp-price")){var pr=document.createElement("div");pr.innerHTML=priceHTML(m);var gEl2=page.querySelector(".mp-g");var anchor=(gEl2&&gEl2.parentNode)?gEl2:(dl||page.querySelector(".mp-act"));anchor.parentNode.insertBefore(pr.firstElementChild,anchor.nextSibling)}'''
new_price = ''' if(!page.querySelector(".mp-price")){var pr=document.createElement("div");pr.innerHTML=priceHTML(m);var dl2=page.querySelector(".mp-dl");var gEl2=page.querySelector(".mp-g");var anchor=(dl2&&dl2.parentNode)?dl2:((gEl2&&gEl2.parentNode)?gEl2:null);var actEl=page.querySelector(".mp-act");if(anchor)anchor.parentNode.insertBefore(pr.firstElementChild,anchor.nextSibling);else if(actEl&&actEl.parentNode)actEl.parentNode.insertBefore(pr.firstElementChild,actEl)}'''
s = rep(s, old_price, new_price, 'track.js price after .mp-dl')
s = rep(s, "engage.js?v=1", "engage.js?v=3", 'track.js engage.js cache v3')
write('track.js', s)

# ---------- 2) engage.js ----------
s = read('engage.js')
# fix broken quotes (syntax error)
bad = "'\"'>"
good = "'\">"
s = rep(s, bad, good, 'engage.js fix aria-label quote', 5)

if 'function initWaFab(' not in s:
    marker = '/* ---------- (6) القائمة الجانبية ☰'
    if marker not in s:
        raise SystemExit('MENU MARKER NOT FOUND')
    block = '''/* ---------- زر واتساب العائم + إزالة زر الهيدر ---------- */
var WA_LOGO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="%s"/></svg>';
function initHeaderWa(){try{Array.prototype.forEach.call(document.querySelectorAll("header.top .top-wa"),function(a){a.parentNode&&a.parentNode.removeChild(a)})}catch(e){}}
function initWaFab(){
 try{
  if(document.getElementById("dgWaFab"))return;
  var a=document.createElement("a");a.id="dgWaFab";a.className="wa-fab";
  a.href=waLink(T("مرحباً Dressingo 👋 بدي الكتالوج والأسعار بالجملة.","Hello Dressingo, I want the catalog and wholesale prices."));
  a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",T("اطلب على واتساب","Order on WhatsApp"));a.setAttribute("data-wa","1");
  a.innerHTML=WA_LOGO;
  (document.body||document.documentElement).appendChild(a);
 }catch(e){}
}

''' % WA_FILL
    s = s.replace(marker, block + marker, 1)
    changes.append('engage.js add WA fab + header removal')
else:
    pass

if 'try{initHeaderWa()}' not in s:
    old_ready = ' try{initSiteData()}catch(e){}'
    new_ready = ' try{initSiteData()}catch(e){}\n try{initHeaderWa()}catch(e){}\n try{initWaFab()}catch(e){}'
    s = rep(s, old_ready, new_ready, 'engage.js ready calls', 1)

if 'initWaFab' in s and '.wa-fab{' not in s.split('].join("\\n")')[0]:
    old_css_tail = ''' "select#dgLang:focus{outline:2px solid #d4af6a;outline-offset:1px}"'''
    new_css_tail = old_css_tail + ''',
 ".top-wa{display:none!important}",
 ".wa-fab{position:fixed;left:auto;right:auto;inset-inline-end:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:41;width:56px;height:56px;border-radius:50%;background:#1b1915;color:#e6c98c;display:grid!important;place-items:center;box-shadow:0 8px 22px rgba(0,0,0,.32);border:1.6px solid #d4af6a;text-decoration:none;transition:bottom .2s,background .15s,transform .15s;-webkit-tap-highlight-color:transparent}",
 "html[dir='rtl'] .wa-fab{left:14px;right:auto}",
 "html[dir='ltr'] .wa-fab{right:14px;left:auto}",
 ".wa-fab:hover,.wa-fab:active{background:#2b261b;border-color:#e6c98c;transform:scale(1.04)}",
 ".wa-fab:focus-visible{outline:2px solid #e6c98c;outline-offset:3px}",
 ".wa-fab svg{width:30px;height:30px;display:block;fill:currentColor}",
 "body.has-list .wa-fab{bottom:calc(92px + env(safe-area-inset-bottom))}"'''
    s = rep(s, old_css_tail, new_css_tail, 'engage.js fab css', 1)

# drawer WhatsApp row: outline logo in the same line style as the other icons
old_drawer_icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/></svg>'
new_drawer_icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="%s"/><path d="%s"/></svg>' % (WA_OUTLINE_D, WA_OUTLINE_D2)
s = rep(s, old_drawer_icon, new_drawer_icon, 'engage.js drawer WA outline icon', 1)
write('engage.js', s)

# ---------- 3) sw.js ----------
s = read('sw.js')
s = rep(s, "var V = 'dg-v14';", "var V = 'dg-v15';", 'sw.js cache version', 1)
s = rep(s, "'./engage.js?v=2'", "'./engage.js?v=3'", 'sw.js engage v3', 1)
write('sw.js', s)

# ---------- 4) styles.css ----------
s = read('styles.css')
css_block = '''
/* ---------- v20 UI (19 Dec): compact hero search · subtle floating WhatsApp (site palette) ---------- */
.hsearch{display:flex;align-items:center;gap:6px;margin:16px 0 0;max-width:360px}
.hsearch input{flex:1 1 auto;min-width:0;font:inherit;font-size:15px;padding:0 16px;border-radius:999px;border:1.5px solid #4a4233;background:#fff;color:var(--ink);height:44px;min-height:44px;box-sizing:border-box;text-align:start}
.hsearch input::placeholder{color:#8a8272}
.hsearch input:focus{border-color:var(--gd);outline:none;box-shadow:0 0 0 3px rgba(212,175,106,.28)}
.hsearch .btn-dark{flex:none;background:#1b1915;color:var(--gd2);height:44px;min-height:44px;padding:0 20px;border-radius:999px;border:1.5px solid var(--gd);font-weight:800;font-size:15px;line-height:1;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.hsearch .btn-dark:hover,.hsearch .btn-dark:focus-visible{background:#2b261b;border-color:var(--gd2);color:#fff}
@media (max-width:420px){.hsearch{max-width:320px}.hsearch .btn-dark{padding:0 16px}}
/* floating WhatsApp: dark + gold like the header buttons; left in Arabic, right in English; every page */
.wa-fab{position:fixed;left:auto;right:auto;inset-inline-end:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:41;width:56px;height:56px;border-radius:50%;background:#1b1915;color:var(--gd2);display:grid!important;place-items:center;box-shadow:0 8px 22px rgba(0,0,0,.32);border:1.6px solid var(--gd);text-decoration:none;transition:bottom .2s,background .15s,transform .15s;-webkit-tap-highlight-color:transparent}
html[dir="rtl"] .wa-fab{left:14px;right:auto}
html[dir="ltr"] .wa-fab{right:14px;left:auto}
.wa-fab:hover,.wa-fab:active{background:#2b261b;border-color:var(--gd2);transform:scale(1.04)}
.wa-fab:focus-visible{outline:2px solid var(--gd2);outline-offset:3px}
.wa-fab svg{width:30px;height:30px;display:block;fill:currentColor}
body.has-list .wa-fab{bottom:calc(92px + env(safe-area-inset-bottom))}
.top-wa{display:none!important}
@media print{.wa-fab{display:none!important}}
'''
if 'v20 UI (19 Dec): compact hero search' not in s:
    s = s.rstrip('\n') + '\n' + css_block
    changes.append('styles.css v20 UI block')
else:
    pass
write('styles.css', s)

# ---------- 5) en.js (English pages: same floating WhatsApp + remove header link) ----------
s = read('en.js')
if 'dgWaFab' not in s:
    en_block = '''
/* floating WhatsApp + remove header WhatsApp link (mirrors AR pages / engage.js) */
(function () {
  try {
    var WA = '905334491040';
    var kill = function () {
      Array.prototype.forEach.call(document.querySelectorAll('header.top .top-wa'), function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kill); else kill();
    if (document.getElementById('dgWaFab')) return;
    var a = document.createElement('a');
    a.id = 'dgWaFab'; a.className = 'wa-fab';
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello Dressingo, I want the catalog and wholesale prices.');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Order on WhatsApp');
    a.setAttribute('data-wa', '1');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="%s"/></svg>';
    (document.body || document.documentElement).appendChild(a);
  } catch (e) {}
})();
''' % WA_FILL
    s = s.rstrip('\n') + '\n' + en_block
    changes.append('en.js floating WA')
write('en.js', s)


# ---------- 6) bump en.js cache on English pages ----------
import glob
for p in sorted(glob.glob(os.path.join(ROOT, 'en', '*.html'))):
    with io.open(p, encoding='utf-8') as f:
        t = f.read()
    if 'en.js?v=1' in t:
        with io.open(p, 'w', encoding='utf-8', newline='') as f:
            f.write(t.replace('en.js?v=1', 'en.js?v=2'))
        changes.append('en page cache ' + os.path.basename(p))

print("CHANGES:", changes if changes else "none (already applied)")
