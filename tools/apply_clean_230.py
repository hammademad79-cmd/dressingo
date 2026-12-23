#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply the 230 clean model images (1080x1440, no side band).

Usage: python3 tools/apply_clean_230.py <names_file>
  names_file: one image basename per line (e.g. s-579-0.webp) - the 230 new images.

- data/catalog.json: w/h -> 1080x1440 for the models whose image is one of the 230.
- sw.js: cache name dg-v55 (invalidates the image cache for returning visitors).
- HTML pages: every <img> pointing at one of the 230 images gets width="1080" height="1440";
  model pages whose og:image is one of them get og:image:width/height = 1080/1440.
- Any catalog image file missing from img/p (left over from the 137-cleanup commit,
  which removed 8 still-referenced files) is restored from the commit before that cleanup.
Prints a verification report and exits non-zero if a check fails.
"""
import json
import os
import re
import shutil
import sys
import urllib.request

if len(sys.argv) < 2:
    print('usage: apply_clean_230.py <names_file>')
    sys.exit(2)
NAMES = set(x.strip() for x in open(sys.argv[1], encoding='utf-8') if x.strip())
W, H = 1080, 1440
REF = 'd3936c34cc23434b1b7018bb4cf4b7bfa5b500a7'
RAW_BASE = 'https://raw.githubusercontent.com/hammademad79-cmd/dressingo/%s/' % REF
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
print('names:', len(NAMES))

# 1) catalog
CAT = 'data/catalog.json'
raw = open(CAT, encoding='utf-8').read()
cat = json.loads(raw)
n_cat = 0
for m in cat.get('models', []):
    imgs = m.get('img') or []
    if any(os.path.basename(x) in NAMES for x in imgs):
        if m.get('w') != W or m.get('h') != H:
            m['w'] = W
            m['h'] = H
            n_cat += 1
out = json.dumps(cat, ensure_ascii=False, separators=(',', ':'))
if out != raw:
    open(CAT, 'w', encoding='utf-8').write(out)
print('catalog: %d models set to %dx%d' % (n_cat, W, H))

# 2) service worker cache
sw = 'sw.js'
t = open(sw, encoding='utf-8').read()
t2 = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v55';", t)
if t2 != t:
    open(sw, 'w', encoding='utf-8').write(t2)
print('sw: %s' % (re.search(r"var V = 'dg-v\d+';", t2).group(0),))

# 3) html pages
IMG_TAG = re.compile(r'<img\b[^>]*>')
RC = re.compile(r'width="\d+"')
RH = re.compile(r'height="\d+"')
pages = 0
tags = 0
metas = 0
for dp, dn, fn in os.walk('.'):
    dn[:] = [d for d in dn if d != '.git']
    for f in fn:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(dp, f)
        t = open(fp, encoding='utf-8').read()
        orig = t
        cnt = [0]

        def fix_tag(m):
            tag = m.group(0)
            sm = re.search(r'src="([^"]+)"', tag)
            if not sm:
                return tag
            base = sm.group(1).rsplit('/', 1)[-1]
            if base not in NAMES:
                return tag
            tag2 = RH.sub('height="%d"' % H, RC.sub('width="%d"' % W, tag))
            if tag2 != tag:
                cnt[0] += 1
            return tag2

        t = IMG_TAG.sub(fix_tag, t)
        tags += cnt[0]
        om = re.search(r'<meta property="og:image" content="[^"]*/([^"/]+\.webp)"', t)
        if om and om.group(1) in NAMES:
            t2 = re.sub(r'(<meta property="og:image:width" content=")\d+(")', lambda m: m.group(1) + str(W) + m.group(2), t)
            t2 = re.sub(r'(<meta property="og:image:height" content=")\d+(")', lambda m: m.group(1) + str(H) + m.group(2), t2)
            if t2 != t:
                metas += 1
            t = t2
        if t != orig:
            open(fp, 'w', encoding='utf-8').write(t)
            pages += 1
print('html: %d pages updated (%d img tags, %d og:image meta pairs)' % (pages, tags, metas))

# ---- restore catalog images missing on disk ----
cat = json.loads(open(CAT, encoding='utf-8').read())
models = cat.get('models', [])
refs = set()
for m in models:
    for x in (m.get('img') or []):
        refs.add(x)
missing = sorted(x for x in refs if not os.path.exists(x))
print('missing catalog image files before restore:', len(missing))
restored = 0
for rel in missing:
    if not re.match(r'^img/p/[A-Za-z0-9._-]+$', rel):
        print('skip odd path', rel)
        continue
    local_dir = os.environ.get('RESTORE_LOCAL_DIR')
    if local_dir:
        shutil.copy(os.path.join(local_dir, os.path.basename(rel)), rel)
        restored += 1
        continue
    url = RAW_BASE + rel
    req = urllib.request.Request(url, headers={'User-Agent': 'dressingo-site-update'})
    data = urllib.request.urlopen(req, timeout=60).read()
    if len(data) < 1000 or data[:4] != b'RIFF' or data[8:12] != b'WEBP':
        print('bad download for', rel, len(data))
        continue
    os.makedirs(os.path.dirname(rel), exist_ok=True)
    open(rel, 'wb').write(data)
    restored += 1
print('restored from history ref %s: %d' % (REF[:8], restored))

# ---- verification ----
errors = []
print('models total:', len(models))
if len(models) != 1041:
    errors.append('models total %d != 1041' % len(models))
hit = [m for m in models if any(os.path.basename(x) in NAMES for x in (m.get('img') or []))]
print('models using the 230 images:', len(hit))
if len(hit) != 230:
    errors.append('models using images %d != 230' % len(hit))
baddim = [m['id'] for m in hit if m.get('w') != W or m.get('h') != H]
if baddim:
    errors.append('models with wrong dims: %s' % baddim[:5])
missing2 = [x for x in refs if not os.path.exists(x)]
print('catalog image files missing after restore:', len(missing2), missing2[:10])
if missing2:
    errors.append('missing files: %s' % missing2[:5])
for name in NAMES:
    p = os.path.join('img/p', name)
    if not os.path.exists(p):
        errors.append('missing new image: %s' % name)
print('new images present in img/p: %d / 230' % sum(1 for n in NAMES if os.path.exists(os.path.join('img/p', n))))
stale = []
for dp, dn, fn in os.walk('.'):
    dn[:] = [d for d in dn if d != '.git']
    for f in fn:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(dp, f)
        t = open(fp, encoding='utf-8').read()
        for tag in IMG_TAG.findall(t):
            sm = re.search(r'src="([^"]+)"', tag)
            if sm and sm.group(1).rsplit('/', 1)[-1] in NAMES:
                if ('width="%d"' % W) not in tag or ('height="%d"' % H) not in tag:
                    stale.append((fp, tag[:120]))
print('stale html img dims:', len(stale))
if stale:
    errors.append('stale html tags: %s' % stale[:3])
mp = [f for f in os.listdir('model') if f.endswith('.html')]
print('model pages:', len(mp))
if len(mp) < len(models):
    errors.append('model pages %d < models %d' % (len(mp), len(models)))
if errors:
    print('VERIFY FAILED:')
    for e in errors:
        print(' -', e)
    sys.exit(1)
print('VERIFY OK')
