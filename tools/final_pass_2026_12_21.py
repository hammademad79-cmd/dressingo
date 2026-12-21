#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Final pass 21 Dec: script.js ?c= cart fix, cache versions, gen_en_pages.py sync."""
import io, re, sys

def rep(s, old, new, n=1, label=''):
    c = s.count(old)
    if c != n:
        sys.exit('PATCH FAIL [%s]: expected %d, found %d' % (label or old[:60], n, c))
    return s.replace(old, new)

MERGE = ' try{var u=new URLSearchParams(location.search).get("c");if(u){u.split(",").forEach(function(id){id=id.trim();if(id&&!a.some(function(x){return x.id===id}))a.push({id:id,q:1})})}}catch(e){}\n'

# 1) script.js - cRead no longer merges ?c=; cartPage seeds + strips it
p = 'script.js'
s = io.open(p, encoding='utf-8').read()
s = rep(s, MERGE, '', 1, 'script.js cRead merge')
s = rep(s, 'function cartPage(cat){\n var box=document.getElementById("cart-list");if(!box)return;\n',
        'function cartPage(cat){\n var box=document.getElementById("cart-list");if(!box)return;\n'
        ' /* v18: cart.html?c=ids share link seeds the cart once, then is stripped from the URL (cRead no longer merges ?c=) */\n'
        ' try{var u0=new URL(location.href);var qc=u0.searchParams.get("c");if(qc){var sd=cRead();qc.split(",").forEach(function(id){id=id.trim();if(id&&!sd.some(function(x){return x.id===id}))sd.push({id:id,q:1})});cWrite(sd);u0.searchParams.delete("c");history.replaceState(null,"",u0.pathname+u0.search+u0.hash)}}catch(e){}\n',
        1, 'script.js cartPage seed')
s = rep(s, ' try{var u0=new URL(location.href);if(u0.searchParams.get("c")){cWrite(cRead());u0.searchParams.delete("c");history.replaceState(null,"",u0.pathname+u0.search+u0.hash)}}catch(e){}\n', '', 1, 'script.js old trailing block')
io.open(p, 'w', encoding='utf-8').write(s)

# 2) track.js - same ?c= merge in cartItems()
p = 'track.js'
s = io.open(p, encoding='utf-8').read()
s = rep(s, MERGE, '', 1, 'track.js cartItems merge')
io.open(p, 'w', encoding='utf-8').write(s)

# 3) sw.js - cache version + script.js?v=18
p = 'sw.js'
s = io.open(p, encoding='utf-8').read()
s2, kv = re.subn(r"var V = 'dg-v\d+';", "var V = 'dg-v19';", s, count=1)
if kv != 1:
    sys.exit('PATCH FAIL [sw V]: count %d' % kv)
s = s2
s = rep(s, "'./script.js?v=17'", "'./script.js?v=18'", 1, 'sw CORE script.js')
io.open(p, 'w', encoding='utf-8').write(s)

# 4) Arabic pages - bump script.js query so the new cart logic reaches visitors
pages = ['index.html', 'women.html', 'men.html', 'modest.html', 'sets.html', 'shorts.html', 'lingerie.html',
         'women_underwear.html', 'men_underwear.html', 'socks.html', 'broken_series.html', 'kids.html',
         'model.html', 'cart.html', 'shipping.html']
for f in pages:
    s = io.open(f, encoding='utf-8').read()
    s2, k = re.subn(r'script\.js\?v=(?:16|17)', 'script.js?v=18', s)
    if k != 1:
        sys.exit('PATCH FAIL [%s]: script.js bump count %d' % (f, k))
    io.open(f, 'w', encoding='utf-8').write(s2)

# 5) tools/gen_en_pages.py - keep future regenerations from undoing the EN fixes
p = 'tools/gen_en_pages.py'
s = io.open(p, encoding='utf-8').read()
s = rep(s, '<link rel="stylesheet" href="../styles.css?v=13">', '<link rel="stylesheet" href="../styles.css?v=14">', 1, 'gen styles v14')
s = rep(s, "def page(fname, title, desc, body, ar_file=None, robots='index, follow, max-image-preview:large'):",
        "def page(fname, title, desc, body, ar_file=None, robots='index, follow, max-image-preview:large', extra=''):", 1, 'gen page() extra')
s = rep(s, '<script src="../en.js?v=1" defer></script>\n<script src="../lang-en.js?v=1" defer></script>\n</body>',
        '<script src="../en.js?v=3" defer></script>\n<script src="../lang-en.js?v=3" defer></script>\n%(extra)s</body>', 1, 'gen scripts v3')
s = rep(s, "''' % dict(title=title, desc=desc, canon=canon, ar=ar_link, robots=robots, header=HEADER, footer=FOOTER, body=body)",
        "''' % dict(title=title, desc=desc, canon=canon, ar=ar_link, robots=robots, header=HEADER, footer=FOOTER, body=body, extra=extra)", 1, 'gen page() dict')

