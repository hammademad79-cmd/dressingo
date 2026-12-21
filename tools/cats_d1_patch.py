#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""D1 home upgrade (21 Dec 2026): new-in rail above categories, 10 categories
2-col tiles ordered biggest-first (kids + wa removed from grid), WhatsApp bar,
same on /en/, cache bump. Idempotent-ish (fails loudly if anchors are missing)."""
import io, re, sys

def rd(p):
    return io.open(p, encoding='utf-8').read()

def wr(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)

# ---------------- Arabic index ----------------
h = rd('index.html')
orig = h

# 1) remove the small "وصل جديد" strip from the hero
h2 = re.sub(r'\n  <div class="hero-new">.*?</div></div>(?=\n)', '', h, count=1, flags=re.S)
assert h2 != h, 'hero-new block not found'
h = h2

# 2) categories grid: keep 10 tiles, biggest-first; wa -> bar below
m = re.search(r'(<section class="cats"[^>]*>.*?)<div class="tiles">(.*?)</div>(.*?)</section>', h, flags=re.S)
assert m, 'cats section not found'
head, tiles_html, tail = m.group(1), m.group(2), m.group(3)
anchors = re.findall(r'<a class="tile"[^>]*>.*?</a>', tiles_html, flags=re.S)
tiles = {}
for a in anchors:
    k = re.search(r'data-tile="([^"]+)"', a).group(1)
    tiles[k] = a
assert len(tiles) == 12 and 'wa' in tiles and 'kids' in tiles, 'unexpected tile count %d' % len(tiles)
ORDER = ['women', 'women_underwear', 'shorts', 'broken_series', 'men_underwear',
         'men', 'sets', 'lingerie', 'modest', 'socks']
assert all(k in tiles for k in ORDER), 'missing tile key'
new_tiles = ''.join(tiles[k] for k in ORDER)

wa = tiles['wa']
wa_href = re.search(r'href="([^"]+)"', wa).group(1)
wa_title = re.search(r'<b>(.*?)</b>', wa, flags=re.S).group(1)
wa_sub = re.search(r'<small>(.*?)</small>', wa, flags=re.S).group(1)
svg = re.search(r'<svg class="wa-ic".*?</svg>', h, flags=re.S).group(0)
wa_bar = ('<a class="wa-bar" href="' + wa_href + '" target="_blank" rel="noopener">'
          '<span class="wa-bar-ic" aria-hidden="true">' + svg + '</span>'
          '<span class="wa-bar-t"><b>' + wa_title + '</b><small>' + wa_sub + '</small></span>'
          '<span class="wa-bar-b">\u0648\u0627\u062a\u0633\u0627\u0628</span></a>')
h = h[:m.start()] + head + '<div class="tiles">' + new_tiles + '</div>' + wa_bar + tail + '</section>' + h[m.end():]

# 3) remove old hidden newin section (it sat after cats)
h2 = re.sub(r'<section class="newin"[^>]*hidden>.*?</section>\n?', '', h, count=1, flags=re.S)
assert h2 != h, 'old newin section not found'
h = h2

# 4) insert the visible new-in rail right above the categories
newin = ('<section class="newin" id="newin" aria-labelledby="new-h">'
         '<h2 id="new-h">\u0648\u0635\u0644 \u062c\u062f\u064a\u062f</h2>'
         '<p class="muted">\u0645\u0646 \u0623\u062d\u062f\u062b \u0625\u0646\u062a\u0627\u062c \u2014 '
         '\u0627\u0633\u062d\u0628 \u0648\u0634\u0648\u0641 \u0627\u0644\u0628\u0627\u0642\u064a</p>'
         '<div class="rail" id="new-rail"></div></section>\n')
assert '<section class="cats" id="cats"' in h
h = h.replace('<section class="cats" id="cats"', newin + '<section class="cats" id="cats"', 1)

# 5) cache-bust refs
h = h.replace('styles.css?v=14', 'styles.css?v=15').replace('script.js?v=18', 'script.js?v=19')
assert h != orig
wr('index.html', h)
print('index.html ok', len(h))

# ---------------- English index ----------------
e = rd('en/index.html')
forig = e

# tiles
m = re.search(r'(<section class="cats"[^>]*>.*?)<div class="tiles">(.*?)</div>(.*?)</section>', e, flags=re.S)
assert m, 'en cats section not found'
head, tiles_html, tail = m.group(1), m.group(2), m.group(3)
anchors = re.findall(r'<a class="tile"[^>]*>.*?</a>', tiles_html, flags=re.S)
etiles = {}
for a in anchors:
    k = re.search(r'data-tile="([^"]+)"', a).group(1)
    etiles[k] = a
assert len(etiles) == 12 and 'wa' in etiles, 'unexpected EN tile count %d' % len(etiles)
etiles = {k: v.replace('../img/cats/', '../img/cats/') for k, v in etiles.items()}
enew_tiles = ''.join(etiles[k] for k in ORDER)

ewa = etiles['wa']
ewa_href = re.search(r'href="([^"]+)"', ewa).group(1)
ewa_title = re.search(r'<b>(.*?)</b>', ewa, flags=re.S).group(1)
ewa_sub = re.search(r'<small>(.*?)</small>', ewa, flags=re.S).group(1)
esvg = re.search(r'<svg class="wa-ic".*?</svg>', e, flags=re.S).group(0)
ewa_bar = ('<a class="wa-bar" href="' + ewa_href + '" target="_blank" rel="noopener">'
           '<span class="wa-bar-ic" aria-hidden="true">' + esvg + '</span>'
           '<span class="wa-bar-t"><b>' + ewa_title + '</b><small>' + ewa_sub + '</small></span>'
           '<span class="wa-bar-b">WhatsApp</span></a>')
e = e[:m.start()] + head + '<div class="tiles">' + enew_tiles + '</div>' + ewa_bar + tail + '</section>' + e[m.end():]

# replace the old "New arrivals" grid section
e2 = re.sub(r'<section class="wrap" style="max-width:1100px;margin:0 auto;padding:20px 16px">\s*<h2 class="sec">New arrivals</h2>\s*<div class="grid" id="en-new"></div>\s*</section>\n?',
            '', e, count=1)
assert e2 != e, 'en new arrivals section not found'
e = e2

enewin = ('<section class="newin" id="newin" aria-labelledby="new-h">'
          '<h2 id="new-h">New arrivals</h2>'
          '<p class="muted">Latest production \u2014 swipe for more</p>'
          '<div class="rail" id="new-rail-en"></div></section>\n'
          '<div hidden><div class="grid" id="en-new"></div></div>\n')
assert '<section class="cats" id="cats"' in e
e = e.replace('<section class="cats" id="cats"', enewin + '<section class="cats" id="cats"', 1)

en_rail_js = '''<script id="en-new-rail">
(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var box=document.getElementById('new-rail-en');if(!box)return;var EN={women:"Women's pyjamas & homewear",men:"Men's pyjamas & sets",modest:"Women's sets & dresses",sets:"Satin sleep sets & robes",shorts:"Satin sets",lingerie:"Lingerie",socks:"Socks",women_underwear:"Women's underwear",men_underwear:"Men's underwear",broken_series:"Outlet & broken series"};var ms=d.models.filter(function(m){return !m.off&&m.new&&m.cat!=='kids'}).slice(0,6);box.innerHTML=ms.map(function(m){var im=(m.img||[])[0],lb=EN[m.cat]||'';return '<a class="nwc" href="model.html?c='+encodeURIComponent(m.id)+'"><span class="nwc-ph">'+(im?'<img src="../'+im+'" alt="Model '+m.c+' — '+lb+'" loading="lazy" decoding="async" width="'+(m.w||480)+'" height="'+(m.h||600)+'">':'')+'<span class="nwc-b">New</span></span><span class="nwc-t"><b class="nwc-c" dir="ltr">'+m.c+'</b><span class="nwc-k">'+lb+'</span></span></a>'}).join('');var ns=box.closest('.newin');if(ns)ns.hidden=!ms.length}).catch(function(){})}catch(e){}})();
</script>
'''
assert '</body>' in e
e = e.replace('</body>', en_rail_js + '</body>', 1)
e = e.replace('styles.css?v=14', 'styles.css?v=15')
assert e != forig
wr('en/index.html', e)
print('en/index.html ok', len(e))

# ---------------- script.js: build the new-in rail from the new models ----------------
s = rd('script.js')
start = s.find(' var nr=document.getElementById("new-rail");')
assert start > 0, 'new-rail block start not found'
endmark = ' var ns=nr.closest(".newin");if(ns)ns.hidden=!out.length}\n'
end = s.find(endmark, start)
assert end > 0, 'new-rail block end not found'
end += len(endmark)
newblock = (
' var nr=document.getElementById("new-rail");\n'
' if(nr){var nm=vis.filter(function(m){return m.newD&&m.cat!=="kids"}).slice(0,6);\n'
'  nr.innerHTML=nm.map(function(m){var c=cats[m.cat]||{title:"",key:m.cat},im=(m.img||[])[0];\n'
'   return \'<a class="nwc" href="\'+esc(mUrl(m))+\'"><span class="nwc-ph">\'+(im?\'<img src="\'+esc(im)+\'" alt="\'+esc(String(m.c))+\' \u2014 \'+esc(c.title)+\'" loading="lazy" decoding="async" width="\'+(m.w||480)+\'" height="\'+(m.h||600)+\'">\':\'<span class="ph-noimg"><span class="pni-code" dir="ltr">\'+esc(String(m.c))+\'</span></span>\')+\'<span class="nwc-b">\u062c\u062f\u064a\u062f</span></span><span class="nwc-t"><b class="nwc-c" dir="ltr">\'+esc(String(m.c))+\'</b><span class="nwc-k">\'+esc(c.title)+\'</span></span></a>\'}).join("");\n'
'  var ns=nr.closest(".newin");if(ns)ns.hidden=!nm.length}\n'
)
s = s[:start] + newblock + s[end:]
assert 'newD&&m.cat!=="kids"' in s
wr('script.js', s)
print('script.js ok', len(s))

# ---------------- styles.css: append D1 block ----------------
c = rd('styles.css')
if 'D1 home (21 Dec 2026)' not in c:
    c += '''
/* ---------- D1 home (21 Dec 2026): new-in rail, 2-col category tiles, WhatsApp bar ---------- */
.newin{padding-top:34px;padding-bottom:0}
.newin .rail{margin-top:14px}
.cats{padding-top:26px}
.nwc{flex:0 0 150px;width:150px;scroll-snap-align:start;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;box-shadow:var(--sh1);text-decoration:none;color:var(--ink)}
.nwc:hover{border-color:var(--gd);box-shadow:var(--sh2)}
.nwc-ph{position:relative;display:block;aspect-ratio:3/4;background:#fff}
.nwc-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff}
.nwc-b{position:absolute;top:8px;inset-inline-start:8px;background:var(--bk);color:var(--gd2);font-size:11px;font-weight:800;line-height:1.5;border-radius:11px;padding:2px 10px}
.nwc-t{display:flex;flex-direction:column;gap:4px;padding:8px 11px 10px;border-top:1px solid var(--line)}
.nwc-c{font-size:15.5px;font-weight:800;line-height:1.2;color:var(--ink)}
.nwc-k{align-self:flex-start;max-width:100%;font-size:11px;font-weight:800;line-height:1.6;color:var(--gd-ink);background:var(--gd-soft);border:1px solid #e8d6ae;border-radius:10px;padding:1px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cats .tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.cats .tiles .tile{position:relative;border-radius:16px}
.cats .tiles .tile img{filter:saturate(1.12)}
.cats .tiles .tile-t{min-height:58px;justify-content:center;padding:9px 8px 11px}
.cats .tiles .tile-t b{font-size:15.5px;line-height:1.35}
.cats .tiles .tile-t small{position:absolute;top:8px;inset-inline-start:8px;margin:0;padding:1px 9px;background:#fff;color:var(--gd-ink);font-size:12px;line-height:1.7;border-radius:11px;box-shadow:0 1px 4px rgba(27,25,21,.18)}
.wa-bar{display:flex;align-items:center;gap:12px;margin-top:14px;padding:12px 14px;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--sh1);text-decoration:none;color:var(--ink)}
.wa-bar:hover{border-color:var(--gd);box-shadow:var(--sh2)}
.wa-bar-ic{flex:none;width:44px;height:44px;border-radius:50%;background:var(--wa);color:#fff;display:grid;place-items:center}
.wa-bar-ic .wa-ic{width:24px;height:24px}
.wa-bar-t{flex:1;min-width:0;display:flex;flex-direction:column}
.wa-bar-t b{font-size:15.5px;font-weight:800;line-height:1.4;color:var(--ink)}
.wa-bar-t small{font-size:12px;color:var(--mu);line-height:1.5}
.wa-bar-b{flex:none;background:var(--wa);color:#fff;font-size:13.5px;font-weight:800;border-radius:12px;padding:9px 16px;line-height:1.4}
@media (min-width:640px){
 .cats .tiles{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
 .cats .tiles .tile-t b{font-size:15.5px}
 .cats .tiles .tile-t small{font-size:12.5px}
 .wa-bar{padding:14px 18px}
}
@media (min-width:980px){
 .cats .tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
}
'''
    wr('styles.css', c)
    print('styles.css ok', len(c))
else:
    print('styles.css already patched')

# ---------------- sw.js: cache bump ----------------
w = rd('sw.js')
w = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v21';", w, count=1)
w = w.replace("'./styles.css?v=14'", "'./styles.css?v=15'").replace("'./script.js?v=18'", "'./script.js?v=19'")
assert "dg-v21" in w and "styles.css?v=15" in w and "script.js?v=19" in w
wr('sw.js', w)
print('sw.js ok')

# ---------------- tools/gen_en_pages.py: keep generator in sync ----------------
g = rd('tools/gen_en_pages.py')
# styles ref inside page()
g = g.replace('<link rel="stylesheet" href="../styles.css?v=14">', '<link rel="stylesheet" href="../styles.css?v=15">')
# tile order
g2 = re.sub(r"TILE_CATS = \[\n(?:[^\n]*\n)*?\]\n", """TILE_CATS = [
    ('women', "Women's pyjamas & homewear"),
    ('women_underwear', "Women's underwear"),
    ('shorts', 'Satin sets'),
    ('broken_series', 'Outlet & broken series'),
    ('men_underwear', "Men's underwear"),
    ('men', "Men's pyjamas & sets"),
    ('sets', 'Satin sleep sets & robes'),
    ('lingerie', 'Lingerie'),
    ('modest', "Women's sets & dresses"),
    ('socks', 'Socks'),
]
""", g, count=1)
assert g2 != g
g = g2
# wa tile -> WhatsApp bar below the grid
old_wa = "tiles += '<a class=\"tile\" data-tile=\"wa\" href=\"https://wa.me/%s?text=%s\" target=\"_blank\" rel=\"noopener\"><img src=\"../img/cats/wa.webp\" alt=\"\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Want to ask about a model?</b><small>Message us on WhatsApp</small></span></a>' % (WA, WA_TILE_TEXT)"
assert old_wa in g, 'gen wa tile line not found'
new_wa = "wa_bar = '<a class=\"wa-bar\" href=\"https://wa.me/%s?text=%s\" target=\"_blank\" rel=\"noopener\"><span class=\"wa-bar-ic\" aria-hidden=\"true\">%s</span><span class=\"wa-bar-t\"><b>Want to ask about a model?</b><small>Message us on WhatsApp</small></span><span class=\"wa-bar-b\">WhatsApp</span></a>' % (WA, WA_TILE_TEXT, WA_ICON)"
g = g.replace(old_wa, new_wa)
# newin above cats + wa bar under tiles; replace old New arrivals section with new rail + hidden en-new
old_block = """<section class="srch-res" id="srch-res" aria-live="polite" hidden><div class="srch-in"><h2 class="sec" id="srch-h">Search results</h2><div class="grid" id="srch-grid"></div></div></section>
<section class="cats" id="cats" aria-labelledby="cats-h">
 <h2 id="cats-h">Sections</h2>
 <p class="muted">Choose a section and browse every model with its code.</p>
 <div class="tiles">%(tiles)s</div>
