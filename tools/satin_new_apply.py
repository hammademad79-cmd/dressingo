#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os, re, glob, subprocess, zipfile, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ZIP_ID = "1XqXeth4bY-MUVPofY4Km5bb4BavjgpEi"
os.makedirs('/tmp/sn', exist_ok=True)
zp = '/tmp/sn/z.zip'
r = subprocess.run(['gdown', ZIP_ID, '-O', zp], capture_output=True, text=True)
print('gdown rc', r.returncode)
if r.returncode != 0 or not os.path.exists(zp):
    raise SystemExit('drive download failed')
with zipfile.ZipFile(zp) as z:
    z.extractall('/tmp/sn/img')
imgs = glob.glob('/tmp/sn/img/**/*.webp', recursive=True) or glob.glob('/tmp/sn/img/*.webp')
n = 0
for p in imgs:
    dst = os.path.join('img/p', os.path.basename(p))
    if os.path.exists(dst):
        shutil.copyfile(p, dst); n += 1
    else:
        print('skip', p)
print('replaced', n)
js = open('script.js', encoding='utf-8').read()
m = re.search(r'var FITP=(\{.*?\});', js, re.S)
if m:
    fitp = json.loads(m.group(1)) if False else None
sw = open('sw.js', encoding='utf-8').read()
mm = re.search(r"var V = 'dg-v(\d+)';", sw)
if mm:
    sw = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v%d';" % (int(mm.group(1)) + 1), sw, count=1)
open('sw.js', 'w', encoding='utf-8').write(sw)
print('sw updated')
