# -*- coding: utf-8 -*-
"""v25 (21 Dec 2026): winter heading copy without repeating الشتاء, product-card header layout
(code + factory chip + heart on one row, title under), «قطيفة فرنسية» fabric wording, cache bump."""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def rd(p):
    return open(os.path.join(ROOT, p), encoding='utf-8').read()

def wr(p, s):
    open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)

# 1) home heading + the winter cards' line (no repeated الشتاء)
p = 'index.html'
s = rd(p)
n1 = s.count('موسم الشتاء هلق')
s = s.replace('موسم الشتاء هلق', 'موسم الشتاء')
n2 = s.count('تشكيلة الشتاء الجديدة')
s = s.replace('تشكيلة الشتاء الجديدة', 'تشكيلة جديدة')
wr(p, s)
print('index heading/line replaced:', n1, n2)

# 2) data/site.json feat_title (script reads it over the heading)
p = 'data/site.json'
s = rd(p)
d = json.loads(s)
d['feat_title'] = 'موسم الشتاء'
wr(p, json.dumps(d, ensure_ascii=False, indent=1) + '\n')

# 3) fabric «قطيفة جانجان» -> «قطيفة فرنسية» in catalog.json
p = 'data/catalog.json'
s = rd(p)
nc = s.count('قطيفة جانجان')
s = s.replace('قطيفة جانجان', 'قطيفة فرنسية')
wr(p, s)
print('catalog fabric replaced:', nc)

# 4) every HTML page carrying the old fabric wording (model 1740-2 and any other)
html_n = 0
for root, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules')]
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        t = open(fp, encoding='utf-8').read()
        if 'قطيفة جانجان' in t:
            t = t.replace('قطيفة جانجان', 'قطيفة فرنسية')
            open(fp, 'w', encoding='utf-8').write(t)
            html_n += 1
print('html files fabric fixed:', html_n)

# 5) EN fabric map: drop the old term key (now «قطيفة فرنسية» -> French velour)
p = 'en.js'
s = rd(p)
old = '"قطيفة جانجان": "Patterned velour", '
if old in s:
    s = s.replace(old, '')
    wr(p, s)
    print('en.js old fabric key removed')
else:
    print('en.js old fabric key already absent')

# 6) script.js: remove the auto-correct that turned «الشتاء» into «الشتاءء»
p = 'script.js'
s = rd(p)
old = ' if(s.feat_title)s.feat_title=String(s.feat_title).replace("الشتا","الشتاء");\n'
if old in s:
    s = s.replace(old, '')
    wr(p, s)
    print('script.js feat_title replace removed')
else:
    print('script.js feat_title replace already absent')

# 7) styles.css: v25 card header block (appended once)
p = 'styles.css'
s = rd(p)
marker = '/* ---------- v25 (21 Dec 2026): card header'
if marker not in s:
    block = """
/* ---------- v25 (21 Dec 2026): card header — code + factory chip + heart on one row, title under ---------- */
.card .code{flex-wrap:nowrap;align-items:center;gap:5px;min-height:32px}
.card .code>a{flex:0 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}
.card .code b{font-size:16px}
.card .code .gchip{flex:0 1 auto;min-width:0;font-size:11px;padding:1px 6px;line-height:1.5}
.card .code .fav-btn{flex:none;margin-inline-start:auto;width:30px;height:30px;min-width:30px;min-height:30px}
.card .code .fav-btn svg{width:15px;height:15px}
@media (max-width:639px){
 .card .code{gap:3px;min-height:30px}
 .card .code>a{font-size:10.5px}
 .card .code b{font-size:15.5px}
 .card .code .gchip{font-size:10px;padding:1px 4px}
 .card .code .fav-btn{width:26px;height:26px;min-width:26px;min-height:26px}
 .card .code .fav-btn svg{width:14px;height:14px}
}
"""
    wr(p, s.rstrip('\n') + '\n' + block)
    print('styles.css v25 block appended')
else:
    print('styles.css v25 block already present')

# 8) sw.js cache version + core asset versions
p = 'sw.js'
s = rd(p)
s = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v26';", s)
s = s.replace("'./styles.css?v=18'", "'./styles.css?v=19'").replace("'./script.js?v=21'", "'./script.js?v=22'")
s = s.replace("'./en.js?v=4'", "'./en.js?v=5'")
wr(p, s)

# 9) bump asset query versions in every HTML page + the EN page generator
bumped = 0
for root, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules')]
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        t0 = open(fp, encoding='utf-8').read()
        t = re.sub(r'styles\.css\?v=\d+', 'styles.css?v=19', t0)
        t = re.sub(r'script\.js\?v=\d+', 'script.js?v=22', t)
        t = re.sub(r'(?<!lang-)en\.js\?v=\d+', 'en.js?v=5', t)
        if t != t0:
            open(fp, 'w', encoding='utf-8').write(t)
            bumped += 1
print('html files version-bumped:', bumped)

gp = os.path.join(ROOT, 'tools', 'gen_en_pages.py')
if os.path.exists(gp):
    g = open(gp, encoding='utf-8').read()
    g2 = re.sub(r'styles\.css\?v=\d+', 'styles.css?v=19', g)
    g2 = re.sub(r'(?<!lang-)en\.js\?v=\d+', 'en.js?v=5', g2)
    if g2 != g:
        open(gp, 'w', encoding='utf-8').write(g2)
        print('gen_en_pages.py versions bumped')

print('v25 patch done')