</section>
<section class="wrap" style="max-width:1100px;margin:0 auto;padding:20px 16px">
 <h2 class="sec">New arrivals</h2>
 <div class="grid" id="en-new"></div>
</section>"""
assert old_block in g, 'gen index block not found'
new_block = """<section class="srch-res" id="srch-res" aria-live="polite" hidden><div class="srch-in"><h2 class="sec" id="srch-h">Search results</h2><div class="grid" id="srch-grid"></div></div></section>
<section class="newin" id="newin" aria-labelledby="new-h">
 <h2 id="new-h">New arrivals</h2>
 <p class="muted">Latest production — swipe for more</p>
 <div class="rail" id="new-rail-en"></div>
</section>
<div hidden><div class="grid" id="en-new"></div></div>
<section class="cats" id="cats" aria-labelledby="cats-h">
 <h2 id="cats-h">Sections</h2>
 <p class="muted">Choose a section and browse every model with its code.</p>
 <div class="tiles">%(tiles)s</div>
 %(wa_bar)s
</section>"""
g = g.replace(old_block, new_block)
g = g.replace("''' % dict(wa=WA, ic=WA_ICON, total=total, tiles=tiles)", "''' % dict(wa=WA, ic=WA_ICON, total=total, tiles=tiles, wa_bar=wa_bar)")
# add EN rail script to TILES_COUNT_JS
en_rail = """EN_NEW_RAIL_JS = '''<script id="en-new-rail">
(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var box=document.getElementById('new-rail-en');if(!box)return;var EN={women:"Women's pyjamas & homewear",men:"Men's pyjamas & sets",modest:"Women's sets & dresses",sets:"Satin sleep sets & robes",shorts:"Satin sets",lingerie:"Lingerie",socks:"Socks",women_underwear:"Women's underwear",men_underwear:"Men's underwear",broken_series:"Outlet & broken series"};var ms=d.models.filter(function(m){return !m.off&&m.new&&m.cat!=='kids'}).slice(0,6);box.innerHTML=ms.map(function(m){var im=(m.img||[])[0],lb=EN[m.cat]||'';return '<a class="nwc" href="model.html?c='+encodeURIComponent(m.id)+'"><span class="nwc-ph">'+(im?'<img src="../'+im+'" alt="Model '+m.c+' \\u2014 '+lb+'" loading="lazy" decoding="async" width="'+(m.w||480)+'" height="'+(m.h||600)+'">':'')+'<span class="nwc-b">New</span></span><span class="nwc-t"><b class="nwc-c" dir="ltr">'+m.c+'</b><span class="nwc-k">'+lb+'</span></span></a>'}).join('');var ns=box.closest('.newin');if(ns)ns.hidden=!ms.length}).catch(function(){})}catch(e){}})();
</script>
'''
"""
g = g.replace("page('index.html', 'Dressingo Toptan | Turkish wholesale", en_rail + "page('index.html', 'Dressingo Toptan | Turkish wholesale", 1)
g = g.replace("index_body, extra=TILES_COUNT_JS)", "index_body, extra=TILES_COUNT_JS + EN_NEW_RAIL_JS)")
wr('tools/gen_en_pages.py', g)
print('gen_en_pages.py ok')

# ---------------- sanity checks ----------------
hi = rd('index.html'); ei = rd('en/index.html')
assert hi.count('class="tile"') == 10, hi.count('class="tile"')
assert ei.count('class="tile"') == 10, ei.count('class="tile"')
assert 'data-tile="wa"' not in hi and 'data-tile="kids"' not in hi
assert 'data-tile="wa"' not in ei and 'data-tile="kids"' not in ei
assert 'id="new-rail"' in hi and 'id="new-rail-en"' in ei and 'id="en-new"' in ei
assert 'class="wa-bar"' in hi and 'class="wa-bar"' in ei
assert 'hero-new' not in hi
print('ALL OK')
