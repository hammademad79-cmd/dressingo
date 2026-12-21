# -*- coding: utf-8 -*-
"""21 Dec 2026 — «وصل جديد» variant B on / and /en/ + new.html pages + phone/layout QA fixes."""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def rd(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()


def wr(p, s):
    fp = os.path.join(ROOT, p)
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    with open(fp, 'w', encoding='utf-8') as f:
        f.write(s)


def rep1(s, old, new, label):
    n = s.count(old)
    assert n == 1, 'rep1 %s: expected 1 got %d' % (label, n)
    return s.replace(old, new)


# ---------------------------------------------------------------- 1) home sections
ar_old = '<section class="newin" id="newin" aria-labelledby="new-h"><h2 id="new-h">وصل جديد</h2><p class="muted">من أحدث إنتاج — اسحب وشوف الباقي</p><div class="rail" id="new-rail"></div></section>'
ar_new = '<section class="newin" id="newin" aria-labelledby="new-h"><h2 id="new-h"><span class="nh-t">وصل جديد</span><a class="nh-all" href="new.html">كل الجديد <span aria-hidden="true">›</span></a></h2><div class="rail" id="new-rail"></div></section>'
s = rd('index.html')
wr('index.html', rep1(s, ar_old, ar_new, 'index newin'))

en_old = '<section class="newin" id="newin" aria-labelledby="new-h"><h2 id="new-h">New arrivals</h2><p class="muted">Latest production — swipe for more</p><div class="rail" id="new-rail-en"></div></section>'
en_new = '<section class="newin" id="newin" aria-labelledby="new-h"><h2 id="new-h"><span class="nh-t">New arrivals</span><a class="nh-all" href="new.html">All new <span aria-hidden="true">›</span></a></h2><div class="rail" id="new-rail-en"></div></section>'
s = rd('en/index.html')
wr('en/index.html', rep1(s, en_old, en_new, 'en index newin'))

# ---------------------------------------------------------------- 2) styles.css
css = rd('styles.css')
if 'v22 (21 Dec 2026)' not in css:
    css += """

/* ---------- v22 (21 Dec 2026): «وصل جديد» variant B (title + all-new link, 132 cards) + phone layout fixes ---------- */
.newin{padding-top:28px;padding-bottom:0}
.newin>h2{gap:10px}
.newin>h2 .nh-t{min-width:0}
.newin>h2 .nh-all{margin-inline-start:auto;display:inline-flex;align-items:center;gap:4px;min-height:32px;padding:0 4px;font-size:14px;font-weight:800;color:var(--gd-ink);text-decoration:none;white-space:nowrap;line-height:1.2}
.newin>h2 .nh-all:hover{text-decoration:underline}
.newin .rail{margin-top:12px;padding-bottom:12px}
.nwc{flex:0 0 132px;width:132px}
/* phones: the sticky search + filter bar on category pages grows taller than the screen — let it scroll away */
@media (max-width:639px){.tools{position:static;box-shadow:none}}
/* cart bar: keep the last row and the floating WhatsApp button clear of it */
body.has-cart{padding-bottom:calc(78px + env(safe-area-inset-bottom))}
body.has-cart .wa-fab{bottom:calc(84px + env(safe-area-inset-bottom))}
"""
    wr('styles.css', css)

# ---------------------------------------------------------------- 3) script.js
sc = rd('script.js')

sc = rep1(sc,
         '  var k=grid.dataset.cat,c=cats[k]||{title:"",groups:[]},ms=vis.filter(function(m){return m.cat===k});\n  GRID={ms:ms,t:c.title,n:PAGE};drawGrid();',
         '  var k=grid.dataset.cat,c=k==="new"?{title:"",groups:[],sub:"من أحدث إنتاج"}:(cats[k]||{title:"",groups:[]}),ms=k==="new"?vis.filter(function(m){return m.new&&m.cat!=="kids"}):vis.filter(function(m){return m.cat===k});if(k==="new")ms.forEach(function(m){m._ct=(cats[m.cat]||{}).title||""});\n  GRID={ms:ms,t:c.title,n:PAGE,na:k==="new"};drawGrid();',
         'script grid new')

assert sc.count('card(m,GRID.t,m.g)') == 2
sc = sc.replace('card(m,GRID.t,m.g)', 'card(m,GRID.na?(m._ct||GRID.t):GRID.t,m.g)')

old_cbar = 'function cBar(){var a=cRead();if(/cart\\.html/.test(location.pathname))return;var pre=/\\/blog\\//.test(location.pathname)?"../":"";\n var b=document.getElementById("c-bar");if(!a.length){if(b)b.remove();return}\n if(!b){b=document.createElement("a");b.id="c-bar";document.body.appendChild(b)}'
new_cbar = 'function cBar(){var a=cRead();if(/cart\\.html/.test(location.pathname)){document.body.classList.remove("has-cart");return}var pre=/\\/blog\\//.test(location.pathname)?"../":"";\n var b=document.getElementById("c-bar");if(!a.length){if(b)b.remove();document.body.classList.remove("has-cart");return}\n if(!b){b=document.createElement("a");b.id="c-bar";document.body.appendChild(b)}document.body.classList.add("has-cart");'
sc = rep1(sc, old_cbar, new_cbar, 'script cBar')
wr('script.js', sc)

# ---------------------------------------------------------------- 4) en.js
en = rd('en.js')
en = rep1(en,
          "    var cool = (cat.models || []).filter(function (m) { return !m.off && m.cat === key; });\n    var c = cats[key] || { title: key }; var title = CAT_EN[key] || c.title;",
          "    var isNew = key === 'new';\n    var cool = (cat.models || []).filter(function (m) { return !m.off && (isNew ? (m.new && m.cat !== 'kids') : m.cat === key); });\n    var c = cats[key] || { title: key }; var title = isNew ? 'New arrivals' : (CAT_EN[key] || c.title);",
          'en initGrid new')
en = rep1(en,
          "grid.innerHTML = list.slice(0, shown).map(function (m) { return card(m, title); }).join('');",
          "grid.innerHTML = list.slice(0, shown).map(function (m) { return card(m, isNew ? (CAT_EN[m.cat] || (cats[m.cat] || {}).title || '') : title); }).join('');",
          'en initGrid card title')
en = rep1(en,
          "var fc = $('en-facts'); if (fc) fc.textContent = vis.length;",
          "var fc = $('en-facts'); if (fc) fc.textContent = (cat.models || []).filter(function (m) { return !m.off; }).length;",
          'en facts count')
wr('en.js', en)

# ---------------------------------------------------------------- 5) sw.js
sw = rd('sw.js')
sw = rep1(sw, "var V = 'dg-v21';", "var V = 'dg-v22';", 'sw V')
sw = rep1(sw, "  './', './index.html',\n", "  './', './index.html', './new.html',\n", 'sw core new')
sw = rep1(sw, "'./styles.css?v=15', './script.js?v=19'", "'./styles.css?v=16', './script.js?v=20'", 'sw core versions')
wr('sw.js', sw)

# ---------------------------------------------------------------- 6) new pages
AR_HEAD = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>وصل جديد — أحدث موديلات الجملة من تركيا | Dressingo Toptan</title>
<meta name="description" content="وصل جديد من Dressingo Toptan: أحدث الموديلات اللي وصلت — بيجامات، لانجري، أطقم ستان وداخلي بالجملة من تركيا. اختار الأكواد واطلب على واتساب.">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="img/icon.png" sizes="192x192"><link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preload" href="fonts/tajawal-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css?v=13">
<link rel="canonical" href="https://hammademad79-cmd.github.io/dressingo/new.html">
<meta property="og:title" content="وصل جديد — أحدث موديلات الجملة من تركيا | Dressingo Toptan">
<meta property="og:description" content="وصل جديد من Dressingo Toptan: أحدث الموديلات اللي وصلت — بيجامات، لانجري، أطقم ستان وداخلي بالجملة من تركيا. اختار الأكواد واطلب على واتساب.">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta property="og:url" content="https://hammademad79-cmd.github.io/dressingo/new.html">
<meta property="og:site_name" content="Dressingo Toptan">
<meta property="og:image" content="https://hammademad79-cmd.github.io/dressingo/og.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" hreflang="ar" href="https://hammademad79-cmd.github.io/dressingo/new.html">
<link rel="alternate" hreflang="en" href="https://hammademad79-cmd.github.io/dressingo/en/new.html">
<link rel="alternate" hreflang="x-default" href="https://hammademad79-cmd.github.io/dressingo/new.html">
</head>
'''

EN_HEAD = '''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>New arrivals wholesale from Türkiye | Dressingo Toptan</title>
<meta name="description" content="New arrivals from Dressingo Toptan: the latest models that arrived — pyjamas, lingerie, satin sets and underwear wholesale from Türkiye. Choose your codes and order on WhatsApp.">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="../img/icon.png" sizes="192x192"><link rel="icon" href="../img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="../img/apple-touch-icon.png">
<link rel="preload" href="../fonts/tajawal-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../styles.css?v=13">
<link rel="canonical" href="https://hammademad79-cmd.github.io/dressingo/en/new.html">
<meta property="og:title" content="New arrivals wholesale from Türkiye | Dressingo Toptan">
<meta property="og:description" content="New arrivals from Dressingo Toptan: the latest models that arrived — pyjamas, lingerie, satin sets and underwear wholesale from Türkiye.">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="https://hammademad79-cmd.github.io/dressingo/en/new.html">
<meta property="og:site_name" content="Dressingo Toptan">
<meta property="og:image" content="https://hammademad79-cmd.github.io/dressingo/og.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" hreflang="en" href="https://hammademad79-cmd.github.io/dressingo/en/new.html">
<link rel="alternate" hreflang="ar" href="https://hammademad79-cmd.github.io/dressingo/new.html">
<link rel="alternate" hreflang="x-default" href="https://hammademad79-cmd.github.io/dressingo/new.html">
</head>
'''


def pieces(src):
    header = re.search(r'<header class="top">.*?</header>', src, re.S).group(0)
    header = header.replace('<a class="on" href=', '<a href=')
    footer = re.search(r'<footer class="foot">.*?</footer>', src, re.S).group(0)
    skip = re.search(r'<a class="skip".*?</a>', src, re.S).group(0)
    scripts = '\n'.join(re.findall(r'<script src="[^"]+" defer></script>', src))
    return skip, header, footer, scripts


ar_src = rd('women.html')
skip, header, footer, scripts = pieces(ar_src)
ar_main = '''<main id="main">
<section class="cat-hero"><p class="crumb"><a href="index.html">الرئيسية</a> ‹ وصل جديد</p><h1>وصل جديد</h1><p>من أحدث إنتاج — كل الأقسام بمكان واحد.</p></section>
<div class="tools"><label class="search"><span class="vh">ابحث بالكود</span><input type="search" id="q" placeholder="ابحث بالكود…" inputmode="search" autocomplete="off" dir="ltr"></label><div class="chips" hidden></div><div id="fx" class="fx"></div></div>
<p class="note">اضغط «أضف للسلة» تحت كل موديل بدك ياه، وبعدين افتح «السلة» فوق وابعت الطلب. السعر مكتوب على بطاقة كل موديل، ومنرد عليك بالألوان والمقاسات المتوفرة.</p>
<section class="grid" id="grid" aria-label="وصل جديد" data-cat="new"></section>
<p class="empty" id="empty" hidden>ما في موديل بهالكود أو الاسم. جرّب كلمة تانية أو اسألنا على واتساب.</p>
</main>
'''
wr('new.html', AR_HEAD + '<body>\n' + skip + '\n' + header + '\n' + ar_main + footer + '\n' + scripts + '\n</body>\n</html>\n')

en_src = rd('en/women.html')
skip, header, footer, scripts = pieces(en_src)
en_main = '''<main id="main">
<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ New arrivals</p><h1>New arrivals</h1><p id="cat-sub">Latest production · wholesale from Istanbul · prices in USD</p></section>
<div class="tools"><label class="search"><span class="vh">Search</span><input type="search" id="q" placeholder="Search by code or name…" autocomplete="off" dir="ltr"></label><div class="chips" hidden></div><div id="fx" class="fx"></div></div>
<p class="note">Tap “Add to cart” under any model you like, then open “Cart” at the top and send the order, or send it on WhatsApp in one message with all the codes. The piece price and the series price are shown on each card, and we reply with the available colours and sizes.</p>
<section class="grid" id="grid" data-cat="new"></section>
<p class="more-w"><button type="button" class="btn-ghost more-btn" id="more-btn" hidden>Show more</button></p>
<p class="empty" id="empty" hidden>No model matches that code or name. Try another word or ask us on WhatsApp.</p>
</main>
'''
wr('en/new.html', EN_HEAD + '<body>\n' + skip + '\n' + header + '\n' + en_main + footer + '\n' + scripts + '\n</body>\n</html>\n')

# ---------------------------------------------------------------- 7) wrong static "Show more (x of y)" counts
MORE_FIX = {
    'broken_series.html': ('24 موديل من 138', '24 موديل من 138'),
    'kids.html': (None, None),
    'lingerie.html': ('10 موديل من 10', '24 موديل من 64'),
    'men.html': ('24 موديل من 44', '24 موديل من 78'),
    'men_underwear.html': ('24 موديل من 38', '24 موديل من 113'),
    'modest.html': ('24 موديل من 38', '24 موديل من 63'),
    'sets.html': ('24 موديل من 38', '24 موديل من 68'),
    'shorts.html': ('24 موديل من 149', '24 موديل من 176'),
    'socks.html': ('24 موديل من 24', '24 موديل من 48'),
    'women.html': ('24 موديل من 192', '24 موديل من 217'),
    'women_underwear.html': ('24 موديل من 38', '24 موديل من 220'),
}
for fn, (old, new) in MORE_FIX.items():
    if fn == 'kids.html':
        t = rd(fn)
        t2 = re.sub(r'(<p[^>]*id="more-w"[^>]*>)<button[^>]*id="more-btn"[^>]*>[^<]*</button>(</p>)', r'\1\2', t)
        if t2 == t:
            t2 = re.sub(r'(<p[^>]*class="more-w"[^>]*>)<button[^>]*id="more-btn"[^>]*>[^<]*</button>(</p>)', r'\1\2', t)
        assert t2 != t, 'kids more-btn not found'
        wr(fn, t2)
    else:
        t = rd(fn)
        assert t.count(old) == 1, 'more count %s' % fn
        wr(fn, t.replace(old, new))

# ---------------------------------------------------------------- 8) cache-busting version bumps across all HTML
n_css = n_js = n_en = 0
for dp, dn, fn in os.walk(ROOT):
    rel = os.path.relpath(dp, ROOT).replace('\\', '/')
    if rel.split('/')[0] in ('.git', 'tmp', 'qa', 'reels', 'img', 'fonts'):
        continue
    for f in fn:
        if not f.endswith('.html'):
            continue
        p = os.path.join(dp, f)
        t = open(p, encoding='utf-8').read()
        o = t
        t, a = re.subn(r'styles\.css\?v=(?:12|13|15)\b', 'styles.css?v=16', t)
        t, b = re.subn(r'script\.js\?v=(?:16|19)\b', 'script.js?v=20', t)
        t, c = re.subn(r'en\.js\?v=3\b', 'en.js?v=4', t)
        t, d = re.subn(r'lang-en\.js\?v=3\b', 'lang-en.js?v=4', t)
        if t != o:
            open(p, 'w', encoding='utf-8').write(t)
            n_css += a; n_js += b; n_en += c + d

# ---------------------------------------------------------------- 9) sitemap-pages.xml
sm = rd('sitemap-pages.xml')
if 'dressingo/new.html' not in sm:
    add = ('<url><loc>https://hammademad79-cmd.github.io/dressingo/new.html</loc><lastmod>2026-12-21</lastmod><priority>0.8</priority></url>\n'
           '<url><loc>https://hammademad79-cmd.github.io/dressingo/en/new.html</loc><lastmod>2026-12-21</lastmod><priority>0.8</priority></url>\n')
    sm = sm.replace('</urlset>', add + '</urlset>')
    wr('sitemap-pages.xml', sm)

print('done: css bump', n_css, 'js bump', n_js, 'en bump', n_en)
