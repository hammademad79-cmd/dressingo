# -*- coding: utf-8 -*-
"""Dressingo — category tiles v3 option A live (Arabic + English home).
Idempotent: safe to run twice. Exits non-zero if any expected anchor is missing.
"""
import io, os, re, sys, json

def load(p): return io.open(p, encoding='utf-8').read()
def save(p, s, s0):
    if s != s0:
        io.open(p, 'w', encoding='utf-8').write(s)
        print('patched', p)
    else:
        print('no change', p)

P = json.loads(r'''{"tiles_ar": "<div class=\"tiles\"><a class=\"tile\" data-tile=\"women\" href=\"women.html\"><img src=\"img/cats/women.webp\" alt=\"بيجامات وملابس منزلية نسائية جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>بيجامات وملابس منزلية نسائية</b><small>217 موديل</small></span></a><a class=\"tile\" data-tile=\"men\" href=\"men.html\"><img src=\"img/cats/men.webp\" alt=\"بيجامات وأطقم رجالي جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>بيجامات وأطقم رجالي</b><small>78 موديل</small></span></a><a class=\"tile\" data-tile=\"modest\" href=\"modest.html\"><img src=\"img/cats/modest.webp\" alt=\"أطقم وفساتين نسائية جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>أطقم وفساتين نسائية</b><small>63 موديل</small></span></a><a class=\"tile\" data-tile=\"sets\" href=\"sets.html\"><img src=\"img/cats/sets.webp\" alt=\"أطقم نوم وروبات ستان جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>أطقم نوم وروبات ستان</b><small>68 موديل</small></span></a><a class=\"tile\" data-tile=\"shorts\" href=\"shorts.html\"><img src=\"img/cats/shorts.webp\" alt=\"أطقم ستان جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>أطقم ستان</b><small>176 موديل</small></span></a><a class=\"tile\" data-tile=\"lingerie\" href=\"lingerie.html\"><img src=\"img/cats/lingerie.webp\" alt=\"لانجري جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>لانجري</b><small>64 موديل</small></span></a><a class=\"tile\" data-tile=\"socks\" href=\"socks.html\"><img src=\"img/cats/socks.webp\" alt=\"جوارب جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>جوارب</b><small>48 موديل</small></span></a><a class=\"tile\" data-tile=\"women_underwear\" href=\"women_underwear.html\"><img src=\"img/cats/women_underwear.webp\" alt=\"داخلي نسائي جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>داخلي نسائي</b><small>220 موديل</small></span></a><a class=\"tile\" data-tile=\"men_underwear\" href=\"men_underwear.html\"><img src=\"img/cats/men_underwear.webp\" alt=\"داخلي رجالي جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>داخلي رجالي</b><small>113 موديل</small></span></a><a class=\"tile\" data-tile=\"kids\" href=\"kids.html\"><img src=\"img/cats/kids.webp\" alt=\"أطفال جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>أطفال</b><small>2 موديل</small></span></a><a class=\"tile\" data-tile=\"broken_series\" href=\"broken_series.html\"><img src=\"img/cats/broken_series.webp\" alt=\"سيريات مكسورة جملة من تركيا\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>سيريات مكسورة</b><small>138 موديل</small></span></a><a class=\"tile\" data-tile=\"wa\" href=\"https://wa.me/905334491040?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20Dressingo%D8%8C%20%D8%A3%D9%86%D8%A7%20%D8%B5%D8%A7%D8%AD%D8%A8%20%D9%85%D8%AD%D9%84%20%D9%88%D8%A8%D8%AF%D9%8A%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D9%84%D9%88%D8%AC%20%D9%88%D8%A7%D9%84%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1%20%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9.\" target=\"_blank\" rel=\"noopener\"><img src=\"img/cats/wa.webp\" alt=\"\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>حابب تسأل عن موديل؟</b><small>راسلنا عالواتساب</small></span></a></div>", "cats_section_en": "<section class=\"cats\" id=\"cats\" aria-labelledby=\"cats-h\">\n <h2 id=\"cats-h\">Sections</h2>\n <p class=\"muted\">Choose a section and browse every model with its code.</p>\n <div class=\"tiles\"><a class=\"tile\" data-tile=\"women\" href=\"women.html\"><img src=\"../img/cats/women.webp\" alt=\"Women's pyjamas & homewear — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Women's pyjamas &amp; homewear</b><small>217 models</small></span></a><a class=\"tile\" data-tile=\"men\" href=\"men.html\"><img src=\"../img/cats/men.webp\" alt=\"Men's pyjamas & sets — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Men's pyjamas &amp; sets</b><small>78 models</small></span></a><a class=\"tile\" data-tile=\"modest\" href=\"modest.html\"><img src=\"../img/cats/modest.webp\" alt=\"Women's sets & dresses — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Women's sets &amp; dresses</b><small>63 models</small></span></a><a class=\"tile\" data-tile=\"sets\" href=\"sets.html\"><img src=\"../img/cats/sets.webp\" alt=\"Satin sleep sets & robes — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Satin sleep sets &amp; robes</b><small>68 models</small></span></a><a class=\"tile\" data-tile=\"shorts\" href=\"shorts.html\"><img src=\"../img/cats/shorts.webp\" alt=\"Satin sets — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Satin sets</b><small>176 models</small></span></a><a class=\"tile\" data-tile=\"lingerie\" href=\"lingerie.html\"><img src=\"../img/cats/lingerie.webp\" alt=\"Lingerie — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Lingerie</b><small>64 models</small></span></a><a class=\"tile\" data-tile=\"socks\" href=\"socks.html\"><img src=\"../img/cats/socks.webp\" alt=\"Socks — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Socks</b><small>48 models</small></span></a><a class=\"tile\" data-tile=\"women_underwear\" href=\"women_underwear.html\"><img src=\"../img/cats/women_underwear.webp\" alt=\"Women's underwear — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Women's underwear</b><small>220 models</small></span></a><a class=\"tile\" data-tile=\"men_underwear\" href=\"men_underwear.html\"><img src=\"../img/cats/men_underwear.webp\" alt=\"Men's underwear — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Men's underwear</b><small>113 models</small></span></a><a class=\"tile\" data-tile=\"kids\" href=\"kids.html\"><img src=\"../img/cats/kids.webp\" alt=\"Kids — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Kids</b><small>2 models</small></span></a><a class=\"tile\" data-tile=\"broken_series\" href=\"broken_series.html\"><img src=\"../img/cats/broken_series.webp\" alt=\"Outlet & broken series — wholesale from Türkiye\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Outlet &amp; broken series</b><small>138 models</small></span></a><a class=\"tile\" data-tile=\"wa\" href=\"https://wa.me/905334491040?text=Hello%20Dressingo%2C%20I%27m%20a%20shop%20owner%20and%20I%27d%20like%20the%20catalogue%20and%20wholesale%20prices.\" target=\"_blank\" rel=\"noopener\"><img src=\"../img/cats/wa.webp\" alt=\"\" width=\"450\" height=\"352\" loading=\"lazy\" decoding=\"async\"><span class=\"tile-t\"><b>Want to ask about a model?</b><small>Message us on WhatsApp</small></span></a></div>\n</section>", "inline_en": "<script>\n(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var ts=document.querySelectorAll('#cats .tiles .tile[data-tile]');for(var i=0;i<ts.length;i++){var k=ts[i].getAttribute('data-tile'),n=0;for(var j=0;j<d.models.length;j++){var m=d.models[j];if(!m.off&&m.cat===k)n++;}var sm=ts[i].querySelector('small');if(sm)sm.textContent=n+' models';}}).catch(function(){});}catch(e){}})();\n</script>", "css_block": "/* ---------- v21 (20 Dec 2026): category tiles v3 A — vivid scene cards, 3 columns on cream ---------- */\n.cats .tiles{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:22px}\n.cats .tiles .tile{background:#fff;border:1px solid var(--line);border-radius:15px;aspect-ratio:auto;height:auto;padding:0;overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--sh1);color:var(--ink);isolation:auto;text-decoration:none}\n.cats .tiles .tile:hover{border-color:var(--gd);box-shadow:var(--sh2)}\n.cats .tiles .tile img{position:static;top:auto;right:auto;bottom:auto;left:auto;width:100%;height:auto;aspect-ratio:450/352;object-fit:cover;object-position:center;background:#f6e7dc;border:0;transition:none;display:block}\n.cats .tiles .tile:hover img{transform:none}\n.cats .tiles .tile-t{position:static;inset:auto;flex:1;padding:9px 7px 10px;background:#fff;display:flex;flex-direction:column;align-items:center;text-align:center;gap:0}\n.cats .tiles .tile-t b{font-size:clamp(11.5px,3.15vw,13.5px);color:var(--ink);font-weight:800;line-height:1.36}\n.cats .tiles .tile-t small{color:var(--gd-ink);font-weight:800;font-size:clamp(10.6px,2.9vw,12.4px);line-height:1.4;margin-top:auto;padding-top:4px}\n@media (min-width:640px){\n .cats .tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:24px}\n .cats .tiles .tile-t{padding:11px 10px 12px}\n .cats .tiles .tile-t b{font-size:14.5px}\n .cats .tiles .tile-t small{font-size:12.5px}\n}\n@media (min-width:980px){\n .cats .tiles{gap:18px}\n .cats .tiles .tile-t b{font-size:15.5px}\n .cats .tiles .tile-t small{font-size:13px}\n}\n", "script_old1": " var tiles=document.querySelectorAll(\".tiles .tile\");\n tiles.forEach(function(t){var k=(t.getAttribute(\"href\")||\"\").replace(\".html\",\"\");if(k===\"kids\"){t.remove();return}var ms=vis.filter(function(m){return m.cat===k});var sm=t.querySelector(\"small\");if(sm)sm.textContent=ms.length+\" موديل\";var im=t.querySelector(\"img\");if(im&&ms[0]&&ms[0].img)im.src=ms[0].img[0]});", "script_new1": " /* v21: category tiles are scene cards (img/cats/*.webp) — only refresh the live model count under each */\n var tiles=document.querySelectorAll(\".tiles .tile[data-tile]\");\n tiles.forEach(function(t){var k=t.getAttribute(\"data-tile\");if(!k)return;var ms=vis.filter(function(m){return m.cat===k});var sm=t.querySelector(\"small\");if(sm)sm.textContent=ms.length+\" موديل\"});", "script_old2": "/* v15: the kids section (2 models) stays reachable by its link, but the home page no longer advertises it. */\ntry{document.querySelectorAll('.tiles .tile[href=\"kids.html\"]').forEach(function(t){t.remove()})}catch(e){}", "script_new2": "/* v21: the kids section is one of the 12 home scene cards — no longer removed from the home page. */", "cat_imgs": ["women", "men", "modest", "sets", "shorts", "lingerie", "socks", "women_underwear", "men_underwear", "kids", "broken_series", "wa"]}''')
KEYS = P['cat_imgs']

