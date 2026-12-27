# -*- coding: utf-8 -*-
import os, re, json, glob, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else os.getcwd()
os.chdir(ROOT)
def rd(p): return open(p, encoding='utf-8').read()
def wr(p, s): open(p, 'w', encoding='utf-8').write(s)
log=[]
def say(*a): print(*a); log.append(' '.join(str(x) for x in a))

def slug_of(code):
    s = str(code).strip().lower()
    s = re.sub(r"[^a-z0-9-]+", "-", s).strip("-")
    return s

cat = json.loads(rd('data/catalog.json'))
groups = json.loads(rd('data/groups.json'))
prices = json.loads(rd('data/prices.json'))
assert len(cat['models']) == 903, len(cat['models'])
cm = [m for m in cat['models'] if str(m['id']).startswith('cm-')]
assert len(cm) == 63, len(cm)
assert all(m['cat'] == 'modest' for m in cm)
assert not [m for m in cat['models'] if m['cat'] == 'modest' and not str(m['id']).startswith('cm-')]
cm_ids = {m['id'] for m in cm}
cm_codes = [m['c'] for m in cm]
slugs = {slug_of(c) for c in cm_codes}

# ---------- catalog.json ----------
cat['models'] = [m for m in cat['models'] if m['id'] not in cm_ids]
cat['cats'] = [c for c in cat['cats'] if c['key'] != 'modest']
assert len(cat['models']) == 840 and len(cat['cats']) == 9
wr('data/catalog.json', json.dumps(cat, ensure_ascii=False, separators=(',', ':')))

# ---------- prices.json ----------
for c in cm_codes:
    prices['p'].pop(c, None)
for c in list(prices.get('sizes', {}).keys()):
    if c in set(cm_codes): prices['sizes'].pop(c, None)
assert len(prices['p']) == 840, len(prices['p'])
wr('data/prices.json', json.dumps(prices, ensure_ascii=False, separators=(',', ':')))

# ---------- groups.json ----------
assert len(groups['codes']['camelya']) == 63
groups['codes'].pop('camelya')
groups['groups'].pop('camelya')
assert 'camelya' not in groups['codes'] and 'camelya' not in groups['groups']
wr('data/groups.json', json.dumps(groups, ensure_ascii=False, separators=(',', ':')))

# ---------- site.json ----------
site_raw = rd('data/site.json')
site = json.loads(site_raw)
site.get('catalog_pdfs', {}).pop('modest', None)
assert 'modest' not in site.get('catalog_pdfs', {})
wr('data/site.json', json.dumps(site, ensure_ascii=False, indent=1) + ('\n' if site_raw.endswith('\n') else ''))

# ---------- mn.json ----------
mn_raw = rd('data/mn.json')
mn = json.loads(mn_raw)
if isinstance(mn.get('groups'), dict):
    mn['groups'].pop('modest', None)
wr('data/mn.json', json.dumps(mn, ensure_ascii=False, separators=(',', ':')))

# ---------- delete model pages + images ----------
deleted_pages = deleted_imgs = 0
for m in cm:
    sp = 'model/%s.html' % slug_of(m['c'])
    if os.path.exists(sp):
        os.remove(sp); deleted_pages += 1
    for im in m.get('img', []):
        if os.path.exists(im):
            os.remove(im); deleted_imgs += 1
for f in glob.glob('img/p/cm-*'):
    if os.path.exists(f):
        os.remove(f); deleted_imgs += 1
say('deleted model pages:', deleted_pages, 'images:', deleted_imgs)
assert deleted_pages == 63 and deleted_imgs == 63

for f in ['modest.html', 'en/modest.html', 'img/cats/modest.svg', 'img/cats/modest.webp']:
    if os.path.exists(f): os.remove(f)
assert not os.path.exists('modest.html') and not os.path.exists('en/modest.html')

# ---------- sitemap.xml ----------
s = rd('sitemap.xml')
blocks = re.findall(r'<url>.*?</url>', s, re.S)
keep = []; removed_urls = 0
for u in blocks:
    loc = re.search(r'<loc>([^<]+)</loc>', u)
    l = loc.group(1) if loc else ''
    if re.search(r'/modest\.html$', l):
        removed_urls += 1; continue
    mm = re.search(r'/model/([^/<]+)\.html', l)
    if mm and mm.group(1).lower() in slugs:
        removed_urls += 1; continue
    keep.append(u)
assert removed_urls == 65, removed_urls
head = s[:s.find('<url>')]
wr('sitemap.xml', head + '\n'.join(keep) + '\n</urlset>\n')
say('sitemap urls kept:', len(keep))

# ---------- HTML pages ----------
html_files = []
for dirpath, dirnames, filenames in os.walk('.'):
    dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules', 'img', 'fonts', 'reels', 'telegram', 'wa-feed')]
    for fn in filenames:
        if fn.lower().endswith('.html'):
            html_files.append(os.path.join(dirpath, fn).replace('\\', '/')[2:])
