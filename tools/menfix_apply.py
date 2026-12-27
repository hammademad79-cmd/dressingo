#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تبديل صور الرجالي الـ11 الجدد (Pijamoni) بنسخ نظيفة + رفع كاش sw.js لـdg-v69."""
import os, re, glob, subprocess, zipfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ZIP_ID = "1IylbdbzD3W197Xhs8tYWePt2GX5Lvdlo"
NEED = ['m-6100-20-0.webp','m-6260-3-0.webp','m-6727-1-0.webp','m-6727-2-0.webp','m-6727-3-0.webp','m-6727-4-0.webp','m-6727-5-0.webp','m-6727-6-0.webp','m-6727-7-0.webp','m-6727-8-0.webp','m-6837-1-0.webp']

os.makedirs('/tmp/menfix', exist_ok=True)
zp = '/tmp/menfix/men.zip'
r = subprocess.run(['gdown', ZIP_ID, '-O', zp], capture_output=True, text=True)
print('gdown rc', r.returncode, (r.stderr or r.stdout)[-200:])
if r.returncode != 0 or not os.path.exists(zp):
    raise SystemExit('drive download failed')
with zipfile.ZipFile(zp) as z:
    z.extractall('/tmp/menfix/img')
imgs = glob.glob('/tmp/menfix/img/*.webp')
print('extracted', len(imgs))
names = {os.path.basename(p) for p in imgs}
missing = [n for n in NEED if n not in names]
if missing:
    raise SystemExit('missing files: ' + str(missing))
for p in imgs:
    dst = os.path.join('img/p', os.path.basename(p))
    shutil.copyfile(p, dst)
    print('replaced', dst, os.path.getsize(dst))

s = open('sw.js', encoding='utf-8').read()
m = re.search(r"var V = 'dg-v(\d+)';", s)
if not m:
    raise SystemExit('sw version not found')
new = "var V = 'dg-v%d';" % (int(m.group(1)) + 1)
s2 = re.sub(r"var V = 'dg-v\d+';", new, s, count=1)
open('sw.js', 'w', encoding='utf-8').write(s2)
print('sw bumped to', new)