# ---------- 1) Arabic home ----------
s0 = load('index.html'); s = s0
i = s.find('<section class="cats" id="cats"')
assert i > 0, 'AR cats section not found'
j = s.find('</section>', i)
assert j > i, 'AR cats section close not found'
sec = s[i:j]
a = sec.find('<div class="tiles">')
assert a > 0, 'AR tiles div not found'
b = sec.find('</div>', a) + len('</div>')
sec2 = sec[:a] + P['tiles_ar'] + sec[b:]
s = s[:i] + sec2 + s[j:]
s = s.replace('styles.css?v=13', 'styles.css?v=14').replace('script.js?v=16', 'script.js?v=17')
save('index.html', s, s0)

# ---------- 2) English home ----------
s0 = load('en/index.html'); s = s0
m = re.search(r'<section class="(?:wrap|cats)" id="cats"[\s\S]*?</section>', s)
assert m, 'EN cats section not found'
s = s[:m.start()] + P['cats_section_en'] + s[m.end():]
s = s.replace('../styles.css?v=13', '../styles.css?v=14')
if 'cats-tiles-count' not in s:
    inline = P['inline_en'].replace('<script>', '<script id="cats-tiles-count">', 1)
    assert '</body>' in s
    s = s.replace('</body>', inline + '\n</body>', 1)