old_tiles = "tiles = ''.join('<a class=\"tile\" href=\"%s.html\"><b>%s</b><small>%d models</small></a>' % (k, t, counts.get(k, 0)) for k, t in CATS)"
tiles_a = "TILE_CATS = [\n"
tiles_a += "    ('women', \"Women's pyjamas & homewear\"),\n"
tiles_a += "    ('men', \"Men's pyjamas & sets\"),\n"
tiles_a += "    ('modest', \"Women's sets & dresses\"),\n"
tiles_a += "    ('sets', 'Satin sleep sets & robes'),\n"
tiles_a += "    ('shorts', 'Satin sets'),\n"
tiles_a += "    ('lingerie', 'Lingerie'),\n"
tiles_a += "    ('socks', 'Socks'),\n"
tiles_a += "    ('women_underwear', \"Women's underwear\"),\n"
tiles_a += "    ('men_underwear', \"Men's underwear\"),\n"
tiles_a += "    ('kids', 'Kids'),\n"
tiles_a += "    ('broken_series', 'Outlet & broken series'),\n"
tiles_a += "]\n"
tiles_a += "WA_TILE_TEXT = 'Hello%20Dressingo%2C%20I%27m%20a%20shop%20owner%20and%20I%27d%20like%20the%20catalogue%20and%20wholesale%20prices.'\n"
tiles_a += "tiles = ''.join('<a class=\"tile\" data-tile=\"%s\" href=\"%s.html\"><img src=\"../img/cats/%s.webp\" alt=\"%s — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>%s</b><small>%d models</small></span></a>' % (k, k, k, t, t.replace('&', '&amp;'), counts.get(k, 0)) for k, t in TILE_CATS)\n"
tiles_a += "tiles += '<a class=\"tile\" data-tile=\"wa\" href=\"https://wa.me/%s?text=%s\" target=\"_blank\" rel=\"noopener\"><img src=\"../img/cats/wa.webp\" alt=\"\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Want to ask about a model?</b><small>Message us on WhatsApp</small></span></a>' % (WA, WA_TILE_TEXT)"
s = rep(s, old_tiles, tiles_a, 1, 'gen tiles')
s = rep(s, '<h1>Wholesale from Türkiye<br>to the Arab world</h1>', '<h1>Wholesale from Türkiye <br>to the Arab world</h1>', 1, 'gen H1')
s = rep(s, '<p class="lead">Pyjamas, lingerie, underwear, homewear, maternity wear and socks — Turkish made, for shop owners and boutiques. Direct from the factory, no showrooms.</p>',
        '<p class="lead">Pyjamas, lingerie, underwear, homewear, maternity wear and socks — Turkish made, for shop owners and boutiques. Partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms.</p>', 1, 'gen lead')
s = rep(s, '<section class="wrap" id="cats" style="max-width:1100px;margin:0 auto;padding:20px 16px">\n <h2 class="sec">Sections</h2>\n <div class="tiles">%(tiles)s</div>\n</section>',
        '<section class="cats" id="cats" aria-labelledby="cats-h">\n <h2 id="cats-h">Sections</h2>\n <p class="muted">Choose a section and browse every model with its code.</p>\n <div class="tiles">%(tiles)s</div>\n</section>', 1, 'gen cats section')

old_dict = "''' % dict(wa=WA, ic=WA_ICON, total=total, tiles=tiles)\npage('index.html'"
count_a = 'TILES_COUNT_JS = """<script id="cats-tiles-count">\n'
count_a += "(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var ts=document.querySelectorAll('#cats .tiles .tile[data-tile]');for(var i=0;i<ts.length;i++){var k=ts[i].getAttribute('data-tile'),n=0;for(var j=0;j<d.models.length;j++){var m=d.models[j];if(!m.off&&m.cat===k)n++;}var sm=ts[i].querySelector('small');if(sm)sm.textContent=n+' models';}}).catch(function(){});}catch(e){}})();\n"
count_a += '</script>\n"""\n'
new_dict = "'" * 3 + " % dict(wa=WA, ic=WA_ICON, total=total, tiles=tiles)\n" + count_a + "page('index.html'"
s = rep(s, old_dict, new_dict, 1, 'gen TILES_COUNT_JS')
s = rep(s, "     'Dressingo Toptan: Turkish wholesale clothing from Istanbul for shop owners — pyjamas, lingerie, underwear and socks at wholesale prices, direct from the factory. Choose your codes and order on WhatsApp.',\n     index_body)",
        "     'Dressingo Toptan: Turkish wholesale clothing from Istanbul for shop owners — pyjamas, lingerie, underwear and socks at wholesale prices — partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms. Choose your codes and order on WhatsApp.',\n     index_body, extra=TILES_COUNT_JS)", 1, 'gen index desc+extra')
io.open(p, 'w', encoding='utf-8').write(s)

print('final pass patches applied')
