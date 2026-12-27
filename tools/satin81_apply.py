#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تبديل صور الستان الـ81 (الدفعة الأولى) + تنظيف FITP + رفع الكاش dg-v70."""
import os, re, json, glob, subprocess, zipfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ZIP_ID = "12zG9r2bx15derZmNDpjqktV00gZMZq8H"

os.makedirs('/tmp/satin', exist_ok=True)
zp = '/tmp/satin/satin81.zip'
r = subprocess.run(['gdown', ZIP_ID, '-O', zp], capture_output=True, text=True)
print('gdown rc', r.returncode, (r.stderr or r.stdout)[-200:])
if r.returncode != 0 or not os.path.exists(zp):
    raise SystemExit('drive download failed')
with zipfile.ZipFile(zp) as z:
    z.extractall('/tmp/satin/img')
imgs = glob.glob('/tmp/satin/img/**/*.webp', recursive=True) or glob.glob('/tmp/satin/img/*.webp')
print('extracted', len(imgs))
n = 0
for p in imgs:
    name = os.path.basename(p)
    dst = os.path.join('img/p', name)
    if os.path.exists(dst):
        shutil.copyfile(p, dst); n += 1
    else:
        print('skip (no such site image):', name)
print('replaced', n)

# remove these images from FITP in script.js (new crops are already centred)
js = open('script.js', encoding='utf-8').read()
m = re.search(r'var FITP=(\{.*?\});', js, re.S)
if m:
    try:
        fitp = json.loads(m.group(1))
        before = len(fitp)
        for p in imgs:
            key = 'img/p/' + os.path.basename(p)
            fitp.pop(key, None)
        new = 'var FITP=' + json.dumps(fitp, ensure_ascii=False, separators=(',', ':')) + ';'
        js = js[:m.start()] + new + js[m.end():]
        open('script.js', 'w', encoding='utf-8').write(js)
        print('FITP', before, '->', len(fitp))
    except Exception as e:
        print('FITP parse error', e)

# bump script cache in html files and sw.js; bump sw version
for f in glob.glob('*.html') + glob.glob('en/*.html') + glob.glob('blog/*.html'):
    try:
        s = open(f, encoding='utf-8').read()
        s2 = s.replace('script.js?v=39', 'script.js?v=40')
        if s2 != s:
            open(f, 'w', encoding='utf-8').write(s2)
    except Exception:
        pass
sw = open('sw.js', encoding='utf-8').read()
sw = sw.replace('./script.js?v=39', './script.js?v=40')
mm = re.search(r"var V = 'dg-v(\d+)';", sw)
if mm:
    sw = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v%d';" % (int(mm.group(1)) + 1), sw, count=1)
open('sw.js', 'w', encoding='utf-8').write(sw)
print('sw updated')