save('en/index.html', s, s0)

# ---------- 3) styles.css ----------
s0 = load('styles.css'); s = s0
if '/* ---------- v21 (20 Dec 2026): category tiles' not in s:
    s = s.rstrip('\n') + '\n' + P['css_block'].rstrip('\n') + '\n'
save('styles.css', s, s0)

# ---------- 4) script.js ----------
s0 = load('script.js'); s = s0
if P['script_new1'] not in s:
    assert P['script_old1'] in s, 'script.js old tile loop not found'
    s = s.replace(P['script_old1'], P['script_new1'])
if P['script_new2'] not in s:
    assert P['script_old2'] in s, 'script.js kids removal not found'
    s = s.replace(P['script_old2'], P['script_new2'])
save('script.js', s, s0)

# ---------- 5) sw.js ----------
s0 = load('sw.js'); s = s0
s = s.replace("var V = 'dg-v16'", "var V = 'dg-v17'")
s = s.replace("'./styles.css?v=13'", "'./styles.css?v=13'".replace('v=13', 'v=14'))
s = s.replace("'./script.js?v=16'", "'./script.js?v=16'".replace('v=16', 'v=17'))
if './img/cats/women.webp' not in s:
    anchor = "  './img/pwa-192.png', './img/pwa-512.png', './img/logo-mark.svg',\n"
    assert anchor in s, 'sw.js CORE anchor not found'
    add = ''.join("  './img/cats/%s.webp',\n" % k for k in KEYS)
    s = s.replace(anchor, anchor + add, 1)