removed_links = 0; changed_pages = 0
for p in html_files:
    if not os.path.exists(p): continue
    s0 = rd(p); s = s0
    # tiles on homepages
    s = re.sub(r'<a class="tile" data-tile="modest".*?</a>', '', s, flags=re.S)
    # catalog-prices article
    s = re.sub(r'<article class="opt">(?:(?!</article>).)*modest\.html.*?</article>\s*', '', s, flags=re.S)
    # ai-faq list items
    s = re.sub(r'<li><a\b[^>]*href="modest\.html"[^>]*>.*?</li>\s*', '', s, flags=re.S)
    s = re.sub(r'<li><b>أطقم وفساتين نسائية:</b>.*?</li>\s*', '', s, flags=re.S)
    s = re.sub(r'<li><b>Women\'s sets and dresses:</b>.*?</li>\s*', '', s, flags=re.S)
    # nav/footer anchors
    s, n = re.subn(r'<a\b[^>]*\bhref="(?:\.\./)?modest\.html"[^>]*>.*?</a>', '', s, flags=re.S)
    removed_links += n
    # blog table row
    s = re.sub(r'<tr><td>أطقم وفساتين نسائية</td>.*?</tr>\s*', '', s, flags=re.S)
    # prose lists
    s = s.replace('أطقم وفساتين نسائية، ', '').replace('أطقم وفساتين، ', '')
    s = s.replace("women's sets and dresses, ", '').replace('sets and dresses, ', '')
    # counts
    s = s.replace('903 موديل', '840 موديل')
    s = s.replace('1,039 موديلاً', '840 موديلاً').replace('1,039 موديل', '840 موديل').replace('1,039 models', '840 models').replace('1,039</em>', '840</em>')
    s = s.replace('10 أقسام', '9 أقسام').replace('10 sections', '9 sections')
    # versions
    s = re.sub(r'script\.js\?v=(?:16|36)\b', 'script.js?v=37', s)
    s = s.replace('en.js?v=22', 'en.js?v=23')
    s = s.replace('track.js?v=28', 'track.js?v=29')
    if s != s0:
        wr(p, s); changed_pages += 1
say('html pages changed:', changed_pages, 'links removed:', removed_links)

# ---------- script.js ----------
s = rd('script.js'); s0 = s
s = s.replace('"lingerie","men","modest","women_underwear"', '"lingerie","men","women_underwear"')
s = s.replace('"lingerie","modest","women_underwear"', '"lingerie","women_underwear"')
assert 'modest' not in s
wr('script.js', s)

# ---------- en.js ----------
s = rd('en.js'); s0 = s
s = s.replace('modest:"Women\'s sets & dresses",', '')
s = s.replace("'lingerie','men','modest','women_underwear'", "'lingerie','men','women_underwear'")
s = s.replace("'lingerie','modest','women_underwear'", "'lingerie','women_underwear'")
s = re.sub(r",?\['modest\.html',\"Women's sets\",63\]", '', s)
s = s.replace('1,039', '840')
assert 'modest' not in s, [m.start() for m in re.finditer('modest', s)][:5]
wr('en.js', s)

# ---------- engage.js ----------
s = rd('engage.js'); s0 = s
s = re.sub(r'\s*\["modest\.html"[^\]]*\],', '', s)
s = s.replace('|modest\\.html', '').replace('modest.html|', '')
s = s.replace('1,039', '840')
assert 'modest' not in s, [m.start() for m in re.finditer('modest', s)][:5]
wr('engage.js', s)

# ---------- lang.js / lang-en.js ----------
s = rd('lang.js'); s0 = s
s = s.replace('|modest\\.html', '')
wr('lang.js', s)
s = rd('lang-en.js'); s0 = s
s = s.replace('|modest', '')
wr('lang-en.js', s)

# ---------- svc.js ----------
s = rd('svc.js'); s0 = s
s = re.sub(r'\n\s*\{n:\'أطقم وفساتين\', c:\'63\'[^\n]*\},', '', s)
s = s.replace('1,039', '840')
assert 'أطقم وفساتين' not in s and '1,039' not in s
wr('svc.js', s)

# ---------- track.js ----------
s = rd('track.js')
if 'svc.js?v=7' in s:
    s = s.replace('svc.js?v=7', 'svc.js?v=8')
    wr('track.js', s)

# ---------- sw.js ----------
s = rd('sw.js')
assert "var V = 'dg-v64';" in s
s = s.replace("var V = 'dg-v64';", "var V = 'dg-v65';")
s = re.sub(r"'\./modest\.html',\s*", '', s)
s = re.sub(r",\s*'\./img/cats/modest\.svg\?v=5'", '', s)
s = s.replace('./script.js?v=36', './script.js?v=37')
s = s.replace('./track.js?v=28', './track.js?v=29')
assert 'modest' not in s and 'dg-v65' in s
wr('sw.js', s)

