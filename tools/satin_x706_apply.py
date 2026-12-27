#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تبديل صورة x-706 المصححة + رفع الكاش dg-v73."""
import os, re, glob, subprocess, zipfile, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ZIP_ID = "1guTLluYwcxWOQFPrvwJ8coL98EZ1URdj"
os.makedirs('/tmp/sx', exist_ok=True)
zp = '/tmp/sx/z.zip'
r = subprocess.run(['gdown', ZIP_ID, '-O', zp], capture_output=True, text=True)
print('gdown rc', r.returncode)
if r.returncode != 0 or not os.path.exists(zp):
    raise SystemExit('drive download failed')
with zipfile.ZipFile(zp) as z:
    z.extractall('/tmp/sx/img')
imgs = glob.glob('/tmp/sx/img/**/*.webp', recursive=True) or glob.glob('/tmp/sx/img/*.webp')
for p in imgs:
    dst = os.path.join('img/p', os.path.basename(p))
    shutil.copyfile(p, dst)
    print('replaced', dst)
sw = open('sw.js', encoding='utf-8').read()
mm = re.search(r"var V = 'dg-v(\d+)';", sw)
if mm:
    sw = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v%d';" % (int(mm.group(1)) + 1), sw, count=1)
open('sw.js', 'w', encoding='utf-8').write(sw)
print('sw updated')