save('sw.js', s, s0)

# ---------- 6) verify ----------
err = []
for k in KEYS:
    f = 'img/cats/%s.webp' % k
    if not (os.path.exists(f) and os.path.getsize(f) > 500):
        err.append('missing image ' + f)
ar = load('index.html')
sec = ar[ar.find('<section class="cats" id="cats"'):]
sec = sec[:sec.find('</section>')]
if sec.count('data-tile=') != 12: err.append('AR tiles != 12 (%d)' % sec.count('data-tile='))
if 'styles.css?v=14' not in ar: err.append('AR styles v14 missing')
if 'script.js?v=17' not in ar: err.append('AR script v17 missing')
if '<img src="img/p/"' in sec: err.append('AR old product img still in tiles')
en = load('en/index.html')
esec = re.search(r'<section class="cats" id="cats"[\s\S]*?</section>', en)
if not esec: err.append('EN cats section missing')
else:
    if esec.group(0).count('data-tile=') != 12: err.append('EN tiles != 12')
    if '../img/cats/women.webp' not in esec.group(0): err.append('EN cat image missing')
if '../styles.css?v=14' not in en: err.append('EN styles v14 missing')
sw = load('sw.js')
if "var V = 'dg-v17'" not in sw: err.append('sw V not dg-v17')
if './styles.css?v=14' not in sw: err.append('sw styles v14 missing')
if './script.js?v=17' not in sw: err.append('sw script v17 missing')
js = load('script.js')
if 'data-tile' not in js or '.tiles .tile[href="kids.html"]' in js: err.append('script.js tile logic not patched')
if err:
    print('ERRORS:', err); sys.exit(1)
print('OK: 12 AR tiles, 12 EN tiles, CSS v21, script v17, sw dg-v17, images present')
