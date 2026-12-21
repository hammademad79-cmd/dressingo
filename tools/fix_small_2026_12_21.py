# -*- coding: utf-8 -*-
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
log = []

# 1) sitemap generator: no duplicate shipping.html, no en/cart.html; track.js v5
p = 'tools/generate_model_pages.py'
s = open(p, encoding='utf-8').read(); o = s
s = re.sub(r'for tp in \[([^\]]*)\]:', lambda m: 'for tp in [' + ', '.join(x.strip() for x in m.group(1).split(',') if 'shipping.html' not in x) + ']:', s, count=1)
s = re.sub(r'for ep in \[([^\]]*)\]:', lambda m: 'for ep in [' + ', '.join(x.strip() for x in m.group(1).split(',') if x.strip() != '"cart"') + ']:', s, count=1)
s = s.replace('track.js?v=4', 'track.js?v=5')
open(p, 'w', encoding='utf-8').write(s)
log.append('generator changed: %s' % (s != o))

# 2) track.js: never show the «مصنع —» chip; label unknown group by its code
p = 'track.js'
s = open(p, encoding='utf-8').read(); o = s
s = s.replace('function label(k){var n=gnum(k);return n?("مصنع "+n):"مصنع —"}',
              'function label(k){var n=gnum(k);if(n)return "مصنع "+n;var c=String(k||"");return c.indexOf("x:")===0?("كود "+c.slice(2)):"مجموعة"}')
s = s.replace('var k=gKey((sp.textContent||"").trim(),"");var el=',
              'var k=gKey((sp.textContent||"").trim(),"");if(!gnum(k))return;var el=')
open(p, 'w', encoding='utf-8').write(s)
log.append('track.js changed: %s' % (s != o))

# 3) all html: track.js v4 -> v5
n = 0
for root, dirs, files in os.walk('.'):
    if '.git' in root:
        continue
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        try:
            s = open(fp, encoding='utf-8').read()
        except Exception:
            continue
        if 'track.js?v=4' in s:
            open(fp, 'w', encoding='utf-8').write(s.replace('track.js?v=4', 'track.js?v=5'))
            n += 1
log.append('html files bumped: %d' % n)

# 4) sw.js: cache dg-v20 + track.js v5
p = 'sw.js'
s = open(p, encoding='utf-8').read(); o = s
s = re.sub(r"var V = '[^']+'", "var V = 'dg-v20'", s, count=1)
s = s.replace("./track.js?v=4", "./track.js?v=5")
open(p, 'w', encoding='utf-8').write(s)
log.append('sw changed: %s' % (s != o))

# 5) index.html: remove the FAQ entry about «مصنع —» (no longer shown)
p = 'index.html'
s = open(p, encoding='utf-8').read(); o = s
pat = re.compile(r'\{"@type":"Question","name":"ليش مكتوب «مصنع —» على بعض الموديلات؟","acceptedAnswer":\{"@type":"Answer","text":"[^"]*"\}\},?')
s, k = pat.subn('', s)
nl = 0
lines = s.splitlines(True)
keep = [l for l in lines if not ('ليش مكتوب «مصنع —»' in l and len(l) < 1200)]
nl = len(lines) - len(keep)
s = ''.join(keep)
open(p, 'w', encoding='utf-8').write(s)
log.append('index FAQ removed json=%d lines=%d' % (k, nl))

print('\n'.join(log))