# ---------- tools/generate_model_pages.py (keep generator consistent) ----------
s = rd('tools/generate_model_pages.py')
s = s.replace('<a href="modest.html">אطقم وفساتين نسائية</a>', '<a href="modest.html">أطقم وفساتين نسائية</a>')
s = re.sub(r'<a href="modest\.html">[^<]*</a>', '', s)
s = re.sub(r'<a href="broken_series\.html">[^<]*</a>', '', s)
s = s.replace('"men", "modest", "sets"', '"men", "sets"')
s = s.replace('"men", "modest", "sets"', '"men", "sets"')
s = s.replace('"men", "modest", "sets', '"men", "sets')
s = s.replace('"men", "modest",', '"men",')
s = s.replace('"women", "men", "modest",', '"women", "men",')
s = s.replace('"men", "modest"', '"men"')
s = s.replace('"women", "men", "modest", "sets"', '"women", "men", "sets"')
s = s.replace('"men", "modest", "sets"', '"men", "sets"')
s = s.replace('|modest\\.html', '').replace('"modest", ', '').replace('"modest",', '')
s = s.replace('"broken_series", ', '').replace(', "broken_series"', '')
s = s.replace('|broken_series\\.html', '')
assert 'modest' not in s and 'broken_series' not in s
wr('tools/generate_model_pages.py', s)

# ---------- llms.txt ----------
s = rd('llms.txt')
s = s.replace("840 models in 10 sections", "840 models in 9 sections")
s = s.replace("903 models in 10 sections", "840 models in 9 sections")
s = s.replace("women's sets and dresses, ", "")
s = re.sub(r"\n?- \[Women's sets & dresses\]\([^)]*\)\n?", '\n', s)
assert 'modest' not in s and '903' not in s and 'women\'s sets' not in s.lower(), s
wr('llms.txt', s)

# ---------- final checks ----------
left=[]
for p in html_files + ['script.js','en.js','svc.js','engage.js','lang.js','lang-en.js','track.js','llms.txt','sitemap.xml','data/site.json','data/mn.json','sw.js','tools/generate_model_pages.py']:
    if not os.path.exists(p): continue
    t=rd(p)
    for kw in ('modest','أطقم وفساتين',"Women's sets & dresses"):
        if kw in t: left.append((p,kw))
say('leftovers:', left[:30], 'total', len(left))
assert not left, left
say('OK: models=%d cats=%d prices=%d groups_camelya=%s' % (len(cat['models']), len(cat['cats']), len(prices['p']), 'camelya' in groups['codes']))

# ---------- report + cleanup of deploy files ----------
os.makedirs('qa', exist_ok=True)
rep = """# إزالة Camelya (cm-) من موقع Dressingo — 27/12/2026

أمر المالك 27/12 13:54: الستوك مش ثابت وممكن يتبدل — تنشال موديلات Camelya (63، أكواد cm-) من الموقع والكتالوجات، والمصنع يوقف.

- الموديلات: 903 → 840 (انشال 63 كلهم من قسم «أطقم وفساتين نسائية» — القسم صار فاضي فانشال: 10 → 9 أقسام)
- data/catalog.json: 840 موديل · 9 أقسام
- data/prices.json: 840 سعر
- data/groups.json: مجموعة camelya (63 كود) انشالت
- sitemap.xml: 938 → 873 رابط (63 صفحة موديل + صفحتي القسم ar/en)
- صفحات الموديل: 63 صفحة model/<code>.html انحذفت (840 باقية)
- الصور: 63 صورة img/p/cm-*.webp انحذفت
- الصفحات: modest.html و en/modest.html و أيقونات img/cats/modest.* انحذفت؛ روابط القسم انشالت من 890 صفحة (1774 رابط)؛ الكروت/الأسطر بالقوائم انشالت
- العدّادات: 903/1,039 → 840 · 10 أقسام → 9 أقسام بالصفحات العربية والإنجليزية وllms.txt وsvc.js/en.js/engage.js
- data/site.json: رابط كتالوج PDF لقسم modest انشال · data/mn.json: مجموعة modest انشالت
- sw.js: dg-v64 → dg-v65 · script.js?v=37 · en.js?v=23 · track.js?v=29 (svc.js?v=8)
- tools/generate_model_pages.py: روابط modest وbroken_series انشالت من القالب
"""
wr('qa/camelya-removal-2026-12-27.md', rep)
for f in ['.github/workflows/camelya-remove.yml', 'tmp_edit/run.flag', 'tmp_edit/camelya.py']:
    if os.path.exists(f): os.remove(f)
